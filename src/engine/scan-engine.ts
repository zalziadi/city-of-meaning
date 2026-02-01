/**
 * City of Meaning - Scan Engine
 * 60-second decision processing logic
 *
 * Core responsibilities:
 * 1. Scenario selection based on player history
 * 2. Server-authoritative timing management
 * 3. Decision processing and family weight calculation
 * 4. Pattern consistency calculation
 * 5. Shadow vs Higher state detection
 * 6. Result generation
 */

import { v4 as uuidv4 } from 'uuid';
import type {
  Family,
  MetaGroup,
  State,
  Choice,
  Scenario,
  Decision,
  ScanResult,
  ScanResultData,
  ScanMetrics,
  ScanSession,
  ScanPhase,
  PlayerScanHistory,
  FamilyPair,
  ScenarioWindow,
} from '../types';
import {
  TIMING_CONFIG,
  SCENARIO_WINDOWS,
  STANDARD_FAMILY_PAIRS,
  FAMILY_TO_META_GROUP,
  ALL_FAMILIES,
  STATE_DETECTION,
  SCENARIO_ROTATION_DAYS,
} from './constants';
import { SAMPLE_SCENARIOS, getScenariosByFamilyPair, getActiveScenarios } from '../data/scenarios';

// ============================================================================
// SCENARIO SELECTOR
// ============================================================================

export class ScenarioSelector {
  private scenarios: Scenario[];

  constructor(scenarios: Scenario[] = SAMPLE_SCENARIOS) {
    this.scenarios = getActiveScenarios(scenarios);
  }

  /**
   * Select 6 scenarios (one per family pair) based on player history
   *
   * Algorithm:
   * 1. Get player's scan history
   * 2. Identify least-shown family pairs
   * 3. Select from scenario pool for target family pair
   * 4. Exclude recently shown scenarios (last 30 days)
   * 5. Random selection from remaining pool
   * 6. Return 6 scenarios (one per family pair)
   */
  selectScenarios(playerHistory: PlayerScanHistory | null): Scenario[] {
    const selectedScenarios: Scenario[] = [];
    const recentScenarioIds = this.getRecentScenarioIds(playerHistory);

    for (const familyPair of STANDARD_FAMILY_PAIRS) {
      const scenario = this.selectScenarioForPair(
        familyPair,
        recentScenarioIds
      );
      if (scenario) {
        selectedScenarios.push(scenario);
      }
    }

    return selectedScenarios;
  }

  /**
   * Get scenario IDs shown in the last SCENARIO_ROTATION_DAYS days
   */
  private getRecentScenarioIds(history: PlayerScanHistory | null): Set<string> {
    if (!history) return new Set();

    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - SCENARIO_ROTATION_DAYS);

    const recentIds = new Set<string>();
    for (const scan of history.scans) {
      const scanDate = new Date(scan.timestamp);
      if (scanDate >= cutoffDate) {
        for (const id of scan.scenario_ids) {
          recentIds.add(id);
        }
      }
    }

    return recentIds;
  }

  /**
   * Select a single scenario for a family pair
   */
  private selectScenarioForPair(
    familyPair: FamilyPair,
    recentIds: Set<string>
  ): Scenario | null {
    // Get all scenarios for this family pair
    const candidates = getScenariosByFamilyPair(
      this.scenarios,
      familyPair.family_a,
      familyPair.family_b
    );

    // Filter out recently shown scenarios
    const availableCandidates = candidates.filter(
      (s) => !recentIds.has(s.scenario_id)
    );

    // If all scenarios were recently shown, use all candidates
    const pool =
      availableCandidates.length > 0 ? availableCandidates : candidates;

    if (pool.length === 0) {
      console.warn(
        `No scenarios available for family pair: ${familyPair.family_a} vs ${familyPair.family_b}`
      );
      return null;
    }

    // Random selection
    const randomIndex = Math.floor(Math.random() * pool.length);
    return pool[randomIndex];
  }
}

// ============================================================================
// TIMER MANAGER (Server-Authoritative)
// ============================================================================

export class TimerManager {
  private startTime: number | null = null;

  /**
   * Start the scan timer
   */
  start(): number {
    this.startTime = Date.now();
    return this.startTime;
  }

  /**
   * Get elapsed time in milliseconds
   */
  getElapsedMs(): number {
    if (!this.startTime) return 0;
    return Date.now() - this.startTime;
  }

  /**
   * Check if scan has exceeded total duration
   */
  isExpired(): boolean {
    return this.getElapsedMs() >= TIMING_CONFIG.total_duration_ms;
  }

