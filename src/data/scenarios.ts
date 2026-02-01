/**
 * City of Meaning - Sample Scenarios
 * Standard scenarios from design spec (03-MEANING-PLAY-60-SECONDS.md)
 */

import type { Scenario } from '../types';

/**
 * Sample scenarios - minimum 20 per family pair in production
 * These are the standard examples from the design spec
 */
export const SAMPLE_SCENARIOS: Scenario[] = [
  // ============================================================================
  // SCENARIO 1: Control vs. Autonomy
  // ============================================================================
  {
    scenario_id: 'SCN_CTRL001A',
    type: 'individual_scan',
    family_pair: { family_a: 'CONTROL', family_b: 'AUTONOMY' },
    content: {
      ar: {
        situation: 'موقف: يُعرض عليك قيادة مشروع مهم. الفريق فوضوي لكن مبدع.',
        option_a: 'تضع قواعد صارمة من البداية',
        option_b: 'تترك الفريق يعمل بطريقته',
      },
      en: {
        situation: 'Situation: You\'re offered to lead an important project. The team is chaotic but creative.',
        option_a: 'You set strict rules from the start',
        option_b: 'You let the team work their own way',
      },
    },
    scoring: {
      option_a: { CONTROL: 2, AUTONOMY: -1 },
      option_b: { AUTONOMY: 2, CONTROL: -1 },
    },
    metadata: {
      created_at: '2026-02-01T00:00:00Z',
      created_by: 'system',
      reviewed: true,
      active: true,
      regions: ['global'],
    },
  },
  {
    scenario_id: 'SCN_CTRL002A',
    type: 'individual_scan',
    family_pair: { family_a: 'CONTROL', family_b: 'AUTONOMY' },
    content: {
      ar: {
        situation: 'موقف: طُلب منك تنظيم حدث. الآخرون لديهم أفكار مختلفة تمامًا.',
        option_a: 'تضع خطة واحدة واضحة ويلتزم الجميع',
        option_b: 'تجعل كل شخص ينفذ جزءه بطريقته',
      },
      en: {
        situation: 'Situation: You\'re asked to organize an event. Others have completely different ideas.',
        option_a: 'You create one clear plan everyone follows',
        option_b: 'You let each person execute their part their way',
      },
    },
    scoring: {
      option_a: { CONTROL: 2, AUTONOMY: -1 },
      option_b: { AUTONOMY: 2, CONTROL: -1 },
    },
    metadata: {
      created_at: '2026-02-01T00:00:00Z',
      created_by: 'system',
      reviewed: true,
      active: true,
      regions: ['global'],
    },
  },

  // ============================================================================
  // SCENARIO 2: Safety vs. Connection
  // ============================================================================
  {
    scenario_id: 'SCN_SAFE001A',
    type: 'individual_scan',
    family_pair: { family_a: 'SAFETY', family_b: 'CONNECTION' },
    content: {
      ar: {
        situation: 'موقف: شخص جديد يريد الاقتراب منك بسرعة. نواياه غير واضحة.',
        option_a: 'تحافظ على مسافة حتى تفهم أكثر',
        option_b: 'تفتح المجال وترى ما يحدث',
      },
      en: {
        situation: 'Situation: A new person wants to get close to you quickly. Their intentions are unclear.',
        option_a: 'You maintain distance until you understand more',
        option_b: 'You open up and see what happens',
      },
    },
    scoring: {
      option_a: { SAFETY: 2, CONNECTION: -1 },
      option_b: { CONNECTION: 2, SAFETY: -1 },
    },
    metadata: {
      created_at: '2026-02-01T00:00:00Z',
      created_by: 'system',
      reviewed: true,
      active: true,
      regions: ['global'],
    },
  },
  {
    scenario_id: 'SCN_SAFE002A',
    type: 'individual_scan',
    family_pair: { family_a: 'SAFETY', family_b: 'CONNECTION' },
    content: {
      ar: {
        situation: 'موقف: صديق يمر بأزمة ويحتاج دعمك. لكن التدخل قد يعرضك لمشاكل.',
        option_a: 'تقدم دعمًا محدودًا من مسافة آمنة',
        option_b: 'تنخرط بالكامل رغم المخاطر',
      },
      en: {
        situation: 'Situation: A friend is in crisis and needs your support. But getting involved might put you at risk.',
        option_a: 'You offer limited support from a safe distance',
        option_b: 'You get fully involved despite the risks',
      },
    },
    scoring: {
      option_a: { SAFETY: 2, CONNECTION: -1 },
      option_b: { CONNECTION: 2, SAFETY: -1 },
    },
    metadata: {
      created_at: '2026-02-01T00:00:00Z',
      created_by: 'system',
      reviewed: true,
      active: true,
      regions: ['global'],
    },
  },

  // ============================================================================
  // SCENARIO 3: Recognition vs. Truth
  // ============================================================================
  {
    scenario_id: 'SCN_RECG001A',
    type: 'individual_scan',
    family_pair: { family_a: 'RECOGNITION', family_b: 'TRUTH' },
    content: {
      ar: {
        situation: 'موقف: عملك ممتاز لكن منسوب لشخص آخر. تصحيح الأمر سيُحرج الجميع.',
        option_a: 'تصحح المعلومة علنًا',
        option_b: 'تتركها تمر بصمت',
      },
      en: {
        situation: 'Situation: Your excellent work is credited to someone else. Correcting it will embarrass everyone.',
        option_a: 'You correct the information publicly',
        option_b: 'You let it pass silently',
      },
    },
    scoring: {
      option_a: { TRUTH: 2, RECOGNITION: 1 },
      option_b: { RECOGNITION: -1, TRUTH: -1 },
    },
    metadata: {
      created_at: '2026-02-01T00:00:00Z',
      created_by: 'system',
      reviewed: true,
      active: true,
      regions: ['global'],
    },
  },
  {
    scenario_id: 'SCN_RECG002A',
    type: 'individual_scan',
    family_pair: { family_a: 'RECOGNITION', family_b: 'TRUTH' },
    content: {
      ar: {
        situation: 'موقف: اكتشفت خطأ في تقرير يحمل اسمك. تصحيحه يُظهر ضعفك.',
        option_a: 'تصحح الخطأ وتعترف به',
        option_b: 'تتركه وتأمل ألا يلاحظه أحد',
      },
      en: {
        situation: 'Situation: You discovered an error in a report with your name on it. Correcting it shows your weakness.',
        option_a: 'You correct the error and admit it',
        option_b: 'You leave it hoping no one notices',
      },
    },
    scoring: {
      option_a: { TRUTH: 2, RECOGNITION: -1 },
      option_b: { RECOGNITION: 1, TRUTH: -2 },
    },
    metadata: {
      created_at: '2026-02-01T00:00:00Z',
      created_by: 'system',
      reviewed: true,
      active: true,
      regions: ['global'],
    },
  },

  // ============================================================================
  // SCENARIO 4: Competence vs. Belonging
  // ============================================================================
  {
    scenario_id: 'SCN_COMP001A',
    type: 'individual_scan',
    family_pair: { family_a: 'COMPETENCE', family_b: 'BELONGING' },
    content: {
      ar: {
        situation: 'موقف: مجموعتك تتخذ قرارًا تعرف أنه خاطئ. معارضتك ستعزلك.',
        option_a: 'تعارض وتشرح الخطأ',
        option_b: 'توافق وتبقى مع المجموعة',
      },
      en: {
        situation: 'Situation: Your group is making a decision you know is wrong. Opposing will isolate you.',
        option_a: 'You oppose and explain the error',
        option_b: 'You agree and stay with the group',
      },
    },
    scoring: {
      option_a: { COMPETENCE: 2, BELONGING: -1 },
      option_b: { BELONGING: 2, COMPETENCE: -1 },
    },
    metadata: {
      created_at: '2026-02-01T00:00:00Z',
      created_by: 'system',
      reviewed: true,
      active: true,
      regions: ['global'],
    },
  },
  {
    scenario_id: 'SCN_COMP002A',
    type: 'individual_scan',
    family_pair: { family_a: 'COMPETENCE', family_b: 'BELONGING' },
    content: {
      ar: {
        situation: 'موقف: فريقك يفضل طريقة عمل قديمة. طريقتك أفضل لكنها ستجعلك مختلفًا.',
        option_a: 'تصر على الطريقة الأفضل',
        option_b: 'تتبع طريقة الفريق',
      },
      en: {
        situation: 'Situation: Your team prefers an old method. Your way is better but will make you different.',
        option_a: 'You insist on the better method',
        option_b: 'You follow the team\'s way',
      },
    },
    scoring: {
      option_a: { COMPETENCE: 2, BELONGING: -1 },
      option_b: { BELONGING: 2, COMPETENCE: -1 },
    },
    metadata: {
      created_at: '2026-02-01T00:00:00Z',
      created_by: 'system',
      reviewed: true,
      active: true,
      regions: ['global'],
    },
  },

  // ============================================================================
  // SCENARIO 5: Justice vs. Impact
  // ============================================================================
  {
    scenario_id: 'SCN_JUST001A',
    type: 'individual_scan',
    family_pair: { family_a: 'JUSTICE', family_b: 'IMPACT' },
    content: {
      ar: {
        situation: 'موقف: يمكنك تحقيق نتيجة كبيرة بتجاوز شخص يستحق الفرصة.',
        option_a: 'تنتظر وتعطي الشخص فرصته',
        option_b: 'تتقدم وتحقق النتيجة',
      },
      en: {
        situation: 'Situation: You can achieve a big result by bypassing someone who deserves the chance.',
        option_a: 'You wait and give the person their chance',
        option_b: 'You move forward and achieve the result',
      },
    },
    scoring: {
      option_a: { JUSTICE: 2, IMPACT: -1 },
      option_b: { IMPACT: 2, JUSTICE: -1 },
    },
    metadata: {
      created_at: '2026-02-01T00:00:00Z',
      created_by: 'system',
      reviewed: true,
      active: true,
      regions: ['global'],
    },
  },
  {
    scenario_id: 'SCN_JUST002A',
    type: 'individual_scan',
    family_pair: { family_a: 'JUSTICE', family_b: 'IMPACT' },
    content: {
      ar: {
        situation: 'موقف: يمكنك مساعدة عدد كبير باستثناء شخص واحد يستحق المساعدة.',
        option_a: 'تصر على تضمين الجميع حتى لو قل الأثر',
        option_b: 'تقبل الاستثناء لتحقق أثرًا أكبر',
      },
      en: {
        situation: 'Situation: You can help many people by excluding one person who deserves help.',
        option_a: 'You insist on including everyone even if the impact is smaller',
        option_b: 'You accept the exclusion to achieve greater impact',
      },
    },
    scoring: {
      option_a: { JUSTICE: 2, IMPACT: -1 },
      option_b: { IMPACT: 2, JUSTICE: -1 },
    },
    metadata: {
      created_at: '2026-02-01T00:00:00Z',
      created_by: 'system',
      reviewed: true,
      active: true,
      regions: ['global'],
    },
  },

  // ============================================================================
  // SCENARIO 6: Meaning vs. Certainty
  // ============================================================================
  {
    scenario_id: 'SCN_MEAN001A',
    type: 'individual_scan',
    family_pair: { family_a: 'MEANING', family_b: 'CERTAINTY' },
    content: {
      ar: {
        situation: 'موقف: اكتشفت أن قناعة أساسية لديك قد تكون خاطئة.',
        option_a: 'تبحث بعمق حتى لو انهار كل شيء',
        option_b: 'تحافظ على القناعة التي تعطيك اتجاهًا',
      },
      en: {
        situation: 'Situation: You discover that a core belief of yours might be wrong.',
        option_a: 'You investigate deeply even if everything collapses',
        option_b: 'You maintain the belief that gives you direction',
      },
    },
    scoring: {
      option_a: { TRUTH: 2, CERTAINTY: -1, MEANING: 1 },
      option_b: { CERTAINTY: 2, MEANING: 1, TRUTH: -1 },
    },
    metadata: {
      created_at: '2026-02-01T00:00:00Z',
      created_by: 'system',
      reviewed: true,
      active: true,
      regions: ['global'],
    },
  },
  {
    scenario_id: 'SCN_MEAN002A',
    type: 'individual_scan',
    family_pair: { family_a: 'MEANING', family_b: 'CERTAINTY' },
    content: {
      ar: {
        situation: 'موقف: عملك الحالي مستقر لكنك تشعر بفراغ. التغيير محفوف بالمجهول.',
        option_a: 'تبحث عن معنى جديد رغم عدم اليقين',
        option_b: 'تحافظ على الاستقرار المعروف',
      },
      en: {
        situation: 'Situation: Your current work is stable but you feel empty. Change is full of unknowns.',
        option_a: 'You seek new meaning despite uncertainty',
        option_b: 'You maintain the known stability',
      },
    },
    scoring: {
      option_a: { MEANING: 2, CERTAINTY: -1 },
      option_b: { CERTAINTY: 2, MEANING: -1 },
    },
    metadata: {
      created_at: '2026-02-01T00:00:00Z',
      created_by: 'system',
      reviewed: true,
      active: true,
      regions: ['global'],
    },
  },
];

/**
 * Get scenarios by family pair
 */
export function getScenariosByFamilyPair(
  scenarios: Scenario[],
  familyA: string,
  familyB: string
): Scenario[] {
  return scenarios.filter(
    (s) =>
      s.family_pair &&
      ((s.family_pair.family_a === familyA && s.family_pair.family_b === familyB) ||
        (s.family_pair.family_a === familyB && s.family_pair.family_b === familyA))
  );
}

/**
 * Get all active scenarios
 */
export function getActiveScenarios(scenarios: Scenario[]): Scenario[] {
  return scenarios.filter((s) => s.metadata.active);
}
