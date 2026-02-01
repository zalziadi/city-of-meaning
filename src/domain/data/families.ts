/**
 * Family definitions data
 * Contains the complete definition of all 12 awareness families
 */

import { FamilyId } from '../enums.js';
import { Family, createFamily } from '../family.js';

/**
 * All 12 awareness families with complete definitions
 */
export const FAMILIES: Record<FamilyId, Family> = {
  [FamilyId.CONTROL]: createFamily({
    id: FamilyId.CONTROL,
    name: {
      ar: 'عائلة السيطرة',
      en: 'Control',
    },
    coreOrientation: {
      ar: 'النظام مقابل الفوضى',
      en: 'Order vs. Chaos',
    },
    coreAwarenessGift: {
      ar: 'القدرة على هيكلة الواقع، وإنشاء الأنظمة، والحفاظ على التماسك',
      en: 'Capacity to structure reality, create systems, maintain coherence',
    },
    poisonedShadow: {
      ar: 'الجمود، والإدارة التفصيلية المفرطة، وعدم القدرة على تحمّل الغموض',
      en: 'Rigidity, micromanagement, inability to tolerate uncertainty',
    },
    decisionBias: {
      ar: 'يختار القابلية للتنبؤ على النمو؛ يتجنب كل ما لا يمكن التحكم فيه',
      en: 'Chooses predictability over growth; avoids anything uncontrollable',
    },
    repetitionPattern: {
      ar: 'يخلق النظام ← يخشى الاضطراب ← يُحكم السيطرة ← يخلق المقاومة ← تظهر الفوضى ← يخلق المزيد من النظام',
      en: 'Creates order → fears disruption → tightens control → creates resistance → chaos emerges → creates more order',
    },
  }),

  [FamilyId.CERTAINTY]: createFamily({
    id: FamilyId.CERTAINTY,
    name: {
      ar: 'عائلة اليقين',
      en: 'Certainty',
    },
    coreOrientation: {
      ar: 'المعرفة مقابل الجهل',
      en: 'Knowing vs. Unknowing',
    },
    coreAwarenessGift: {
      ar: 'القدرة على احتضان الحقيقة دون الحاجة إلى التأكيد الخارجي',
      en: 'Capacity to hold truth without needing external validation',
    },
    poisonedShadow: {
      ar: 'الدوغمائية، والانغلاق الفكري، والغطرسة العقلية',
      en: 'Dogmatism, closed-mindedness, intellectual arrogance',
    },
    decisionBias: {
      ar: 'يختار المعتقدات المألوفة على المعلومات الجديدة؛ يرفض التناقض',
      en: 'Chooses familiar beliefs over new information; dismisses contradiction',
    },
    repetitionPattern: {
      ar: 'يؤسس اعتقادًا ← يواجه تحديًا ← يدافع عن موقفه ← يتصلب ← يفقد الوصول إلى حقيقة جديدة ← يبحث عن المزيد من اليقين',
      en: 'Establishes belief → encounters challenge → defends position → hardens → loses access to new truth → seeks more certainty',
    },
  }),

  [FamilyId.SAFETY]: createFamily({
    id: FamilyId.SAFETY,
    name: {
      ar: 'عائلة الأمان',
      en: 'Safety',
    },
    coreOrientation: {
      ar: 'الأمن مقابل التهديد',
      en: 'Security vs. Threat',
    },
    coreAwarenessGift: {
      ar: 'القدرة على تقييم المخاطر الحقيقية وحماية ما يهم',
      en: 'Capacity to assess genuine risk and protect what matters',
    },
    poisonedShadow: {
      ar: 'فرط اليقظة، والبارانويا، وإسقاط الخطر على المواقف المحايدة',
      en: 'Hypervigilance, paranoia, projection of danger onto neutral situations',
    },
    decisionBias: {
      ar: 'يختار الأمان على الفرصة؛ يرى التهديد في الغموض',
      en: 'Chooses security over opportunity; sees threat in ambiguity',
    },
    repetitionPattern: {
      ar: 'يدرك التهديد ← ينكمش ← يتجنب ← يؤكد وجود التهديد ← يصغر العالم ← تظهر المزيد من التهديدات',
      en: 'Perceives threat → contracts → avoids → confirms threat exists → world becomes smaller → more threats appear',
    },
  }),

  [FamilyId.AUTONOMY]: createFamily({
    id: FamilyId.AUTONOMY,
    name: {
      ar: 'عائلة الاستقلال',
      en: 'Autonomy',
    },
    coreOrientation: {
      ar: 'الحرية مقابل التبعية',
      en: 'Freedom vs. Dependence',
    },
    coreAwarenessGift: {
      ar: 'القدرة على التوجيه الذاتي، والحكم المستقل، والسلطة الداخلية',
      en: 'Capacity for self-direction, independent judgment, inner authority',
    },
    poisonedShadow: {
      ar: 'العزلة، ورفض الدعم، والاعتماد المضاد المتنكر كقوة',
      en: 'Isolation, rejection of support, counter-dependence disguised as strength',
    },
    decisionBias: {
      ar: 'يختار الاستقلال على الاتصال؛ يرفض المساعدة باعتبارها ضعفًا',
      en: 'Chooses independence over connection; rejects help as weakness',
    },
    repetitionPattern: {
      ar: 'يؤكد الاستقلال ← يرفض الدعم ← يكافح وحده ← يُنهَك ← يقبل المساعدة مؤقتًا ← يشعر بالسيطرة ← يعيد تأكيد الاستقلال',
      en: 'Asserts independence → rejects support → struggles alone → burns out → briefly accepts help → feels controlled → reasserts independence',
    },
  }),

  [FamilyId.RECOGNITION]: createFamily({
    id: FamilyId.RECOGNITION,
    name: {
      ar: 'عائلة الاعتراف',
      en: 'Recognition',
    },
    coreOrientation: {
      ar: 'أن يُرى مقابل الخفاء',
      en: 'Being Seen vs. Invisibility',
    },
    coreAwarenessGift: {
      ar: 'القدرة على أن يكون مرئيًا بشكل أصيل، وأن يساهم بحضوره',
      en: 'Capacity to be authentically visible, to contribute presence',
    },
    poisonedShadow: {
      ar: 'الأدائية، والسعي للانتباه، والهوية المعتمدة على التأكيد الخارجي',
      en: 'Performativity, attention-seeking, identity dependent on external validation',
    },
    decisionBias: {
      ar: 'يختار الظهور على الأصالة؛ يعدّل الذات للحصول على الموافقة',
      en: 'Chooses visibility over authenticity; modifies self for approval',
    },
    repetitionPattern: {
      ar: 'يسعى للاعتراف ← يؤدي ← يتلقى الانتباه ← يشعر بالفراغ ← يؤدي أكثر ← يُنهِك نفسه ← ينهار في الخفاء ← يتوق للاعتراف مجددًا',
      en: 'Seeks recognition → performs → receives attention → feels empty → performs more → exhausts self → collapses into invisibility → craves recognition again',
    },
  }),

  [FamilyId.COMPETENCE]: createFamily({
    id: FamilyId.COMPETENCE,
    name: {
      ar: 'عائلة الكفاءة',
      en: 'Competence',
    },
    coreOrientation: {
      ar: 'القدرة مقابل العجز',
      en: 'Capability vs. Inadequacy',
    },
    coreAwarenessGift: {
      ar: 'القدرة على تطوير الإتقان، والتعلم والتنفيذ بفعالية',
      en: 'Capacity to develop mastery, to learn and execute effectively',
    },
    poisonedShadow: {
      ar: 'الكمالية، والخوف من الفشل، وربط القيمة بالأداء',
      en: 'Perfectionism, fear of failure, worth tied to performance',
    },
    decisionBias: {
      ar: 'يختار المهام التي يُضمن فيها النجاح؛ يتجنب كشف القصور',
      en: 'Chooses tasks where success is guaranteed; avoids exposure of limitation',
    },
    repetitionPattern: {
      ar: 'يطور المهارة ← يخشى العجز ← يفرط في العمل ← يحقق ← يشعر براحة مؤقتة ← يكتشف عجزًا جديدًا ← يطور المزيد من المهارات',
      en: 'Develops skill → fears inadequacy → overworks → achieves → feels temporary relief → spots new inadequacy → develops more skill',
    },
  }),

  [FamilyId.BELONGING]: createFamily({
    id: FamilyId.BELONGING,
    name: {
      ar: 'عائلة الانتماء',
      en: 'Belonging',
    },
    coreOrientation: {
      ar: 'الاندماج مقابل الاستبعاد',
      en: 'Inclusion vs. Exclusion',
    },
    coreAwarenessGift: {
      ar: 'القدرة على المشاركة في الهوية الجماعية، والمساهمة في تماسك المجموعة',
      en: 'Capacity to participate in collective identity, to contribute to group coherence',
    },
    poisonedShadow: {
      ar: 'المطابقة، وفقدان المنظور الفردي، والتفكير القبلي',
      en: 'Conformity, loss of individual perspective, tribal thinking',
    },
    decisionBias: {
      ar: 'يختار موافقة المجموعة على الحقيقة الشخصية؛ يضحي بالذات من أجل الاندماج',
      en: 'Chooses group approval over personal truth; sacrifices self for inclusion',
    },
    repetitionPattern: {
      ar: 'ينضم للمجموعة ← يتبنى معايير المجموعة ← يكبت الاختلاف ← يشعر بأنه غير مرئي ← يستاء سرًا ← يكاد يغادر ← يخشى الاستبعاد ← يمتثل أكثر',
      en: 'Joins group → adopts group norms → suppresses difference → feels unseen → secretly resents → almost leaves → fears exclusion → conforms more',
    },
  }),

  [FamilyId.CONNECTION]: createFamily({
    id: FamilyId.CONNECTION,
    name: {
      ar: 'عائلة الاتصال',
      en: 'Connection',
    },
    coreOrientation: {
      ar: 'العلاقة مقابل العزلة',
      en: 'Relation vs. Isolation',
    },
    coreAwarenessGift: {
      ar: 'القدرة على الحميمية الحقيقية، والتناغم العاطفي، والعمق العلائقي',
      en: 'Capacity for genuine intimacy, empathic attunement, relational depth',
    },
    poisonedShadow: {
      ar: 'التبعية المشتركة، وذوبان الحدود، وفقدان الذات في الآخر',
      en: 'Codependence, boundary dissolution, loss of self in other',
    },
    decisionBias: {
      ar: 'يختار الحفاظ على العلاقة على سلامة الذات؛ يتجنب الصراع للحفاظ على الرابطة',
      en: 'Chooses relationship maintenance over self-integrity; avoids conflict to preserve bond',
    },
    repetitionPattern: {
      ar: 'يخلق اتصالًا ← يخشى الفقدان ← يتكيف بشكل مفرط ← يفقد ذاته ← يشعر بالاستياء ← يخلق مسافة ← يشعر بالعزلة ← يسعى للاتصال مجددًا',
      en: 'Creates connection → fears loss → over-adapts → loses self → feels resentment → creates distance → feels isolated → seeks connection again',
    },
  }),

  [FamilyId.JUSTICE]: createFamily({
    id: FamilyId.JUSTICE,
    name: {
      ar: 'عائلة العدل',
      en: 'Justice',
    },
    coreOrientation: {
      ar: 'الإنصاف مقابل الظلم',
      en: 'Fairness vs. Unfairness',
    },
    coreAwarenessGift: {
      ar: 'القدرة على إدراك الخلل واستعادة التوازن',
      en: 'Capacity to perceive imbalance and restore equilibrium',
    },
    poisonedShadow: {
      ar: 'الغضب الصالح، والاستياء المزمن، وحفظ النقاط، والشعور بالضحية',
      en: 'Righteous anger, chronic resentment, score-keeping, victimhood',
    },
    decisionBias: {
      ar: 'يختار تصحيح الظلم المُدرَك على قبول الواقع؛ يرفض المضي قدمًا',
      en: 'Chooses to correct perceived unfairness over accepting reality; refuses to move on',
    },
    repetitionPattern: {
      ar: 'يدرك الظلم ← يشعر بالإساءة ← يطالب بالتصحيح ← التصحيح لا يكفي أبدًا ← يظل مستاءً ← يرى المزيد من الظلم',
      en: 'Perceives injustice → feels wronged → demands correction → correction never sufficient → remains resentful → sees more injustice',
    },
  }),

  [FamilyId.IMPACT]: createFamily({
    id: FamilyId.IMPACT,
    name: {
      ar: 'عائلة التأثير',
      en: 'Impact',
    },
    coreOrientation: {
      ar: 'الأثر مقابل عدم الفعالية',
      en: 'Effect vs. Ineffectiveness',
    },
    coreAwarenessGift: {
      ar: 'القدرة على إحداث تغيير ذي معنى، وتحريك الأنظمة والناس',
      en: 'Capacity to create meaningful change, to move systems and people',
    },
    poisonedShadow: {
      ar: 'التحكم من خلال التأثير، والتلاعب، والهوس بالإرث',
      en: 'Control through influence, manipulation, obsession with legacy',
    },
    decisionBias: {
      ar: 'يختار الأفعال بناءً على التأثير المرئي؛ يتجاهل المساهمات الدقيقة',
      en: 'Chooses actions based on visible impact; ignores subtle contributions',
    },
    repetitionPattern: {
      ar: 'يُحدث تأثيرًا ← يحتاج تأثيرًا أكبر ← يوسّع الجهد ← يفقد الدقة ← يخلق مقاومة ← يفرض التأثير ← يحرق الجسور ← يبدأ من جديد',
      en: 'Creates impact → needs more impact → scales effort → loses subtlety → creates resistance → forces impact → burns bridges → starts over',
    },
  }),

  [FamilyId.TRUTH]: createFamily({
    id: FamilyId.TRUTH,
    name: {
      ar: 'عائلة الحقيقة',
      en: 'Truth',
    },
    coreOrientation: {
      ar: 'الدقة مقابل التشويه',
      en: 'Accuracy vs. Distortion',
    },
    coreAwarenessGift: {
      ar: 'القدرة على إدراك الواقع دون تشويه، والصدق الفكري',
      en: 'Capacity to perceive reality without distortion, intellectual honesty',
    },
    poisonedShadow: {
      ar: 'الحقيقة القاسية كسلاح، والانفصال العاطفي المتنكر كوضوح، ورفض الواقع الذاتي',
      en: 'Harsh truth as weapon, emotional detachment disguised as clarity, dismissal of subjective reality',
    },
    decisionBias: {
      ar: 'يختار الدقة الواقعية على الحساسية العلائقية؛ يضحي بالاتصال من أجل الصواب',
      en: 'Chooses factual accuracy over relational sensitivity; sacrifices connection for correctness',
    },
    repetitionPattern: {
      ar: 'يدرك الحقيقة ← يوصلها دون اهتمام ← يخلق الأذى ← يُرفَض ← يستنتج أن الآخرين لا يتحملون الحقيقة ← يتصلب ← يدرك المزيد من الحقيقة ليوصلها',
      en: 'Perceives truth → delivers without care → creates hurt → is rejected → concludes others can\'t handle truth → hardens → perceives more truth to deliver',
    },
  }),

  [FamilyId.MEANING]: createFamily({
    id: FamilyId.MEANING,
    name: {
      ar: 'عائلة المعنى',
      en: 'Meaning',
    },
    coreOrientation: {
      ar: 'الغاية مقابل العبثية',
      en: 'Purpose vs. Absurdity',
    },
    coreAwarenessGift: {
      ar: 'القدرة على تحديد الأهمية، وربط الأفعال بغاية أكبر',
      en: 'Capacity to locate significance, to connect actions to larger purpose',
    },
    poisonedShadow: {
      ar: 'صنع المعنى كتجنب، وعدم القدرة على تحمّل اللامعنى، والتجاوز الروحي',
      en: 'Meaning-making as avoidance, inability to tolerate meaninglessness, spiritual bypassing',
    },
    decisionBias: {
      ar: 'يختار الأهمية الرمزية على الفائدة العملية؛ يتجنب الضرورات الدنيوية',
      en: 'Chooses symbolic significance over practical utility; avoids mundane necessities',
    },
    repetitionPattern: {
      ar: 'يجد المعنى ← يتلاشى المعنى ← يختبر الفراغ ← يذعر ← يبني معنى جديدًا ← يتشبث ← يصبح المعنى قفصًا ← يتحرر ← يجد معنى جديدًا',
      en: 'Finds meaning → meaning fades → experiences void → panics → constructs new meaning → clings → meaning becomes cage → breaks free → finds new meaning',
    },
  }),
};

/**
 * Get a family by ID
 */
export function getFamily(id: FamilyId): Family {
  return FAMILIES[id];
}

/**
 * Get all families as an array
 */
export function getAllFamilies(): Family[] {
  return Object.values(FAMILIES);
}