  /**
   * Get current phase based on elapsed time
   */
  getCurrentPhase(): ScanPhase {
    const elapsed = this.getElapsedMs();

    if (elapsed < TIMING_CONFIG.entry_tone_ms) {
      return 'ENTRY_TONE';
    }

    // Check each scenario window
    for (const window of SCENARIO_WINDOWS) {
      if (elapsed >= window.start_ms && elapsed < window.end_ms) {
        return 'SCENARIO_ACTIVE';
      }
      // Check transition windows (between scenarios)
      const nextWindow = SCENARIO_WINDOWS.find(
        (w) => w.scenario_number === window.scenario_number + 1
      );
      if (nextWindow && elapsed >= window.end_ms && elapsed < nextWindow.start_ms) {
        return 'TRANSITION';
      }
    }

    // After last scenario
    if (elapsed >= 55000 && elapsed < TIMING_CONFIG.total_duration_ms) {
      return 'EXIT_TONE';
    }

    if (elapsed >= TIMING_CONFIG.total_duration_ms) {
      return 'COMPLETED';
    }

    return 'CALCULATING';
  }

  /**
   * Get current active scenario window (if any)
   */
  getCurrentScenarioWindow(): ScenarioWindow | null {
    const elapsed = this.getElapsedMs();

    for (const window of SCENARIO_WINDOWS) {
      if (elapsed >= window.start_ms && elapsed < window.end_ms) {
        return window;
      }
    }

    return null;
  }

  /**
   * Validate a response timestamp
   * Returns true if the response is within the valid window (with grace period)
   */
  isResponseValid(
    scenarioNumber: number,
    responseTimestamp: number
  ): boolean {
    if (!this.startTime) return false;

    const window = SCENARIO_WINDOWS.find(
      (w) => w.scenario_number === scenarioNumber
    );
    if (!window) return false;

    const responseElapsed = responseTimestamp - this.startTime;
    const windowEnd = window.end_ms + TIMING_CONFIG.network_grace_ms;

    return responseElapsed >= window.start_ms && responseElapsed <= windowEnd;
  }

  /**
   * Calculate response time for a decision
   */
  calculateResponseTime(
    scenarioNumber: number,
    responseTimestamp: number
  ): number {
    if (!this.startTime) return STATE_DETECTION.DEFAULT_RESPONSE_TIME_MS;

    const window = SCENARIO_WINDOWS.find(
      (w) => w.scenario_number === scenarioNumber
    );
    if (!window) return STATE_DETECTION.DEFAULT_RESPONSE_TIME_MS;

    const responseTime = responseTimestamp - this.startTime - window.start_ms;

    // Clamp to valid range
    return Math.max(0, Math.min(responseTime, STATE_DETECTION.MAX_RESPONSE_TIME_MS));
  }

  /**
   * Get remaining time in current scenario window
   */
  getRemainingTimeInWindow(): number {
    const window = this.getCurrentScenarioWindow();
    if (!window) return 0;

    const elapsed = this.getElapsedMs();
    return Math.max(0, window.end_ms - elapsed);
  }

  /**
   * Reset the timer
   */
  reset(): void {
    this.startTime = null;
  }
}

// ============================================================================
// DECISION PROCESSOR
// ============================================================================

export class DecisionProcessor {
  /**
   * Calculate family weights from all decisions
   */
  calculateFamilyWeights(
    decisions: Decision[],
    scenarios: Scenario[]
  ): Record<Family, number> {
    // Initialize all families with 0 weight
    const weights: Record<Family, number> = {} as Record<Family, number>;
    for (const family of ALL_FAMILIES) {
      weights[family] = 0;
    }

    // Process each decision
    for (const decision of decisions) {
      const scenario = scenarios.find(
        (s) => s.scenario_id === decision.scenario_id
      );
      if (!scenario) continue;

      // Get scoring based on choice
      let scoring: Partial<Record<Family, number>> | undefined;

      if (decision.choice === 'A') {
        scoring = scenario.scoring.option_a;
      } else if (decision.choice === 'B') {
        scoring = scenario.scoring.option_b;
      } else {
        // No answer (timeout) - defaults to Option A per design spec
        scoring = scenario.scoring.option_a;
      }

      // Apply scoring to weights
      if (scoring) {
        for (const [family, delta] of Object.entries(scoring)) {
          weights[family as Family] += delta;
        }
      }
    }

    return weights;
  }

