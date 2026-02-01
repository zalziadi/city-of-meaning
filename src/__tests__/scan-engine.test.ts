/**
 * City of Meaning - Scan Engine Tests
 * Tests for 60-second decision processing logic
 */

import { describe, it, expect, beforeEach, vi } from 'vitest';
import {
  ScanEngine,
  ScenarioSelector,
  TimerManager,
  DecisionProcessor,
  createScanEngine,
} from '../engine/scan-engine';
import { TIMING_CONFIG, STATE_DETECTION, SCENARIO_WINDOWS } from '../engine/constants';
import { SAMPLE_SCENARIOS } from '../data/scenarios';
import type { Decision, ScanMetrics } from '../types';

describe('ScenarioSelector', () => {
  let selector: ScenarioSelector;

  beforeEach(() => {
    selector = new ScenarioSelector(SAMPLE_SCENARIOS);
  });

  it('should select exactly 6 scenarios', () => {
    const scenarios = selector.selectScenarios(null);
    expect(scenarios).toHaveLength(6);
  });

  it('should select one scenario per family pair', () => {
    const scenarios = selector.selectScenarios(null);
    const familyPairs = scenarios.map((s) => s.family_pair);

    // Verify each scenario has a unique family pair
    const pairStrings = familyPairs.map(
      (p) => `${p?.family_a}-${p?.family_b}`
    );
    const uniquePairs = new Set(pairStrings);
    expect(uniquePairs.size).toBe(6);
  });

  it('should only select active scenarios', () => {
    const scenarios = selector.selectScenarios(null);
    expect(scenarios.every((s) => s.metadata.active)).toBe(true);
  });
});

describe('TimerManager', () => {
  let timer: TimerManager;

  beforeEach(() => {
    timer = new TimerManager();
    vi.useFakeTimers();
  });

  it('should start timer and track elapsed time', () => {
    timer.start();
    vi.advanceTimersByTime(5000);
    expect(timer.getElapsedMs()).toBe(5000);
  });

  it('should detect entry tone phase', () => {
    timer.start();
    vi.advanceTimersByTime(1500);
    expect(timer.getCurrentPhase()).toBe('ENTRY_TONE');
  });

  it('should detect scenario active phase', () => {
    timer.start();
    vi.advanceTimersByTime(5000); // Middle of scenario 1 window [3000-10000]
    expect(timer.getCurrentPhase()).toBe('SCENARIO_ACTIVE');
  });

  it('should detect transition phase', () => {
    timer.start();
    vi.advanceTimersByTime(10500); // Between scenario 1 and 2
    expect(timer.getCurrentPhase()).toBe('TRANSITION');
  });

  it('should detect exit tone phase', () => {
    timer.start();
    vi.advanceTimersByTime(57000);
    expect(timer.getCurrentPhase()).toBe('EXIT_TONE');
  });

  it('should detect completion', () => {
    timer.start();
    vi.advanceTimersByTime(61000);
    expect(timer.isExpired()).toBe(true);
  });

  it('should get current scenario window', () => {
    timer.start();
    vi.advanceTimersByTime(15000); // Scenario 2 window [12000-19000]
    const window = timer.getCurrentScenarioWindow();
    expect(window?.scenario_number).toBe(2);
  });

  it('should validate response within window', () => {
    const startTime = timer.start();
    vi.advanceTimersByTime(5000); // Inside scenario 1 window
    const responseTime = startTime + 5000;
    expect(timer.isResponseValid(1, responseTime)).toBe(true);
  });

  it('should reject response outside window', () => {
    const startTime = timer.start();
    vi.advanceTimersByTime(15000); // Scenario 2 window
    const responseTime = startTime + 15000;
    expect(timer.isResponseValid(1, responseTime)).toBe(false); // Wrong window
  });

  it('should calculate response time correctly', () => {
    const startTime = timer.start();
    vi.advanceTimersByTime(5500); // 2.5s into scenario 1 (starts at 3s)
    const responseTime = startTime + 5500;
    expect(timer.calculateResponseTime(1, responseTime)).toBe(2500);
  });
});

