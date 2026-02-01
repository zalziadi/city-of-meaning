/**
 * Scan Result domain model
 * Represents the result of a 60-second individual scan
 */

import {
  FamilyId,
  MetaGroupId,
  Choice,
  ScanState,
  ScenarioNumber,
} from './enums.js';
import {
  FamilyWeights,
  createEmptyFamilyWeights,
  getPrimaryFamily,
  getSecondaryFamily,
  getShadowRejection,
  getSuggestedMetaGroup,
} from './family.js';
import { OptionScoring } from './scenario.js';

/**
 * A single decision within a scan
 */
export interface ScanDecision {
  /** Scenario position in the scan (1-6) */
  scenarioNumber: ScenarioNumber;

  /** Reference to scenario used */
  scenarioId: string;

  /** Player's choice (null = timeout/no response) */
  choice: Choice | null;

  /** Time to respond in milliseconds (0-7500) */
  responseTimeMs: number;
}

/**
 * Metrics derived from scan decisions
 */
export interface ScanMetrics {
  /** Average response time across all decisions */
  averageResponseTimeMs: number;

  /** Number of timeouts/no responses (0-6) */
  noAnswerCount: number;

  /** How consistent choices were with dominant family (0-1) */
  patternConsistency: number;
}

/**
 * Computed result from scan analysis
 */
export interface ScanResultData {
  /** Dominant awareness family */
  primaryFamily: FamilyId;

  /** Secondary awareness family */
  secondaryFamily: FamilyId;

  /** Family with lowest/most negative weight (rejected) */
  shadowRejection: FamilyId;

  /** Suggested Meta Group based on primary + secondary */
  metaGroup: MetaGroupId;

  /** Whether pattern manifested as shadow or higher awareness */
  state: ScanState;

  /** Raw weight scores for each family */
  familyWeights: FamilyWeights;

  /** Derived metrics */
  metrics: ScanMetrics;
}

/**
 * Complete scan result record
 */
export interface ScanResult {
  /** Unique scan identifier (UUID) */
  readonly scanId: string;

  /** Player who completed the scan */
  readonly playerId: string;

  /** When scan was completed (ISO-8601) */
  readonly timestamp: string;

  /** Actual duration in milliseconds (~60000) */
  readonly durationMs: number;

  /** The 6 decisions made during the scan */
  readonly decisions: readonly [
    ScanDecision,
    ScanDecision,
    ScanDecision,
    ScanDecision,
    ScanDecision,
    ScanDecision
  ];

  /** Computed result */
  readonly result: ScanResultData;
}

/** Expected scan duration in milliseconds */
export const SCAN_DURATION_MS = 60_000;

/** Number of scenarios per scan */
export const SCENARIOS_PER_SCAN = 6;

/** Maximum response time per scenario in milliseconds */
export const MAX_RESPONSE_TIME_MS = 7_500;

/** Threshold for "quick" response (shadow indicator) */
export const QUICK_RESPONSE_THRESHOLD_MS = 2_000;

/** Threshold for "slow" response (higher awareness indicator) */
export const SLOW_RESPONSE_THRESHOLD_MS = 5_000;

/**
 * Calculate family weights from scan decisions and scenario scoring
 */
export function calculateFamilyWeights(
  decisions: readonly ScanDecision[],
  scoringMap: Map<string, { optionA: OptionScoring; optionB: OptionScoring }>
): FamilyWeights {
  const weights = createEmptyFamilyWeights();

  for (const decision of decisions) {
    if (decision.choice === null) {
      continue; // No response, no weight change
    }

    const scoring = scoringMap.get(decision.scenarioId);
    if (!scoring) {
      continue; // Unknown scenario
    }

    const optionScoring = decision.choice === Choice.A ? scoring.optionA : scoring.optionB;

    for (const [familyId, weight] of Object.entries(optionScoring)) {
      if (weight !== undefined) {
        weights[familyId as FamilyId] += weight;
      }
    }
  }

  return weights;
}

/**
 * Calculate scan metrics from decisions
 */
export function calculateScanMetrics(
  decisions: readonly ScanDecision[],
  weights: FamilyWeights
): ScanMetrics {
  // Calculate average response time
  const respondedDecisions = decisions.filter(d => d.choice !== null);
  const averageResponseTimeMs =
    respondedDecisions.length > 0
      ? respondedDecisions.reduce((sum, d) => sum + d.responseTimeMs, 0) / respondedDecisions.length
      : MAX_RESPONSE_TIME_MS;

  // Count no answers
  const noAnswerCount = decisions.filter(d => d.choice === null).length;

  // Calculate pattern consistency
  // Higher consistency means choices aligned with dominant family more often
  const primaryFamily = getPrimaryFamily(weights);
  const totalWeight = Math.abs(weights[primaryFamily]);
  const maxPossibleWeight = decisions.length * 2; // Max +2 per decision
  const patternConsistency = maxPossibleWeight > 0 ? totalWeight / maxPossibleWeight : 0;

  return {
    averageResponseTimeMs,
    noAnswerCount,
    patternConsistency: Math.min(1, patternConsistency),
  };
}