  /**
   * Identify primary family (highest positive weight)
   */
  getPrimaryFamily(weights: Record<Family, number>): Family {
    let maxFamily: Family = 'CONTROL';
    let maxWeight = -Infinity;

    for (const [family, weight] of Object.entries(weights)) {
      if (weight > maxWeight) {
        maxWeight = weight;
        maxFamily = family as Family;
      }
    }

    return maxFamily;
  }

  /**
   * Identify secondary family (second highest weight)
   */
  getSecondaryFamily(
    weights: Record<Family, number>,
    primaryFamily: Family
  ): Family {
    let secondFamily: Family = 'CONTROL';
    let secondWeight = -Infinity;

    for (const [family, weight] of Object.entries(weights)) {
      if (family !== primaryFamily && weight > secondWeight) {
        secondWeight = weight;
        secondFamily = family as Family;
      }
    }

    return secondFamily;
  }

  /**
   * Identify shadow rejection (lowest/most negative weight)
   */
  getShadowRejection(weights: Record<Family, number>): Family {
    let minFamily: Family = 'CONTROL';
    let minWeight = Infinity;

    for (const [family, weight] of Object.entries(weights)) {
      if (weight < minWeight) {
        minWeight = weight;
        minFamily = family as Family;
      }
    }

    return minFamily;
  }

  /**
   * Determine meta group based on primary and secondary families
   *
   * Logic:
   * - If primary and secondary are in same meta group, use that
   * - Otherwise, use primary's meta group
   */
  determineMetaGroup(
    primaryFamily: Family,
    secondaryFamily: Family
  ): MetaGroup {
    const primaryGroup = FAMILY_TO_META_GROUP[primaryFamily];
    const secondaryGroup = FAMILY_TO_META_GROUP[secondaryFamily];

    // If both families are in the same meta group, strong indication
    if (primaryGroup === secondaryGroup) {
      return primaryGroup;
    }

    // Otherwise, use primary's meta group
    return primaryGroup;
  }

  /**
   * Calculate scan metrics
   */
  calculateMetrics(decisions: Decision[]): ScanMetrics {
    // Calculate average response time
    const responseTimes = decisions.map((d) => d.response_time_ms);
    const averageResponseTime =
      responseTimes.reduce((a, b) => a + b, 0) / responseTimes.length;

    // Count no-answers (null choices)
    const noAnswerCount = decisions.filter((d) => d.choice === null).length;

    // Calculate pattern consistency
    const patternConsistency = this.calculatePatternConsistency(decisions);

    return {
      average_response_time_ms: Math.round(averageResponseTime),
      no_answer_count: noAnswerCount,
      pattern_consistency: patternConsistency,
    };
  }

  /**
   * Calculate pattern consistency
   *
   * Measures how consistently the player chose options that reinforce
   * the same family patterns across all scenarios.
   *
   * Returns value between 0 and 1 (0 = completely inconsistent, 1 = perfectly consistent)
   */
  private calculatePatternConsistency(decisions: Decision[]): number {
    if (decisions.length === 0) return 0;

    // Count A vs B choices
    let aCount = 0;
    let bCount = 0;

    for (const decision of decisions) {
      if (decision.choice === 'A') aCount++;
      else if (decision.choice === 'B') bCount++;
      // null choices don't count toward either
    }

    const totalChoices = aCount + bCount;
    if (totalChoices === 0) return 0;

    // Calculate consistency as the ratio of the dominant choice
    const dominantCount = Math.max(aCount, bCount);
    const rawConsistency = dominantCount / totalChoices;

    // Also factor in response time variance
    const responseTimes = decisions
      .filter((d) => d.choice !== null)
      .map((d) => d.response_time_ms);

    if (responseTimes.length < 2) return rawConsistency;

    const avgTime = responseTimes.reduce((a, b) => a + b, 0) / responseTimes.length;
    const variance =
      responseTimes.reduce((sum, t) => sum + Math.pow(t - avgTime, 2), 0) /
      responseTimes.length;
    const stdDev = Math.sqrt(variance);

    // High standard deviation (>2000ms) reduces consistency
    const timeConsistencyFactor = Math.max(0, 1 - stdDev / 4000);

    // Combine choice consistency and time consistency
    return Number((rawConsistency * 0.7 + timeConsistencyFactor * 0.3).toFixed(2));
  }