describe('DecisionProcessor', () => {
  let processor: DecisionProcessor;

  beforeEach(() => {
    processor = new DecisionProcessor();
  });

  describe('calculateFamilyWeights', () => {
    it('should calculate weights from decisions', () => {
      const decisions: Decision[] = [
        { scenario_number: 1, scenario_id: 'SCN_CTRL001A', choice: 'A', response_time_ms: 3000 },
      ];

      const weights = processor.calculateFamilyWeights(decisions, SAMPLE_SCENARIOS);

      // Option A for scenario 1: CONTROL +2, AUTONOMY -1
      expect(weights.CONTROL).toBe(2);
      expect(weights.AUTONOMY).toBe(-1);
    });

    it('should treat null choice as Option A', () => {
      const decisions: Decision[] = [
        { scenario_number: 1, scenario_id: 'SCN_CTRL001A', choice: null, response_time_ms: 7000 },
      ];

      const weights = processor.calculateFamilyWeights(decisions, SAMPLE_SCENARIOS);

      // Null defaults to Option A: CONTROL +2, AUTONOMY -1
      expect(weights.CONTROL).toBe(2);
      expect(weights.AUTONOMY).toBe(-1);
    });

    it('should aggregate weights across all decisions', () => {
      const decisions: Decision[] = [
        { scenario_number: 1, scenario_id: 'SCN_CTRL001A', choice: 'A', response_time_ms: 3000 },
        { scenario_number: 2, scenario_id: 'SCN_SAFE001A', choice: 'A', response_time_ms: 3000 },
      ];

      const weights = processor.calculateFamilyWeights(decisions, SAMPLE_SCENARIOS);

      expect(weights.CONTROL).toBe(2);
      expect(weights.SAFETY).toBe(2);
    });
  });

  describe('getPrimaryFamily', () => {
    it('should identify family with highest weight', () => {
      const weights = {
        CONTROL: 5,
        CERTAINTY: 2,
        SAFETY: 3,
        AUTONOMY: -1,
        RECOGNITION: 0,
        COMPETENCE: 0,
        BELONGING: 0,
        CONNECTION: 0,
        JUSTICE: 0,
        IMPACT: 0,
        TRUTH: 0,
        MEANING: 0,
      };

      expect(processor.getPrimaryFamily(weights)).toBe('CONTROL');
    });
  });

  describe('getSecondaryFamily', () => {
    it('should identify second highest family', () => {
      const weights = {
        CONTROL: 5,
        CERTAINTY: 2,
        SAFETY: 3,
        AUTONOMY: -1,
        RECOGNITION: 0,
        COMPETENCE: 0,
        BELONGING: 0,
        CONNECTION: 0,
        JUSTICE: 0,
        IMPACT: 0,
        TRUTH: 0,
        MEANING: 0,
      };

      expect(processor.getSecondaryFamily(weights, 'CONTROL')).toBe('SAFETY');
    });
  });

  describe('determineMetaGroup', () => {
    it('should return matching meta group when both families in same group', () => {
      expect(processor.determineMetaGroup('CONTROL', 'SAFETY')).toBe('SURVIVAL');
      expect(processor.determineMetaGroup('RECOGNITION', 'COMPETENCE')).toBe('IDENTITY');
    });

    it('should return primary family meta group when different', () => {
      expect(processor.determineMetaGroup('CONTROL', 'MEANING')).toBe('SURVIVAL');
      expect(processor.determineMetaGroup('MEANING', 'CONTROL')).toBe('EXISTENTIAL');
    });
  });

  describe('detectState', () => {
    it('should detect SHADOW for incomplete scans (skipped answers)', () => {
      const metrics: ScanMetrics = {
        average_response_time_ms: 3000,
        no_answer_count: 1,
        pattern_consistency: 0.9,
      };
      expect(processor.detectState(metrics)).toBe('SHADOW');
    });

    it('should detect SHADOW for fast responses', () => {
      const metrics: ScanMetrics = {
        average_response_time_ms: 2000, // < 2500ms threshold
        no_answer_count: 0,
        pattern_consistency: 0.9,
      };
      expect(processor.detectState(metrics)).toBe('SHADOW');
    });

    it('should detect HIGHER for slow, complete responses', () => {
      const metrics: ScanMetrics = {
        average_response_time_ms: 4000, // >= 2500ms threshold
        no_answer_count: 0,
        pattern_consistency: 0.85,
      };
      expect(processor.detectState(metrics)).toBe('HIGHER');
    });
  });
});

