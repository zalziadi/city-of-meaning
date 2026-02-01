/**
 * Scenario domain model
 * Represents decision scenarios used in scans and confrontations
 */

import { FamilyId, MetaGroupId, ScenarioType, FamilyWeight } from './enums.js';
import { LocalizedScenarioContent } from './localization.js';

/**
 * Family pair configuration for individual scan scenarios
 * Defines which two families a scenario tests tension between
 */
export interface FamilyPair {
  /** First family being tested */
  familyA: FamilyId;
  /** Second family being tested */
  familyB: FamilyId;
}

/**
 * Meta group pair configuration for group dilemmas
 * Defines which two meta groups a dilemma creates tension between
 */
export interface GroupPair {
  /** First meta group */
  groupA: MetaGroupId;
  /** Second meta group */
  groupB: MetaGroupId;
}

/**
 * Scoring weights for a scenario option
 * Maps family IDs to weight changes (-2 to +2)
 */
export type OptionScoring = Partial<Record<FamilyId, FamilyWeight>>;

/**
 * Scenario scoring configuration
 * Defines how each option affects family weights
 */
export interface ScenarioScoring {
  /** Family weight changes when choosing Option A */
  optionA: OptionScoring;
  /** Family weight changes when choosing Option B */
  optionB: OptionScoring;
}

/**
 * Scenario metadata for content management
 */
export interface ScenarioMetadata {
  /** Creation timestamp (ISO-8601) */
  createdAt: string;

  /** Author/source identifier */
  createdBy?: string;

  /** Has been reviewed by cultural/psychological expert */
  reviewed: boolean;

  /** Review timestamp (ISO-8601) */
  reviewedAt?: string;

  /** Is available for use in the system */
  active: boolean;

  /** Regions where this scenario is appropriate */
  regions?: string[];
}

/**
 * A Scenario - a decision situation used in scans or confrontations
 *
 * Scenarios present binary choices that reveal awareness patterns.
 * Individual scan scenarios test family tensions.
 * Group dilemmas test meta group tensions.
 */
export interface Scenario {
  /** Unique scenario identifier (format: SCN_XXXXXXXX) */
  readonly scenarioId: string;

  /** Type of scenario */
  readonly type: ScenarioType;

  /** For individual_scan: which family pair this tests */
  readonly familyPair?: FamilyPair;

  /** For group_dilemma: which meta group pair this targets */
  readonly groupPair?: GroupPair;

  /** Localized content (situation + options) */
  readonly content: LocalizedScenarioContent;

  /** How responses map to family weights */
  readonly scoring: ScenarioScoring;

  /** Metadata for content management */
  readonly metadata: ScenarioMetadata;
}

/** Scenario ID pattern regex */
const SCENARIO_ID_PATTERN = /^SCN_[A-Z0-9]{8}$/;

/**
 * Validate scenario ID format
 */
export function isValidScenarioId(scenarioId: string): boolean {
  return SCENARIO_ID_PATTERN.test(scenarioId);
}

/**
 * Generate a new scenario ID
 */