  /**
   * Detect Shadow vs Higher state
   *
   * From design spec (03-MEANING-PLAY-60-SECONDS.md):
   *
   * | Condition                      | State   |
   * |--------------------------------|---------|
   * | Fast + Consistent + Complete   | Shadow  |
   * | Fast + Inconsistent + Complete | Shadow  |
   * | Slow + Consistent + Complete   | Higher  |
   * | Slow + Inconsistent + Complete | Higher  |
   * | Any + Any + Incomplete         | Shadow  |
   */
  detectState(metrics: ScanMetrics): State {
    const { average_response_time_ms, no_answer_count } = metrics;

    // Rule 1: Any incomplete scan (skipped answers) = Shadow
    if (no_answer_count > 0) {
      return 'SHADOW';
    }

    // Rule 2: Fast responses (< 2.5s average) = Shadow (reactive)
    // Rule 3: Slow responses (>= 2.5s average) = Higher (deliberate)
    const isFast = average_response_time_ms < STATE_DETECTION.FAST_RESPONSE_THRESHOLD_MS;

    if (isFast) {
      // Fast responses indicate reactive patterns (Shadow)
      return 'SHADOW';
    }

    // Slow + Complete = Higher (deliberate awareness)
    return 'HIGHER';
  }
}

// ============================================================================
// MAIN SCAN ENGINE
// ============================================================================

export class ScanEngine {
  private scenarioSelector: ScenarioSelector;
  private timerManager: TimerManager;
  private decisionProcessor: DecisionProcessor;

  private currentSession: ScanSession | null = null;

  constructor(scenarios?: Scenario[]) {
    this.scenarioSelector = new ScenarioSelector(scenarios);
    this.timerManager = new TimerManager();
    this.decisionProcessor = new DecisionProcessor();
  }

  /**
   * Start a new scan session
   *
   * @param playerId - Player identifier
   * @param playerHistory - Player's scan history (for scenario selection)
   * @returns The scan session with selected scenarios
   */
  startSession(
    playerId: string,
    playerHistory: PlayerScanHistory | null = null
  ): ScanSession {
    // Select 6 scenarios (one per family pair)
    const scenarios = this.scenarioSelector.selectScenarios(playerHistory);

    if (scenarios.length !== 6) {
      throw new Error(
        `Failed to select 6 scenarios. Got ${scenarios.length}. Ensure scenario pool has coverage for all family pairs.`
      );
    }

    // Initialize session
    const session: ScanSession = {
      session_id: uuidv4(),
      player_id: playerId,
      scenarios,
      start_time: this.timerManager.start(),
      decisions: [],
      current_scenario_index: 0,
      phase: 'ENTRY_TONE',
    };

    this.currentSession = session;
    return session;
  }

  /**
   * Record a decision for the current scenario
   *
   * @param choice - Player's choice (A, B, or null for timeout)
   * @param responseTimestamp - Server timestamp when response was received
   * @returns The recorded decision, or null if invalid
   */
  recordDecision(
    choice: Choice,
    responseTimestamp: number = Date.now()
  ): Decision | null {
    if (!this.currentSession) {
      console.error('No active session');
      return null;
    }

    const currentWindow = this.timerManager.getCurrentScenarioWindow();
    if (!currentWindow) {
      console.error('No active scenario window');
      return null;
    }

    const scenarioNumber = currentWindow.scenario_number;
    const scenario = this.currentSession.scenarios[scenarioNumber - 1];

    if (!scenario) {
      console.error(`No scenario found for number ${scenarioNumber}`);
      return null;
    }

    // Check if decision already recorded for this scenario
    const existingDecision = this.currentSession.decisions.find(
      (d) => d.scenario_number === scenarioNumber
    );
    if (existingDecision) {
      console.warn(`Decision already recorded for scenario ${scenarioNumber}`);
      return existingDecision;
    }

    // Validate response timing (with grace period)
    const isValid = this.timerManager.isResponseValid(
      scenarioNumber,
      responseTimestamp
    );
    if (!isValid) {
      console.warn(
        `Response timestamp ${responseTimestamp} is outside valid window for scenario ${scenarioNumber}`
      );
      // Still record but mark as late (defaults to Option A per spec)
      choice = 'A';
    }

    // Calculate response time
    const responseTimeMs = this.timerManager.calculateResponseTime(
      scenarioNumber,
      responseTimestamp
    );

    // Create decision record
    const decision: Decision = {
      scenario_number: scenarioNumber,
      scenario_id: scenario.scenario_id,
      choice,
      response_time_ms: responseTimeMs,
    };

    this.currentSession.decisions.push(decision);
    return decision;
  }

