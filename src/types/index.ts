/**
 * City of Meaning - Type Definitions
 * Based on JSON schemas in /schemas/
 */

// ============================================================================
// FAMILY & META GROUP ENUMS
// ============================================================================

export type Family =
  | 'CONTROL'
  | 'CERTAINTY'
  | 'SAFETY'
  | 'AUTONOMY'
  | 'RECOGNITION'
  | 'COMPETENCE'
  | 'BELONGING'
  | 'CONNECTION'
  | 'JUSTICE'
  | 'IMPACT'
  | 'TRUTH'
  | 'MEANING';

export type MetaGroup = 'SURVIVAL' | 'IDENTITY' | 'RELATIONAL' | 'EXISTENTIAL';

export type State = 'SHADOW' | 'HIGHER';

export type Choice = 'A' | 'B' | null;

// ============================================================================
// SCENARIO TYPES
// ============================================================================

export interface FamilyPair {
  family_a: Family;
  family_b: Family;
}

export interface ScenarioContent {
  ar: {
    situation: string;
    option_a: string;
    option_b: string;
  };
  en?: {
    situation: string;
    option_a: string;
    option_b: string;
  };
}

export interface ScenarioScoring {
  option_a: Partial<Record<Family, number>>;
  option_b: Partial<Record<Family, number>>;
}

export interface ScenarioMetadata {
  created_at: string;
  created_by?: string;
  reviewed: boolean;
  reviewed_at?: string;
  active: boolean;
  regions?: string[];
}

export interface Scenario {
  scenario_id: string;
  type: 'individual_scan' | 'group_dilemma';
  family_pair?: FamilyPair;
  content: ScenarioContent;
  scoring: ScenarioScoring;
  metadata: ScenarioMetadata;
}

// ============================================================================
// PLAYER TYPES
// ============================================================================

export interface PlayerCooldowns {
  last_scan_at: string | null;
  last_confrontation_at: string | null;
  confrontations_today: number;
  confrontations_today_date?: string;
}

export interface PlayerConsent {
  initial_consent_at: string;
  last_consent_at?: string;
  consent_version: string;
}

export interface PlayerStats {
  total_scans: number;
  total_confrontations: number;
  total_exposures: number;
}

export interface Player {
  player_id: string;
  created_at: string;
  last_activity_at: string;
  language: 'ar' | 'en' | 'es' | 'fr' | 'id' | 'tr' | 'ur';
  region?: string;
  current_meta_group: MetaGroup | null;
  meta_group_assigned_at?: string;
  cooldowns: PlayerCooldowns;
  consent: PlayerConsent;
  stats: PlayerStats;
  deletion_requested_at?: string | null;
}

// ============================================================================
// SCAN SESSION TYPES
// ============================================================================

export interface Decision {
  scenario_number: number;
  scenario_id: string;
  choice: Choice;
  response_time_ms: number;
}

export interface ScanMetrics {
  average_response_time_ms: number;
  no_answer_count: number;
  pattern_consistency: number;
}

export interface ScanResultData {
  primary_family: Family;
  secondary_family: Family;
  shadow_rejection?: Family;
  meta_group: MetaGroup;
  state: State;
  family_weights: Record<Family, number>;
  metrics: ScanMetrics;
}

export interface ScanResult {
  scan_id: string;
  player_id: string;
  timestamp: string;
  duration_ms: number;
  decisions: Decision[];
  result: ScanResultData;
}

// ============================================================================
// SCAN ENGINE TYPES
// ============================================================================

export interface ScanSession {
  session_id: string;
  player_id: string;
  scenarios: Scenario[];
  start_time: number;
  decisions: Decision[];
  current_scenario_index: number;
  phase: ScanPhase;
}

export type ScanPhase =
  | 'NOT_STARTED'
  | 'ENTRY_TONE'
  | 'SCENARIO_ACTIVE'
  | 'TRANSITION'
  | 'EXIT_TONE'
  | 'CALCULATING'
  | 'COMPLETED';

export interface TimingConfig {
  entry_tone_ms: number;
  scenario_duration_ms: number;
  transition_tone_ms: number;
  exit_tone_ms: number;
  total_duration_ms: number;
  network_grace_ms: number;
}

export interface ScenarioWindow {
  scenario_number: number;
  start_ms: number;
  end_ms: number;
}

// ============================================================================
// SCAN HISTORY (for scenario selection)
// ============================================================================

export interface ScanHistoryEntry {
  scan_id: string;
  timestamp: string;
  scenario_ids: string[];
  family_pairs: FamilyPair[];
}

export interface PlayerScanHistory {
  player_id: string;
  scans: ScanHistoryEntry[];
}