export function generateScenarioId(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let suffix = '';
  for (let i = 0; i < 8; i++) {
    suffix += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `SCN_${suffix}`;
}

/**
 * Create an individual scan scenario
 */
export function createIndividualScanScenario(props: {
  scenarioId?: string;
  familyPair: FamilyPair;
  content: LocalizedScenarioContent;
  scoring: ScenarioScoring;
  createdBy?: string;
  regions?: string[];
}): Scenario {
  if (props.familyPair.familyA === props.familyPair.familyB) {
    throw new Error('Family pair must consist of two different families');
  }

  const metadata: ScenarioMetadata = {
    createdAt: new Date().toISOString(),
    reviewed: false,
    active: false,
  };

  if (props.createdBy !== undefined) {
    metadata.createdBy = props.createdBy;
  }
  if (props.regions !== undefined) {
    metadata.regions = props.regions;
  }

  return {
    scenarioId: props.scenarioId ?? generateScenarioId(),
    type: ScenarioType.INDIVIDUAL_SCAN,
    familyPair: props.familyPair,
    content: props.content,
    scoring: props.scoring,
    metadata,
  };
}

/**
 * Create a group dilemma scenario
 */
export function createGroupDilemmaScenario(props: {
  scenarioId?: string;
  groupPair: GroupPair;
  content: LocalizedScenarioContent;
  scoring: ScenarioScoring;
  createdBy?: string;
  regions?: string[];
}): Scenario {
  if (props.groupPair.groupA === props.groupPair.groupB) {
    throw new Error('Group pair must consist of two different meta groups');
  }

  const metadata: ScenarioMetadata = {
    createdAt: new Date().toISOString(),
    reviewed: false,
    active: false,
  };

  if (props.createdBy !== undefined) {
    metadata.createdBy = props.createdBy;
  }
  if (props.regions !== undefined) {
    metadata.regions = props.regions;
  }

  return {
    scenarioId: props.scenarioId ?? generateScenarioId(),
    type: ScenarioType.GROUP_DILEMMA,
    groupPair: props.groupPair,
    content: props.content,
    scoring: props.scoring,
    metadata,
  };
}

/**
 * Mark a scenario as reviewed
 */
export function markScenarioReviewed(scenario: Scenario): Scenario {
  return {
    ...scenario,
    metadata: {
      ...scenario.metadata,
      reviewed: true,
      reviewedAt: new Date().toISOString(),
    },
  };
}

/**
 * Activate a scenario (must be reviewed first)
 */
export function activateScenario(scenario: Scenario): Scenario {
  if (!scenario.metadata.reviewed) {
    throw new Error('Cannot activate unreviewed scenario');
  }

  return {
    ...scenario,
    metadata: {
      ...scenario.metadata,
      active: true,
    },
  };
}

/**
 * Deactivate a scenario
 */
export function deactivateScenario(scenario: Scenario): Scenario {
  return {
    ...scenario,
    metadata: {
      ...scenario.metadata,
      active: false,
    },
  };
}

/**
 * Check if a scenario is usable (active and reviewed)
 */
export function isScenarioUsable(scenario: Scenario): boolean {
  return scenario.metadata.active && scenario.metadata.reviewed;
}

/**
 * Check if a scenario is appropriate for a region
 */
export function isScenarioForRegion(scenario: Scenario, region: string): boolean {
  // If no regions specified, scenario is global
  if (!scenario.metadata.regions || scenario.metadata.regions.length === 0) {
    return true;
  }

  return scenario.metadata.regions.includes(region);
}

/**
 * Type guard for individual scan scenarios
 */
export function isIndividualScanScenario(
  scenario: Scenario
): scenario is Scenario & { familyPair: FamilyPair } {
  return scenario.type === ScenarioType.INDIVIDUAL_SCAN && scenario.familyPair !== undefined;
}

/**
 * Type guard for group dilemma scenarios
 */
export function isGroupDilemmaScenario(
  scenario: Scenario
): scenario is Scenario & { groupPair: GroupPair } {
  return scenario.type === ScenarioType.GROUP_DILEMMA && scenario.groupPair !== undefined;
}

/** Maximum situation text length */
export const MAX_SITUATION_LENGTH = 200;

/** Maximum option text length */
export const MAX_OPTION_LENGTH = 100;

/**
 * Validate scenario content lengths
 */
export function validateScenarioContentLengths(content: LocalizedScenarioContent): string[] {
  const errors: string[] = [];

  for (const [lang, langContent] of Object.entries(content)) {
    if (!langContent) continue;

    if (langContent.situation.length > MAX_SITUATION_LENGTH) {
      errors.push(`${lang}.situation exceeds ${MAX_SITUATION_LENGTH} characters`);
    }
    if (langContent.optionA.length > MAX_OPTION_LENGTH) {
      errors.push(`${lang}.optionA exceeds ${MAX_OPTION_LENGTH} characters`);
    }
    if (langContent.optionB.length > MAX_OPTION_LENGTH) {
      errors.push(`${lang}.optionB exceeds ${MAX_OPTION_LENGTH} characters`);
    }
  }

  return errors;
}
