/**
 * Meta Group domain model
 * Represents one of the 4 meta groups - clusters of awareness families
 */

import { FamilyId, MetaGroupId, META_GROUP_FAMILIES } from './enums.js';
import { BilingualText } from './localization.js';

/**
 * A Meta Group - a cluster of 3 awareness families with shared core questions
 *
 * Meta Groups define the collective awareness patterns that emerge when
 * individuals with related family dominances come together.
 */
export interface MetaGroup {
  /** Unique meta group identifier */
  readonly id: MetaGroupId;

  /** Meta group name in Arabic and English */
  readonly name: BilingualText;

  /** The 3 families that comprise this meta group */
  readonly families: readonly [FamilyId, FamilyId, FamilyId];

  /**
   * Core question - the fundamental question this meta group seeks to answer
   * e.g., "Am I safe? Am I in control?" for SURVIVAL
   */
  readonly coreQuestion: BilingualText;
}

/**
 * Create a MetaGroup instance with all required properties
 */
export function createMetaGroup(props: {
  id: MetaGroupId;
  name: BilingualText;
  coreQuestion: BilingualText;
}): MetaGroup {
  return {
    id: props.id,
    name: props.name,
    families: META_GROUP_FAMILIES[props.id],
    coreQuestion: props.coreQuestion,
  };
}

/**
 * Get the families belonging to a meta group
 */
export function getMetaGroupFamilies(metaGroupId: MetaGroupId): readonly [FamilyId, FamilyId, FamilyId] {
  return META_GROUP_FAMILIES[metaGroupId];
}

/**
 * Check if a family belongs to a specific meta group
 */
export function isFamilyInMetaGroup(familyId: FamilyId, metaGroupId: MetaGroupId): boolean {
  return META_GROUP_FAMILIES[metaGroupId].includes(familyId);
}

/**
 * Get the opposing meta groups for group confrontations
 * Returns pairs of meta groups that create meaningful confrontation dynamics
 */
export function getOpposingMetaGroups(metaGroupId: MetaGroupId): MetaGroupId[] {
  // All other groups are potential opposition
  return Object.values(MetaGroupId).filter(id => id !== metaGroupId);
}

/**
 * Calculate alignment score between meta groups (for confrontation matching)
 * Lower scores indicate more productive confrontation dynamics
 */
export function getMetaGroupTensionScore(group1: MetaGroupId, group2: MetaGroupId): number {
  if (group1 === group2) {
    return 0; // No tension with self
  }

  // Define tension relationships based on philosophical oppositions
  const highTensionPairs: Array<[MetaGroupId, MetaGroupId]> = [
    [MetaGroupId.SURVIVAL, MetaGroupId.EXISTENTIAL],   // Safety vs. Meaning
    [MetaGroupId.IDENTITY, MetaGroupId.RELATIONAL],    // Self vs. Other
  ];

  for (const [a, b] of highTensionPairs) {
    if ((group1 === a && group2 === b) || (group1 === b && group2 === a)) {
      return 3; // High tension
    }
  }

  return 2; // Moderate tension for all other pairings
}

/**
 * Pair configuration for group confrontation
 */
export interface MetaGroupPair {
  /** First meta group */
  groupA: MetaGroupId;
  /** Second meta group */
  groupB: MetaGroupId;
}

/**
 * Create a meta group pair for confrontation
 */
export function createMetaGroupPair(groupA: MetaGroupId, groupB: MetaGroupId): MetaGroupPair {
  if (groupA === groupB) {
    throw new Error('Meta group pair must consist of two different groups');
  }
  return { groupA, groupB };
}

/**
 * All possible meta group pairs for confrontations (6 combinations)
 */
export const ALL_META_GROUP_PAIRS: readonly MetaGroupPair[] = [
  { groupA: MetaGroupId.SURVIVAL, groupB: MetaGroupId.IDENTITY },
  { groupA: MetaGroupId.SURVIVAL, groupB: MetaGroupId.RELATIONAL },
  { groupA: MetaGroupId.SURVIVAL, groupB: MetaGroupId.EXISTENTIAL },
  { groupA: MetaGroupId.IDENTITY, groupB: MetaGroupId.RELATIONAL },
  { groupA: MetaGroupId.IDENTITY, groupB: MetaGroupId.EXISTENTIAL },
  { groupA: MetaGroupId.RELATIONAL, groupB: MetaGroupId.EXISTENTIAL },
];