  /**
   * Handle timeout for a scenario (no response received)
   *
   * Per design spec: No answer defaults to Option A
   */
  recordTimeout(scenarioNumber: number): Decision | null {
    if (!this.currentSession) return null;

    const scenario = this.currentSession.scenarios[scenarioNumber - 1];
    if (!scenario) return null;

    // Check if decision already recorded
    const existingDecision = this.currentSession.decisions.find(
      (d) => d.scenario_number === scenarioNumber
    );
    if (existingDecision) return existingDecision;

    // Record as null choice with default response time
    const decision: Decision = {
      scenario_number: scenarioNumber,
      scenario_id: scenario.scenario_id,
      choice: null, // Marks as timeout
      response_time_ms: STATE_DETECTION.DEFAULT_RESPONSE_TIME_MS,
    };

    this.currentSession.decisions.push(decision);
    return decision;
  }

  /**
   * Finalize the scan and calculate results
   *
   * Should be called after all 6 scenarios have been completed (at 60s mark)
   */
  finalizeScan(): ScanResult | null {
    if (!this.currentSession) {
      console.error('No active session to finalize');
      return null;
    }

    // Ensure all scenarios have decisions (fill timeouts)
    for (let i = 1; i <= 6; i++) {
      const hasDecision = this.currentSession.decisions.find(
        (d) => d.scenario_number === i
      );
      if (!hasDecision) {
        this.recordTimeout(i);
      }
    }

    // Sort decisions by scenario number
    const sortedDecisions = [...this.currentSession.decisions].sort(
      (a, b) => a.scenario_number - b.scenario_number
    );

    // Calculate family weights
    const familyWeights = this.decisionProcessor.calculateFamilyWeights(
      sortedDecisions,
      this.currentSession.scenarios
    );

    // Identify families
    const primaryFamily = this.decisionProcessor.getPrimaryFamily(familyWeights);
    const secondaryFamily = this.decisionProcessor.getSecondaryFamily(
      familyWeights,
      primaryFamily
    );
    const shadowRejection = this.decisionProcessor.getShadowRejection(familyWeights);

    // Determine meta group
    const metaGroup = this.decisionProcessor.determineMetaGroup(
      primaryFamily,
      secondaryFamily
    );

    // Calculate metrics
    const metrics = this.decisionProcessor.calculateMetrics(sortedDecisions);

    // Detect state
    const state = this.decisionProcessor.detectState(metrics);

    // Calculate actual duration
    const durationMs = this.timerManager.getElapsedMs();

    // Build result
    const resultData: ScanResultData = {
      primary_family: primaryFamily,
      secondary_family: secondaryFamily,
      shadow_rejection: shadowRejection,
      meta_group: metaGroup,
      state,
      family_weights: familyWeights,
      metrics,
    };

    const result: ScanResult = {
      scan_id: this.currentSession.session_id,
      player_id: this.currentSession.player_id,
      timestamp: new Date().toISOString(),
      duration_ms: durationMs,
      decisions: sortedDecisions,
      result: resultData,
    };

    // Reset session
    this.currentSession = null;
    this.timerManager.reset();

    return result;
  }

  /**
   * Get current session state
   */
  getSessionState(): {
    phase: ScanPhase;
    elapsedMs: number;
    currentScenario: number | null;
    remainingTimeInWindow: number;
    decisionsCount: number;
  } | null {
    if (!this.currentSession) return null;

    const currentWindow = this.timerManager.getCurrentScenarioWindow();

    return {
      phase: this.timerManager.getCurrentPhase(),
      elapsedMs: this.timerManager.getElapsedMs(),
      currentScenario: currentWindow?.scenario_number ?? null,
      remainingTimeInWindow: this.timerManager.getRemainingTimeInWindow(),
      decisionsCount: this.currentSession.decisions.length,
    };
  }

  /**
   * Get current scenario to display
   */
  getCurrentScenario(): Scenario | null {
    if (!this.currentSession) return null;

    const currentWindow = this.timerManager.getCurrentScenarioWindow();
    if (!currentWindow) return null;

    return this.currentSession.scenarios[currentWindow.scenario_number - 1] ?? null;
  }

  /**
   * Check if scan has timed out
   */
  isExpired(): boolean {
    return this.timerManager.isExpired();
  }

  /**
   * Cancel the current session
   */
  cancelSession(): void {
    this.currentSession = null;
    this.timerManager.reset();
  }
}

// ============================================================================
// FACTORY FUNCTION
// ============================================================================

/**
 * Create a new ScanEngine instance
 */
export function createScanEngine(scenarios?: Scenario[]): ScanEngine {
  return new ScanEngine(scenarios);
}
