/**
 * Family domain model
 * Represents one of the 12 awareness families - fundamental modes of perception
 */

import { FamilyId, MetaGroupId, FAMILY_TO_META_GROUP } from './enums.js';
import { BilingualText } from './localization.js';

/**
 * An Awareness Family - a fundamental mode of perception
 *
 * Each family represents a lens through which awareness processes reality.
 * Every human operates through all 12 families but gravitates toward 1-3
 * dominant modes under pressure.
 */
export interface Family {
  /** Unique family identifier */
  readonly id: FamilyId;

  /** Family name in Arabic and English */
  readonly name: BilingualText;

  /** The meta group this family belongs to */
  readonly metaGroup: MetaGroupId;

  /**
   * Core orientation - the binary tension this family operates within
   * e.g., "Order vs. Chaos" for Control
   */
  readonly coreOrientation: BilingualText;

  /**
   * Core awareness gift - the higher capacity when awareness is clear
   * e.g., "Capacity to structure reality, create systems, maintain coherence"
   */
  readonly coreAwarenessGift: BilingualText;

  /**
   * Poisoned shadow - the distorted form when awareness is contracted
   * e.g., "Rigidity, micromanagement, inability to tolerate uncertainty"
   */
  readonly poisonedShadow: BilingualText;

  /**
   * Decision bias - how choices are skewed under this mode
   * e.g., "Chooses predictability over growth; avoids anything uncontrollable"
   */
  readonly decisionBias: BilingualText;

  /**
   * Repetition pattern - the loop that cycles when unconscious
   * Describes the cyclical pattern that recurs when this family is dominant
   */
  readonly repetitionPattern: BilingualText;
}

/**
 * Create a Family instance with all required properties
 */
export function createFamily(props: {
  id: FamilyId;
  name: BilingualText;
  coreOrientation: BilingualText;
  coreAwarenessGift: BilingualText;
  poisonedShadow: BilingualText;
  decisionBias: BilingualText;
  repetitionPattern: BilingualText;
}): Family {
  return {
    id: props.id,
    name: props.name,
    metaGroup: FAMILY_TO_META_GROUP[props.id],
    coreOrientation: props.coreOrientation,
    coreAwarenessGift: props.coreAwarenessGift,
    poisonedShadow: props.poisonedShadow,
    decisionBias: props.decisionBias,
    repetitionPattern: props.repetitionPattern,
  };
}

/**
 * Get the meta group for a family
 */
export function getFamilyMetaGroup(familyId: FamilyId): MetaGroupId {
  return FAMILY_TO_META_GROUP[familyId];
}

/**
 * Check if two families belong to the same meta group
 */
export function areFamiliesInSameMetaGroup(family1: FamilyId, family2: FamilyId): boolean {
  return FAMILY_TO_META_GROUP[family1] === FAMILY_TO_META_GROUP[family2];
}

/**
 * Family weights map - scores for each family
 */
export type FamilyWeights = Record<FamilyId, number>;

/**
 * Create an empty family weights map with all families set to 0
 */
export function createEmptyFamilyWeights(): FamilyWeights {
  return {
    [FamilyId.CONTROL]: 0,
    [FamilyId.CERTAINTY]: 0,
    [FamilyId.SAFETY]: 0,
    [FamilyId.AUTONOMY]: 0,
    [FamilyId.RECOGNITION]: 0,
    [FamilyId.COMPETENCE]: 0,
    [FamilyId.BELONGING]: 0,
    [FamilyId.CONNECTION]: 0,
    [FamilyId.JUSTICE]: 0,
    [FamilyId.IMPACT]: 0,
    [FamilyId.TRUTH]: 0,
    [FamilyId.MEANING]: 0,
  };
}

/**
 * Get the family with the highest weight (primary family)
 */
export function getPrimaryFamily(weights: FamilyWeights): FamilyId {
  let maxFamily: FamilyId = FamilyId.CONTROL;
  let maxWeight = weights[FamilyId.CONTROL];

  for (const [family, weight] of Object.entries(weights) as [FamilyId, number][]) {
    if (weight > maxWeight) {
      maxWeight = weight;
      maxFamily = family;
    }
  }

  return maxFamily;
}

/**
 * Get the family with the second highest weight (secondary family)
 */
export function getSecondaryFamily(weights: FamilyWeights): FamilyId {
  const primary = getPrimaryFamily(weights);
  let secondaryFamily: FamilyId = FamilyId.CONTROL;
  let secondaryWeight = -Infinity;

  for (const [family, weight] of Object.entries(weights) as [FamilyId, number][]) {
    if (family !== primary && weight > secondaryWeight) {
      secondaryWeight = weight;
      secondaryFamily = family;
    }
  }

  return secondaryFamily;
}

/**
 * Get the family with the lowest weight (shadow rejection)
 */
export function getShadowRejection(weights: FamilyWeights): FamilyId {
  let minFamily: FamilyId = FamilyId.CONTROL;
  let minWeight = weights[FamilyId.CONTROL];

  for (const [family, weight] of Object.entries(weights) as [FamilyId, number][]) {
    if (weight < minWeight) {
      minWeight = weight;
      minFamily = family;
    }
  }

  return minFamily;
}

/**
 * Determine the suggested meta group based on primary and secondary families
 */
export function getSuggestedMetaGroup(
  primaryFamily: FamilyId,
  secondaryFamily: FamilyId
): MetaGroupId {
  const primaryGroup = FAMILY_TO_META_GROUP[primaryFamily];
  const secondaryGroup = FAMILY_TO_META_GROUP[secondaryFamily];

  // If both families are in the same group, that's the clear choice
  if (primaryGroup === secondaryGroup) {
    return primaryGroup;
  }

  // Otherwise, prefer the primary family's group
  return primaryGroup;
}