/**
 * Determine scan state (SHADOW or HIGHER) based on response patterns
 *
 * SHADOW indicates:
 * - Quick, reactive responses (under pressure)
 * - High pattern consistency (defensive/automatic)
 *
 * HIGHER indicates:
 * - Thoughtful responses (moderate timing)
 * - Some variability in choices
 */
export function determineScanState(metrics: ScanMetrics): ScanState {
  // Quick responses with high consistency = defensive/shadow pattern
  if (
    metrics.averageResponseTimeMs < QUICK_RESPONSE_THRESHOLD_MS &&
    metrics.patternConsistency > 0.7
  ) {
    return ScanState.SHADOW;
  }

  // Many no-answers could indicate avoidance (shadow) or overwhelm
  if (metrics.noAnswerCount >= 3) {
    return ScanState.SHADOW;
  }

  // Moderate timing with some consistency suggests higher awareness
  if (
    metrics.averageResponseTimeMs >= QUICK_RESPONSE_THRESHOLD_MS &&
    metrics.patternConsistency < 0.9
  ) {
    return ScanState.HIGHER;
  }

  // Default to shadow if timing is very fast
  if (metrics.averageResponseTimeMs < QUICK_RESPONSE_THRESHOLD_MS) {
    return ScanState.SHADOW;
  }

  return ScanState.HIGHER;
}

/**
 * Create a complete scan result from decisions and scoring data
 */
export function createScanResult(props: {
  scanId: string;
  playerId: string;
  timestamp: string;
  durationMs: number;
  decisions: readonly [
    ScanDecision,
    ScanDecision,
    ScanDecision,
    ScanDecision,
    ScanDecision,
    ScanDecision
  ];
  scoringMap: Map<string, { optionA: OptionScoring; optionB: OptionScoring }>;
}): ScanResult {
  const familyWeights = calculateFamilyWeights(props.decisions, props.scoringMap);
  const metrics = calculateScanMetrics(props.decisions, familyWeights);

  const primaryFamily = getPrimaryFamily(familyWeights);
  const secondaryFamily = getSecondaryFamily(familyWeights);
  const shadowRejection = getShadowRejection(familyWeights);
  const metaGroup = getSuggestedMetaGroup(primaryFamily, secondaryFamily);
  const state = determineScanState(metrics);

  return {
    scanId: props.scanId,
    playerId: props.playerId,
    timestamp: props.timestamp,
    durationMs: props.durationMs,
    decisions: props.decisions,
    result: {
      primaryFamily,
      secondaryFamily,
      shadowRejection,
      metaGroup,
      state,
      familyWeights,
      metrics,
    },
  };
}

/**
 * Create a scan decision record
 */
export function createScanDecision(props: {
  scenarioNumber: ScenarioNumber;
  scenarioId: string;
  choice: Choice | null;
  responseTimeMs: number;
}): ScanDecision {
  if (props.responseTimeMs < 0) {
    throw new Error('Response time cannot be negative');
  }

  if (props.responseTimeMs > MAX_RESPONSE_TIME_MS) {
    throw new Error(`Response time cannot exceed ${MAX_RESPONSE_TIME_MS}ms`);
  }

  return {
    scenarioNumber: props.scenarioNumber,
    scenarioId: props.scenarioId,
    choice: props.choice,
    responseTimeMs: props.responseTimeMs,
  };
}

/**
 * Validate that decisions form a complete scan (6 decisions, numbered 1-6)
 */
export function validateScanDecisions(decisions: readonly ScanDecision[]): string[] {
  const errors: string[] = [];

  if (decisions.length !== SCENARIOS_PER_SCAN) {
    errors.push(`Expected ${SCENARIOS_PER_SCAN} decisions, got ${decisions.length}`);
    return errors;
  }

  const scenarioNumbers = new Set(decisions.map(d => d.scenarioNumber));
  for (let i = 1; i <= SCENARIOS_PER_SCAN; i++) {
    if (!scenarioNumbers.has(i as ScenarioNumber)) {
      errors.push(`Missing decision for scenario ${i}`);
    }
  }

  return errors;
}

/**
 * Check if a scan result indicates the player is in shadow state
 */
export function isInShadowState(result: ScanResult): boolean {
  return result.result.state === ScanState.SHADOW;
}

/**
 * Check if a scan result indicates the player is in higher awareness state
 */
export function isInHigherState(result: ScanResult): boolean {
  return result.result.state === ScanState.HIGHER;
}