describe('ScanEngine Integration', () => {
  let engine: ScanEngine;

  beforeEach(() => {
    engine = createScanEngine(SAMPLE_SCENARIOS);
    vi.useFakeTimers();
  });

  it('should start a session with 6 scenarios', () => {
    const session = engine.startSession('player123');

    expect(session.scenarios).toHaveLength(6);
    expect(session.player_id).toBe('player123');
    expect(session.phase).toBe('ENTRY_TONE');
  });

  it('should record decisions correctly', () => {
    engine.startSession('player123');

    // Advance to scenario 1 window
    vi.advanceTimersByTime(5000);

    const decision = engine.recordDecision('A');

    expect(decision).not.toBeNull();
    expect(decision?.scenario_number).toBe(1);
    expect(decision?.choice).toBe('A');
  });

  it('should finalize scan with complete result', () => {
    engine.startSession('player123');

    // Record decisions for all 6 scenarios
    const scenarioTimes = [5000, 15000, 24000, 33000, 42000, 51000];
    const choices = ['A', 'B', 'A', 'B', 'A', 'B'] as const;

    for (let i = 0; i < 6; i++) {
      vi.setSystemTime(scenarioTimes[i]);
      engine.recordDecision(choices[i], scenarioTimes[i]);
    }

    // Advance to completion
    vi.advanceTimersByTime(60000);

    const result = engine.finalizeScan();

    expect(result).not.toBeNull();
    expect(result?.decisions).toHaveLength(6);
    expect(result?.result.primary_family).toBeDefined();
    expect(result?.result.meta_group).toBeDefined();
    expect(result?.result.state).toMatch(/SHADOW|HIGHER/);
  });

  it('should handle timeouts by defaulting to Option A', () => {
    engine.startSession('player123');

    // Don't record any decisions, just finalize
    vi.advanceTimersByTime(60000);

    const result = engine.finalizeScan();

    expect(result).not.toBeNull();
    expect(result?.decisions).toHaveLength(6);

    // All should be null (timeouts)
    expect(result?.decisions.every((d) => d.choice === null)).toBe(true);

    // Should be SHADOW state (incomplete)
    expect(result?.result.state).toBe('SHADOW');
    expect(result?.result.metrics.no_answer_count).toBe(6);
  });

  it('should track session state correctly', () => {
    engine.startSession('player123');

    vi.advanceTimersByTime(5000); // In scenario 1 window

    const state = engine.getSessionState();

    expect(state).not.toBeNull();
    expect(state?.phase).toBe('SCENARIO_ACTIVE');
    expect(state?.currentScenario).toBe(1);
    expect(state?.elapsedMs).toBe(5000);
  });

  it('should return current scenario to display', () => {
    engine.startSession('player123');

    vi.advanceTimersByTime(15000); // In scenario 2 window

    const scenario = engine.getCurrentScenario();

    expect(scenario).not.toBeNull();
    expect(scenario?.family_pair?.family_a).toBe('SAFETY');
    expect(scenario?.family_pair?.family_b).toBe('CONNECTION');
  });
});

describe('State Detection Rules', () => {
  let processor: DecisionProcessor;

  beforeEach(() => {
    processor = new DecisionProcessor();
  });

  // From design spec table:
  // | Condition                      | State   |
  // |--------------------------------|---------|
  // | Fast + Consistent + Complete   | Shadow  |
  // | Fast + Inconsistent + Complete | Shadow  |
  // | Slow + Consistent + Complete   | Higher  |
  // | Slow + Inconsistent + Complete | Higher  |
  // | Any + Any + Incomplete         | Shadow  |

  it('Fast + Consistent + Complete = SHADOW', () => {
    const metrics: ScanMetrics = {
      average_response_time_ms: 2000,
      no_answer_count: 0,
      pattern_consistency: 0.9,
    };
    expect(processor.detectState(metrics)).toBe('SHADOW');
  });

  it('Fast + Inconsistent + Complete = SHADOW', () => {
    const metrics: ScanMetrics = {
      average_response_time_ms: 2000,
      no_answer_count: 0,
      pattern_consistency: 0.5,
    };
    expect(processor.detectState(metrics)).toBe('SHADOW');
  });

  it('Slow + Consistent + Complete = HIGHER', () => {
    const metrics: ScanMetrics = {
      average_response_time_ms: 4000,
      no_answer_count: 0,
      pattern_consistency: 0.9,
    };
    expect(processor.detectState(metrics)).toBe('HIGHER');
  });

  it('Slow + Inconsistent + Complete = HIGHER', () => {
    const metrics: ScanMetrics = {
      average_response_time_ms: 4000,
      no_answer_count: 0,
      pattern_consistency: 0.5,
    };
    expect(processor.detectState(metrics)).toBe('HIGHER');
  });

  it('Any + Any + Incomplete = SHADOW', () => {
    const metrics: ScanMetrics = {
      average_response_time_ms: 4000,
      no_answer_count: 2,
      pattern_consistency: 0.9,
    };
    expect(processor.detectState(metrics)).toBe('SHADOW');
  });
});
