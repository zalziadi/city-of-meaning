/**
 * Domain model exports
 * Core domain types, interfaces, and functions for City of Meaning
 */

// Enums and constants
export {
  FamilyId,
  MetaGroupId,
  Language,
  ScenarioType,
  Choice,
  ScanState,
  ConfrontationState,
  FAMILY_TO_META_GROUP,
  META_GROUP_FAMILIES,
  ALL_FAMILY_IDS,
  ALL_META_GROUP_IDS,
  ALL_LANGUAGES,
} from './enums.js';
export type { GroupIndex, ScenarioNumber, FamilyWeight } from './enums.js';

// Localization types
export {
  getText,
  getScenarioContent,
  createBilingualText,
  hasEnglish,
  hasLanguage,
} from './localization.js';
export type {
  BilingualText,
  LocalizedText,
  ScenarioContent,
  BilingualScenarioContent,
  LocalizedScenarioContent,
} from './localization.js';

// Family domain model
export {
  createFamily,
  getFamilyMetaGroup,
  areFamiliesInSameMetaGroup,
  createEmptyFamilyWeights,
  getPrimaryFamily,
  getSecondaryFamily,
  getShadowRejection,
  getSuggestedMetaGroup,
} from './family.js';
export type { Family, FamilyWeights } from './family.js';

// Meta Group domain model
export {
  createMetaGroup,
  getMetaGroupFamilies,
  isFamilyInMetaGroup,
  getOpposingMetaGroups,
  getMetaGroupTensionScore,
  createMetaGroupPair,
  ALL_META_GROUP_PAIRS,
} from './meta-group.js';
export type { MetaGroup, MetaGroupPair } from './meta-group.js';

// Player domain model
export {
  createPlayer,
  canPerformScan,
  getScanCooldownRemaining,
  canPerformConfrontation,
  getConfrontationCooldownRemaining,
  getConfrontationsRemainingToday,
  recordScanCompletion,
  recordConfrontationCompletion,
  requestDeletion,
  isPendingDeletion,
  isValidPlayerId,
  SCAN_COOLDOWN_MS,
  CONFRONTATION_COOLDOWN_MS,
  MAX_CONFRONTATIONS_PER_DAY,
} from './player.js';
export type {
  Player,
  PlayerCooldowns,
  PlayerConsent,
  PlayerStats,
} from './player.js';

// Scenario domain model
export {
  isValidScenarioId,
  generateScenarioId,
  createIndividualScanScenario,
  createGroupDilemmaScenario,
  markScenarioReviewed,
  activateScenario,
  deactivateScenario,
  isScenarioUsable,
  isScenarioForRegion,
  isIndividualScanScenario,
  isGroupDilemmaScenario,
  validateScenarioContentLengths,
  MAX_SITUATION_LENGTH,
  MAX_OPTION_LENGTH,
} from './scenario.js';
export type {
  Scenario,
  FamilyPair,
  GroupPair,
  OptionScoring,
  ScenarioScoring,
  ScenarioMetadata,
} from './scenario.js';

// Scan Result domain model
export {
  calculateFamilyWeights,
  calculateScanMetrics,
  determineScanState,
  createScanResult,
  createScanDecision,
  validateScanDecisions,
  isInShadowState,
  isInHigherState,
  SCAN_DURATION_MS,
  SCENARIOS_PER_SCAN,
  MAX_RESPONSE_TIME_MS,
  QUICK_RESPONSE_THRESHOLD_MS,
  SLOW_RESPONSE_THRESHOLD_MS,
} from './scan-result.js';
export type {
  ScanResult,
  ScanDecision,
  ScanMetrics,
  ScanResultData,
} from './scan-result.js';

// Confrontation Result domain model
export {
  calculateGroupMetrics,
  determineConfrontationState,
  createConfrontationGroup,
  createPlayerRecord,
  createConfrontationResult,
  groupsReachedConsensus,
  getWinningPosition,
  getTotalParticipants,
  getDissenters,
  getHighOscillators,
  CONFRONTATION_DURATION_MS,
  MIN_GROUP_SIZE,
  MAX_GROUP_SIZE,
  VOTE_LOCK_TIME_MS,
  CONFRONTATION_PHASES,
} from './confrontation-result.js';
export type {
  ConfrontationResult,
  ConfrontationGroup,
  ConfrontationPlayerRecord,
  VoteDistribution,
  VoteHistoryEntry,
  GroupMetrics,
} from './confrontation-result.js';

// Pre-defined data
export {
  FAMILIES,
  getFamily,
  getAllFamilies,
  META_GROUPS,
  getMetaGroup,
  getAllMetaGroups,
} from './data/index.js';
