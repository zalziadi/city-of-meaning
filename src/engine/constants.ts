/**
 * City of Meaning - Constants
 * Family mappings, meta groups, and timing configuration
 */

import type { Family, MetaGroup, TimingConfig, FamilyPair, ScenarioWindow } from '../types';

// ============================================================================
// META GROUP TO FAMILY MAPPINGS
// ============================================================================

export const META_GROUP_FAMILIES: Record<MetaGroup, Family[]> = {
  SURVIVAL: ['CONTROL', 'SAFETY', 'AUTONOMY'],
  IDENTITY: ['RECOGNITION', 'COMPETENCE', 'BELONGING'],
  RELATIONAL: ['CONNECTION', 'JUSTICE', 'IMPACT'],
  EXISTENTIAL: ['MEANING', 'TRUTH', 'CERTAINTY'],
};

export const FAMILY_TO_META_GROUP: Record<Family, MetaGroup> = {
  CONTROL: 'SURVIVAL',
  SAFETY: 'SURVIVAL',
  AUTONOMY: 'SURVIVAL',
  RECOGNITION: 'IDENTITY',
  COMPETENCE: 'IDENTITY',
  BELONGING: 'IDENTITY',
  CONNECTION: 'RELATIONAL',
  JUSTICE: 'RELATIONAL',
  IMPACT: 'RELATIONAL',
  MEANING: 'EXISTENTIAL',
  TRUTH: 'EXISTENTIAL',
  CERTAINTY: 'EXISTENTIAL',
};

export const ALL_FAMILIES: Family[] = [
  'CONTROL',
  'CERTAINTY',
  'SAFETY',
  'AUTONOMY',
  'RECOGNITION',
  'COMPETENCE',
  'BELONGING',
  'CONNECTION',
  'JUSTICE',
  'IMPACT',
  'TRUTH',
  'MEANING',
];

// ============================================================================
// STANDARD FAMILY PAIRS (from design spec)
// Each scan presents 6 scenarios, one for each pair
// ============================================================================

export const STANDARD_FAMILY_PAIRS: FamilyPair[] = [
  { family_a: 'CONTROL', family_b: 'AUTONOMY' },      // Scenario 1
  { family_a: 'SAFETY', family_b: 'CONNECTION' },     // Scenario 2
  { family_a: 'RECOGNITION', family_b: 'TRUTH' },     // Scenario 3
  { family_a: 'COMPETENCE', family_b: 'BELONGING' },  // Scenario 4
  { family_a: 'JUSTICE', family_b: 'IMPACT' },        // Scenario 5
  { family_a: 'MEANING', family_b: 'CERTAINTY' },     // Scenario 6
];

// ============================================================================
// TIMING CONFIGURATION (in milliseconds)
// ============================================================================

export const TIMING_CONFIG: TimingConfig = {
  entry_tone_ms: 3000,        // [0-3s] Entry tone
  scenario_duration_ms: 7000, // 7 seconds per decision window
  transition_tone_ms: 2000,   // 2 seconds between scenarios
  exit_tone_ms: 5000,         // [55-60s] Exit tone + calculation
  total_duration_ms: 60000,   // Exactly 60 seconds
  network_grace_ms: 500,      // Grace period for network latency
};

// ============================================================================
// SCENARIO WINDOWS (calculated from timing spec)
// ============================================================================

export const SCENARIO_WINDOWS: ScenarioWindow[] = [
  { scenario_number: 1, start_ms: 3000, end_ms: 10000 },   // [3-10s]
  { scenario_number: 2, start_ms: 12000, end_ms: 19000 },  // [12-19s]
  { scenario_number: 3, start_ms: 21000, end_ms: 28000 },  // [21-28s]
  { scenario_number: 4, start_ms: 30000, end_ms: 37000 },  // [30-37s]
  { scenario_number: 5, start_ms: 39000, end_ms: 46000 },  // [39-46s]
  { scenario_number: 6, start_ms: 48000, end_ms: 55000 },  // [48-55s]
];

// ============================================================================
// SCAN COOLDOWN
// ============================================================================

export const SCAN_COOLDOWN_MS = 24 * 60 * 60 * 1000; // 24 hours
export const SCENARIO_ROTATION_DAYS = 30; // Don't repeat scenarios within 30 days
export const MIN_SCENARIOS_PER_PAIR = 20; // Minimum scenarios per family pair

// ============================================================================
// STATE DETECTION THRESHOLDS
// ============================================================================

export const STATE_DETECTION = {
  // Response time threshold for fast/slow distinction
  FAST_RESPONSE_THRESHOLD_MS: 2500,

  // Minimum consistency for "consistent" classification
  CONSISTENCY_THRESHOLD: 0.80,

  // Maximum response time (anything above defaults to Option A)
  MAX_RESPONSE_TIME_MS: 7500,

  // Response time for defaulted answers (timeout)
  DEFAULT_RESPONSE_TIME_MS: 7000,
};

// ============================================================================
// FAMILY NAMES (Arabic / English)
// ============================================================================

export const FAMILY_NAMES: Record<Family, { ar: string; en: string }> = {
  CONTROL: { ar: 'السيطرة', en: 'Control' },
  CERTAINTY: { ar: 'اليقين', en: 'Certainty' },
  SAFETY: { ar: 'الأمان', en: 'Safety' },
  AUTONOMY: { ar: 'الاستقلال', en: 'Autonomy' },
  RECOGNITION: { ar: 'الاعتراف', en: 'Recognition' },
  COMPETENCE: { ar: 'الكفاءة', en: 'Competence' },
  BELONGING: { ar: 'الانتماء', en: 'Belonging' },
  CONNECTION: { ar: 'الاتصال', en: 'Connection' },
  JUSTICE: { ar: 'العدل', en: 'Justice' },
  IMPACT: { ar: 'التأثير', en: 'Impact' },
  TRUTH: { ar: 'الحقيقة', en: 'Truth' },
  MEANING: { ar: 'المعنى', en: 'Meaning' },
};

export const META_GROUP_NAMES: Record<MetaGroup, { ar: string; en: string }> = {
  SURVIVAL: { ar: 'البقاء', en: 'Survival' },
  IDENTITY: { ar: 'الهوية', en: 'Identity' },
  RELATIONAL: { ar: 'العلاقات', en: 'Relational' },
  EXISTENTIAL: { ar: 'الوجود', en: 'Existential' },
};
