/**
 * Core enums for City of Meaning domain models
 */

/**
 * The 12 Awareness Families - fundamental modes of perception
 * Each family represents a lens through which awareness processes reality
 */
export enum FamilyId {
  CONTROL = 'CONTROL',
  CERTAINTY = 'CERTAINTY',
  SAFETY = 'SAFETY',
  AUTONOMY = 'AUTONOMY',
  RECOGNITION = 'RECOGNITION',
  COMPETENCE = 'COMPETENCE',
  BELONGING = 'BELONGING',
  CONNECTION = 'CONNECTION',
  JUSTICE = 'JUSTICE',
  IMPACT = 'IMPACT',
  TRUTH = 'TRUTH',
  MEANING = 'MEANING',
}

/**
 * The 4 Meta Groups - clusters of awareness families with shared core questions
 */
export enum MetaGroupId {
  /** Control, Safety, Autonomy - "Am I safe? Am I in control?" */
  SURVIVAL = 'SURVIVAL',
  /** Recognition, Competence, Belonging - "Am I enough? Do I matter?" */
  IDENTITY = 'IDENTITY',
  /** Connection, Justice, Impact - "Am I connected? Am I fair? Do I make a difference?" */
  RELATIONAL = 'RELATIONAL',
  /** Meaning, Truth, Certainty - "Is this real? Does this matter? Do I know?" */
  EXISTENTIAL = 'EXISTENTIAL',
}

/**
 * Mapping of families to their meta groups
 */
export const FAMILY_TO_META_GROUP: Record<FamilyId, MetaGroupId> = {
  [FamilyId.CONTROL]: MetaGroupId.SURVIVAL,
  [FamilyId.SAFETY]: MetaGroupId.SURVIVAL,
  [FamilyId.AUTONOMY]: MetaGroupId.SURVIVAL,
  [FamilyId.RECOGNITION]: MetaGroupId.IDENTITY,
  [FamilyId.COMPETENCE]: MetaGroupId.IDENTITY,
  [FamilyId.BELONGING]: MetaGroupId.IDENTITY,
  [FamilyId.CONNECTION]: MetaGroupId.RELATIONAL,
  [FamilyId.JUSTICE]: MetaGroupId.RELATIONAL,
  [FamilyId.IMPACT]: MetaGroupId.RELATIONAL,
  [FamilyId.MEANING]: MetaGroupId.EXISTENTIAL,
  [FamilyId.TRUTH]: MetaGroupId.EXISTENTIAL,
  [FamilyId.CERTAINTY]: MetaGroupId.EXISTENTIAL,
};

/**
 * Mapping of meta groups to their constituent families
 */
export const META_GROUP_FAMILIES: Record<MetaGroupId, [FamilyId, FamilyId, FamilyId]> = {
  [MetaGroupId.SURVIVAL]: [FamilyId.CONTROL, FamilyId.SAFETY, FamilyId.AUTONOMY],
  [MetaGroupId.IDENTITY]: [FamilyId.RECOGNITION, FamilyId.COMPETENCE, FamilyId.BELONGING],
  [MetaGroupId.RELATIONAL]: [FamilyId.CONNECTION, FamilyId.JUSTICE, FamilyId.IMPACT],
  [MetaGroupId.EXISTENTIAL]: [FamilyId.MEANING, FamilyId.TRUTH, FamilyId.CERTAINTY],
};

/**
 * Supported languages in the system
 * Arabic is the primary language; others are translations
 */
export enum Language {
  /** Arabic - Primary language (العربية) */
  AR = 'ar',
  /** English */
  EN = 'en',
  /** Spanish */
  ES = 'es',
  /** French */
  FR = 'fr',
  /** Indonesian */
  ID = 'id',
  /** Turkish */
  TR = 'tr',
  /** Urdu */
  UR = 'ur',
}

/**
 * Scenario types in the system
 */
export enum ScenarioType {
  /** 60-second individual scan scenario */
  INDIVIDUAL_SCAN = 'individual_scan',
  /** 64-second group confrontation dilemma */
  GROUP_DILEMMA = 'group_dilemma',
}

/**
 * Player choice options for scenarios
 */
export enum Choice {
  A = 'A',
  B = 'B',
}

/**
 * Individual scan awareness state
 * Determined by response timing and pattern consistency
 */
export enum ScanState {
  /** Pattern manifested through contracted/defensive awareness */
  SHADOW = 'SHADOW',
  /** Pattern manifested through expanded/clear awareness */
  HIGHER = 'HIGHER',
}

/**
 * Group confrontation awareness state
 * Determined by collective deliberation dynamics
 */
export enum ConfrontationState {
  /** High oscillation, fast convergence, low holdout - reactive pattern */
  TRIGGERED = 'TRIGGERED',
  /** Low oscillation, slow convergence, high holdout - defended pattern */
  RESISTANT = 'RESISTANT',
  /** Moderate oscillation, moderate convergence - balanced pattern */
  INTEGRATED = 'INTEGRATED',
  /** Low oscillation, slow convergence, low holdout - clear pattern */
  AWARE = 'AWARE',
}

/**
 * Group index in confrontation (0 or 1)
 */
export type GroupIndex = 0 | 1;

/**
 * Scenario number in a scan (1-6)
 */
export type ScenarioNumber = 1 | 2 | 3 | 4 | 5 | 6;

/**
 * Family weight values for scoring (-2 to +2)
 */
export type FamilyWeight = -2 | -1 | 0 | 1 | 2;

/**
 * All family IDs as an array for iteration
 */
export const ALL_FAMILY_IDS: readonly FamilyId[] = Object.values(FamilyId);

/**
 * All meta group IDs as an array for iteration
 */
export const ALL_META_GROUP_IDS: readonly MetaGroupId[] = Object.values(MetaGroupId);

/**
 * All supported languages as an array for iteration
 */
export const ALL_LANGUAGES: readonly Language[] = Object.values(Language);
