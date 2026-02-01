/**
 * Meta Group definitions data
 * Contains the complete definition of all 4 meta groups
 */

import { MetaGroupId } from '../enums.js';
import { MetaGroup, createMetaGroup } from '../meta-group.js';

/**
 * All 4 meta groups with complete definitions
 */
export const META_GROUPS: Record<MetaGroupId, MetaGroup> = {
  [MetaGroupId.SURVIVAL]: createMetaGroup({
    id: MetaGroupId.SURVIVAL,
    name: {
      ar: 'البقاء',
      en: 'Survival',
    },
    coreQuestion: {
      ar: 'هل أنا آمن؟ هل أنا مسيطر؟',
      en: 'Am I safe? Am I in control?',
    },
  }),

  [MetaGroupId.IDENTITY]: createMetaGroup({
    id: MetaGroupId.IDENTITY,
    name: {
      ar: 'الهوية',
      en: 'Identity',
    },
    coreQuestion: {
      ar: 'هل أنا كافٍ؟ هل أنا مهم؟',
      en: 'Am I enough? Do I matter?',
    },
  }),

  [MetaGroupId.RELATIONAL]: createMetaGroup({
    id: MetaGroupId.RELATIONAL,
    name: {
      ar: 'العلائقية',
      en: 'Relational',
    },
    coreQuestion: {
      ar: 'هل أنا متصل؟ هل أنا عادل؟ هل أحدث فرقًا؟',
      en: 'Am I connected? Am I fair? Do I make a difference?',
    },
  }),

  [MetaGroupId.EXISTENTIAL]: createMetaGroup({
    id: MetaGroupId.EXISTENTIAL,
    name: {
      ar: 'الوجودية',
      en: 'Existential',
    },
    coreQuestion: {
      ar: 'هل هذا حقيقي؟ هل هذا مهم؟ هل أعرف؟',
      en: 'Is this real? Does this matter? Do I know?',
    },
  }),
};

/**
 * Get a meta group by ID
 */
export function getMetaGroup(id: MetaGroupId): MetaGroup {
  return META_GROUPS[id];
}

/**
 * Get all meta groups as an array
 */
export function getAllMetaGroups(): MetaGroup[] {
  return Object.values(META_GROUPS);
}
