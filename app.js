const icon = {
  swirl: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 20V8.5L12 4l8 4.5V20" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><path d="M8 20v-7h8v7M9.2 9.7h.1M12 8.5h.1M14.8 9.7h.1M10.2 15.5h3.6" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><path d="M18.8 5.2l.9-2 .9 2 2 .9-2 .9-.9 2-.9-2-2-.9 2-.9Z" fill="currentColor"/></svg>`,
  theme: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 4V2M12 22v-2M4.9 4.9 3.5 3.5M20.5 20.5l-1.4-1.4M4 12H2M22 12h-2M4.9 19.1l-1.4 1.4M20.5 3.5l-1.4 1.4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M12 16.5a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9Z" stroke="currentColor" stroke-width="2"/></svg>`,
  pulse: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 12h4l2-7 4 14 2-7h6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  history: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M3 3v5h5M12 7v5l3 2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  flask: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M9 3h6M10 3v6.5L5 19a2 2 0 0 0 1.8 3h10.4A2 2 0 0 0 19 19l-5-9.5V3" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M7.8 16h8.4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  assistant: `<svg width="25" height="25" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 7.8A4.8 4.8 0 0 1 9.8 3h4.4A4.8 4.8 0 0 1 19 7.8v4.4a4.8 4.8 0 0 1-4.8 4.8H12l-4.3 3.2V17A4.8 4.8 0 0 1 5 12.2V7.8Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M9 10.2h.01M12 10.2h.01M15 10.2h.01M16.5 5.5l1.2-2.1M18.5 7.5l2.1-1.1" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"/></svg>`,
  back: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M15 18l-6-6 6-6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  download: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3v12M7 10l5 5 5-5M5 21h14" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  heart: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.8 8.7a5.2 5.2 0 0 0-9-3.6l-.8.8-.8-.8a5.2 5.2 0 0 0-7.4 7.4L11 20.8l8.2-8.3c1-1 1.6-2.4 1.6-3.8Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  grid: `<svg width="46" height="46" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 4h16v16H4zM4 10h16M4 16h16M10 4v16M16 4v16" stroke="currentColor" stroke-width="1.8"/></svg>`,
  foundation: `<svg width="50" height="50" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 20h16M6 16h12M8 16V9h8v7M10 9V5h4v4M11 12h2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  wall: `<svg width="50" height="50" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 4h16v16H4zM4 10h16M4 16h16M10 4v6M16 10v6M10 16v4" stroke="currentColor" stroke-width="2"/></svg>`,
  facade: `<svg width="50" height="50" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 20V9l7-5 7 5v11H5Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M11 20v-5h2v5" stroke="currentColor" stroke-width="2"/></svg>`,
  floor: `<svg width="50" height="50" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3v18M5 8l7 7 7-7M5 16l7-7 7 7" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  ceiling: `<svg width="50" height="50" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 14a5 5 0 0 1 9.6-2A4 4 0 0 1 19 16H7a2 2 0 0 1-2-2Z" fill="currentColor"/></svg>`,
  road: `<svg width="50" height="50" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 21 14 3l5 18H5Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M13 8h2M11.8 13h3.2M10.5 18H16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  atom: `<svg width="46" height="46" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="2.3" fill="currentColor"/><path d="M20 12c0 2-3.6 3.7-8 3.7S4 14 4 12s3.6-3.7 8-3.7 8 1.7 8 3.7Z" stroke="currentColor" stroke-width="1.7"/><path d="M16 18.9c-1.7 1-4.9-1.4-7.1-5.2S6.3 6 8 5.1s4.9 1.4 7.1 5.2 2.6 7.7.9 8.6Z" stroke="currentColor" stroke-width="1.7"/><path d="M8 18.9c1.7 1 4.9-1.4 7.1-5.2S17.7 6 16 5.1s-4.9 1.4-7.1 5.2-2.6 7.7-.9 8.6Z" stroke="currentColor" stroke-width="1.7"/></svg>`,
  factory: `<svg width="46" height="46" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 21V9l6 4V9l6 4V7h4l2 14H3Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M7 18h2M12 18h2M17 18h2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  spark: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m13 2-9 13h7l-1 7 10-14h-7l0-6Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>`,
  chevron: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m6 9 6 6 6-6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  close: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>`,
  admin: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 5h16M4 12h16M4 19h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M8 5v14M16 5v14" stroke="currentColor" stroke-width="2" stroke-linecap="round" opacity=".55"/></svg>`
};

const BRAND_NAME = "Building Gen AI";
const BRAND_CORE_NAME = "Building Gen AI Core";
const INITIAL_PRODUCT_VARIANT_LIMIT = 16;
const PRODUCT_VARIANT_BATCH = 12;

const sectors = [
  { id: "inorganic", title: "Неорганические вяжущие" },
  { id: "ceramic", title: "Керамика и стекло" },
  { id: "polymer", title: "Полимеры и пластики" },
  { id: "metal", title: "Металлы и сплавы" },
  { id: "bio", title: "Био-материалы и дерево" },
  { id: "infra", title: "Инфраструктура и дороги" },
  { id: "finish", title: "Отделочные материалы" },
  { id: "composite", title: "Композиты" }
];

const zones = [
  { id: "foundation", title: "Фундамент", sub: "сейсмостойкость", icon: icon.foundation },
  { id: "walls", title: "Стены", sub: "несущие и перегородки", icon: icon.wall },
  { id: "facade", title: "Фасад", sub: "отделка и защита", icon: icon.facade },
  { id: "floor", title: "Полы", sub: "износостойкость", icon: icon.floor },
  { id: "ceiling", title: "Потолок", sub: "огнезащита", icon: icon.ceiling },
  { id: "roads", title: "Дороги", sub: "инфраструктура", icon: icon.road }
];

const sectorZoneRules = {
  inorganic: {
    allowed: ["foundation", "walls", "facade", "floor", "ceiling", "roads"],
    limited: []
  },
  ceramic: {
    allowed: ["walls", "facade", "floor", "ceiling"],
    limited: ["foundation", "roads"],
    note: "Керамика и стекло в фундаменте обычно работают как заполнитель, стеклопена, плитка, шамот или вторичная добавка, а не как основная несущая система."
  },
  polymer: {
    allowed: ["facade", "floor", "ceiling", "walls"],
    limited: ["foundation", "roads"],
    note: "Полимеры в фундаменте чаще применяются как гидроизоляция, мембрана, ремонтная смола или добавка, не как основной конструкционный материал."
  },
  metal: {
    allowed: ["foundation", "facade", "roads"],
    limited: ["walls", "floor", "ceiling"],
    note: "Металлы применяются как арматура, закладные, анкера и каркасы. Для стен/полов/потолков нужен композитный сценарий."
  },
  bio: {
    allowed: ["walls", "ceiling", "facade"],
    limited: ["floor", "foundation", "roads"],
    note: "Био-материалы нельзя ставить в фундамент как основную несущую среду без минерализации и влагозащиты."
  },
  infra: {
    allowed: ["foundation", "floor", "roads", "facade"],
    limited: ["walls", "ceiling"],
    note: "Инфраструктурные материалы логичнее выбирать для основания, дорог, полов и наружной защиты."
  },
  finish: {
    allowed: ["walls", "facade", "floor", "ceiling"],
    limited: ["foundation", "roads"],
    note: "Отделочные материалы в фундаменте возможны только как защита, ремонт или гидроизоляция."
  },
  composite: {
    allowed: ["foundation", "walls", "facade", "floor", "ceiling", "roads"],
    limited: []
  }
};

function zoneCompatibility(zoneId, sectorId = state.sector) {
  const rule = sectorZoneRules[sectorId] ?? sectorZoneRules.inorganic;
  if (rule.allowed.includes(zoneId)) return { status: "allowed", note: "Основной сценарий" };
  if (rule.limited.includes(zoneId)) return { status: "limited", note: rule.note || "Только как добавка или специальное решение" };
  return { status: "blocked", note: "Сектор плохо подходит для этой конструктивной зоны" };
}

function isZoneSelectable(zoneId, sectorId = state.sector) {
  return zoneCompatibility(zoneId, sectorId).status === "allowed";
}

const methods = [
  {
    id: "conventional",
    title: "Обычный метод",
    icon: icon.grid,
    copy: "Традиционное сырье, промышленная воспроизводимость, быстрый перенос в производство.",
    tags: ["низкий CAPEX", "ГОСТ/ISO", "кассетные формы"]
  },
  {
    id: "nano",
    title: "Нано-метод",
    icon: icon.atom,
    copy: "Микро- и нано-модификация, управление центрами кристаллизации и межфазными границами.",
    tags: ["микро-армирование", "SEM/XRD", "DOE-план"]
  },
  {
    id: "hybrid",
    title: "Гибридный R&D",
    icon: icon.factory,
    copy: "Сначала лабораторная оптимизация, затем пилотная линия с контролем вариации состава.",
    tags: ["digital twin", "FEM", "пилот 50-200 кг"]
  }
];

const methodEngineeringProfiles = {
  conventional: {
    id: "conventional",
    scoreBias: 0,
    matchBonus: 5,
    confidenceBias: 8,
    capBias: 3,
    maturityBias: 1.1,
    riskBias: -2,
    uncertaintyBias: -0.03,
    strengthFactor: 1,
    lowerFactor: 1,
    equipmentFocus: ["dosing", "forcedMixer", "molds", "vibro", "curing", "press"],
    labFocus: ["moistureMeter", "sieve", "flowTable", "press"],
    materials: ["cement", "gypsum", "lime", "sand", "clay", "basalt"]
  },
  nano: {
    id: "nano",
    scoreBias: 4,
    matchBonus: 8,
    confidenceBias: -6,
    capBias: -5,
    maturityBias: -0.8,
    riskBias: 4,
    uncertaintyBias: 0.05,
    strengthFactor: 1.1,
    lowerFactor: 0.9,
    equipmentFocus: ["laserAnalyzer", "sem", "xrd", "dosing", "forcedMixer", "climateChamber"],
    labFocus: ["laserAnalyzer", "sem", "xrd", "press", "thermalMeter"],
    materials: ["basalt", "fiber", "microsilica", "metakaolin", "polymer", "liquidGlass"]
  },
  hybrid: {
    id: "hybrid",
    scoreBias: 6,
    matchBonus: 9,
    confidenceBias: 4,
    capBias: 1,
    maturityBias: 0.45,
    riskBias: 1,
    uncertaintyBias: -0.01,
    strengthFactor: 1.05,
    lowerFactor: 0.94,
    equipmentFocus: ["dosing", "forcedMixer", "flowTable", "molds", "vibro", "climateChamber", "press"],
    labFocus: ["moistureMeter", "sieve", "flowTable", "press", "freezeThaw", "thermalMeter"],
    materials: ["cement", "gypsum", "basalt", "fiber", "polymer", "slag", "metakaolin"]
  }
};

const methodProfileCopy = {
  ru: {
    conventional: {
      kpis: ["TRL выше", "риск ниже", "CAPEX ниже"],
      thesis: "Обычный метод ранжирует промышленные, повторяемые решения: стандартное сырье, понятное оборудование, быстрая опытная партия.",
      process: ["входной контроль сырья", "сухое дозирование", "смешивание", "формование", "нормальное твердение", "серийный QC"],
      validation: "Минимальная лаборатория: влажность, фракция, реология, прочность 7/28 суток."
    },
    nano: {
      kpis: ["потенциал свойств выше", "валидация глубже", "риск выше"],
      thesis: "Нано-метод усиливает межфазную зону: микронаполнители, фибра, SEM/XRD, DOE-матрица и осторожный перенос в производство.",
      process: ["дисперсность d50/d90", "SEM/XRD", "DOE рецептур", "контроль агломерации", "микроармирование", "проверка долговечности"],
      validation: "Нужны SEM/EDS, XRD, лазерная гранулометрия, контроль комкования и сравнение с базовым составом."
    },
    hybrid: {
      kpis: ["DOE + пилот", "баланс риска", "масштабирование"],
      thesis: "Гибридный метод соединяет лабораторную оптимизацию и пилотную линию: сначала DOE, затем партия 50-200 кг и контроль вариации.",
      process: ["паспорт сырья", "DOE 5-9 составов", "лабораторные образцы", "пилот 50-200 кг", "Cpk партии", "экономика внедрения"],
      validation: "Нужны лабораторные протоколы плюс пилотная партия с геометрией, прочностью, влажностью и стабильностью."
    }
  },
  uz: {
    conventional: {
      kpis: ["TRL yuqori", "risk past", "CAPEX past"],
      thesis: "Oddiy metod sanoatda takrorlanadigan yechimlarni tanlaydi: standart xom ashyo, tushunarli uskuna va tez tajriba partiyasi.",
      process: ["xom ashyo nazorati", "quruq dozalash", "aralashtirish", "qoliplash", "normal qotish", "seriyali QC"],
      validation: "Minimal laboratoriya: namlik, fraksiya, reologiya, 7/28 sutka mustahkamlik."
    },
    nano: {
      kpis: ["xossa potensiali yuqori", "validatsiya chuqur", "risk yuqori"],
      thesis: "Nano-metod fazalararo zonani kuchaytiradi: mikroto'ldirgich, fibra, SEM/XRD, DOE-matritsa va ehtiyotkor sanoatga o'tkazish.",
      process: ["d50/d90 disperslik", "SEM/XRD", "DOE retsepturalar", "aglomeratsiya nazorati", "mikroarmatura", "chidamlilik sinovi"],
      validation: "SEM/EDS, XRD, lazer granulometriya, komkalanish nazorati va bazaviy tarkib bilan solishtirish kerak."
    },
    hybrid: {
      kpis: ["DOE + pilot", "risk balansi", "masshtablash"],
      thesis: "Gibrid metod laboratoriya optimallashtirish va pilot liniyani birlashtiradi: avval DOE, keyin 50-200 kg partiya va variatsiya nazorati.",
      process: ["xom ashyo pasporti", "DOE 5-9 tarkib", "laboratoriya namunalari", "pilot 50-200 kg", "partiya Cpk", "joriy etish iqtisodiyoti"],
      validation: "Laboratoriya protokollari va pilot partiyada geometriya, mustahkamlik, namlik va barqarorlik kerak."
    }
  },
  en: {
    conventional: {
      kpis: ["higher TRL", "lower risk", "lower CAPEX"],
      thesis: "The conventional method prioritizes repeatable industrial solutions: standard raw materials, known equipment, and fast pilot transfer.",
      process: ["incoming QC", "dry dosing", "mixing", "forming", "normal curing", "serial QC"],
      validation: "Minimum lab gate: moisture, grading, rheology, and 7/28-day strength."
    },
    nano: {
      kpis: ["higher property potential", "deeper validation", "higher risk"],
      thesis: "The nano method targets the interphase zone: microfillers, fibers, SEM/XRD, DOE matrix, and cautious scale-up.",
      process: ["d50/d90 dispersion", "SEM/XRD", "DOE mixes", "agglomeration control", "micro-reinforcement", "durability checks"],
      validation: "Requires SEM/EDS, XRD, laser granulometry, agglomeration control, and comparison with a base mix."
    },
    hybrid: {
      kpis: ["DOE + pilot", "risk balance", "scale-up"],
      thesis: "The hybrid method combines laboratory optimization and a pilot line: DOE first, then a 50-200 kg batch and variation control.",
      process: ["raw-material passport", "DOE 5-9 mixes", "lab samples", "pilot 50-200 kg", "batch Cpk", "implementation economics"],
      validation: "Requires lab protocols plus a pilot batch with geometry, strength, moisture, and stability control."
    }
  },
  zh: {
    conventional: {
      kpis: ["TRL 更高", "风险更低", "CAPEX 更低"],
      thesis: "常规方法优先选择可重复的工业方案：标准原料、成熟设备和快速中试转化。",
      process: ["来料质控", "干法计量", "混合", "成型", "常温养护", "批量 QC"],
      validation: "最低实验室门槛：含水率、级配、流变和 7/28 天强度。"
    },
    nano: {
      kpis: ["性能潜力更高", "验证更深", "风险更高"],
      thesis: "纳米方法聚焦界面区：微填料、纤维、SEM/XRD、DOE 矩阵，并谨慎放大。",
      process: ["d50/d90 分散", "SEM/XRD", "DOE 配方", "团聚控制", "微增强", "耐久性检查"],
      validation: "需要 SEM/EDS、XRD、激光粒度、团聚控制，并与基准配方比较。"
    },
    hybrid: {
      kpis: ["DOE + 中试", "风险平衡", "放大生产"],
      thesis: "混合方法结合实验室优化和中试线：先 DOE，再 50-200 kg 批次和波动控制。",
      process: ["原料档案", "DOE 5-9 个配方", "实验样品", "50-200 kg 中试", "批次 Cpk", "实施经济性"],
      validation: "需要实验室报告和中试批次的几何、强度、含水率与稳定性控制。"
    }
  }
};

methodProfileCopy.ar = {
  conventional: {
    kpis: ["TRL أعلى", "مخاطر أقل", "CAPEX أقل"],
    thesis: "الطريقة التقليدية ترتب الحلول الصناعية القابلة للتكرار: مواد خام قياسية، معدات مفهومة، ونقل سريع إلى دفعة تجريبية.",
    process: ["فحص المواد الخام", "جرعات جافة", "خلط", "تشكيل", "تصلب عادي", "رقابة جودة تسلسلية"],
    validation: "بوابة المختبر الدنيا: الرطوبة، التدرج الحبيبي، الريولوجيا، ومقاومة 7/28 يوم."
  },
  nano: {
    kpis: ["إمكانات خواص أعلى", "تحقق أعمق", "مخاطر أعلى"],
    thesis: "طريقة النانو تركز على المنطقة البينية: مالئات دقيقة، ألياف، SEM/XRD، مصفوفة DOE، ثم نقل صناعي حذر.",
    process: ["تشتت d50/d90", "SEM/XRD", "خلطات DOE", "منع التكتل", "تسليح دقيق", "اختبارات المتانة"],
    validation: "تحتاج SEM/EDS و XRD وتحليل حبيبي ليزري ومقارنة مع خلطة مرجعية."
  },
  hybrid: {
    kpis: ["DOE + Pilot", "توازن المخاطر", "قابلية التوسع"],
    thesis: "الطريقة الهجينة تجمع بين تحسين المختبر وخط تجريبي: DOE أولا، ثم دفعة 50-200 كغ مع ضبط التباين.",
    process: ["جواز المواد الخام", "DOE 5-9 خلطات", "عينات مختبرية", "Pilot 50-200 كغ", "Cpk للدفعة", "اقتصاد التطبيق"],
    validation: "تحتاج بروتوكولات مختبرية ودُفعة تجريبية مع ضبط الهندسة والمقاومة والرطوبة والثبات."
  }
};

const methodSignalCopy = {
  ru: {
    conventional: {
      label: "Обычный industrial-fit",
      effect: "приоритет TRL, простого оборудования и стабильной партии"
    },
    nano: {
      label: "Nano-fit",
      effect: "приоритет микрофибры, SEM/XRD, межфазной зоны и DOE"
    },
    hybrid: {
      label: "Hybrid-fit",
      effect: "приоритет DOE, пилотной партии и переноса в производство"
    }
  },
  uz: {
    conventional: {
      label: "Oddiy industrial-fit",
      effect: "TRL, sodda uskuna va barqaror partiya ustuvor"
    },
    nano: {
      label: "Nano-fit",
      effect: "mikrofibra, SEM/XRD, fazalararo zona va DOE ustuvor"
    },
    hybrid: {
      label: "Hybrid-fit",
      effect: "DOE, pilot partiya va ishlab chiqarishga o'tkazish ustuvor"
    }
  },
  en: {
    conventional: {
      label: "Conventional industrial-fit",
      effect: "prioritizes TRL, simple equipment, and stable batches"
    },
    nano: {
      label: "Nano-fit",
      effect: "prioritizes microfibers, SEM/XRD, interphase control, and DOE"
    },
    hybrid: {
      label: "Hybrid-fit",
      effect: "prioritizes DOE, pilot batches, and production transfer"
    }
  },
  zh: {
    conventional: {
      label: "常规工业适配",
      effect: "优先 TRL、简单设备和稳定批量"
    },
    nano: {
      label: "纳米适配",
      effect: "优先微纤维、SEM/XRD、界面控制和 DOE"
    },
    hybrid: {
      label: "混合适配",
      effect: "优先 DOE、中试批次和生产转移"
    }
  },
  ar: {
    conventional: {
      label: "ملاءمة صناعية تقليدية",
      effect: "تعطي أولوية لـ TRL والمعدات البسيطة واستقرار الدفعة"
    },
    nano: {
      label: "ملاءمة نانو",
      effect: "تعطي أولوية للألياف الدقيقة و SEM/XRD وضبط المنطقة البينية و DOE"
    },
    hybrid: {
      label: "ملاءمة هجينة",
      effect: "تعطي أولوية لـ DOE والدفعة التجريبية والنقل إلى الإنتاج"
    }
  }
};

function selectedMethodProfile(methodId = state.method) {
  return methodEngineeringProfiles[methodId] || methodEngineeringProfiles.conventional;
}

function localizedMethodProfile(methodId = state.method, language = normalizedSettings().language) {
  const fallback = methodProfileCopy.en[methodId] || methodProfileCopy.en.conventional;
  return methodProfileCopy[language]?.[methodId] || fallback;
}

function localizedMethodSignal(methodId = state.method, language = normalizedSettings().language) {
  const fallback = methodSignalCopy.en[methodId] || methodSignalCopy.en.conventional;
  return methodSignalCopy[language]?.[methodId] || fallback;
}

methodProfileCopy.tr = {
  conventional: {
    kpis: ["TRL yüksek", "risk düşük", "CAPEX düşük"],
    thesis: "Klasik yöntem, tekrarlanabilir endüstriyel çözümleri öne çıkarır: standart hammadde, anlaşılır ekipman ve hızlı pilot parti.",
    process: ["hammadde kontrolü", "kuru dozaj", "karıştırma", "şekillendirme", "normal kür", "seri kalite kontrol"],
    validation: "Minimum laboratuvar kapısı: nem, tane dağılımı, reoloji ve 7/28 günlük dayanım."
  },
  nano: {
    kpis: ["özellik potansiyeli yüksek", "validasyon derin", "risk yüksek"],
    thesis: "Nano yöntem ara faz bölgesini hedefler: mikro dolgu, lif, SEM/XRD, DOE matrisi ve kontrollü ölçek büyütme.",
    process: ["d50/d90 dağılım", "SEM/XRD", "DOE reçeteleri", "aglomerasyon kontrolü", "mikro donatı", "dayanıklılık testleri"],
    validation: "SEM/EDS, XRD, lazer tane analizi, topaklanma kontrolü ve referans karışımla karşılaştırma gerekir."
  },
  hybrid: {
    kpis: ["DOE + pilot", "risk dengesi", "ölçekleme"],
    thesis: "Hibrit yöntem laboratuvar optimizasyonu ile pilot hattı birleştirir: önce DOE, sonra 50-200 kg parti ve varyasyon kontrolü.",
    process: ["hammadde pasaportu", "DOE 5-9 karışım", "laboratuvar numunesi", "pilot 50-200 kg", "parti Cpk", "uygulama ekonomisi"],
    validation: "Laboratuvar protokolleri ve geometri, dayanım, nem ve stabilite kontrollü pilot parti gerekir."
  }
};

methodSignalCopy.tr = {
  conventional: {
    label: "Klasik industrial-fit",
    effect: "TRL, basit ekipman ve stabil parti önceliklidir"
  },
  nano: {
    label: "Nano-fit",
    effect: "mikrolif, SEM/XRD, ara faz kontrolü ve DOE önceliklidir"
  },
  hybrid: {
    label: "Hibrit-fit",
    effect: "DOE, pilot parti ve üretime aktarım önceliklidir"
  }
};

const materialDictionary = [
  {
    key: "gypsum",
    labels: ["гипс", "алебастр", "caso4"],
    name: "гипсовое вяжущее",
    contribution: "быстрый набор матрицы и огнестойкость",
    risk: "водостойкость и хрупкость"
  },
  {
    key: "basalt",
    labels: ["базальт", "базальтов"],
    name: "базальтовая мука",
    contribution: "микро-армирование, заполнение пор, акустическая масса",
    risk: "пыление при помоле"
  },
  {
    key: "clay",
    labels: ["глина", "бентонит", "каолин"],
    name: "глинистый модификатор",
    contribution: "тиксотропия, удержание воды, снижение хрупкости",
    risk: "органические примеси могут замедлять схватывание"
  },
  {
    key: "cement",
    labels: ["цемент", "портланд"],
    name: "цементное вяжущее",
    contribution: "прочность и водостойкость",
    risk: "щелочная среда и усадка"
  },
  {
    key: "lime",
    labels: ["известь", "известков"],
    name: "известковый компонент",
    contribution: "карбонизация и совместимость с минеральными наполнителями",
    risk: "медленный набор прочности"
  },
  {
    key: "polymer",
    labels: ["полимер", "латекс", "акрил", "пва"],
    name: "полимерная добавка",
    contribution: "адгезия, гибкость, водоудержание",
    risk: "цена и горючесть"
  },
  {
    key: "fiber",
    labels: ["фибра", "волокно", "стекловолокно", "базальтовое волокно"],
    name: "армирующее волокно",
    contribution: "рост прочности при изгибе и трещиностойкости",
    risk: "комкование при сухом смешивании"
  },
  {
    key: "slag",
    labels: ["шлак", "зола", "геополимер"],
    name: "алюмосиликатный актив",
    contribution: "щелочная активация и долговечность",
    risk: "нужен контроль щелочности"
  },
  {
    key: "wood",
    labels: ["дерево", "опилки", "целлюлоза", "лигнин"],
    name: "био-наполнитель",
    contribution: "низкая плотность и теплоизоляция",
    risk: "биостойкость и влажность"
  }
];

const equipmentCatalog = {
  crusher: {
    name: "Щековая дробилка / валковый дробитель",
    spec: "фракция на выходе 0-5 мм; защита от пыли",
    role: "подготовка базальтового щебня и минеральных отходов"
  },
  ballMill: {
    name: "Шаровая мельница",
    spec: "помол до d50 20-60 мкм; 2-7 т/ч для пилотной линии",
    role: "получение базальтовой муки и реакционно-активной поверхности"
  },
  sieve: {
    name: "Вибросито / ситовой анализатор",
    spec: "контроль 0.063 мм, 0.16 мм, 1.25 мм",
    role: "отсев крупных включений, контроль распределения частиц"
  },
  dryer: {
    name: "Сушильный шкаф / барабанная сушилка",
    spec: "40-60 °C для гипса и глины; влажность наполнителя <1%",
    role: "стабилизация влажности перед смешиванием"
  },
  forcedMixer: {
    name: "Смеситель принудительного действия",
    spec: "0.5-1.5 м3; коэффициент вариации смеси <5%",
    role: "равномерное распределение гипса, глины, фибры и наполнителя"
  },
  dosing: {
    name: "Весовое дозирование",
    spec: "точность 0.5-1.0%; отдельная линия воды и пластификатора",
    role: "повторяемость рецептуры"
  },
  molds: {
    name: "Кассетная формовочная установка",
    spec: "геометрия 600x300 / 1200x600 мм; сменные толщины 60-100 мм",
    role: "формование панелей и образцов"
  },
  vibro: {
    name: "Вибростол",
    spec: "частота 35-55 Гц; амплитуда 0.5-1.2 мм",
    role: "удаление воздуха без расслоения базальтового наполнителя"
  },
  curing: {
    name: "Камера выдержки",
    spec: "20-25 °C; RH 50-65%; поток воздуха без пересушки",
    role: "стабильный набор прочности"
  },
  press: {
    name: "Лабораторный пресс / универсальная машина",
    spec: "10-300 кН; сжатие, изгиб, вырыв анкера",
    role: "механическая валидация"
  },
  sem: {
    name: "SEM + EDS",
    spec: "микроструктура 50-5000x; карта Ca/Si/Al/Fe/Mg",
    role: "исследование межфазных границ"
  },
  xrd: {
    name: "XRD / рентгенофазовый анализ",
    spec: "идентификация гипса, ангидрита, кварца, алюмосиликатов",
    role: "фазовый контроль"
  },
  dust: {
    name: "Аспирация и циклон",
    spec: "локальный отсос на мельнице и дозировании; фильтры P2/P3",
    role: "снижение пыления базальта и гипса"
  }
};

const products = [
  {
    id: "barg-panel",
    title: "Базальто-армированный гипсобетон",
    code: "BARG-PANEL",
    sectors: ["inorganic", "composite", "finish"],
    zones: ["walls", "ceiling", "facade"],
    methodBoost: ["conventional", "nano", "hybrid"],
    matchMaterials: ["gypsum", "basalt", "clay", "fiber"],
    visual:
      "radial-gradient(circle at 22% 20%, rgba(230,230,230,.72), transparent 16%), repeating-linear-gradient(130deg, rgba(220,230,235,.55) 0 3px, transparent 3px 36px), linear-gradient(135deg, #9da6a7, #4d555b 45%, #14171b)",
    basis:
      "Эффект микро-наполнителя: базальтовая мука <50 мкм уплотняет поры гипсовой матрицы, а глина стабилизирует водоудержание и снижает хрупкость.",
    summary:
      "Панель для межкомнатных перегородок, огнезащитной облицовки и акустических коробов. Сильная сторона - локальное минеральное сырье, низкая себестоимость и понятный промышленный процесс.",
    uniqueness:
      "Возможность создать тяжелую, негорючую и достаточно прочную панель без дорогого цементного ядра: гипс дает огнестойкость, базальт добавляет массу и микро-армирование, глина держит реологию.",
    recipe: [
      { name: "Гипс строительный Г-5...Г-7", pct: 58, role: "матрица и огнестойкость" },
      { name: "Базальтовая мука d50 20-50 мкм", pct: 24, role: "микро-армирование и плотность" },
      { name: "Бентонитовая или жирная глина", pct: 9, role: "реология и снижение хрупкости" },
      { name: "Базальтовая фибра 6-12 мм", pct: 1.2, role: "трещиностойкость" },
      { name: "Целлюлозный эфир / пластификатор", pct: 0.5, role: "водоудержание и текучесть" },
      { name: "Вода затворения", pct: 34, role: "В/Т 0.58-0.68, корректируется по расплыву" }
    ],
    specs: [
      { name: "Сжатие", synth: "10-12 МПа", standard: "4-5 МПа", impact: "достаточно для самонесущих перегородок до 4 м" },
      { name: "Изгиб", synth: "4.5-5.5 МПа", standard: "3.0-3.5 МПа", impact: "важно для транспортировки и монтажа" },
      { name: "Плотность", synth: "1250-1350 кг/м3", standard: "850-1050 кг/м3", impact: "выше акустическая масса, но нужна проверка логистики" },
      { name: "Водопоглощение", synth: "12-15%", standard: "18-22%", impact: "требует гидрофобизации для влажных зон" }
    ],
    chart: [
      { label: "Сжатие", std: 5, syn: 11, max: 14 },
      { label: "Изгиб", std: 3.2, syn: 5, max: 6 },
      { label: "Плотность", std: 950, syn: 1300, max: 1500 },
      { label: "Водопоглощение", std: 20, syn: 14, max: 24 }
    ],
    applications: [
      { title: "Межкомнатные перегородки B2B", text: "Баланс цена/качество, высокая скорость монтажа, паз-гребень или кассетная панель." },
      { title: "Огнезащитная облицовка", text: "Гипс содержит кристаллизационную воду, базальт выдерживает высокие температуры." },
      { title: "Вентиляционные короба", text: "Негорючесть и достаточная плотность для технических шахт." }
    ],
    equipment: ["ballMill", "sieve", "dryer", "dosing", "forcedMixer", "molds", "vibro", "curing", "press", "sem", "dust"],
    technology: [
      { name: "Подготовка сырья", text: "Помол базальта до фракции муки, сушка глины и контроль влажности.", critical: "влажность наполнителей <1%" },
      { name: "Сухое смешивание", text: "Гипс, базальтовая мука, глина и фибра перемешиваются до равномерной дисперсии.", critical: "коэффициент вариации смеси <5%" },
      { name: "Затворение и литье", text: "Вода вводится быстро, смесь заливается в кассетные формы за короткое технологическое окно.", critical: "начало схватывания 4-7 мин" },
      { name: "Виброуплотнение", text: "Кратковременная вибрация удаляет воздух и не допускает оседания тяжелого базальта.", critical: "не допустить расслоения" },
      { name: "Сушка и выдержка", text: "Естественная или камерная сушка без перегрева.", critical: "температура не выше 60 °C" }
    ],
    research: [
      { phase: "DOE-1", aim: "Подбор доли базальта 15/25/35%", method: "изгиб, плотность, водопоглощение", expected: "оптимум 22-28%" },
      { phase: "DOE-2", aim: "Глина 4/8/12%", method: "Вика, расплыв, усадка", expected: "контроль схватывания без потери прочности" },
      { phase: "MICRO", aim: "SEM/EDS границы гипс-базальт", method: "карта Ca-Si-Al-Mg", expected: "рост площади контакта и снижение пор" },
      { phase: "PILOT", aim: "100 панелей 600x300 мм", method: "Cpk геометрии, прочность партии", expected: "вариация прочности <12%" }
    ],
    market: [
      { name: "Базальт, Навоийское месторождение", source: "NMMC / местные карьеры", price: "450 000 UZS/т", stock: "high" },
      { name: "Бентонитовая глина, Навбахор", source: "UzBentonite / региональные поставки", price: "320 000 UZS/т", stock: "high" }
    ],
    risks: [
      "Нестабильность состава глины может менять сроки схватывания.",
      "Пыление при помоле базальта требует аспирации и СИЗ.",
      "Повышенная плотность улучшает акустику, но увеличивает массу монтажа."
    ]
  },
  {
    id: "sma-pellet",
    title: "Сорбционно-минерализующий агро-пеллет",
    code: "SMA-PELLET",
    sectors: ["bio", "infra", "inorganic"],
    zones: ["foundation", "roads", "facade"],
    methodBoost: ["hybrid", "nano"],
    matchMaterials: ["clay", "basalt", "wood", "lime"],
    visual:
      "radial-gradient(circle at 35% 25%, rgba(196,132,80,.95) 0 5%, transparent 6%), radial-gradient(circle at 62% 45%, rgba(122,77,44,.85) 0 7%, transparent 8%), radial-gradient(circle at 43% 67%, rgba(169,102,56,.9) 0 6%, transparent 7%), linear-gradient(135deg, #533826, #1a1715 72%)",
    basis:
      "Глинисто-базальтовая оболочка стабилизирует био-частицы, а ионный обмен удерживает влагу и соли в контролируемой зоне.",
    summary:
      "Пеллет для рекультивации, зеленых кровель, дренажных подушек и слабых грунтов. Смысл продукта - связать отходы биомассы с минеральным скелетом.",
    uniqueness:
      "Продукт объединяет сорбцию, медленную минерализацию и гранулированную механику: частицы не плывут, не пылят и дают прогнозируемую пористость.",
    recipe: [
      { name: "Бентонитовая глина", pct: 32, role: "сорбция и связующее гранулы" },
      { name: "Базальтовая мука", pct: 28, role: "минеральный скелет и микроэлементы" },
      { name: "Известь или доломитовая мука", pct: 8, role: "pH-буфер" },
      { name: "Био-уголь / шелуха / целлюлоза", pct: 24, role: "пористость и влагоемкость" },
      { name: "Лигносульфонат", pct: 1.2, role: "грануляция и прочность" },
      { name: "Вода", pct: 18, role: "формование гранул" }
    ],
    specs: [
      { name: "Насыпная плотность", synth: "680-820 кг/м3", standard: "500-900 кг/м3", impact: "удобно для дренажа и транспортировки" },
      { name: "Влагоемкость", synth: "38-52%", standard: "25-35%", impact: "удержание влаги для зеленых зон" },
      { name: "Истираемость", synth: "<8%", standard: "10-18%", impact: "меньше пыли при укладке" },
      { name: "pH", synth: "7.2-8.4", standard: "6-9", impact: "нейтральная зона для грунта" }
    ],
    chart: [
      { label: "Плотность", std: 700, syn: 760, max: 1000 },
      { label: "Влагоемкость", std: 30, syn: 46, max: 60 },
      { label: "Истираемость", std: 15, syn: 7, max: 20 },
      { label: "pH", std: 7, syn: 8, max: 10 }
    ],
    applications: [
      { title: "Зеленые кровли", text: "Влагоудерживающая прослойка с минеральной стабильностью." },
      { title: "Рекультивация грунтов", text: "Пористый носитель для улучшения структуры почвы." },
      { title: "Дренажные зоны", text: "Гранулы сохраняют форму и снижают заплывание." }
    ],
    equipment: ["crusher", "ballMill", "dryer", "forcedMixer", "dosing", "sieve", "curing", "press", "dust"],
    technology: [
      { name: "Сушка биокомпонента", text: "Снижение влажности шелухи или био-угля до стабильного уровня.", critical: "влажность 8-12%" },
      { name: "Минеральная оболочка", text: "Глина, базальт и известь смешиваются в сухой фазе.", critical: "равномерность глины" },
      { name: "Грануляция", text: "Ввод воды и лигносульфоната, формирование гранул 4-12 мм.", critical: "прочность мокрой гранулы" },
      { name: "Сушка гранул", text: "Камерная сушка до транспортной влажности.", critical: "не перегревать органику" }
    ],
    research: [
      { phase: "SORP", aim: "Сорбция воды и солей", method: "циклы замачивания/сушки", expected: "+25-40% к влагоемкости" },
      { phase: "MECH", aim: "Истираемость гранул", method: "барабанный тест", expected: "<8% мелочи" },
      { phase: "BIO", aim: "Стабильность органики", method: "pH, запах, микробиология", expected: "нет активного гниения" },
      { phase: "FIELD", aim: "Полевой участок 20 м2", method: "влажность грунта, осадка", expected: "снижение пересыхания" }
    ],
    market: [
      { name: "Бентонит и глина", source: "местные карьеры", price: "300-380 тыс. UZS/т", stock: "high" },
      { name: "Шелуха / био-уголь", source: "агро-переработка", price: "низкая/переменная", stock: "medium" }
    ],
    risks: [
      "Органический компонент требует контроля биостойкости.",
      "При переувлажнении гранулы могут терять прочность.",
      "Нужно проверить выщелачивание солей в почву."
    ]
  },
  {
    id: "trp-system",
    title: "Тиксотропная реставрационная паста",
    code: "TRP-SYSTEM",
    sectors: ["finish", "inorganic", "ceramic", "polymer"],
    zones: ["facade", "floor", "walls"],
    methodBoost: ["nano", "hybrid"],
    matchMaterials: ["gypsum", "lime", "clay", "polymer", "basalt"],
    visual:
      "linear-gradient(115deg, rgba(210,214,211,.82) 0 18%, transparent 19%), repeating-linear-gradient(98deg, rgba(255,255,255,.18) 0 2px, transparent 2px 18px), linear-gradient(135deg, #b8bab5, #3e413f 52%, #111314)",
    basis:
      "Реологическая модификация: глинистые частицы и полимерная добавка создают тиксотропную сетку, чтобы паста держалась на вертикали.",
    summary:
      "Материал для ремонта фасадов, швов, сколов и тонкослойного выравнивания. Делает ставку на адгезию и управляемую пластичность.",
    uniqueness:
      "Паста сочетает минеральную совместимость с основанием и рабочее окно мастера: не стекает, но легко разравнивается при сдвиге шпателем.",
    recipe: [
      { name: "Известково-гипсовое вяжущее", pct: 42, role: "совместимость и ранняя прочность" },
      { name: "Микрокальцит / мраморная мука", pct: 28, role: "заполнение и белизна" },
      { name: "Бентонитовая глина", pct: 5, role: "тиксотропия" },
      { name: "Базальтовая мука", pct: 8, role: "износ и микро-армирование" },
      { name: "Редиспергируемый полимер", pct: 3.5, role: "адгезия и гибкость" },
      { name: "Вода", pct: 27, role: "рабочая консистенция" }
    ],
    specs: [
      { name: "Адгезия", synth: "0.8-1.2 МПа", standard: "0.4-0.7 МПа", impact: "ремонт фасада без отслоения" },
      { name: "Сползание", synth: "<1 мм", standard: "2-4 мм", impact: "вертикальная работа" },
      { name: "Прочность", synth: "7-9 МПа", standard: "4-6 МПа", impact: "ремонт сколов и углов" },
      { name: "Открытое время", synth: "25-35 мин", standard: "15-25 мин", impact: "удобство нанесения" }
    ],
    chart: [
      { label: "Адгезия", std: 0.6, syn: 1.0, max: 1.4 },
      { label: "Сползание", std: 3, syn: 1, max: 4 },
      { label: "Прочность", std: 5, syn: 8, max: 10 },
      { label: "Открытое время", std: 20, syn: 30, max: 40 }
    ],
    applications: [
      { title: "Фасадный ремонт", text: "Тонкий слой, высокая адгезия, контролируемая усадка." },
      { title: "Реставрация декоративных элементов", text: "Подходит для профилей, углов и локальных дефектов." },
      { title: "Швы и примыкания", text: "Тиксотропия снижает сползание на вертикальных поверхностях." }
    ],
    equipment: ["dryer", "sieve", "dosing", "forcedMixer", "press", "sem"],
    technology: [
      { name: "Микропомол наполнителя", text: "Минеральные частицы доводятся до узкой фракции.", critical: "d90 <120 мкм" },
      { name: "Сухой премикс", text: "Полимер и глина распределяются до отсутствия комков.", critical: "однородность премикса" },
      { name: "Затворение", text: "Вода вводится постепенно, затем выдержка 3-5 мин и повторное перемешивание.", critical: "активация тиксотропии" },
      { name: "Нанесение", text: "Паста наносится шпателем или распылением на подготовленное основание.", critical: "адгезия основания >0.4 МПа" }
    ],
    research: [
      { phase: "RHEO", aim: "Кривая вязкости", method: "ротационный вискозиметр", expected: "снижение вязкости при сдвиге" },
      { phase: "ADH", aim: "Адгезия к бетону и кирпичу", method: "pull-off", expected: "0.8-1.2 МПа" },
      { phase: "FREEZE", aim: "Морозостойкость", method: "25-50 циклов", expected: "нет видимых отслоений" },
      { phase: "FIELD", aim: "Пробный фасад", method: "наблюдение 60 дней", expected: "без трещин усадки" }
    ],
    market: [
      { name: "Микрокальцит", source: "карьеры карбонатов", price: "500-750 тыс. UZS/т", stock: "medium" },
      { name: "Полимерный порошок", source: "импорт / локальные дилеры", price: "высокая", stock: "medium" }
    ],
    risks: [
      "Полимер повышает цену и требует контроля совместимости.",
      "Избыток глины может снизить прочность.",
      "Для фасада обязательно испытание морозостойкости и водостойкости."
    ]
  },
  {
    id: "geo-road",
    title: "Геополимерное дорожное вяжущее",
    code: "GEO-ROAD",
    sectors: ["infra", "inorganic", "composite"],
    zones: ["roads", "foundation", "floor"],
    methodBoost: ["hybrid", "nano"],
    matchMaterials: ["slag", "basalt", "cement", "lime", "clay"],
    visual:
      "repeating-linear-gradient(22deg, rgba(255,255,255,.06) 0 2px, transparent 2px 18px), linear-gradient(135deg, #2e3431, #0c1010 60%, #050507)",
    basis:
      "Алкали-активированный алюмосиликат образует плотный гель, а базальтовая мелочь работает как жесткий каркас и источник шероховатой поверхности.",
    summary:
      "Решение для стабилизации грунтов, основания дорог и ремонтных смесей. Нужен строгий контроль щелочности, влажности и режима твердения.",
    uniqueness:
      "Снижает долю портландцемента, использует минеральные отходы и дает высокую раннюю прочность при правильной активации.",
    recipe: [
      { name: "Шлак / зола-унос / алюмосиликат", pct: 46, role: "реакционно-активная фаза" },
      { name: "Базальтовый отсев 0-5 мм", pct: 32, role: "зерновой скелет" },
      { name: "Цемент или известь", pct: 6, role: "кальциевый буфер" },
      { name: "Щелочной активатор", pct: 6, role: "запуск геополимеризации" },
      { name: "Пластификатор", pct: 0.7, role: "водоредукция" },
      { name: "Вода", pct: 15, role: "В/Т 0.28-0.36" }
    ],
    specs: [
      { name: "Сжатие 7 сут.", synth: "28-38 МПа", standard: "18-25 МПа", impact: "быстрый ввод участка" },
      { name: "Морозостойкость", synth: "F100-F150", standard: "F50-F100", impact: "дороги и основания" },
      { name: "Водостойкость", synth: "0.82-0.90", standard: "0.70-0.80", impact: "влажные грунты" },
      { name: "Усадка", synth: "0.35-0.55 мм/м", standard: "0.5-0.8 мм/м", impact: "меньше трещин" }
    ],
    chart: [
      { label: "Сжатие", std: 22, syn: 34, max: 42 },
      { label: "Морозостойкость", std: 75, syn: 125, max: 160 },
      { label: "Водостойкость", std: 0.75, syn: 0.88, max: 1 },
      { label: "Усадка", std: 0.7, syn: 0.45, max: 1 }
    ],
    applications: [
      { title: "Основание дорог", text: "Стабилизация слабых грунтов и промышленных площадок." },
      { title: "Ремонтные смеси", text: "Быстрый набор прочности при контролируемой щелочности." },
      { title: "Промышленные полы", text: "Высокая плотность и износостойкость." }
    ],
    equipment: ["crusher", "ballMill", "sieve", "dosing", "forcedMixer", "molds", "vibro", "curing", "press", "xrd", "dust"],
    technology: [
      { name: "Классификация сырья", text: "Проверка активности золы/шлака и зернового состава базальта.", critical: "LOI и влажность" },
      { name: "Сухая смесь", text: "Алюмосиликат, базальт и кальциевый буфер смешиваются до однородности.", critical: "не допустить сегрегации" },
      { name: "Активация", text: "Щелочной раствор вводится по рецепту, температура контролируется.", critical: "pH и тепловыделение" },
      { name: "Укладка и твердение", text: "Уплотнение, укрытие от пересыхания, набор прочности.", critical: "влажное твердение 48-72 ч" }
    ],
    research: [
      { phase: "CHEM", aim: "Активность золы/шлака", method: "XRD, растворимый Si/Al", expected: "выбор активатора" },
      { phase: "DOE", aim: "Модуль активатора", method: "3x3 матрица Na2O/SiO2", expected: "максимум прочности без высолов" },
      { phase: "DUR", aim: "Вода/мороз", method: "циклы и коэффициент размягчения", expected: "Kwater >0.82" },
      { phase: "ROAD", aim: "Пробная карта", method: "плотность, модуль, керны", expected: "устойчивость к колее" }
    ],
    market: [
      { name: "Базальтовый отсев", source: "дробильные линии", price: "низкая", stock: "high" },
      { name: "Шлак / зола", source: "промышленные отходы", price: "переменная", stock: "medium" }
    ],
    risks: [
      "Щелочной активатор требует техники безопасности.",
      "Состав золы и шлака сильно меняется от партии к партии.",
      "Нужно проверять высолы и долговечность во влажной среде."
    ]
  },
  {
    id: "bio-board",
    title: "Минерализованная био-плита",
    code: "BIO-MIN BOARD",
    sectors: ["bio", "composite", "finish"],
    zones: ["walls", "ceiling", "facade"],
    methodBoost: ["conventional", "hybrid"],
    matchMaterials: ["wood", "gypsum", "lime", "clay", "fiber"],
    visual:
      "repeating-linear-gradient(90deg, rgba(191,154,95,.16) 0 9px, transparent 9px 18px), linear-gradient(135deg, #6e5635, #2b2418 48%, #070707)",
    basis:
      "Минеральная оболочка вокруг древесной частицы снижает горючесть и водопоглощение, сохраняя низкую плотность и теплопроводность.",
    summary:
      "Плита для сухих перегородок, потолков и теплых внутренних слоев. Хороша там, где важны масса, тепло и экологичность.",
    uniqueness:
      "Использует локальные древесные отходы, но переводит их в минерально защищенную систему с улучшенной огнестойкостью.",
    recipe: [
      { name: "Опилки / древесная шерсть", pct: 36, role: "низкая плотность и теплоизоляция" },
      { name: "Гипс или известково-цементное вяжущее", pct: 42, role: "минерализация и матрица" },
      { name: "Глина / микрокальцит", pct: 9, role: "реология и заполнение" },
      { name: "Жидкое стекло / борат", pct: 2.5, role: "огнезащита и биостойкость" },
      { name: "Фибра", pct: 1, role: "краевая прочность" },
      { name: "Вода", pct: 42, role: "высокое водопоглощение древесины" }
    ],
    specs: [
      { name: "Плотность", synth: "650-850 кг/м3", standard: "500-900 кг/м3", impact: "легче гипсобетона" },
      { name: "Сжатие", synth: "3.5-5 МПа", standard: "2-4 МПа", impact: "внутренние перегородки" },
      { name: "Теплопроводность", synth: "0.12-0.18 Вт/мК", standard: "0.18-0.25", impact: "теплый слой" },
      { name: "Огнестойкость", synth: "Г1-НГ после защиты", standard: "Г2-Г4", impact: "нужна сертификация" }
    ],
    chart: [
      { label: "Плотность", std: 850, syn: 720, max: 1000 },
      { label: "Сжатие", std: 3, syn: 4.5, max: 7 },
      { label: "Теплопроводность", std: 0.23, syn: 0.15, max: 0.3 },
      { label: "Огнестойкость", std: 2, syn: 4, max: 5 }
    ],
    applications: [
      { title: "Сухие перегородки", text: "Малая масса и быстрый монтаж." },
      { title: "Акустические панели", text: "Пористая структура поглощает звук." },
      { title: "Потолочные элементы", text: "Нужен контроль огнестойкости и массы." }
    ],
    equipment: ["dryer", "sieve", "dosing", "forcedMixer", "molds", "press", "curing", "dust"],
    technology: [
      { name: "Подготовка древесины", text: "Сушка, фракционирование, удаление коры и пыли.", critical: "влажность 8-12%" },
      { name: "Минерализация", text: "Обработка жидким стеклом/боратом и тонким минеральным порошком.", critical: "полное покрытие частиц" },
      { name: "Смешивание", text: "Вяжущее вводится после предобработки древесной фракции.", critical: "нет комков древесины" },
      { name: "Прессование", text: "Формование плит при умеренном давлении.", critical: "не разрушить пористость" }
    ],
    research: [
      { phase: "BIO", aim: "Совместимость древесины и гипса", method: "сроки схватывания", expected: "нет ингибирования" },
      { phase: "FIRE", aim: "Огневая реакция", method: "лабораторный нагрев", expected: "обугливание без пламени" },
      { phase: "WET", aim: "Влажностные циклы", method: "20 циклов", expected: "набухание <3%" },
      { phase: "ACOUST", aim: "Звукопоглощение", method: "импедансная труба", expected: "рост в средних частотах" }
    ],
    market: [
      { name: "Древесные отходы", source: "мебельные и деревообрабатывающие цеха", price: "низкая", stock: "medium" },
      { name: "Гипс / известь", source: "местные базы стройматериалов", price: "средняя", stock: "high" }
    ],
    risks: [
      "Органика может тормозить схватывание гипса.",
      "Нужна обязательная огневая проверка.",
      "Влажные зоны требуют гидрофобизации и защиты кромок."
    ]
  }
];

const materialExtensions = [
  {
    key: "perlite",
    labels: ["перлит", "вспученный перлит", "перлитовый"],
    name: "вспученный перлит",
    contribution: "снижение плотности, теплоизоляция, капиллярный разрыв",
    risk: "пыление, водопоглощение, падение прочности при избытке"
  },
  {
    key: "vermiculite",
    labels: ["вермикулит", "вспученный вермикулит"],
    name: "вспученный вермикулит",
    contribution: "огнезащита, легкий заполнитель, теплоизоляция",
    risk: "высокая водопотребность и разброс фракций"
  },
  {
    key: "microsilica",
    labels: ["микрокремнезем", "silica fume", "кремнезем"],
    name: "микрокремнезем",
    contribution: "пуццолановая реакция, уплотнение пор, рост водостойкости",
    risk: "очень высокая дисперсность, нужна аспирация и пластификатор"
  },
  {
    key: "metakaolin",
    labels: ["метакаолин", "обожженный каолин", "активированный каолин"],
    name: "метакаолин",
    contribution: "реакционно-активный алюмосиликат для геополимеров и плотных матриц",
    risk: "цена и необходимость контроля активности партии"
  },
  {
    key: "liquidGlass",
    labels: ["жидкое стекло", "силикат натрия", "натриевое стекло"],
    name: "силикат натрия",
    contribution: "щелочная активация, минерализация органики, огнезащита",
    risk: "высолы, щелочность, требования к технике безопасности"
  },
  {
    key: "superplasticizer",
    labels: ["пластификатор", "суперпластификатор", "пк-добавка", "поликарбоксилат"],
    name: "поликарбоксилатный суперпластификатор",
    contribution: "снижение воды, рост прочности и удобоукладываемости",
    risk: "несовместимость с некоторыми гипсами и глинами"
  },
  {
    key: "hydrophobe",
    labels: ["гидрофобизатор", "силан", "силоксан", "стеарат"],
    name: "гидрофобизирующая добавка",
    contribution: "снижение водопоглощения и капиллярного подсоса",
    risk: "может снижать адгезию и паропроницаемость"
  },
  {
    key: "sand",
    labels: ["песок", "кварцевый песок", "мытый песок"],
    name: "кварцевый песок",
    contribution: "зерновой скелет, износостойкость, снижение усадки",
    risk: "лишний крупный песок ухудшает тонкие панели и пасты"
  },
  {
    key: "glassWaste",
    labels: ["стеклобой", "стеклянная мука", "отходы стекла"],
    name: "стеклянная мука / стеклобой",
    contribution: "кремнеземистый наполнитель, декоративность, вторичное сырье",
    risk: "щелочно-кремнеземная реакция в цементных системах"
  },
  {
    key: "ceramicWaste",
    labels: ["бой кирпича", "керамический бой", "шамот", "керамическая мука"],
    name: "керамический бой",
    contribution: "пуццолановая активность, теплостойкость, рециклинг",
    risk: "нестабильная пористость и водопотребность"
  },
  {
    key: "expandedClay",
    labels: ["керамзит", "керамзитовый песок", "керамзитовая крошка"],
    name: "керамзитовый заполнитель",
    contribution: "легкость, теплоизоляция, крупнопористый каркас",
    risk: "водопоглощение и снижение прочности тонких изделий"
  }
];

materialDictionary.push(...materialExtensions);

Object.assign(equipmentCatalog, {
  laserAnalyzer: {
    name: "Лазерный анализатор частиц",
    spec: "d10/d50/d90 от 0.1 до 1000 мкм; мокрый и сухой режим",
    role: "точный контроль помола, микрокремнезема, метакаолина и стеклянной муки"
  },
  blaine: {
    name: "Прибор Блейна / воздухопроницаемость",
    spec: "удельная поверхность цемента, золы, шлака и микронаполнителей",
    role: "быстрый производственный контроль активности порошков"
  },
  moistureMeter: {
    name: "Влагомер сырья",
    spec: "0-30%; экспресс-контроль песка, глины, перлита и древесины",
    role: "коррекция воды затворения и стабильность партии"
  },
  flowTable: {
    name: "Стол расплыва / вискозиметр",
    spec: "расплыв, тиксотропия, рабочее окно смеси",
    role: "контроль реологии до формования или нанесения"
  },
  climateChamber: {
    name: "Климатическая камера",
    spec: "10-60 °C; RH 30-95%; циклы влажность-сушка",
    role: "моделирование эксплуатации, усадки и набора прочности"
  },
  freezeThaw: {
    name: "Камера морозостойкости",
    spec: "-30...+30 °C; 25-150 циклов",
    role: "валидация фасадов, дорог, наружных штукатурок и геополимеров"
  },
  thermalMeter: {
    name: "Измеритель теплопроводности",
    spec: "0.03-2.0 Вт/мК; плиты, блоки, штукатурки",
    role: "оценка теплоизоляционных материалов"
  },
  acousticStand: {
    name: "Акустический стенд",
    spec: "Rw, звукопоглощение, импедансная труба для образцов",
    role: "проверка перегородок, панелей и пористых плит"
  },
  fireFurnace: {
    name: "Печь огневых испытаний",
    spec: "до 1000-1100 °C; негорючесть, потеря массы, трещинообразование",
    role: "первичная оценка огнестойкости до сертификации"
  },
  autoclave: {
    name: "Автоклав / камера тепловлажностной обработки",
    spec: "до 180 °C и 0.8-1.2 МПа для силикатных и ячеистых материалов",
    role: "ускоренный синтез гидросиликатов кальция и стабилизация блоков"
  },
  foamGenerator: {
    name: "Пеногенератор",
    spec: "плотность пены 40-80 г/л; стабильность 30-60 мин",
    role: "получение ячеистых бетонов, легких штукатурок и теплоизоляционных блоков"
  },
  extruder: {
    name: "Шнековый экструдер",
    spec: "ленточная подача; влажность массы 16-24%",
    role: "формование глино-известковых и керамико-минеральных изделий"
  }
});

const standardsCatalog = [
  {
    id: "gost-10180",
    title: "ГОСТ 10180",
    area: "Бетоны. Методы определения прочности по контрольным образцам",
    applies: ["foundation", "floor", "roads", "walls"],
    note: "Сжатие и изгиб для бетонных и геополимерных составов; редакцию нужно сверять перед сертификацией."
  },
  {
    id: "gost-12730",
    title: "ГОСТ 12730",
    area: "Бетоны. Плотность, водопоглощение, пористость и водонепроницаемость",
    applies: ["foundation", "facade", "floor", "roads", "walls"],
    note: "База для водопоглощения, плотности и открытой пористости."
  },
  {
    id: "gost-5802",
    title: "ГОСТ 5802",
    area: "Растворы строительные. Методы испытаний",
    applies: ["facade", "walls", "ceiling"],
    note: "Подходит для штукатурок, ремонтных паст и кладочных растворов."
  },
  {
    id: "gost-30244",
    title: "ГОСТ 30244",
    area: "Материалы строительные. Методы испытаний на горючесть",
    applies: ["ceiling", "facade", "walls"],
    note: "Нужен для огнезащитных панелей, био-плит и вермикулитовых систем."
  },
  {
    id: "gost-7076",
    title: "ГОСТ 7076",
    area: "Материалы и изделия строительные. Метод определения теплопроводности",
    applies: ["walls", "facade", "ceiling"],
    note: "Ключевой стандарт для перлитовых, керамзитовых и био-изоляционных материалов."
  },
  {
    id: "iso-679",
    title: "ISO 679",
    area: "Cement. Test methods. Determination of strength",
    applies: ["foundation", "floor", "roads", "walls"],
    note: "Международный ориентир для прочности цементных растворов и сравнительных матриц."
  },
  {
    id: "iso-8302",
    title: "ISO 8302",
    area: "Thermal insulation. Guarded hot plate",
    applies: ["walls", "facade", "ceiling"],
    note: "Международный ориентир для теплопроводности теплоизоляционных изделий."
  },
  {
    id: "iso-1182",
    title: "ISO 1182",
    area: "Reaction to fire tests. Non-combustibility test",
    applies: ["ceiling", "facade", "walls"],
    note: "Подходит для первичной карты огневых требований по негорючим материалам."
  },
  {
    id: "iso-12572",
    title: "ISO 12572",
    area: "Hygrothermal performance. Water vapour transmission",
    applies: ["facade", "walls"],
    note: "Полезно для фасадных и штукатурных систем, где важна паропроницаемость."
  }
];

const productExtensions = [
  {
    id: "perlite-geo-block",
    title: "Перлит-геополимерный теплоизоляционный блок",
    code: "PGB-THERMO",
    sectors: ["inorganic", "infra", "composite"],
    zones: ["walls", "facade", "ceiling"],
    methodBoost: ["hybrid", "nano"],
    matchMaterials: ["perlite", "metakaolin", "slag", "liquidGlass", "microsilica", "superplasticizer"],
    visual:
      "radial-gradient(circle at 30% 28%, rgba(235,238,231,.82) 0 4%, transparent 5%), radial-gradient(circle at 64% 62%, rgba(190,205,198,.62) 0 6%, transparent 7%), linear-gradient(135deg, #c8d1cd, #5d706d 52%, #111417)",
    basis:
      "Перлит снижает плотность и теплопроводность, а геополимерная матрица связывает легкий заполнитель без сильной усадки. Микрокремнезем уплотняет межфазную зону.",
    summary:
      "Легкий блок для ненесущих стен, теплых перегородок и фасадных вставок. Главная задача - удержать теплоизоляцию без разрушения перлита при смешивании.",
    uniqueness:
      "Сочетает легкий перлитовый каркас с минеральной геополимерной связкой: меньше цемента, ниже теплопроводность и лучше огнестойкость, чем у обычных легких цементных растворов.",
    recipe: [
      { name: "Вспученный перлит 0.5-2.5 мм", pct: 38, role: "легкий теплоизоляционный заполнитель" },
      { name: "Метакаолин / активная зола", pct: 24, role: "алюмосиликатная реакционная фаза" },
      { name: "Жидкое стекло", pct: 10, role: "щелочная активация и минерализация" },
      { name: "Микрокремнезем", pct: 5, role: "уплотнение пор и рост водостойкости" },
      { name: "Кварцевый песок 0.1-0.6 мм", pct: 12, role: "скелет и контроль усадки" },
      { name: "Суперпластификатор", pct: 0.6, role: "снижение воды и защита структуры перлита" },
      { name: "Вода", pct: 18, role: "В/Т 0.30-0.38 с коррекцией по влажности перлита" }
    ],
    specs: [
      { name: "Плотность", synth: "520-680 кг/м3", standard: "700-900 кг/м3", impact: "легкие перегородки и снижение нагрузки" },
      { name: "Теплопроводность", synth: "0.11-0.16 Вт/мК", standard: "0.18-0.25", impact: "теплоизоляционный слой" },
      { name: "Сжатие", synth: "3.0-5.0 МПа", standard: "2.5-4.0 МПа", impact: "ненесущие блоки и заполнение каркаса" },
      { name: "Водопоглощение", synth: "16-22%", standard: "22-30%", impact: "нужна гидрофобизация фасада" }
    ],
    chart: [
      { label: "Плотность", std: 820, syn: 600, max: 1000 },
      { label: "Теплопроводность", std: 0.22, syn: 0.14, max: 0.3 },
      { label: "Сжатие", std: 3.2, syn: 4.2, max: 6 },
      { label: "Водопоглощение", std: 27, syn: 19, max: 35 }
    ],
    applications: [
      { title: "Теплые перегородки", text: "Низкая масса и умеренная прочность для внутренних стен." },
      { title: "Фасадные вставки", text: "Требует водоотталкивающей обработки и морозной проверки." },
      { title: "Огнезащитные короба", text: "Минеральная матрица и перлит выдерживают нагрев без горения." }
    ],
    equipment: ["moistureMeter", "sieve", "dosing", "forcedMixer", "flowTable", "molds", "vibro", "climateChamber", "thermalMeter", "press", "freezeThaw"],
    technology: [
      { name: "Предувлажнение перлита", text: "Перлит стабилизируется по влажности, чтобы не забирать воду из матрицы.", critical: "влажность перлита 8-12%" },
      { name: "Активация матрицы", text: "Метакаолин, микрокремнезем и жидкое стекло смешиваются до однородного связующего.", critical: "pH и температура смеси" },
      { name: "Деликатное смешивание", text: "Перлит вводится последним на низкой скорости.", critical: "не дробить гранулы перлита" },
      { name: "Формование и выдержка", text: "Блоки формуются без сильного виброуплотнения, затем выдерживаются во влажной среде.", critical: "RH 70-90% первые 48 ч" }
    ],
    research: [
      { phase: "DOE-P", aim: "Перлит 30/40/50%", method: "плотность, теплопроводность, сжатие", expected: "оптимум 35-42%" },
      { phase: "ALK", aim: "Модуль жидкого стекла", method: "pH, высолы, прочность", expected: "минимум высолов при достаточной прочности" },
      { phase: "THERM", aim: "Теплопроводность", method: "ГОСТ 7076 / ISO 8302", expected: "0.11-0.16 Вт/мК" },
      { phase: "FROST", aim: "Фасадная пригодность", method: "25-50 циклов замораживания", expected: "потеря прочности <15%" }
    ],
    market: [
      { name: "Вспученный перлит", source: "рынок теплоизоляции / импорт и локальные поставщики", price: "ориентир: средний, зависит от фракции", stock: "medium" },
      { name: "Метакаолин / активная зола", source: "керамические и энергетические отходы", price: "переменная, нужна лабораторная активность", stock: "medium" }
    ],
    risks: [
      "Перлит легко дробится при агрессивном смешивании.",
      "Жидкое стекло может давать высолы и щелочную опасность.",
      "Для фасада критичны морозостойкость и гидрофобизация."
    ]
  },
  {
    id: "basalt-fc-board",
    title: "Базальт-фиброцементная фасадная плита",
    code: "BFC-FACADE",
    sectors: ["inorganic", "composite", "finish"],
    zones: ["facade", "walls"],
    methodBoost: ["conventional", "hybrid", "nano"],
    matchMaterials: ["cement", "basalt", "fiber", "microsilica", "sand", "hydrophobe", "superplasticizer"],
    visual:
      "repeating-linear-gradient(155deg, rgba(20,201,220,.18) 0 2px, transparent 2px 34px), linear-gradient(135deg, #9a9fa2, #41464a 48%, #0b0d10)",
    basis:
      "Цементная матрица дает водостойкость, базальтовая фибра повышает изгибную прочность, а микрокремнезем снижает капиллярную пористость.",
    summary:
      "Фасадная плита для навесных систем, вентфасадов и наружных коробов. Сильная сторона - высокая долговечность, огнестойкость и работа во влажной среде.",
    uniqueness:
      "Базальтовая фибра лучше совместима с минеральной матрицей, чем органическая, а гидрофобизация снижает водопоглощение без перехода к дорогим полимерным композитам.",
    recipe: [
      { name: "Портландцемент CEM I/CEM II", pct: 45, role: "водостойкая матрица" },
      { name: "Кварцевый песок 0.1-0.8 мм", pct: 28, role: "зерновой скелет" },
      { name: "Базальтовая мука", pct: 12, role: "плотность и микронаполнитель" },
      { name: "Базальтовая фибра 6-18 мм", pct: 2.2, role: "изгиб и ударная вязкость" },
      { name: "Микрокремнезем", pct: 4, role: "уплотнение цементного камня" },
      { name: "Гидрофобизатор силан/силоксан", pct: 0.6, role: "снижение водопоглощения" },
      { name: "Вода", pct: 24, role: "В/Ц 0.32-0.38" }
    ],
    specs: [
      { name: "Изгиб", synth: "10-14 МПа", standard: "7-10 МПа", impact: "стойкость фасадной панели к ветру и монтажу" },
      { name: "Водопоглощение", synth: "8-12%", standard: "14-18%", impact: "наружная долговечность" },
      { name: "Морозостойкость", synth: "F100-F150", standard: "F50-F100", impact: "фасады и перепады температур" },
      { name: "Плотность", synth: "1550-1750 кг/м3", standard: "1450-1800 кг/м3", impact: "жесткость и крепление" }
    ],
    chart: [
      { label: "Изгиб", std: 8.5, syn: 12, max: 16 },
      { label: "Водопоглощение", std: 16, syn: 10, max: 22 },
      { label: "Морозостойкость", std: 75, syn: 125, max: 160 },
      { label: "Плотность", std: 1650, syn: 1650, max: 2000 }
    ],
    applications: [
      { title: "Навесной фасад", text: "Плита для подсистемы с механическим креплением." },
      { title: "Наружные технические короба", text: "Влагостойкость и негорючая минеральная база." },
      { title: "Цокольные зоны", text: "Нужна проверка ударной прочности и крепежа." }
    ],
    equipment: ["laserAnalyzer", "moistureMeter", "dosing", "forcedMixer", "flowTable", "molds", "vibro", "climateChamber", "freezeThaw", "fireFurnace", "press"],
    technology: [
      { name: "Фракционный контроль", text: "Песок, базальтовая мука и микрокремнезем проверяются по распределению частиц.", critical: "d90 базальта <120 мкм" },
      { name: "Диспергирование фибры", text: "Фибра вводится постепенно, чтобы не образовывать пучки.", critical: "нет комков фибры" },
      { name: "Вибропрессование", text: "Смесь уплотняется в формах до заданной толщины.", critical: "отклонение толщины <1.5 мм" },
      { name: "Влажное твердение", text: "Плиты выдерживаются во влажной камере, затем сушатся.", critical: "минимум 7 суток до механики" }
    ],
    research: [
      { phase: "FIBER", aim: "Фибра 1/2/3%", method: "изгиб, удар, расслоение", expected: "оптимум 1.8-2.4%" },
      { phase: "WATER", aim: "Гидрофобизация", method: "водопоглощение, паропроницаемость", expected: "минус 30-45% воды" },
      { phase: "FROST", aim: "Морозостойкость", method: "50/100/150 циклов", expected: "F100 как минимальная цель" },
      { phase: "FIRE", aim: "Огневая реакция", method: "ГОСТ 30244 / ISO 1182", expected: "негорючая минеральная система" }
    ],
    market: [
      { name: "Цемент", source: "локальные цементные заводы и дилеры", price: "ориентир: высокий вес в себестоимости", stock: "high" },
      { name: "Базальтовая фибра", source: "локальные/региональные поставки", price: "средне-высокая, зависит от длины", stock: "medium" }
    ],
    risks: [
      "Фибра может комковаться и снижать качество поверхности.",
      "Микрокремнезем требует аспирации и точного дозирования.",
      "Фасадная система требует проверки крепежа и морозостойкости."
    ]
  },
  {
    id: "ceramic-lime-plaster",
    title: "Керамико-известковая реставрационная штукатурка",
    code: "CLP-RESTORE",
    sectors: ["ceramic", "finish", "inorganic"],
    zones: ["facade", "walls"],
    methodBoost: ["conventional", "hybrid"],
    matchMaterials: ["lime", "ceramicWaste", "sand", "metakaolin", "hydrophobe", "clay"],
    visual:
      "repeating-linear-gradient(20deg, rgba(244,184,74,.16) 0 3px, transparent 3px 22px), linear-gradient(135deg, #b17b4a, #473322 52%, #0a0807)",
    basis:
      "Керамический бой и метакаолин дают мягкую пуццолановую активность, а известь обеспечивает паропроницаемость и совместимость с исторической кладкой.",
    summary:
      "Штукатурка для реставрации кирпичных фасадов, старой кладки и паропроницаемых стен. Идея - заменить жесткий цемент мягкой минеральной системой.",
    uniqueness:
      "Материал не запирает влагу в стене, работает мягче цементной штукатурки и использует керамический бой как активный вторичный наполнитель.",
    recipe: [
      { name: "Воздушная известь / известковое тесто", pct: 28, role: "эластичная матрица и карбонизация" },
      { name: "Керамическая мука / бой кирпича", pct: 24, role: "пуццолановый наполнитель" },
      { name: "Кварцевый песок 0.1-1.2 мм", pct: 36, role: "скелет и фактура" },
      { name: "Метакаолин", pct: 5, role: "ранняя активность и водостойкость" },
      { name: "Бентонитовая глина", pct: 2, role: "удержание воды и пластичность" },
      { name: "Гидрофобизатор", pct: 0.4, role: "снижение дождевого подсоса" },
      { name: "Вода", pct: 24, role: "рабочая консистенция" }
    ],
    specs: [
      { name: "Адгезия", synth: "0.45-0.75 МПа", standard: "0.25-0.5 МПа", impact: "совместимость со старой кладкой" },
      { name: "Паропроницаемость", synth: "высокая", standard: "средняя", impact: "стена не запирает влагу" },
      { name: "Сжатие", synth: "2.5-5 МПа", standard: "1.5-4 МПа", impact: "мягкая реставрационная система" },
      { name: "Водопоглощение", synth: "10-16%", standard: "16-24%", impact: "дождевой фасад с гидрофобизацией" }
    ],
    chart: [
      { label: "Адгезия", std: 0.4, syn: 0.65, max: 1 },
      { label: "Паропроницаемость", std: 65, syn: 88, max: 100 },
      { label: "Сжатие", std: 3, syn: 4, max: 6 },
      { label: "Водопоглощение", std: 20, syn: 13, max: 28 }
    ],
    applications: [
      { title: "Исторический кирпич", text: "Паропроницаемая штукатурка без жесткого цементного слоя." },
      { title: "Фасадный ремонт", text: "Подходит для мягких оснований и локальных реставраций." },
      { title: "Интерьерные минеральные стены", text: "Фактурная известково-керамическая поверхность." }
    ],
    equipment: ["crusher", "ballMill", "sieve", "moistureMeter", "dosing", "forcedMixer", "flowTable", "climateChamber", "freezeThaw", "press"],
    technology: [
      { name: "Помол керамического боя", text: "Бой кирпича измельчается и классифицируется по фракциям.", critical: "нет солевых загрязнений" },
      { name: "Известковый премикс", text: "Известь, керамическая мука, метакаолин и песок смешиваются сухим способом.", critical: "равномерность цвета и зерна" },
      { name: "Созревание раствора", text: "После затворения смесь выдерживается 10-20 мин и перемешивается повторно.", critical: "пластичность без водоотделения" },
      { name: "Нанесение слоями", text: "Наносится в 2-3 слоя с контролем влажного твердения.", critical: "не сушить на солнце первые 48 ч" }
    ],
    research: [
      { phase: "BRICK", aim: "Активность керамической муки", method: "прочность и водостойкость", expected: "рост после 28-56 суток" },
      { phase: "VAPOR", aim: "Паропроницаемость", method: "ISO 12572", expected: "сохранить высокую диффузию" },
      { phase: "SALT", aim: "Солевая стойкость", method: "циклы соль-сушка", expected: "нет отслаивания" },
      { phase: "FIELD", aim: "Пробный фасад 10 м2", method: "трещины, цвет, адгезия", expected: "стабильность 90 дней" }
    ],
    market: [
      { name: "Керамический бой", source: "кирпичные цеха и демонтаж", price: "низкая, логистика важнее сырья", stock: "medium" },
      { name: "Известь", source: "локальные поставщики стройматериалов", price: "низко-средняя", stock: "high" }
    ],
    risks: [
      "Керамический бой может содержать соли и загрязнения.",
      "Известь набирает прочность медленно и требует выдержки.",
      "Фасадная долговечность зависит от влажного ухода и паропроницаемости."
    ]
  }
];

const generatedVariantSeeds = [
  {
    id: "acoustic-gypsum-basalite",
    title: "Акустическая гипсо-базальтовая панель",
    code: "AGB-ACOUSTIC",
    sectors: ["inorganic", "finish", "composite"],
    zones: ["walls", "ceiling"],
    matchMaterials: ["gypsum", "basalt", "clay", "fiber"],
    basis: "Пористая гипсовая матрица гасит звук, базальтовая мука добавляет массу, а фибра снижает риск трещин.",
    application: "акустические перегородки и облицовки",
    role: "звукопоглощение, огнестойкость, сухой монтаж",
    equipment: ["ballMill", "sieve", "dryer", "dosing", "forcedMixer", "molds", "vibro", "curing", "press"],
    stock: "high"
  },
  {
    id: "basalt-thermal-plaster",
    title: "Базальт-перлитовая теплоизоляционная штукатурка",
    code: "BPT-PLASTER",
    sectors: ["inorganic", "finish"],
    zones: ["facade", "walls", "ceiling"],
    matchMaterials: ["basalt", "perlite", "lime", "cement", "hydrophobe"],
    basis: "Перлит снижает теплопроводность, базальтовая мука укрепляет минеральный скелет, известь сохраняет паропроницаемость.",
    application: "теплая фасадная и внутренняя штукатурка",
    role: "теплоизоляция, паропроницаемость, легкая масса",
    equipment: ["sieve", "dryer", "dosing", "forcedMixer", "flowTable", "climateChamber", "thermalMeter"],
    stock: "medium"
  },
  {
    id: "cement-clay-wall-block",
    title: "Цементно-глинистый стеновой блок",
    code: "CCB-WALL",
    sectors: ["inorganic", "ceramic"],
    zones: ["walls", "foundation"],
    matchMaterials: ["cement", "clay", "sand", "lime"],
    basis: "Цемент дает раннюю прочность, глина улучшает формуемость, песок стабилизирует усадку и геометрию.",
    application: "стеновые блоки для малой этажности",
    role: "несущая способность, низкая себестоимость, местное сырье",
    equipment: ["crusher", "sieve", "dosing", "forcedMixer", "press", "molds", "curing", "moistureMeter"],
    stock: "high"
  },
  {
    id: "geo-facade-tile",
    title: "Геополимерная фасадная плитка",
    code: "GFT-FACADE",
    sectors: ["inorganic", "finish", "composite"],
    zones: ["facade", "walls"],
    matchMaterials: ["slag", "metakaolin", "liquidGlass", "microsilica", "sand"],
    basis: "Алкали-активированная матрица повышает водостойкость и раннюю прочность без обжига керамики.",
    application: "тонкая фасадная плитка и облицовка",
    role: "водостойкость, морозостойкость, безобжиговая технология",
    equipment: ["dosing", "forcedMixer", "flowTable", "molds", "vibro", "climateChamber", "freezeThaw", "press"],
    stock: "medium"
  },
  {
    id: "mineral-dry-adhesive",
    title: "Минеральный плиточный клей с базальтовым наполнителем",
    code: "MBA-ADHESIVE",
    sectors: ["inorganic", "finish"],
    zones: ["facade", "floor", "walls"],
    matchMaterials: ["cement", "basalt", "sand", "polymer", "superplasticizer"],
    basis: "Базальтовая мука уплотняет контактную зону, полимер повышает адгезию, фракционный песок держит слой.",
    application: "плиточный клей и ремонтная сухая смесь",
    role: "адгезия, водостойкость, стабильная реология",
    equipment: ["sieve", "dryer", "dosing", "forcedMixer", "flowTable", "dust"],
    stock: "high"
  },
  {
    id: "ceramic-foam-block",
    title: "Керамико-пористый легкий блок",
    code: "CFB-LIGHT",
    sectors: ["ceramic", "inorganic"],
    zones: ["walls", "facade"],
    matchMaterials: ["ceramicWaste", "clay", "perlite", "lime"],
    basis: "Керамический бой работает как жесткий минеральный наполнитель, перлит снижает массу и теплопроводность.",
    application: "легкие блоки для ненесущих стен",
    role: "низкая плотность, теплоизоляция, переработка боя",
    equipment: ["crusher", "ballMill", "sieve", "dosing", "forcedMixer", "molds", "vibro", "climateChamber"],
    stock: "medium"
  },
  {
    id: "polymer-mineral-waterproof",
    title: "Полимер-минеральная гидроизоляционная мастика",
    code: "PMW-COAT",
    sectors: ["polymer", "finish", "inorganic"],
    zones: ["foundation", "floor", "facade"],
    matchMaterials: ["polymer", "cement", "microsilica", "hydrophobe", "sand"],
    basis: "Полимерная фаза закрывает капилляры, цементная фаза дает минеральную адгезию и совместимость с бетоном.",
    application: "гидроизоляция цоколей, полов и влажных зон",
    role: "водонепроницаемость, адгезия, трещиностойкость",
    equipment: ["dosing", "forcedMixer", "flowTable", "climateChamber", "press"],
    stock: "medium"
  },
  {
    id: "basalt-fiber-screed",
    title: "Базальт-фиброармированная сухая стяжка",
    code: "BFS-SCREED",
    sectors: ["inorganic", "composite"],
    zones: ["floor", "walls"],
    matchMaterials: ["cement", "basalt", "fiber", "sand", "superplasticizer"],
    basis: "Базальтовая фибра снижает усадочные трещины, а базальтовая мука уплотняет цементный камень.",
    application: "быстротвердеющая стяжка и ремонт пола",
    role: "трещиностойкость, износостойкость, быстрый набор прочности",
    equipment: ["sieve", "dryer", "dosing", "forcedMixer", "flowTable", "press", "climateChamber"],
    stock: "high"
  },
  {
    id: "perlite-acoustic-board",
    title: "Перлитовая акустическая плита",
    code: "PAB-SOUND",
    sectors: ["inorganic", "finish"],
    zones: ["ceiling", "walls"],
    matchMaterials: ["perlite", "gypsum", "fiber", "lime"],
    basis: "Перлит формирует легкую открытую пористость, гипс дает огнестойкую матрицу, волокно стабилизирует изгиб.",
    application: "подвесные потолки и акустические панели",
    role: "звукопоглощение, малый вес, негорючесть",
    equipment: ["sieve", "dosing", "forcedMixer", "molds", "vibro", "curing", "thermalMeter"],
    stock: "medium"
  },
  {
    id: "glass-ceramic-terrazzo",
    title: "Стекло-керамический терраццо-композит",
    code: "GCT-TERRAZZO",
    sectors: ["ceramic", "finish", "composite"],
    zones: ["floor", "facade", "walls"],
    matchMaterials: ["glassWaste", "ceramicWaste", "cement", "polymer", "sand"],
    basis: "Стеклянная и керамическая крошка создают декоративный заполнитель, цементно-полимерная матрица держит истирание.",
    application: "декоративные плиты, полы и фасадные элементы",
    role: "декор, износостойкость, переработка отходов",
    equipment: ["crusher", "sieve", "dosing", "forcedMixer", "molds", "vibro", "polisher", "press"],
    stock: "medium"
  },
  {
    id: "slag-alkali-brick",
    title: "Шлакощелочной безобжиговый кирпич",
    code: "SAB-BRICK",
    sectors: ["inorganic", "infra"],
    zones: ["walls", "foundation", "roads"],
    matchMaterials: ["slag", "liquidGlass", "sand", "lime"],
    basis: "Гранулированный шлак активируется щелочным раствором и формирует плотную минеральную матрицу без обжига.",
    application: "безобжиговый кирпич и блок",
    role: "прочность, утилизация шлака, снижение энергии",
    equipment: ["crusher", "sieve", "dosing", "forcedMixer", "press", "molds", "curing", "press"],
    stock: "medium"
  },
  {
    id: "lime-hemp-board",
    title: "Известково-целлюлозная био-панель",
    code: "LHB-BIO",
    sectors: ["bio", "inorganic", "finish"],
    zones: ["walls", "ceiling"],
    matchMaterials: ["lime", "wood", "fiber", "clay"],
    basis: "Известковая минерализация снижает горючесть органической частицы, а целлюлоза удерживает низкую плотность.",
    application: "легкие внутренние панели и утепляющие вкладыши",
    role: "низкая плотность, теплоизоляция, био-сырье",
    equipment: ["dryer", "dosing", "forcedMixer", "molds", "press", "curing", "thermalMeter"],
    stock: "medium"
  },
  {
    id: "foamed-gypsum-block",
    title: "Пеногипсовый легкий блок",
    code: "FGB-LITE",
    sectors: ["inorganic", "finish"],
    zones: ["walls", "ceiling"],
    matchMaterials: ["gypsum", "lime", "polymer", "fiber"],
    basis: "Пенообразование снижает плотность, гипс сохраняет огневой потенциал, волокно держит кромку блока.",
    application: "легкие перегородочные блоки",
    role: "малый вес, огнестойкость, скорость монтажа",
    equipment: ["dosing", "forcedMixer", "foamGenerator", "molds", "curing", "press"],
    stock: "high"
  },
  {
    id: "drainage-paver",
    title: "Дренажная тротуарная плитка",
    code: "DTP-PAVER",
    sectors: ["infra", "inorganic"],
    zones: ["roads", "floor"],
    matchMaterials: ["cement", "basalt", "sand", "slag", "superplasticizer"],
    basis: "Крупная открытая пористость пропускает воду, базальтовый заполнитель повышает истираемость и морозостойкость.",
    application: "водопроницаемые дорожки и благоустройство",
    role: "дренаж, морозостойкость, снижение луж",
    equipment: ["sieve", "dosing", "forcedMixer", "press", "molds", "curing", "freezeThaw"],
    stock: "high"
  },
  {
    id: "basalt-wool-waste-panel",
    title: "Панель из отходов базальтовой ваты",
    code: "BWW-PANEL",
    sectors: ["composite", "inorganic", "finish"],
    zones: ["walls", "ceiling", "facade"],
    matchMaterials: ["basalt", "fiber", "gypsum", "cement", "polymer"],
    basis: "Волокнистый базальтовый отход используется как армирующий и теплоизоляционный наполнитель после паспортизации.",
    application: "перегородочные и теплоизоляционные панели",
    role: "переработка отходов, теплоизоляция, огнестойкость",
    equipment: ["shredder", "sieve", "dust", "dosing", "forcedMixer", "molds", "press", "thermalMeter"],
    stock: "medium"
  },
  {
    id: "magnesia-basalt-board",
    title: "Магнезиально-базальтовая огнестойкая плита",
    code: "MBB-FIRE",
    sectors: ["inorganic", "composite"],
    zones: ["ceiling", "walls", "facade"],
    matchMaterials: ["magnesia", "basalt", "fiber", "perlite"],
    basis: "Магнезиальное вяжущее дает огнестойкую матрицу, базальтовая фибра работает на изгиб и термостойкость.",
    application: "огнезащитная облицовка и технические короба",
    role: "огнестойкость, изгиб, малое дымообразование",
    equipment: ["dosing", "forcedMixer", "molds", "press", "curing", "fireFurnace", "press"],
    stock: "medium"
  },
  {
    id: "marble-lime-finish",
    title: "Мраморно-известковая финишная смесь",
    code: "MLF-FINISH",
    sectors: ["finish", "inorganic"],
    zones: ["walls", "facade"],
    matchMaterials: ["lime", "marble", "sand", "polymer", "hydrophobe"],
    basis: "Мраморная мука дает белизну и плотную фактуру, известь сохраняет паропроницаемость, полимер снижает осыпание.",
    application: "декоративная штукатурка и финишное покрытие",
    role: "декор, паропроницаемость, гладкая поверхность",
    equipment: ["ballMill", "sieve", "dryer", "dosing", "forcedMixer", "flowTable"],
    stock: "high"
  },
  {
    id: "xps-mineral-hybrid",
    title: "Минерально-полимерная сэндвич-панель",
    code: "MPH-SANDWICH",
    sectors: ["polymer", "composite", "finish"],
    zones: ["facade", "walls", "ceiling"],
    matchMaterials: ["polymer", "cement", "fiber", "basalt", "hydrophobe"],
    basis: "Полимерный теплоизоляционный сердечник защищается минеральной оболочкой для огневой и ударной стойкости.",
    application: "фасадные и интерьерные сэндвич-панели",
    role: "теплоизоляция, ударная защита, легкий монтаж",
    equipment: ["dosing", "forcedMixer", "molds", "press", "thermalMeter", "fireFurnace"],
    stock: "medium"
  },
  {
    id: "basalt-polymer-profile",
    title: "Базальтополимерный строительный профиль",
    code: "BPP-PROFILE",
    sectors: ["composite", "polymer"],
    zones: ["facade", "walls", "roads"],
    matchMaterials: ["basalt", "fiber", "polymer", "resin"],
    basis: "Непрерывное базальтовое волокно работает на растяжение, полимерная матрица защищает от влаги и коррозии.",
    application: "композитные профили, решетки и фасадные подсистемы",
    role: "коррозионная стойкость, малый вес, высокая прочность",
    equipment: ["dosing", "pultrusion", "dryer", "press", "climateChamber", "thermalMeter"],
    stock: "medium"
  }
];

function createGeneratedProduct(seed, index) {
  const materialNames = {
    gypsum: "Гипсовое вяжущее",
    basalt: "Базальтовая мука / фибра",
    clay: "Бентонитовая глина",
    fiber: "Минеральная фибра",
    perlite: "Вспученный перлит",
    lime: "Известь",
    cement: "Портландцемент",
    sand: "Фракционный песок",
    hydrophobe: "Гидрофобизатор",
    metakaolin: "Метакаолин",
    slag: "Активный шлак",
    liquidGlass: "Жидкое стекло",
    microsilica: "Микрокремнезем",
    superplasticizer: "Суперпластификатор",
    ceramicWaste: "Керамический бой",
    polymer: "Полимерная добавка",
    glassWaste: "Стеклянная крошка",
    wood: "Древесная / целлюлозная частица",
    magnesia: "Магнезиальное вяжущее",
    marble: "Мраморная мука",
    resin: "Полимерная смола"
  };
  const palette =
    seed.sectors.includes("polymer") || seed.sectors.includes("composite")
      ? "repeating-linear-gradient(135deg, rgba(20,201,220,.2) 0 3px, transparent 3px 30px), linear-gradient(135deg, #6d7378, #24282d 52%, #0b0d10)"
      : seed.sectors.includes("bio")
        ? "radial-gradient(circle at 42% 38%, rgba(170,116,67,.7), transparent 22%), linear-gradient(135deg, #765336, #2c241c 55%, #0b0907)"
        : seed.sectors.includes("finish")
          ? "linear-gradient(135deg, #b78456, #5c4130 50%, #0d0b0a)"
          : "linear-gradient(135deg, #9aa1a3, #4a4f52 50%, #0c0f12)";
  const recipeBase = seed.matchMaterials.slice(0, 5).map((key, materialIndex) => ({
    name: materialNames[key] || key,
    pct: [36, 24, 16, 8, 3][materialIndex] ?? 2,
    role:
      materialIndex === 0
        ? "основная матрица"
        : materialIndex === 1
          ? "минеральный скелет и модификация"
          : materialIndex === 2
            ? "реология и стабильность"
            : "функциональная добавка"
  }));
  return {
    id: seed.id,
    title: seed.title,
    code: seed.code,
    sectors: seed.sectors,
    zones: seed.zones,
    methodBoost: seed.methodBoost || ["conventional", "hybrid", "nano"],
    matchMaterials: seed.matchMaterials,
    visual: seed.visual || palette,
    basis: seed.basis,
    summary: `${seed.title} для направления: ${seed.application}. Логика продукта - ${seed.role}.`,
    uniqueness: `Альтернативная инженерная гипотеза: ${seed.basis}`,
    recipe: [
      ...recipeBase,
      { name: "Вода / технологическая жидкость", pct: seed.sectors.includes("polymer") ? 12 : 22, role: "затворение, диспергирование и формуемость" }
    ],
    specs: [
      { name: "Прочность", synth: `${6 + (index % 6)}-${9 + (index % 7)} МПа`, standard: "рыночный ориентир зависит от изделия", impact: "проверяется на серии контрольных образцов" },
      { name: "Плотность", synth: `${650 + index * 35}-${850 + index * 42} кг/м3`, standard: "сравнить с аналогом", impact: "влияет на монтаж, акустику и логистику" },
      { name: "Водопоглощение", synth: `${8 + (index % 5)}-${14 + (index % 6)}%`, standard: "требует лабораторной проверки", impact: "критично для фасада, пола и влажных зон" },
      { name: "Технологичность", synth: "TRL 3-5", standard: "пилотная апробация", impact: "нужна опытная партия перед закупкой линии" }
    ],
    chart: [
      { label: "Прочность", std: 5 + (index % 4), syn: 8 + (index % 6), max: 16 },
      { label: "Плотность", std: 900 + index * 18, syn: 760 + index * 24, max: 1800 },
      { label: "Вода", std: 20, syn: 12 + (index % 5), max: 28 },
      { label: "TRL", std: 3, syn: 4 + (index % 2), max: 6 }
    ],
    applications: [
      { title: seed.application, text: seed.role },
      { title: "Пилотная серия", text: "Подходит для лабораторной проверки и опытной партии 20-100 образцов." },
      { title: "Адаптация под рынок", text: "Состав корректируется под региональное сырье, оборудование и нормативную систему." }
    ],
    equipment: seed.equipment,
    technology: [
      { name: "Паспортизация сырья", text: "Отбор проб, влажность, фракционный состав и химическая совместимость.", critical: "без входного контроля рецептура нестабильна" },
      { name: "Дозирование и смешивание", text: "Сухие компоненты смешиваются до однородности, добавки вводятся по отдельному регламенту.", critical: "коэффициент вариации смеси <5%" },
      { name: "Формование", text: "Выбор литья, прессования, виброуплотнения или нанесения зависит от изделия.", critical: "не допустить расслоения и комкования" },
      { name: "Выдержка и контроль", text: "Партия выдерживается в управляемом режиме, затем проверяются базовые показатели.", critical: "фиксировать температуру, влажность и возраст образцов" }
    ],
    research: [
      { phase: "DOE-1", aim: "Доля основного наполнителя", method: "3-5 рецептурных точек", expected: "выбрать рабочий диапазон" },
      { phase: "MIX", aim: "Реология и формуемость", method: "расплыв, плотность свежей смеси, расслоение", expected: "стабильная укладка" },
      { phase: "MECH", aim: "Механика", method: "сжатие, изгиб, ударная стойкость", expected: "сравнение с аналогом" },
      { phase: "DUR", aim: "Долговечность", method: "вода, мороз/сушка, огонь или тепло по назначению", expected: "карта рисков применения" }
    ],
    market: [
      { name: recipeBase[0]?.name || "Основное сырье", source: "локальные поставщики / региональные карьеры", price: "уточнить по региону", stock: seed.stock || "medium" },
      { name: seed.application, source: "B2B / Gov / строительный рынок", price: "сравнить с аналогом", stock: "medium" }
    ],
    risks: [
      "Предварительная рецептура требует лабораторного подтверждения.",
      "Сырье разных поставщиков может менять водопотребность и прочность.",
      "Перед промышленной закупкой нужна опытная партия и технико-экономическое сравнение."
    ]
  };
}

const productMethodClassOverrides = {
  "barg-panel": ["nano"],
  "sma-pellet": ["conventional"],
  "trp-system": ["nano"],
  "geo-road": ["hybrid"],
  "bio-board": ["conventional"],
  "perlite-geo-block": ["nano"],
  "basalt-fc-board": ["nano"],
  "ceramic-lime-plaster": ["nano"],
  "acoustic-gypsum-basalite": ["nano"],
  "basalt-thermal-plaster": ["conventional"],
  "cement-clay-wall-block": ["conventional"],
  "geo-facade-tile": ["hybrid"],
  "mineral-dry-adhesive": ["nano"],
  "ceramic-foam-block": ["conventional"],
  "polymer-mineral-waterproof": ["nano"],
  "basalt-fiber-screed": ["hybrid"],
  "perlite-acoustic-board": ["conventional"],
  "glass-ceramic-terrazzo": ["hybrid"],
  "slag-alkali-brick": ["hybrid"],
  "lime-hemp-board": ["conventional"],
  "foamed-gypsum-block": ["nano"],
  "drainage-paver": ["hybrid"],
  "basalt-wool-waste-panel": ["hybrid"],
  "magnesia-basalt-board": ["nano"],
  "marble-lime-finish": ["conventional"],
  "xps-mineral-hybrid": ["hybrid"],
  "basalt-polymer-profile": ["hybrid"]
};

function inferProductMethodClasses(product) {
  if (productMethodClassOverrides[product.id]) return productMethodClassOverrides[product.id];
  const materialSet = new Set(product.matchMaterials || []);
  const equipmentSet = new Set(product.equipment || []);
  const researchText = (product.research || [])
    .map((item) => `${item.phase || ""} ${item.aim || ""} ${item.method || ""} ${item.expected || ""}`)
    .join(" ")
    .toUpperCase();
  const advancedMaterialCount = ["fiber", "microsilica", "metakaolin", "polymer", "liquidGlass", "resin", "magnesia"]
    .filter((key) => materialSet.has(key)).length;
  const hasNanoEvidence =
    advancedMaterialCount > 0 ||
    ["sem", "xrd", "laserAnalyzer"].some((id) => equipmentSet.has(id)) ||
    /SEM|EDS|XRD|MICRO|NANO|FIBER|CHEM|D50|D90/.test(researchText);
  const hasHybridEvidence =
    /DOE|PILOT|CPK|FIELD|50-200|100|BATCH|ROAD/.test(researchText) ||
    ["flowTable", "climateChamber", "freezeThaw", "thermalMeter"].some((id) => equipmentSet.has(id)) ||
    (product.equipment || []).length >= 8;
  const simpleIndustrial =
    advancedMaterialCount <= 1 &&
    ["forcedMixer", "molds", "vibro", "curing", "press", "dryer", "sieve"].some((id) => equipmentSet.has(id)) &&
    !materialSet.has("liquidGlass") &&
    !materialSet.has("resin") &&
    !materialSet.has("metakaolin");

  const conventionalScore = (simpleIndustrial ? 9 : 0) + (advancedMaterialCount ? -4 : 4);
  const nanoScore = (hasNanoEvidence ? 8 : -5) + advancedMaterialCount * 2 + (equipmentSet.has("sem") || equipmentSet.has("xrd") ? 3 : 0);
  const hybridScore = (hasHybridEvidence ? 8 : -4) + ((product.equipment || []).length >= 8 ? 3 : 0) + (equipmentSet.has("thermalMeter") || equipmentSet.has("freezeThaw") ? 2 : 0);
  const best = [
    ["conventional", conventionalScore],
    ["nano", nanoScore],
    ["hybrid", hybridScore]
  ].sort((a, b) => b[1] - a[1])[0][0];
  return [best];
}

function normalizeProductMethodClasses(productList) {
  productList.forEach((product) => {
    product.methodBoost = inferProductMethodClasses(product);
  });
}

const generatedProductVariants = generatedVariantSeeds.map(createGeneratedProduct);

products.push(...productExtensions, ...generatedProductVariants);
normalizeProductMethodClasses(products);

const productTitleI18n = {
  uz: {
    "barg-panel": "Bazalt-armaturalangan gipsbeton",
    "sma-pellet": "Sorbsiya-mineralizatsiya agro-pelleti",
    "trp-system": "Tiksotrop restavratsion pasta",
    "geo-road": "Geopolimer yo'l bog'lovchisi",
    "bio-board": "Minerallashgan bio-plita",
    "bio-min-board": "Minerallashgan bio-plita",
    "perlite-geo-block": "Perlit-geopolimer issiqlik izolyatsion bloki",
    "basalt-fc-board": "Bazalt-fibrotsement fasad plitasi",
    "ceramic-lime-plaster": "Keramika-ohak restavratsion suvoq",
    "acoustic-gypsum-basalite": "Akustik gips-bazalt panel",
    "basalt-thermal-plaster": "Bazalt-perlit issiqlik izolyatsion suvoq",
    "cement-clay-wall-block": "Sement-gilli devor bloki",
    "geo-facade-tile": "Geopolimer fasad plitkasi",
    "mineral-dry-adhesive": "Bazalt to'ldirgichli mineral plitka yelimi",
    "ceramic-foam-block": "Keramika-g'ovak yengil blok",
    "polymer-mineral-waterproof": "Polimer-mineral gidroizolyatsion mastika",
    "basalt-fiber-screed": "Bazalt-fibra armaturalangan quruq styajka",
    "perlite-acoustic-board": "Perlit akustik plita",
    "glass-ceramic-terrazzo": "Shisha-keramika terrazzo-kompozit",
    "slag-alkali-brick": "Shlak-ishqorli pishirilmagan g'isht",
    "lime-hemp-board": "Ohak-sellyuloza bio-panel",
    "foamed-gypsum-block": "Ko'pikli gips yengil blok",
    "drainage-paver": "Drenaj trotuar plitkasi",
    "basalt-wool-waste-panel": "Bazalt paxtasi chiqindisidan panel",
    "magnesia-basalt-board": "Magnezial-bazalt yong'inga chidamli plita",
    "marble-lime-finish": "Marmar-ohak finish aralashmasi",
    "xps-mineral-hybrid": "Mineral-polimer sendvich-panel",
    "basalt-polymer-profile": "Bazalt-polimer qurilish profili"
  },
  en: {
    "barg-panel": "Basalt-reinforced gypsum concrete",
    "sma-pellet": "Sorption-mineralizing agro-pellet",
    "trp-system": "Thixotropic restoration paste",
    "geo-road": "Geopolymer road binder",
    "bio-board": "Mineralized bio-board",
    "bio-min-board": "Mineralized bio-board",
    "perlite-geo-block": "Perlite-geopolymer thermal block",
    "basalt-fc-board": "Basalt fiber-cement facade board",
    "ceramic-lime-plaster": "Ceramic-lime restoration plaster",
    "acoustic-gypsum-basalite": "Acoustic gypsum-basalt panel",
    "basalt-thermal-plaster": "Basalt-perlite thermal plaster",
    "cement-clay-wall-block": "Cement-clay wall block",
    "geo-facade-tile": "Geopolymer facade tile",
    "mineral-dry-adhesive": "Mineral tile adhesive with basalt filler",
    "ceramic-foam-block": "Ceramic-porous lightweight block",
    "polymer-mineral-waterproof": "Polymer-mineral waterproofing mastic",
    "basalt-fiber-screed": "Basalt fiber-reinforced dry screed",
    "perlite-acoustic-board": "Perlite acoustic board",
    "glass-ceramic-terrazzo": "Glass-ceramic terrazzo composite",
    "slag-alkali-brick": "Alkali-activated slag unfired brick",
    "lime-hemp-board": "Lime-cellulose bio-panel",
    "foamed-gypsum-block": "Foamed gypsum lightweight block",
    "drainage-paver": "Drainage paving tile",
    "basalt-wool-waste-panel": "Basalt wool waste panel",
    "magnesia-basalt-board": "Magnesia-basalt fire-resistant board",
    "marble-lime-finish": "Marble-lime finishing mix",
    "xps-mineral-hybrid": "Mineral-polymer sandwich panel",
    "basalt-polymer-profile": "Basalt-polymer construction profile"
  },
  zh: {
    "barg-panel": "玄武岩增强石膏混凝土",
    "sma-pellet": "吸附矿化农业颗粒",
    "trp-system": "触变修复膏",
    "geo-road": "地聚合物道路胶结料",
    "bio-board": "矿化生物板",
    "bio-min-board": "矿化生物板",
    "perlite-geo-block": "珍珠岩地聚合物保温砌块",
    "basalt-fc-board": "玄武岩纤维水泥外墙板",
    "ceramic-lime-plaster": "陶瓷石灰修复砂浆",
    "acoustic-gypsum-basalite": "石膏玄武岩声学板",
    "basalt-thermal-plaster": "玄武岩珍珠岩保温砂浆",
    "cement-clay-wall-block": "水泥黏土墙体砌块",
    "geo-facade-tile": "地聚合物外墙砖",
    "mineral-dry-adhesive": "玄武岩填料矿物瓷砖胶",
    "ceramic-foam-block": "陶瓷多孔轻质砌块",
    "polymer-mineral-waterproof": "聚合物矿物防水涂料",
    "basalt-fiber-screed": "玄武岩纤维增强干式找平层",
    "perlite-acoustic-board": "珍珠岩声学板",
    "glass-ceramic-terrazzo": "玻璃陶瓷水磨石复合材料",
    "slag-alkali-brick": "碱激发矿渣免烧砖",
    "lime-hemp-board": "石灰纤维素生物板",
    "foamed-gypsum-block": "泡沫石膏轻质砌块",
    "drainage-paver": "透水铺装砖",
    "basalt-wool-waste-panel": "玄武岩棉废料板",
    "magnesia-basalt-board": "镁质玄武岩防火板",
    "marble-lime-finish": "大理石石灰饰面砂浆",
    "xps-mineral-hybrid": "矿物聚合物夹芯板",
    "basalt-polymer-profile": "玄武岩聚合物建筑型材"
  }
};

productTitleI18n.ar = {
  "barg-panel": "خرسانة جبسية مسلحة بالبازلت",
  "sma-pellet": "حبيبات زراعية معدنية ماصة",
  "trp-system": "معجون ترميم ثيكسوتروبي",
  "geo-road": "رابط جيوبوليمري للطرق",
  "bio-board": "لوح حيوي ممعدن",
  "bio-min-board": "لوح حيوي ممعدن",
  "perlite-geo-block": "بلوك عازل من البيرلايت والجيوبوليمر",
  "basalt-fc-board": "لوح واجهات أسمنتي بألياف البازلت",
  "ceramic-lime-plaster": "لياسة ترميمية من السيراميك والجير",
  "acoustic-gypsum-basalite": "لوح جبس-بازلت عازل للصوت",
  "basalt-thermal-plaster": "لياسة عزل حراري من البازلت والبيرلايت",
  "cement-clay-wall-block": "بلوك جدار أسمنتي طيني",
  "geo-facade-tile": "بلاطة واجهة جيوبوليمرية",
  "mineral-dry-adhesive": "لاصق بلاط معدني بحشو بازلتي",
  "ceramic-foam-block": "بلوك سيراميكي مسامي خفيف",
  "polymer-mineral-waterproof": "ماستيك عزل مائي بوليمري معدني",
  "basalt-fiber-screed": "سكريد جاف مسلح بألياف البازلت",
  "perlite-acoustic-board": "لوح بيرلايت صوتي",
  "glass-ceramic-terrazzo": "تيرازو مركب من الزجاج والسيراميك",
  "slag-alkali-brick": "طوب خبث قلوي غير محروق",
  "lime-hemp-board": "لوح حيوي من الجير والسليلوز",
  "foamed-gypsum-block": "بلوك جبسي رغوي خفيف",
  "drainage-paver": "بلاطة رصف تصريفية",
  "basalt-wool-waste-panel": "لوح من مخلفات الصوف البازلتي",
  "magnesia-basalt-board": "لوح مغنيسي بازلتي مقاوم للحريق",
  "marble-lime-finish": "خلطة تشطيب من رخام وجير",
  "xps-mineral-hybrid": "لوح ساندويتش معدني بوليمري",
  "basalt-polymer-profile": "بروفيل إنشائي بازلتي بوليمري"
};

productTitleI18n.tr = {
  "barg-panel": "Bazalt takviyeli alçı beton",
  "sma-pellet": "Sorbisyon-mineralizasyon agro peleti",
  "trp-system": "Tiksotropik restorasyon macunu",
  "geo-road": "Jeopolimer yol bağlayıcısı",
  "bio-board": "Mineralize biyo levha",
  "bio-min-board": "Mineralize biyo levha",
  "perlite-geo-block": "Perlit-jeopolimer ısı blok",
  "basalt-fc-board": "Bazalt lifli çimento cephe levhası",
  "ceramic-lime-plaster": "Seramik-kireç restorasyon sıvası",
  "acoustic-gypsum-basalite": "Akustik alçı-bazalt panel",
  "basalt-thermal-plaster": "Bazalt-perlit ısı yalıtım sıvası",
  "cement-clay-wall-block": "Çimento-kil duvar bloğu",
  "geo-facade-tile": "Jeopolimer cephe karosu",
  "mineral-dry-adhesive": "Bazalt dolgulu mineral karo yapıştırıcısı",
  "ceramic-foam-block": "Seramik gözenekli hafif blok",
  "polymer-mineral-waterproof": "Polimer-mineral su yalıtım mastiği",
  "basalt-fiber-screed": "Bazalt lif takviyeli kuru şap",
  "perlite-acoustic-board": "Perlit akustik levha",
  "glass-ceramic-terrazzo": "Cam-seramik terrazzo kompoziti",
  "slag-alkali-brick": "Alkali aktif cüruf pişmemiş tuğla",
  "lime-hemp-board": "Kireç-selüloz biyo panel",
  "foamed-gypsum-block": "Köpüklü alçı hafif blok",
  "drainage-paver": "Drenaj parke taşı",
  "basalt-wool-waste-panel": "Bazalt yünü atık paneli",
  "magnesia-basalt-board": "Magnezya-bazalt yangına dayanıklı levha",
  "marble-lime-finish": "Mermer-kireç bitirme harcı",
  "xps-mineral-hybrid": "Mineral-polimer sandviç panel",
  "basalt-polymer-profile": "Bazalt-polimer yapı profili"
};

const materialKeyI18n = {
  uz: {
    gypsum: "gips", basalt: "bazalt uni/fibra", clay: "gil", fiber: "mineral fibra", perlite: "perlit",
    lime: "ohak", cement: "sement", sand: "qum", hydrophobe: "gidrofob qo'shimcha", metakaolin: "metakaolin",
    slag: "shlak", liquidGlass: "suyuq shisha", microsilica: "mikrokremnezem", superplasticizer: "superplastifikator",
    ceramicWaste: "keramik chiqindi", polymer: "polimer", glassWaste: "shisha chiqindisi", wood: "sellyuloza/yog'och",
    magnesia: "magnezial bog'lovchi", marble: "marmar uni", resin: "polimer smola"
  },
  en: {
    gypsum: "gypsum", basalt: "basalt flour/fiber", clay: "clay", fiber: "mineral fiber", perlite: "expanded perlite",
    lime: "lime", cement: "cement", sand: "graded sand", hydrophobe: "hydrophobic additive", metakaolin: "metakaolin",
    slag: "activated slag", liquidGlass: "sodium silicate", microsilica: "microsilica", superplasticizer: "superplasticizer",
    ceramicWaste: "ceramic waste", polymer: "polymer", glassWaste: "glass waste", wood: "cellulose/wood particle",
    magnesia: "magnesia binder", marble: "marble powder", resin: "polymer resin"
  },
  zh: {
    gypsum: "石膏", basalt: "玄武岩粉/纤维", clay: "黏土", fiber: "矿物纤维", perlite: "膨胀珍珠岩",
    lime: "石灰", cement: "水泥", sand: "级配砂", hydrophobe: "憎水剂", metakaolin: "偏高岭土",
    slag: "活性矿渣", liquidGlass: "水玻璃", microsilica: "硅灰", superplasticizer: "高效减水剂",
    ceramicWaste: "陶瓷废料", polymer: "聚合物", glassWaste: "玻璃废料", wood: "纤维素/木质颗粒",
    magnesia: "镁质胶凝材料", marble: "大理石粉", resin: "聚合物树脂"
  }
};

materialKeyI18n.ar = {
  gypsum: "جبس",
  basalt: "دقيق/ألياف بازلت",
  clay: "طين",
  fiber: "ألياف معدنية",
  perlite: "بيرلايت ممدد",
  lime: "جير",
  cement: "أسمنت",
  sand: "رمل متدرج",
  hydrophobe: "مضاف طارد للماء",
  metakaolin: "ميتاكاولين",
  slag: "خبث منشط",
  liquidGlass: "سيليكات الصوديوم",
  microsilica: "ميكروسيليكا",
  superplasticizer: "ملدن فائق",
  ceramicWaste: "مخلفات سيراميك",
  polymer: "بوليمر",
  glassWaste: "مخلفات زجاج",
  wood: "سليلوز/جزيئات خشب",
  magnesia: "رابط مغنيسي",
  marble: "مسحوق رخام",
  resin: "راتنج بوليمري"
};

materialKeyI18n.tr = {
  gypsum: "alçı",
  basalt: "bazalt unu/lifi",
  clay: "kil",
  fiber: "mineral lif",
  perlite: "genleştirilmiş perlit",
  lime: "kireç",
  cement: "çimento",
  sand: "dereceli kum",
  hydrophobe: "hidrofob katkı",
  metakaolin: "metakaolin",
  slag: "aktive cüruf",
  liquidGlass: "sodyum silikat",
  microsilica: "mikrosilika",
  superplasticizer: "süperakışkanlaştırıcı",
  ceramicWaste: "seramik atığı",
  polymer: "polimer",
  glassWaste: "cam atığı",
  wood: "selüloz/ahşap parçacık",
  magnesia: "magnezya bağlayıcı",
  marble: "mermer tozu",
  resin: "polimer reçine"
};

const metricNameI18n = {
  uz: {
    "Сжатие": "Siqilish", "Изгиб": "Egilish", "Плотность": "Zichlik", "Водопоглощение": "Suv shimishi",
    "Прочность": "Mustahkamlik", "Морозостойкость": "Sovuqqa chidamlilik", "Теплопроводность": "Issiqlik o'tkazuvchanligi",
    "Адгезия": "Adgeziya", "Сползание": "Sirpanish", "Открытое время": "Ochiq vaqt", "Влагоемкость": "Nam sig'imi",
    "Истираемость": "Yeyilish", "Насыпная плотность": "Uyma zichlik", "Паропроницаемость": "Bug' o'tkazuvchanlik",
    "Технологичность": "Texnologiklik"
  },
  en: {
    "Сжатие": "Compression", "Изгиб": "Flexural strength", "Плотность": "Density", "Водопоглощение": "Water absorption",
    "Прочность": "Strength", "Морозостойкость": "Freeze-thaw resistance", "Теплопроводность": "Thermal conductivity",
    "Адгезия": "Adhesion", "Сползание": "Slip", "Открытое время": "Open time", "Влагоемкость": "Water capacity",
    "Истираемость": "Abrasion", "Насыпная плотность": "Bulk density", "Паропроницаемость": "Vapor permeability",
    "Технологичность": "Manufacturability"
  },
  zh: {
    "Сжатие": "抗压", "Изгиб": "抗折", "Плотность": "密度", "Водопоглощение": "吸水率",
    "Прочность": "强度", "Морозостойкость": "抗冻性", "Теплопроводность": "导热系数",
    "Адгезия": "粘结强度", "Сползание": "滑移", "Открытое время": "开放时间", "Влагоемкость": "持水率",
    "Истираемость": "耐磨性", "Насыпная плотность": "堆积密度", "Паропроницаемость": "透汽性",
    "Технологичность": "工艺适应性"
  }
};

metricNameI18n.ar = {
  "Сжатие": "مقاومة الضغط",
  "Изгиб": "مقاومة الانحناء",
  "Плотность": "الكثافة",
  "Водопоглощение": "امتصاص الماء",
  "Прочность": "المقاومة",
  "Морозостойкость": "مقاومة التجمد",
  "Теплопроводность": "الموصلية الحرارية",
  "Адгезия": "الالتصاق",
  "Сползание": "الانزلاق",
  "Открытое время": "زمن التشغيل المفتوح",
  "Влагоемкость": "سعة الاحتفاظ بالماء",
  "Истираемость": "مقاومة التآكل",
  "Насыпная плотность": "الكثافة الظاهرية",
  "Паропроницаемость": "نفاذية البخار",
  "Технологичность": "قابلية التصنيع"
};

metricNameI18n.tr = {
  "Сжатие": "Basınç dayanımı",
  "Изгиб": "Eğilme dayanımı",
  "Плотность": "Yoğunluk",
  "Водопоглощение": "Su emme",
  "Прочность": "Dayanım",
  "Морозостойкость": "Donma-çözülme dayanımı",
  "Теплопроводность": "Isıl iletkenlik",
  "Адгезия": "Yapışma",
  "Сползание": "Kayma",
  "Открытое время": "Açık bekletme süresi",
  "Влагоемкость": "Su tutma kapasitesi",
  "Истираемость": "Aşınma",
  "Насыпная плотность": "Yığın yoğunluğu",
  "Паропроницаемость": "Buhar geçirgenliği",
  "Технологичность": "Üretilebilirlik"
};

function localizedMaterialKeys(product, language = normalizedSettings().language) {
  const dictionary = materialKeyI18n[language] || materialKeyI18n.en;
  return (product.matchMaterials || []).slice(0, 4).map((key) => dictionary[key] || key);
}

function localizedZoneTitleForLanguage(zoneId, language = normalizedSettings().language) {
  const zone = zones.find((item) => item.id === zoneId);
  const localized = appUiCopy[language]?.zones?.[zoneId];
  return localized?.[0] || zone?.title || zoneId;
}

const genericProductTypeI18n = {
  uz: {
    profile: "qurilish profili",
    brick: "blok/g'isht",
    block: "blok",
    plaster: "suvoq",
    mastic: "mastika",
    adhesive: "yelim",
    panel: "panel",
    board: "plita",
    paver: "trotuar plitkasi",
    binder: "bog'lovchi"
  },
  en: {
    profile: "construction profile",
    brick: "brick/block",
    block: "block",
    plaster: "plaster",
    mastic: "mastic",
    adhesive: "adhesive",
    panel: "panel",
    board: "board",
    paver: "paver",
    binder: "binder"
  },
  zh: {
    profile: "建筑型材",
    brick: "砖/砌块",
    block: "砌块",
    plaster: "砂浆",
    mastic: "涂料",
    adhesive: "瓷砖胶",
    panel: "板材",
    board: "لوح",
    paver: "铺装砖",
    binder: "胶结料"
  },
  tr: {
    profile: "yapi profili",
    brick: "tugla/blok",
    block: "blok",
    plaster: "siva",
    mastic: "mastik",
    adhesive: "yapistirici",
    panel: "panel",
    board: "levha",
    paver: "parke tasi",
    binder: "baglayici"
  },
  ar: {
    profile: "قطاع إنشائي",
    brick: "طوب / بلوك",
    block: "بلوك",
    plaster: "لياسة",
    mastic: "ماستيك",
    adhesive: "لاصق",
    panel: "لوح",
    board: "板",
    paver: "بلاطة رصف",
    binder: "مادة رابطة"
  }
};

genericProductTypeI18n.ar = {
  ...genericProductTypeI18n.ar,
  profile: "بروفيل إنشائي",
  brick: "طوب / بلوك",
  block: "بلوك",
  plaster: "لياسة",
  mastic: "ماستيك",
  adhesive: "لاصق",
  panel: "لوح",
  board: "لوح",
  paver: "بلاطة رصف",
  binder: "مادة رابطة"
};

genericProductTypeI18n.tr = {
  ...genericProductTypeI18n.tr,
  profile: "yapı profili",
  brick: "tuğla/blok",
  block: "blok",
  plaster: "sıva",
  mastic: "mastik",
  adhesive: "yapıştırıcı",
  panel: "panel",
  board: "levha",
  paver: "parke taşı",
  binder: "bağlayıcı"
};

function genericProductType(product) {
  const signature = `${product.id || ""} ${product.code || ""} ${product.title || ""}`.toLowerCase();
  if (/profile|профил|profil/.test(signature)) return "profile";
  if (/brick|кирпич|g'isht|tugla/.test(signature)) return "brick";
  if (/block|блок/.test(signature)) return "block";
  if (/plaster|штукатур|suvoq|siva/.test(signature)) return "plaster";
  if (/mastic|мастик|coat|гидро/.test(signature)) return "mastic";
  if (/adhesive|клей|yelim/.test(signature)) return "adhesive";
  if (/paver|плитк|тротуар|tile/.test(signature)) return "paver";
  if (/binder|вяжущ/.test(signature)) return "binder";
  if (/board|плит/.test(signature)) return "board";
  return "panel";
}

function genericLocalizedProductTitle(product, language) {
  const materials = localizedMaterialKeys(product, language).slice(0, 2).join(language === "zh" ? "" : "-");
  const type = genericProductTypeI18n[language]?.[genericProductType(product)] || genericProductTypeI18n.en[genericProductType(product)] || "material";
  if (!materials) return `${BRAND_NAME} ${type}`;
  if (language === "zh") return `${materials}${type}`;
  if (language === "ar") return `${type} من ${materials}`;
  return `${materials} ${type}`;
}

function localizedProduct(product, language = normalizedSettings().language) {
  if (!product || language === "ru") return product;
  const title = productTitleI18n[language]?.[product.id] || genericLocalizedProductTitle(product, language);
  const materials = localizedMaterialKeys(product, language).join(", ");
  const zoneText = (product.zones || []).slice(0, 2).map((zoneId) => localizedZoneTitleForLanguage(zoneId, language)).join(", ");
  const basisByLanguage = {
    uz: `${materials} asosidagi tizim ${zoneText || "qurilish elementi"} uchun moslashtiriladi. Asosiy mantiq: ishlab chiqarish barqarorligi, sifat, tannarx va laboratoriya tasdig'ini birga boshqarish.`,
    en: `A material system based on ${materials} is adapted for ${zoneText || "construction use"}. The logic balances production stability, quality, cost, and laboratory validation.`,
    zh: `基于${materials}的材料体系用于${zoneText || "建筑应用"}。核心逻辑是同时控制生产稳定性、质量、成本和实验室验证。`,
    tr: `${materials} bazlı sistem ${zoneText || "yapı uygulaması"} için uyarlanır. Temel mantık üretim kararlılığı, kalite, maliyet ve laboratuvar doğrulamasıdır.`,
    ar: `نظام مواد يعتمد على ${materials} ومكيف لاستخدام ${zoneText || "تطبيقي إنشائي"}. المنطق الأساسي هو موازنة ثبات الإنتاج والجودة والتكلفة والتحقق المخبري.`
  };
  const summaryByLanguage = {
    uz: `${title} - ${zoneText || "qurilish"} uchun muhandislik varianti. Retseptura xom ashyo, uskuna, sinov va standartlar bo'yicha alohida tekshiriladi.`,
    en: `${title} is an engineering option for ${zoneText || "construction use"}. The mix must be checked by raw materials, equipment, testing, and applicable standards.`,
    zh: `${title}是面向${zoneText || "建筑应用"}的工程方案。配方需要按原料、设备、试验和适用标准逐项核查。`,
    tr: `${title}, ${zoneText || "yapı uygulaması"} için bir mühendislik seçeneğidir. Reçete hammadde, ekipman, test ve standartlara göre doğrulanmalıdır.`,
    ar: `${title} خيار هندسي لاستخدام ${zoneText || "مواد البناء"}. يجب فحص التركيبة حسب المواد الخام والمعدات والاختبارات والمعايير.`
  };
  const uniquenessByLanguage = {
    uz: `Farqi shundaki, Building Gen AI bu yechimni faqat nom bo'yicha emas, balki xom ashyo, zona, uskunalar, risk va laboratoriya darvozasi bo'yicha baholaydi.`,
    en: `The difference is that Building Gen AI evaluates this option not only by name, but by raw materials, application zone, equipment, risk, and laboratory gate.`,
    zh: `区别在于 Building Gen AI 不只按名称判断，而是同时评估原料、应用区域、设备、风险和实验室验证门槛。`,
    tr: `Farkı, Building Gen AI'nin bu çözümü yalnızca adına göre değil; hammadde, uygulama bölgesi, ekipman, risk ve laboratuvar kapısına göre değerlendirmesidir.`,
    ar: `الميزة أن Building Gen AI لا يقيّم الحل بالاسم فقط، بل حسب المواد الخام ومنطقة التطبيق والمعدات والمخاطر والتحقق المخبري.`
  };
  return {
    ...product,
    title,
    basis: basisByLanguage[language] || product.basis,
    summary: summaryByLanguage[language] || product.summary,
    uniqueness: uniquenessByLanguage[language] || product.uniqueness
  };
}

function localizedMetricName(name, language = normalizedSettings().language) {
  if (language === "ru") return name;
  const dictionary = metricNameI18n[language] || metricNameI18n.en;
  return dictionary[name] || name;
}

function localizedIndicatorRow(row, language = normalizedSettings().language) {
  if (language === "ru") return row;
  const statusText = {
    uz: "laboratoriya tasdig'i kerak",
    en: "laboratory confirmation required",
    zh: "需要实验室确认",
    tr: "laboratuvar doğrulaması gerekli",
    ar: "يلزم تأكيد مخبري"
  };
  const gateText = {
    uz: "namuna seriyasi va protokol bilan tekshirish",
    en: "check with sample series and protocol",
    zh: "通过样品批次和检测报告确认",
    tr: "numune serisi ve protokolle kontrol",
    ar: "التحقق بسلسلة عينات وبروتوكول"
  };
  if (language === "tr") {
    return {
      ...row,
      name: localizedMetricName(row.name, language),
      status: "laboratuvar doğrulaması gerekli",
      gate: "numune serisi ve protokolle kontrol"
    };
  }
  return {
    ...row,
    name: localizedMetricName(row.name, language),
    status: statusText[language] || row.status,
    gate: gateText[language] || row.gate
  };
}

function localizedConfidenceWord(language = normalizedSettings().language) {
  return {
    ru: "confidence",
    uz: "ishonch",
    en: "confidence",
    zh: "可信度",
    tr: "güven",
    ar: "confidence"
  }[language] || "confidence";
}

function localizedPhotoLabels(language = normalizedSettings().language) {
  return {
    ru: {
      sample: "Образец материала",
      macro: "Макро-структура",
      lab: "Лаборатория / производство",
      process: "Технологический процесс"
    },
    uz: {
      sample: "Material namunasi",
      macro: "Makro-tuzilma",
      lab: "Laboratoriya / ishlab chiqarish",
      process: "Texnologik jarayon"
    },
    en: {
      sample: "Material sample",
      macro: "Macro structure",
      lab: "Laboratory / production",
      process: "Technological process"
    },
    zh: {
      sample: "材料样品",
      macro: "宏观结构",
      lab: "实验室 / 生产",
      process: "工艺流程"
    },
    tr: {
      sample: "Malzeme numunesi",
      macro: "Makro yapi",
      lab: "Laboratuvar / uretim",
      process: "Teknolojik surec"
    },
    ar: {
      sample: "عينة المادة",
      macro: "البنية الكلية",
      lab: "المختبر / الإنتاج",
      process: "العملية التقنية"
    }
  }[language] || localizedPhotoLabels("en");
}

function localizedApplications(product, language = normalizedSettings().language) {
  if (language === "ru") return product.applications || [];
  const view = localizedProduct(product, language);
  const zoneText = (product.zones || []).slice(0, 3).map((zoneId) => localizedZoneTitleForLanguage(zoneId, language)).join(", ");
  const materialText = localizedMaterialKeys(product, language).slice(0, 3).join(", ");
  const templates = {
    uz: [
      ["Asosiy qo'llanish", `${view.title} ${zoneText || "qurilish zonalari"} uchun dastlabki muhandislik yechimi sifatida ko'riladi.`],
      ["Ishlab chiqarish nazorati", `${materialText || "xom ashyo"} bo'yicha namlik, fraksiya, dozalanish va partiya barqarorligi tekshiriladi.`],
      ["Laboratoriya darvozasi", "Seriyaga chiqishdan oldin namuna, protokol va mahalliy standartlar bo'yicha tasdiq kerak."]
    ],
    en: [
      ["Primary use", `${view.title} is treated as a preliminary engineering option for ${zoneText || "construction applications"}.`],
      ["Production control", `${materialText || "raw materials"} must be checked for moisture, grading, dosing, and batch stability.`],
      ["Laboratory gate", "Before serial production, samples, protocols, and local standards must confirm the assumptions."]
    ],
    zh: [
      ["主要应用", `${view.title} 可作为 ${zoneText || "建筑应用"} 的初步工程方案。`],
      ["生产控制", `${materialText || "原料"} 需要检查含水率、级配、计量和批次稳定性。`],
      ["实验室门槛", "批量生产前必须通过样品、检测报告和当地标准验证。"]
    ],
    tr: [
      ["Ana kullanim", `${view.title}, ${zoneText || "yapi uygulamalari"} icin on muhendislik secenegi olarak degerlendirilir.`],
      ["Uretim kontrolu", `${materialText || "hammadde"} icin nem, fraksiyon, dozaj ve parti stabilitesi kontrol edilmelidir.`],
      ["Laboratuvar kapisi", "Seri uretimden once numuneler, protokoller ve yerel standartlar varsayimlari dogrulamalidir."]
    ],
    ar: [
      ["الاستخدام الرئيسي", `${view.title} خيار هندسي أولي لتطبيقات ${zoneText || "البناء"}.`],
      ["ضبط الإنتاج", `يجب فحص ${materialText || "المواد الخام"} من حيث الرطوبة والتدرج والجرعات وثبات الدفعة.`],
      ["بوابة المختبر", "قبل الإنتاج المتسلسل يجب تأكيد الفرضيات بالعينات والبروتوكولات والمعايير المحلية."]
    ]
  };
  return (templates[language] || templates.en).map(([title, text]) => ({ title, text }));
}

function localizedRecipeRows(product, language = normalizedSettings().language) {
  if (language === "ru") return product.recipe || [];
  const materialDictionary = {
    ...(materialKeyI18n[language] || materialKeyI18n.en),
    water: { uz: "suv", en: "water", zh: "水", tr: "su", ar: "ماء" }[language] || "water",
    additive: { uz: "texnologik qo'shimcha", en: "process additive", zh: "工艺外加剂", tr: "proses katkisi", ar: "إضافة تشغيلية" }[language] || "process additive"
  };
  const roleTemplates = {
    uz: ["asosiy bog'lovchi yoki matritsa", "mineral to'ldirgich / karkas", "reologiya va barqarorlik", "armaturalash yoki mustahkamlash", "texnologik sozlash", "suv va ishlov berish"],
    en: ["main binder or matrix", "mineral filler / skeleton", "rheology and stability", "reinforcement or strengthening", "process adjustment", "water and workability"],
    zh: ["主要胶凝材料或基体", "矿物填料 / 骨架", "流变与稳定性", "增强或加固", "工艺调节", "用水与施工性"],
    tr: ["ana baglayici veya matris", "mineral dolgu / iskelet", "reoloji ve stabilite", "takviye veya guclendirme", "proses ayari", "su ve islenebilirlik"],
    ar: ["المادة الرابطة أو المصفوفة", "حشو معدني / هيكل", "الريولوجيا والثبات", "تسليح أو تقوية", "ضبط العملية", "الماء وقابلية التشغيل"]
  };
  const keys = product.matchMaterials || [];
  const roles = roleTemplates[language] || roleTemplates.en;
  return (product.recipe || []).map((item, index) => {
    const key = keys[index] || (index >= (product.recipe || []).length - 1 ? "water" : "additive");
    return {
      ...item,
      name: materialDictionary[key] || key || item.name,
      role: roles[index] || roles[roles.length - 1]
    };
  });
}

const comparisonCatalog = {
  "barg-panel": [
    {
      name: "ГКЛ / гипсокартон",
      family: "существующий материал",
      score: 62,
      availability: "очень высокая",
      metrics: [
        ["Плотность", "650-850 кг/м3", "легкий, но требует каркаса"],
        ["Прочность", "низкая при изгибе", "хрупкость при ударе"],
        ["Влажность", "слабая зона", "нужна влагостойкая версия"],
        ["Монтаж", "быстро", "много швов и профилей"]
      ],
      verdict: "Хорош для сухих перегородок, но уступает по ударной стойкости и цельности панели."
    },
    {
      name: "ПГП / гипсовая плита",
      family: "существующий материал",
      score: 68,
      availability: "высокая",
      metrics: [
        ["Плотность", "950-1250 кг/м3", "тяжелее панели"],
        ["Прочность", "средняя", "лучше ГКЛ, но хрупкая"],
        ["Акустика", "средняя", "зависит от толщины"],
        ["Сырье", "доступное", "гипс и вода"]
      ],
      verdict: "Близкий аналог, но новый состав выигрывает за счет базальтового микро-армирования."
    },
    {
      name: "Кирпич / блок",
      family: "традиционный материал",
      score: 56,
      availability: "высокая",
      metrics: [
        ["Плотность", "1400-1800 кг/м3", "существенно тяжелее"],
        ["Монтаж", "медленный", "раствор и мокрые процессы"],
        ["Прочность", "высокая", "избыточна для перегородок"],
        ["Работы", "дороже", "труд и логистика"]
      ],
      verdict: "Надежен, но для легких внутренних стен слишком тяжелый и медленный."
    }
  ],
  "perlite-geo-block": [
    {
      name: "Газоблок D500",
      family: "существующий материал",
      score: 70,
      availability: "высокая",
      metrics: [
        ["Плотность", "450-650 кг/м3", "сопоставимо"],
        ["Тепло", "хорошо", "низкая теплопроводность"],
        ["Влага", "требует защиты", "открытая пористость"],
        ["Производство", "автоклав", "высокий CAPEX"]
      ],
      verdict: "Сильный аналог, но требует автоклавной культуры и стабильного завода."
    },
    {
      name: "Керамзитобетонный блок",
      family: "существующий материал",
      score: 61,
      availability: "средняя",
      metrics: [
        ["Плотность", "700-1000 кг/м3", "тяжелее"],
        ["Тепло", "средне", "хуже перлита"],
        ["Прочность", "средняя", "зависит от цемента"],
        ["Линия", "простая", "вибропрессование"]
      ],
      verdict: "Проще производить, но хуже по теплу и массе."
    }
  ],
  "basalt-fc-board": [
    {
      name: "Фиброцементная плита",
      family: "существующий материал",
      score: 72,
      availability: "средняя",
      metrics: [
        ["Изгиб", "7-12 МПа", "хороший фасадный уровень"],
        ["Вода", "средне", "нужна пропитка"],
        ["Мороз", "F50-F100", "зависит от пористости"],
        ["Цена", "средне-высокая", "цемент и волокно"]
      ],
      verdict: "Главный аналог; новый вариант усиливает изгиб за счет базальтовой фибры."
    },
    {
      name: "ЦСП",
      family: "существующий материал",
      score: 58,
      availability: "средняя",
      metrics: [
        ["Масса", "1200-1400 кг/м3", "тяжелее"],
        ["Влага", "средне", "кромки требуют защиты"],
        ["Огонь", "лучше древесных плит", "но есть органика"],
        ["Монтаж", "тяжелый", "нагрузка на подсистему"]
      ],
      verdict: "Рабочий бюджетный аналог, но тяжелее и слабее по фасадной долговечности."
    }
  ],
  "ceramic-lime-plaster": [
    {
      name: "Известковая штукатурка",
      family: "существующий материал",
      score: 69,
      availability: "высокая",
      metrics: [
        ["Паропроницаемость", "высокая", "хорошо для старой кладки"],
        ["Прочность", "низко-средняя", "медленный набор"],
        ["Соли", "средне", "нужны испытания"],
        ["Совместимость", "высокая", "реставрация"]
      ],
      verdict: "Базовый реставрационный аналог; новый состав добавляет керамическую пуццолановую активность."
    },
    {
      name: "Цементно-песчаная штукатурка",
      family: "существующий материал",
      score: 52,
      availability: "очень высокая",
      metrics: [
        ["Прочность", "высокая", "часто избыточная"],
        ["Пар", "ниже", "может запирать влагу"],
        ["Усадка", "риск", "трещины при толстом слое"],
        ["Цена", "низкая", "простая рецептура"]
      ],
      verdict: "Дешевая, но не всегда правильная для реставрации и влажностного баланса."
    }
  ],
  "sma-pellet": [
    {
      name: "Керамзит / минеральная гранула",
      family: "существующий материал",
      score: 60,
      availability: "средняя",
      metrics: [
        ["Поры", "высокие", "легкая гранула"],
        ["Сорбция", "средняя", "без ионного обмена"],
        ["Прочность", "средняя", "зависит от обжига"],
        ["Экология", "средне", "энергия обжига"]
      ],
      verdict: "Минерально стабилен, но не дает такой сорбционной функции."
    },
    {
      name: "Гидрогель / полимерный влагонакопитель",
      family: "существующий материал",
      score: 54,
      availability: "средняя",
      metrics: [
        ["Сорбция", "очень высокая", "быстро набухает"],
        ["Минерализация", "нет", "риск деградации"],
        ["Цена", "выше", "часто импорт"],
        ["Почва", "зависит", "нужна биостойкость"]
      ],
      verdict: "Сильно удерживает воду, но слабее по минеральной долговечности."
    }
  ],
  "trp-system": [
    {
      name: "Полимерцементная ремонтная смесь",
      family: "существующий материал",
      score: 70,
      availability: "высокая",
      metrics: [
        ["Адгезия", "высокая", "полимер помогает"],
        ["Цена", "средне-высокая", "добавки влияют"],
        ["Вертикаль", "средне", "нужна тиксотропия"],
        ["Усадка", "средняя", "контроль воды"]
      ],
      verdict: "Сильный аналог, но новый состав лучше заточен под вертикальную тиксотропию."
    },
    {
      name: "Гипсовая шпаклевка",
      family: "существующий материал",
      score: 46,
      availability: "очень высокая",
      metrics: [
        ["Цена", "низкая", "широко доступна"],
        ["Влага", "слабая", "не для фасада"],
        ["Слой", "тонкий", "не ремонтная масса"],
        ["Адгезия", "средняя", "нужно основание"]
      ],
      verdict: "Дешевая для сухих помещений, но не замена реставрационной пасте."
    }
  ],
  "geo-road": [
    {
      name: "Цементная стабилизация грунта",
      family: "существующий материал",
      score: 68,
      availability: "высокая",
      metrics: [
        ["Прочность", "средне-высокая", "набор 7-28 суток"],
        ["Вода", "средне", "зависит от грунта"],
        ["CO2", "выше", "цементная доля"],
        ["Технология", "понятная", "дорожные бригады знают"]
      ],
      verdict: "Понятный аналог, но геополимер может снизить цементную долю и утилизировать отходы."
    },
    {
      name: "ЩПС",
      family: "существующий материал",
      score: 49,
      availability: "высокая",
      metrics: [
        ["Цена", "низкая", "местное сырье"],
        ["Связность", "низкая", "нужна механическая плотность"],
        ["Вода", "слабая", "размыв и пыль"],
        ["Контроль", "простой", "гранулометрия и уплотнение"]
      ],
      verdict: "Дешевый слой основания, но не химически связанная матрица."
    }
  ],
  "bio-board": [
    {
      name: "OSB / древесная плита",
      family: "существующий материал",
      score: 55,
      availability: "высокая",
      metrics: [
        ["Масса", "легкая", "удобный монтаж"],
        ["Огонь", "слабая зона", "нужна защита"],
        ["Влага", "средне", "набухание кромок"],
        ["Экология", "зависит", "смолы и эмиссии"]
      ],
      verdict: "Удобная плита, но новый материал целится в огне- и био-защищенную минеральную оболочку."
    },
    {
      name: "Минеральная вата + облицовка",
      family: "существующий материал",
      score: 64,
      availability: "высокая",
      metrics: [
        ["Тепло", "очень хорошо", "низкая теплопроводность"],
        ["Прочность", "низкая", "нужна облицовка"],
        ["Влага", "требует защиты", "потеря свойств при намокании"],
        ["Монтаж", "система", "слои и каркас"]
      ],
      verdict: "Хорошая теплоизоляция, но не самостоятельная жесткая плита."
    }
  ]
};

const productionEquipmentIds = new Set([
  "crusher",
  "ballMill",
  "sieve",
  "dryer",
  "forcedMixer",
  "dosing",
  "molds",
  "vibro",
  "curing",
  "dust",
  "autoclave",
  "foamGenerator",
  "extruder"
]);

const laboratoryEquipmentIds = new Set([
  "press",
  "sem",
  "xrd",
  "laserAnalyzer",
  "blaine",
  "moistureMeter",
  "flowTable",
  "climateChamber",
  "freezeThaw",
  "thermalMeter",
  "acousticStand",
  "fireFurnace"
]);

const equipmentProcurement = {
  crusher: { priority: "обязательное для минерального сырья", priceLow: 8000, priceHigh: 45000, channel: "Китай / Турция / локальные дробильные линии", note: "проверять износ щек, пылезащиту и фракцию выхода" },
  ballMill: { priority: "обязательное при собственной базальтовой муке", priceLow: 18000, priceHigh: 90000, channel: "Китайские и турецкие производители мельниц, бывшее в употреблении оборудование", note: "важны футеровка, классификация и аспирация" },
  sieve: { priority: "обязательное для контроля фракций", priceLow: 1500, priceHigh: 12000, channel: "лабораторные поставщики, ситовые и вибрационные машины", note: "заказать комплект сит под 0.063 / 0.16 / 1.25 мм" },
  dryer: { priority: "обязательное для глины, песка и отходов", priceLow: 4000, priceHigh: 60000, channel: "локальные сушильные камеры, Китай, Турция", note: "не покупать без расчета влажности и теплового режима" },
  forcedMixer: { priority: "сердце производственной линии", priceLow: 3000, priceHigh: 28000, channel: "поставщики сухих смесей, бетонных и гипсовых линий", note: "смотреть коэффициент вариации смеси и очистку лопастей" },
  dosing: { priority: "обязательное для стабильной рецептуры", priceLow: 5000, priceHigh: 45000, channel: "интеграторы дозирования, весовые системы, локальная автоматика", note: "важна точность 0.5-1.0% и отдельное дозирование воды/добавок" },
  molds: { priority: "обязательное для опытных и серийных изделий", priceLow: 2000, priceHigh: 30000, channel: "локальные металлообработчики, производители форм, Китай", note: "геометрия формы важнее толщины металла" },
  vibro: { priority: "нужно для удаления воздуха и уплотнения", priceLow: 800, priceHigh: 8000, channel: "локальные производители вибростолов, бетонное оборудование", note: "частота и амплитуда должны регулироваться" },
  curing: { priority: "обязательно для стабильной партии", priceLow: 3000, priceHigh: 35000, channel: "климатические камеры, сушильные камеры, локальная сборка", note: "контролировать температуру, влажность и поток воздуха" },
  press: { priority: "лаборатория качества", priceLow: 2500, priceHigh: 40000, channel: "поставщики лабораторного оборудования, цементные лаборатории", note: "подобрать усилие под сжатие, изгиб и pull-off" },
  sem: { priority: "R&D, не обязательно для старта завода", priceLow: 80000, priceHigh: 250000, channel: "университеты, научные центры, сервисные лаборатории", note: "для старта выгоднее аутсорсинг SEM/EDS" },
  xrd: { priority: "R&D фазовый анализ", priceLow: 70000, priceHigh: 220000, channel: "университеты, геологические и цементные лаборатории", note: "обычно лучше покупать анализ как услугу" },
  dust: { priority: "обязательно для помола и сухих порошков", priceLow: 3000, priceHigh: 35000, channel: "аспирационные системы, циклоны, рукавные фильтры", note: "считать расход воздуха по точкам пыления" },
  laserAnalyzer: { priority: "лаборатория R&D", priceLow: 18000, priceHigh: 80000, channel: "лабораторные поставщики, сервисные центры", note: "для старта можно заменить ситами и внешним анализом d50/d90" },
  blaine: { priority: "дешевый контроль тонкости", priceLow: 800, priceHigh: 4000, channel: "поставщики цементных лабораторий", note: "хорош для цемента, золы, шлака и микронаполнителей" },
  moistureMeter: { priority: "обязательный входной контроль", priceLow: 100, priceHigh: 2000, channel: "лабораторные и промышленные поставщики", note: "лучше иметь экспресс-влагомер и контрольную сушку" },
  flowTable: { priority: "контроль свежей смеси", priceLow: 300, priceHigh: 3000, channel: "цементные и строительные лаборатории", note: "простое оборудование, сильно повышает повторяемость" },
  climateChamber: { priority: "лаборатория долговечности", priceLow: 4000, priceHigh: 35000, channel: "климатические камеры, холодильное оборудование", note: "важен диапазон RH и журнал циклов" },
  freezeThaw: { priority: "наружные изделия и дороги", priceLow: 8000, priceHigh: 60000, channel: "лабораторные поставщики бетона/асфальта", note: "можно начинать с внешней лаборатории" },
  thermalMeter: { priority: "теплоизоляционные материалы", priceLow: 10000, priceHigh: 80000, channel: "лабораторные поставщики теплофизики", note: "покупать только если теплоизоляция - основной продукт" },
  acousticStand: { priority: "акустические панели и перегородки", priceLow: 5000, priceHigh: 60000, channel: "акустические лаборатории, университеты", note: "для сертификации все равно нужна аккредитованная лаборатория" },
  fireFurnace: { priority: "огнестойкие материалы", priceLow: 15000, priceHigh: 120000, channel: "лабораторные печи, огневые испытательные центры", note: "для сертификата требуется аккредитованное испытание" },
  autoclave: { priority: "только для автоклавных материалов", priceLow: 60000, priceHigh: 500000, channel: "производители газобетонных и силикатных линий", note: "самый дорогой узел, нужен расчет пара и безопасности" },
  foamGenerator: { priority: "ячеистые бетоны и легкие смеси", priceLow: 2000, priceHigh: 20000, channel: "производители пенобетонного оборудования", note: "проверять стабильность пены и совместимость добавки" },
  extruder: { priority: "экструзия глины, паст и профилей", priceLow: 12000, priceHigh: 120000, channel: "керамические линии, шнековые экструдеры", note: "нужны испытания влажности и пластичности массы" }
};

const defaultInput = "";

const rdRegionOptions = [
  { id: "uzbekistan", label: "Узбекистан", group: "Основной рынок" },
  { id: "kazakhstan", label: "Казахстан", group: "Центральная Азия" },
  { id: "kyrgyzstan", label: "Кыргызстан", group: "Центральная Азия" },
  { id: "tajikistan", label: "Таджикистан", group: "Центральная Азия" },
  { id: "turkmenistan", label: "Туркменистан", group: "Центральная Азия" },
  { id: "china", label: "Китай", group: "Международные рынки" },
  { id: "turkey", label: "Турция", group: "Международные рынки" },
  { id: "uae", label: "ОАЭ / GCC", group: "Международные рынки" },
  { id: "eu", label: "Европейский союз", group: "Международные рынки" },
  { id: "usa", label: "США / Северная Америка", group: "Международные рынки" },
  { id: "global", label: "Global benchmark", group: "Международные рынки" }
];

const regionLocaleCopy = {
  ru: {
    groups: {
      "Основной рынок": "Основной рынок",
      "Центральная Азия": "Центральная Азия",
      "Международные рынки": "Международные рынки"
    },
    labels: {}
  },
  uz: {
    groups: {
      "Основной рынок": "Asosiy bozor",
      "Центральная Азия": "Markaziy Osiyo",
      "Международные рынки": "Xalqaro bozorlar"
    },
    labels: {
      uzbekistan: "O'zbekiston",
      kazakhstan: "Qozog'iston",
      kyrgyzstan: "Qirg'iziston",
      tajikistan: "Tojikiston",
      turkmenistan: "Turkmaniston",
      china: "Xitoy",
      turkey: "Turkiya",
      uae: "BAA / GCC",
      eu: "Yevropa Ittifoqi",
      usa: "AQSh / Shimoliy Amerika",
      global: "Global benchmark"
    }
  },
  en: {
    groups: {
      "Основной рынок": "Main market",
      "Центральная Азия": "Central Asia",
      "Международные рынки": "International markets"
    },
    labels: {
      uzbekistan: "Uzbekistan",
      kazakhstan: "Kazakhstan",
      kyrgyzstan: "Kyrgyzstan",
      tajikistan: "Tajikistan",
      turkmenistan: "Turkmenistan",
      china: "China",
      turkey: "Turkey",
      uae: "UAE / GCC",
      eu: "European Union",
      usa: "USA / North America",
      global: "Global benchmark"
    }
  },
  zh: {
    groups: {
      "Основной рынок": "主要市场",
      "Центральная Азия": "中亚",
      "Международные рынки": "国际市场"
    },
    labels: {
      uzbekistan: "乌兹别克斯坦",
      kazakhstan: "哈萨克斯坦",
      kyrgyzstan: "吉尔吉斯斯坦",
      tajikistan: "塔吉克斯坦",
      turkmenistan: "土库曼斯坦",
      china: "中国",
      turkey: "土耳其",
      uae: "阿联酋 / GCC",
      eu: "欧盟",
      usa: "美国 / 北美",
      global: "全球基准"
    }
  },
  tr: {
    groups: {
      "Основной рынок": "Ana pazar",
      "Центральная Азия": "Orta Asya",
      "Международные рынки": "Uluslararası pazarlar"
    },
    labels: {
      uzbekistan: "Özbekistan",
      kazakhstan: "Kazakistan",
      kyrgyzstan: "Kırgızistan",
      tajikistan: "Tacikistan",
      turkmenistan: "Türkmenistan",
      china: "Çin",
      turkey: "Türkiye",
      uae: "BAE / GCC",
      eu: "Avrupa Birliği",
      usa: "ABD / Kuzey Amerika",
      global: "Global benchmark"
    }
  },
  ar: {
    groups: {
      "Основной рынок": "السوق الرئيسي",
      "Центральная Азия": "آسيا الوسطى",
      "Международные рынки": "الأسواق الدولية"
    },
    labels: {
      uzbekistan: "أوزبكستان",
      kazakhstan: "كازاخستان",
      kyrgyzstan: "قيرغيزستان",
      tajikistan: "طاجيكستان",
      turkmenistan: "تركمانستان",
      china: "الصين",
      turkey: "تركيا",
      uae: "الإمارات / GCC",
      eu: "الاتحاد الأوروبي",
      usa: "الولايات المتحدة / أمريكا الشمالية",
      global: "معيار عالمي"
    }
  }
};

const languageOptions = [
  { id: "ru", short: "RU", label: "Русский", locale: "ru-RU" },
  { id: "uz", short: "UZ", label: "O'zbek", locale: "uz-UZ" },
  { id: "en", short: "EN", label: "English", locale: "en-US" },
  { id: "zh", short: "中文", label: "中文", locale: "zh-CN" },
  { id: "tr", short: "TR", label: "Türkçe", locale: "tr-TR" },
  { id: "ar", short: "AR", label: "العربية", locale: "ar" }
];

const turkishLanguageOption = languageOptions.find((item) => item.id === "tr");
if (turkishLanguageOption) turkishLanguageOption.label = "Türkçe";

const settingsCopy = {
  ru: {
    dialog: "Расширенные настройки R&D",
    subtitle: "Конфигурация параметров Omni-Mind",
    tokens: "Бюджет мышления (tokens)",
    fast: "Быстрый (8k)",
    deep: "Глубокий (64k)",
    region: "Страна / рынок",
    temperature: "Температура (creativity)",
    language: "Язык интерфейса и отчета",
    appearance: "Внешний вид",
    dark: "Тёмный",
    light: "Светлый",
    grounding: "Google grounding (поиск)",
    groundingDesc: "Проверка актуальных цен и новостей рынка",
    note: "Страна/рынок меняет нормативную систему, валютную логику и рыночные ориентиры. Карта областей Узбекистана показывается отдельно в отчетах как источники сырья.",
    apply: "Применить и закрыть",
    chooseRegion: "Выбрать страну или рынок"
  },
  uz: {
    dialog: "Kengaytirilgan R&D sozlamalari",
    subtitle: "Omni-Mind parametrlarini sozlash",
    tokens: "Fikrlash budjeti (tokens)",
    fast: "Tez (8k)",
    deep: "Chuqur (64k)",
    region: "Mamlakat / bozor",
    temperature: "Temperatura (creativity)",
    language: "Interfeys va hisobot tili",
    appearance: "Tashqi ko'rinish",
    dark: "Tungi",
    light: "Kunduzgi",
    grounding: "Google grounding (qidiruv)",
    groundingDesc: "Bozor narxlari va yangiliklarini tekshirish",
    note: "Mamlakat/bozor standartlar, valyuta va bozor mantiqini o'zgartiradi. O'zbekiston hududlari xom ashyo manbalari sifatida hisobotlarda alohida ko'rsatiladi.",
    apply: "Qo'llash va yopish",
    chooseRegion: "Mamlakat yoki bozorni tanlash"
  },
  en: {
    dialog: "Advanced R&D Settings",
    subtitle: "Omni-Mind parameter configuration",
    tokens: "Reasoning budget (tokens)",
    fast: "Fast (8k)",
    deep: "Deep (64k)",
    region: "Country / market",
    temperature: "Temperature (creativity)",
    language: "Interface and report language",
    appearance: "Appearance",
    dark: "Dark",
    light: "Light",
    grounding: "Google grounding (search)",
    groundingDesc: "Check current prices and market news",
    note: "Country/market changes standards, currency logic, and market references. Uzbekistan oblasts are shown separately in reports as raw-material source regions.",
    apply: "Apply and close",
    chooseRegion: "Choose country or market"
  },
  zh: {
    dialog: "高级 R&D 设置",
    subtitle: "Omni-Mind 参数配置",
    tokens: "推理预算 (tokens)",
    fast: "快速 (8k)",
    deep: "深度 (64k)",
    region: "国家 / 市场",
    temperature: "温度 (creativity)",
    language: "界面与报告语言",
    appearance: "外观",
    dark: "深色",
    light: "浅色",
    grounding: "Google grounding (搜索)",
    groundingDesc: "检查最新价格和市场新闻",
    note: "地区会改变市场参考、货币逻辑和相关标准。语言会立即应用到 AI 工艺工程师和后续报告。",
    apply: "应用并关闭",
    chooseRegion: "选择国家或市场"
  },
  tr: {
    dialog: "Gelişmiş R&D Ayarları",
    subtitle: "Omni-Mind parametre yapılandırması",
    tokens: "Düşünme bütçesi (tokens)",
    fast: "Hızlı (8k)",
    deep: "Derin (64k)",
    region: "Ülke / pazar",
    temperature: "Sıcaklık (creativity)",
    language: "Arayüz ve rapor dili",
    appearance: "Görünüm",
    dark: "Koyu",
    light: "Açık",
    grounding: "Google grounding (arama)",
    groundingDesc: "Güncel fiyatları ve pazar haberlerini kontrol et",
    note: "Bölge pazar, para birimi ve standart mantığını değiştirir. Dil hemen AI Teknolog'a ve gelecek raporlara uygulanır.",
    apply: "Uygula ve kapat",
    chooseRegion: "Ülke veya pazar seç"
  },
  ar: {
    dialog: "إعدادات R&D المتقدمة",
    subtitle: "تهيئة معلمات Omni-Mind",
    tokens: "ميزانية التفكير (tokens)",
    fast: "سريع (8k)",
    deep: "عميق (64k)",
    region: "البلد / السوق",
    temperature: "درجة الحرارة (creativity)",
    language: "لغة الواجهة والتقرير",
    appearance: "المظهر",
    dark: "داكن",
    light: "فاتح",
    grounding: "Google grounding (بحث)",
    groundingDesc: "فحص الأسعار الحالية وأخبار السوق",
    note: "تغير المنطقة منطق السوق والعملة والمعايير ذات الصلة. يتم تطبيق اللغة فوراً على AI Technologist والتقارير المستقبلية.",
    apply: "تطبيق وإغلاق",
    chooseRegion: "اختيار البلد أو السوق"
  }
};

settingsCopy.tr = {
  dialog: "Gelişmiş R&D Ayarları",
  subtitle: "Omni-Mind parametre yapılandırması",
  tokens: "Düşünme bütçesi (tokens)",
  fast: "Hızlı (8k)",
  deep: "Derin (64k)",
  region: "Ülke / pazar",
  temperature: "Sıcaklık (creativity)",
  language: "Arayüz ve rapor dili",
  appearance: "Görünüm",
  dark: "Koyu",
  light: "Açık",
  grounding: "Google grounding (arama)",
  groundingDesc: "Güncel fiyatları ve pazar haberlerini kontrol et",
  note: "Ülke/pazar; standartları, para birimini ve pazar mantığını değiştirir. Özbekistan bölgeleri raporlarda hammadde kaynak bölgeleri olarak ayrıca gösterilir.",
  apply: "Uygula ve kapat",
  chooseRegion: "Ülke veya pazar seç"
};

const appUiCopy = {
  ru: {
    technologist: "ИИ-Технолог",
    adminPanel: "Админ-панель",
    settings: "Расширенные настройки R&D",
    themeToggle: "Переключить светлый/тёмный режим",
    favorites: "Избранное",
    history: "История",
    newProject: "Новый проект",
    assistant: "AI ассистент",
    heroTop: "Синтез",
    heroAccent: "материи",
    heroKicker: "Laboratory of autonomous engineering",
    inputPlaceholder: "Например: гипс, глина, базальтовая мука; нужна панель для стен с огнестойкостью и акустикой",
    inputHint: "Сначала напишите сырье, идею или задачу. Core сам распознает материалы, сектор и подходящие участки применения.",
    analyze: "Анализировать текст и подобрать участок",
    manualSector: "Или выберите сектор вручную",
    detectedSector: "Распознанный сектор",
    materials: "Материалы",
    suggestedZones: "Предлагаемые участки",
    notDetected: "не определен",
    noMaterials: "пока не распознаны",
    zonesPending: "уточняются по тексту",
    zoneTitleTop: "Уточнение",
    zoneTitleAccent: "зоны",
    zoneKickerDetected: "Core подсветил участки по вашему тексту",
    zoneKickerDefault: "Для каких конструкций адаптировать состав",
    back: "Назад",
    recommended: "Рекомендовано по тексту. ",
    skipZone: "Пропустить: универсальное решение",
    materialTitle: "Материи",
    materialKicker: "Сырье, ограничения, инженерная цель",
    constraintHint: "Core распознает материалы, задачу и ограничения. Ниже выберите реальные условия, а прочность/влажность/стоимость система оценит сама.",
    chooseMethod: "Выбрать методологию синтеза",
    methodTitle: "Методология синтеза",
    methodKicker: "Выберите технологическую глубину",
    productTitle: "Варианты продукта",
    productKicker: "Зона: {zone} // метод: {method} // глубина: {depth}",
    shownVariants: "Показано {shown} из {total} вариантов",
    variantSummary: "Core ранжирует решения по AI-fit, сырью, зоне применения, методу и технологической готовности.",
    otherVariants: "Другие варианты",
    showMoreVariants: "Показать ещё {next}",
    remainingVariants: "осталось {hidden}",
    collapseVariants: "Свернуть до первых вариантов",
    fullReport: "Полный инженерный отчет",
    engineeringBasis: "Инженерная основа",
    syntheticVisual: "synthetic visual",
    favorite: "В избранное",
    exportReport: "Экспорт отчета",
    detailMeta: "Сектор: {sector} / Зона: {zone} / Метод: {method} / AI-fit: {score}%",
    tabs: {
      overview: "Обзор",
      composition: "Состав",
      business: "Бизнес-кейс",
      equipment: "Оборудование",
      lab: "Лаборатория",
      technology: "Технология",
      tests: "Испытания",
      comparison: "Сравнение"
    },
    processCaption: "Схема технологического процесса",
    processSub: "live synthesis preview",
    constraints: {
      environment: {
        label: "Среда эксплуатации",
        dry: ["Сухое помещение", "стены, потолки, перегородки"],
        wet: ["Влажная зона", "санузлы, цоколь, мойка"],
        outdoor: ["Улица / фасад", "мороз, дождь, солнце"]
      },
      priority: {
        label: "Главный приоритет",
        economy: ["Минимальная цена", "локальное сырье, простой процесс"],
        balanced: ["Баланс", "цена, прочность, производство"],
        performance: ["Макс. свойства", "прочность, вода, долговечность"]
      },
      scale: {
        label: "Стадия проекта",
        lab: ["Лаборатория", "поиск рецептуры и гипотез"],
        pilot: ["Пилот", "партия 50-200 кг"],
        factory: ["Производство", "стабильная линия и контроль"]
      },
      production: {
        label: "Сырье и добавки",
        local: ["Локальное сырье", "Узбекистан, карьеры, отходы"],
        standard: ["Стандартный рынок", "доступные стройматериалы"],
        advanced: ["Сложные добавки", "полимеры, микро- и нано-добавки"]
      }
    },
    depth: {
      fast: "Инженерный",
      deep: "Глубокий",
      research: "R&D",
      fastLong: "инженерный",
      deepLong: "глубокий",
      researchLong: "исследовательский"
    },
    methods: {
      conventional: {
        title: "Обычный метод",
        copy: "Традиционное сырье, промышленная воспроизводимость, быстрый перенос в производство.",
        tags: ["низкий CAPEX", "ГОСТ/ISO", "кассетные формы"]
      },
      nano: {
        title: "Нано-метод",
        copy: "Микро- и нано-модификация, управление центрами кристаллизации и межфазными границами.",
        tags: ["микро-армирование", "SEM/XRD", "DOE-план"]
      },
      hybrid: {
        title: "Гибридный R&D",
        copy: "Сначала лабораторная оптимизация, затем пилотная линия с контролем вариации состава.",
        tags: ["digital twin", "FEM", "пилот 50-200 кг"]
      }
    },
    processingSteps: [
      "Распознавание сырья и строительной зоны",
      "Анализ межфазных связей и технологических конфликтов",
      "Сравнение рецептур, оборудования и стоимости",
      "Построение R&D-плана и предварительных испытаний",
      "Финальный синтез промышленного отчета"
    ],
    compatibility: {
      allowed: "Основной сценарий",
      limited: "Только как добавка или специальное решение",
      blocked: "Сектор плохо подходит для этой конструктивной зоны"
    },
    sectors: {
      inorganic: "Неорганические вяжущие",
      ceramic: "Керамика и стекло",
      polymer: "Полимеры и пластики",
      metal: "Металлы и сплавы",
      bio: "Био-материалы и дерево",
      infra: "Инфраструктура и дороги",
      finish: "Отделочные материалы",
      composite: "Композиты"
    },
    zones: {
      foundation: ["Фундамент", "сейсмостойкость"],
      walls: ["Стены", "несущие и перегородки"],
      facade: ["Фасад", "отделка и защита"],
      floor: ["Полы", "износостойкость"],
      ceiling: ["Потолок", "огнезащита"],
      roads: ["Дороги", "инфраструктура"]
    }
  },
  uz: {
    technologist: "AI Texnolog",
    settings: "R&D sozlamalari",
    themeToggle: "Kunduzgi/tungi rejimni almashtirish",
    favorites: "Saralangan",
    history: "Tarix",
    newProject: "Yangi loyiha",
    assistant: "AI yordamchi",
    heroTop: "Materiya",
    heroAccent: "sintezi",
    heroKicker: "Avtonom muhandislik laboratoriyasi",
    inputPlaceholder: "Masalan: gips, gil, bazalt uni; devor uchun yong'inga chidamli va akustik panel kerak",
    inputHint: "Avval xom ashyo, g'oya yoki vazifani yozing. Core materiallar, sektor va qo'llanish zonalarini o'zi aniqlaydi.",
    analyze: "Matnni tahlil qilish va zonani tanlash",
    manualSector: "Yoki sektorni qo'lda tanlang",
    detectedSector: "Aniqlangan sektor",
    materials: "Materiallar",
    suggestedZones: "Tavsiya etilgan zonalar",
    notDetected: "aniqlanmadi",
    noMaterials: "hali aniqlanmadi",
    zonesPending: "matn bo'yicha aniqlanmoqda",
    zoneTitleTop: "Zonani",
    zoneTitleAccent: "aniqlash",
    zoneKickerDetected: "Core matningiz bo'yicha zonalarni belgiladi",
    zoneKickerDefault: "Tarkib qaysi konstruksiya uchun moslashtiriladi",
    back: "Orqaga",
    recommended: "Matn bo'yicha tavsiya etilgan. ",
    skipZone: "O'tkazib yuborish: universal yechim",
    materialTitle: "Materiallar",
    materialKicker: "Xom ashyo, cheklovlar, muhandislik maqsadi",
    constraintHint: "Core materiallar, vazifa va cheklovlarni aniqlaydi. Quyida real sharoitlarni tanlang, mustahkamlik/namlik/narxni tizim o'zi baholaydi.",
    chooseMethod: "Sintez metodologiyasini tanlash",
    methodTitle: "Sintez metodologiyasi",
    methodKicker: "Texnologik chuqurlikni tanlang",
    productTitle: "Mahsulot variantlari",
    productKicker: "Zona: {zone} // metod: {method} // chuqurlik: {depth}",
    shownVariants: "{shown} / {total} variant ko'rsatildi",
    variantSummary: "Core yechimlarni AI-fit, xom ashyo, qo'llanish zonasi, metod va texnologik tayyorgarlik bo'yicha saralaydi.",
    otherVariants: "Boshqa variantlar",
    showMoreVariants: "Yana {next} ta ko'rsatish",
    remainingVariants: "{hidden} ta qoldi",
    collapseVariants: "Birinchi variantlarga qaytarish",
    fullReport: "To'liq muhandislik hisoboti",
    engineeringBasis: "Muhandislik asosi",
    syntheticVisual: "sintetik vizual",
    favorite: "Saralanganlarga",
    exportReport: "Hisobot eksporti",
    detailMeta: "Sektor: {sector} / Zona: {zone} / Metod: {method} / AI-fit: {score}%",
    tabs: {
      overview: "Sharh",
      composition: "Tarkib",
      business: "Biznes-case",
      equipment: "Uskunalar",
      lab: "Laboratoriya",
      technology: "Texnologiya",
      tests: "Sinovlar",
      comparison: "Solishtirish"
    },
    processCaption: "Texnologik jarayon sxemasi",
    processSub: "jonli sintez ko'rinishi",
    constraints: {
      environment: {
        label: "Ekspluatatsiya muhiti",
        dry: ["Quruq xona", "devor, shift, bo'luvchi panellar"],
        wet: ["Nam zona", "sanuzel, sokol, yuvish joyi"],
        outdoor: ["Tashqi muhit / fasad", "sovuq, yomg'ir, quyosh"]
      },
      priority: {
        label: "Asosiy ustuvorlik",
        economy: ["Minimal narx", "mahalliy xom ashyo, sodda jarayon"],
        balanced: ["Balans", "narx, mustahkamlik, ishlab chiqarish"],
        performance: ["Maksimal xossa", "mustahkamlik, suv, chidamlilik"]
      },
      scale: {
        label: "Loyiha bosqichi",
        lab: ["Laboratoriya", "retseptura va gipoteza qidirish"],
        pilot: ["Pilot", "50-200 kg tajriba partiyasi"],
        factory: ["Ishlab chiqarish", "barqaror liniya va nazorat"]
      },
      production: {
        label: "Xom ashyo va qo'shimchalar",
        local: ["Mahalliy xom ashyo", "O'zbekiston, karerlar, chiqindilar"],
        standard: ["Standart bozor", "mavjud qurilish materiallari"],
        advanced: ["Murakkab qo'shimchalar", "polimerlar, mikro- va nano-qo'shimchalar"]
      }
    },
    depth: {
      fast: "Muhandislik",
      deep: "Chuqur",
      research: "R&D",
      fastLong: "muhandislik",
      deepLong: "chuqur",
      researchLong: "tadqiqot"
    },
    methods: {
      conventional: {
        title: "Oddiy metod",
        copy: "An'anaviy xom ashyo, sanoatda takrorlanish va ishlab chiqarishga tez o'tkazish.",
        tags: ["past CAPEX", "GOST/ISO", "kassetali qoliplar"]
      },
      nano: {
        title: "Nano-metod",
        copy: "Mikro- va nano-modifikatsiya, kristallanish markazlari va fazalararo chegaralarni boshqarish.",
        tags: ["mikro-armatura", "SEM/XRD", "DOE reja"]
      },
      hybrid: {
        title: "Gibrid R&D",
        copy: "Avval laboratoriya optimallashtirish, keyin tarkib variatsiyasini nazorat qiluvchi pilot liniya.",
        tags: ["digital twin", "FEM", "pilot 50-200 kg"]
      }
    },
    processingSteps: [
      "Xom ashyo va qurilish zonasini aniqlash",
      "Fazalararo bog'lanish va texnologik konfliktlarni tahlil qilish",
      "Retseptura, uskunalar va tannarxni solishtirish",
      "R&D rejasi va dastlabki sinovlarni tuzish",
      "Sanoat hisobotini yakuniy sintez qilish"
    ],
    compatibility: {
      allowed: "Asosiy ssenariy",
      limited: "Faqat qo'shimcha yoki maxsus yechim sifatida",
      blocked: "Bu sektor ushbu konstruktiv zona uchun mos emas"
    },
    sectors: {
      inorganic: "Noorganik bog'lovchilar",
      ceramic: "Keramika va shisha",
      polymer: "Polimerlar va plastiklar",
      metal: "Metallar va qotishmalar",
      bio: "Bio-materiallar va yog'och",
      infra: "Infratuzilma va yo'llar",
      finish: "Pardoz materiallari",
      composite: "Kompozitlar"
    },
    zones: {
      foundation: ["Poydevor", "seysmik barqarorlik"],
      walls: ["Devorlar", "yuk ko'taruvchi va bo'luvchi"],
      facade: ["Fasad", "pardoz va himoya"],
      floor: ["Poller", "yeyilishga chidamlilik"],
      ceiling: ["Shift", "yong'indan himoya"],
      roads: ["Yo'llar", "infratuzilma"]
    }
  },
  en: {
    technologist: "AI Technologist",
    settings: "Advanced R&D settings",
    themeToggle: "Toggle light/dark mode",
    favorites: "Favorites",
    history: "History",
    newProject: "New project",
    assistant: "AI assistant",
    heroTop: "Matter",
    heroAccent: "synthesis",
    heroKicker: "Laboratory of autonomous engineering",
    inputPlaceholder: "Example: gypsum, clay, basalt flour; need a fire-resistant acoustic wall panel",
    inputHint: "Start with raw materials, an idea, or a task. Core will detect materials, sector, and suitable application zones.",
    analyze: "Analyze text and select zone",
    manualSector: "Or choose a sector manually",
    detectedSector: "Detected sector",
    materials: "Materials",
    suggestedZones: "Suggested zones",
    notDetected: "not detected",
    noMaterials: "not recognized yet",
    zonesPending: "being inferred from text",
    zoneTitleTop: "Zone",
    zoneTitleAccent: "refinement",
    zoneKickerDetected: "Core highlighted zones from your text",
    zoneKickerDefault: "Which construction zone should the mix be adapted for?",
    back: "Back",
    recommended: "Recommended from text. ",
    skipZone: "Skip: universal solution",
    materialTitle: "Materials",
    materialKicker: "Raw materials, constraints, engineering target",
    constraintHint: "Core recognizes materials, the task, and constraints. Choose real operating conditions below; strength/moisture/cost are estimated by the system.",
    chooseMethod: "Choose synthesis methodology",
    methodTitle: "Synthesis methodology",
    methodKicker: "Choose technological depth",
    productTitle: "Product variants",
    productKicker: "Zone: {zone} // method: {method} // depth: {depth}",
    shownVariants: "Showing {shown} of {total} variants",
    variantSummary: "Core ranks solutions by AI-fit, raw materials, application zone, method, and technology readiness.",
    otherVariants: "Other variants",
    showMoreVariants: "Show {next} more",
    remainingVariants: "{hidden} remaining",
    collapseVariants: "Collapse to first variants",
    fullReport: "Full engineering report",
    engineeringBasis: "Engineering basis",
    syntheticVisual: "synthetic visual",
    favorite: "Add to favorites",
    exportReport: "Export report",
    detailMeta: "Sector: {sector} / Zone: {zone} / Method: {method} / AI-fit: {score}%",
    tabs: {
      overview: "Overview",
      composition: "Composition",
      business: "Business case",
      equipment: "Equipment",
      lab: "Laboratory",
      technology: "Technology",
      tests: "Tests",
      comparison: "Comparison"
    },
    processCaption: "Production process diagram",
    processSub: "live synthesis preview",
    constraints: {
      environment: {
        label: "Operating environment",
        dry: ["Dry interior", "walls, ceilings, partitions"],
        wet: ["Wet zone", "bathrooms, plinth, washing areas"],
        outdoor: ["Outdoor / facade", "frost, rain, sun"]
      },
      priority: {
        label: "Main priority",
        economy: ["Minimum cost", "local raw materials, simple process"],
        balanced: ["Balanced", "cost, strength, production"],
        performance: ["Maximum performance", "strength, water, durability"]
      },
      scale: {
        label: "Project stage",
        lab: ["Laboratory", "mix design and hypotheses"],
        pilot: ["Pilot", "50-200 kg trial batch"],
        factory: ["Production", "stable line and control"]
      },
      production: {
        label: "Raw materials and additives",
        local: ["Local raw materials", "Uzbekistan, quarries, waste"],
        standard: ["Standard market", "available construction materials"],
        advanced: ["Advanced additives", "polymers, micro- and nano-additives"]
      }
    },
    depth: {
      fast: "Engineering",
      deep: "Deep",
      research: "R&D",
      fastLong: "engineering",
      deepLong: "deep",
      researchLong: "research"
    },
    methods: {
      conventional: {
        title: "Conventional method",
        copy: "Traditional raw materials, industrial repeatability, and fast transfer to production.",
        tags: ["low CAPEX", "GOST/ISO", "cassette molds"]
      },
      nano: {
        title: "Nano method",
        copy: "Micro- and nano-modification, control of crystallization centers and interphase boundaries.",
        tags: ["micro-reinforcement", "SEM/XRD", "DOE plan"]
      },
      hybrid: {
        title: "Hybrid R&D",
        copy: "Laboratory optimization first, then a pilot line with composition variation control.",
        tags: ["digital twin", "FEM", "pilot 50-200 kg"]
      }
    },
    processingSteps: [
      "Recognizing raw materials and construction zone",
      "Analyzing interphase bonds and technology conflicts",
      "Comparing mixes, equipment, and cost",
      "Building R&D plan and preliminary tests",
      "Final synthesis of industrial report"
    ],
    compatibility: {
      allowed: "Main scenario",
      limited: "Only as an additive or special solution",
      blocked: "This sector is poorly suited for this construction zone"
    },
    sectors: {
      inorganic: "Inorganic binders",
      ceramic: "Ceramics and glass",
      polymer: "Polymers and plastics",
      metal: "Metals and alloys",
      bio: "Bio-materials and wood",
      infra: "Infrastructure and roads",
      finish: "Finishing materials",
      composite: "Composites"
    },
    zones: {
      foundation: ["Foundation", "seismic resistance"],
      walls: ["Walls", "load-bearing and partitions"],
      facade: ["Facade", "finish and protection"],
      floor: ["Floors", "wear resistance"],
      ceiling: ["Ceiling", "fire protection"],
      roads: ["Roads", "infrastructure"]
    }
  },
  zh: {
    technologist: "AI 工艺工程师",
    settings: "高级 R&D 设置",
    themeToggle: "切换浅色/深色模式",
    favorites: "收藏",
    history: "历史",
    newProject: "新项目",
    assistant: "AI 助手",
    heroTop: "材料",
    heroAccent: "合成",
    heroKicker: "自主工程实验室",
    inputPlaceholder: "例如：石膏、黏土、玄武岩粉；需要防火和声学墙板",
    inputHint: "先输入原料、想法或任务。Core 会识别材料、行业和适用区域。",
    analyze: "分析文本并选择区域",
    manualSector: "或手动选择行业",
    detectedSector: "识别行业",
    materials: "材料",
    suggestedZones: "建议区域",
    notDetected: "未识别",
    noMaterials: "尚未识别",
    zonesPending: "根据文本判断中",
    zoneTitleTop: "应用",
    zoneTitleAccent: "区域",
    zoneKickerDetected: "Core 已根据文本标出区域",
    zoneKickerDefault: "配方应适配哪类结构？",
    back: "返回",
    recommended: "根据文本推荐。 ",
    skipZone: "跳过：通用方案",
    materialTitle: "材料",
    materialKicker: "原料、限制条件、工程目标",
    constraintHint: "Core 会识别材料、任务和约束。请在下方选择真实工况，强度/湿度/成本由系统评估。",
    chooseMethod: "选择合成方法",
    methodTitle: "合成方法",
    methodKicker: "选择技术深度",
    productTitle: "产品方案",
    productKicker: "区域：{zone} // 方法：{method} // 深度：{depth}",
    shownVariants: "显示 {shown} / {total} 个方案",
    variantSummary: "Core 按 AI-fit、原料、应用区域、方法和技术成熟度对方案排序。",
    otherVariants: "更多方案",
    showMoreVariants: "再显示 {next} 个",
    remainingVariants: "剩余 {hidden} 个",
    collapseVariants: "收起到首批方案",
    fullReport: "完整工程报告",
    engineeringBasis: "工程依据",
    syntheticVisual: "合成视觉",
    favorite: "加入收藏",
    exportReport: "导出报告",
    detailMeta: "行业：{sector} / 区域：{zone} / 方法：{method} / AI-fit：{score}%",
    tabs: {
      overview: "概览",
      composition: "组成",
      business: "商业分析",
      equipment: "设备",
      lab: "实验室",
      technology: "工艺",
      tests: "试验",
      comparison: "比较"
    },
    processCaption: "生产工艺流程图",
    processSub: "实时合成预览",
    constraints: {
      environment: {
        label: "使用环境",
        dry: ["干燥室内", "墙体、吊顶、隔墙"],
        wet: ["潮湿区域", "卫生间、勒脚、清洗区"],
        outdoor: ["室外 / 外立面", "冻融、雨水、日照"]
      },
      priority: {
        label: "主要优先级",
        economy: ["最低成本", "本地原料、简单工艺"],
        balanced: ["平衡", "成本、强度、生产"],
        performance: ["最高性能", "强度、防水、耐久"]
      },
      scale: {
        label: "项目阶段",
        lab: ["实验室", "配方和假设筛选"],
        pilot: ["中试", "50-200 kg 试验批"],
        factory: ["生产", "稳定产线和控制"]
      },
      production: {
        label: "原料和添加剂",
        local: ["本地原料", "乌兹别克斯坦、矿山、废料"],
        standard: ["标准市场", "可获得的建筑材料"],
        advanced: ["复杂添加剂", "聚合物、微米和纳米添加剂"]
      }
    },
    depth: {
      fast: "工程",
      deep: "深度",
      research: "R&D",
      fastLong: "工程",
      deepLong: "深度",
      researchLong: "研发"
    },
    methods: {
      conventional: {
        title: "常规方法",
        copy: "传统原料、工业可重复性，并可快速转入生产。",
        tags: ["低 CAPEX", "GOST/ISO", "模盒成型"]
      },
      nano: {
        title: "纳米方法",
        copy: "微米/纳米改性，控制结晶中心和界面边界。",
        tags: ["微增强", "SEM/XRD", "DOE 计划"]
      },
      hybrid: {
        title: "混合 R&D",
        copy: "先做实验室优化，再进入带组成波动控制的中试线。",
        tags: ["digital twin", "FEM", "50-200 kg 中试"]
      }
    },
    processingSteps: [
      "识别原料和建筑应用区域",
      "分析界面键合和工艺冲突",
      "比较配方、设备和成本",
      "建立 R&D 计划和初步测试",
      "生成最终工业报告"
    ],
    compatibility: {
      allowed: "主要方案",
      limited: "仅作为添加剂或特殊方案",
      blocked: "该行业不太适合此结构区域"
    },
    sectors: {
      inorganic: "无机胶凝材料",
      ceramic: "陶瓷和玻璃",
      polymer: "聚合物和塑料",
      metal: "金属和合金",
      bio: "生物材料和木材",
      infra: "基础设施和道路",
      finish: "饰面材料",
      composite: "复合材料"
    },
    zones: {
      foundation: ["基础", "抗震"],
      walls: ["墙体", "承重和隔墙"],
      facade: ["外立面", "装饰和保护"],
      floor: ["地面", "耐磨"],
      ceiling: ["吊顶", "防火"],
      roads: ["道路", "基础设施"]
    }
  }
};

appUiCopy.ar = {
  ...appUiCopy.en,
  technologist: "تقني AI",
  settings: "إعدادات R&D المتقدمة",
  themeToggle: "تبديل الوضع النهاري/الليلي",
  favorites: "المفضلة",
  history: "السجل",
  newProject: "مشروع جديد",
  assistant: "مساعد AI",
  heroTop: "تخليق",
  heroAccent: "المادة",
  heroKicker: "مختبر الهندسة الذاتية",
  inputPlaceholder: "مثال: جبس، طين، دقيق بازلت؛ نحتاج لوح جدار مقاوم للحريق وعازل للصوت",
  inputHint: "اكتب أولا المواد الخام أو الفكرة أو المهمة. Core سيحدد المواد والقطاع ومناطق التطبيق المناسبة.",
  analyze: "تحليل النص واختيار منطقة التطبيق",
  manualSector: "أو اختر القطاع يدويا",
  detectedSector: "القطاع المحدد",
  materials: "المواد",
  suggestedZones: "المناطق المقترحة",
  notDetected: "غير محدد",
  noMaterials: "لم يتم التعرف بعد",
  zonesPending: "يتم استنتاجها من النص",
  zoneTitleTop: "تحديد",
  zoneTitleAccent: "المنطقة",
  zoneKickerDetected: "Core حدد المناطق من نصك",
  zoneKickerDefault: "لأي جزء إنشائي يجب تكييف الخلطة؟",
  back: "رجوع",
  recommended: "مقترح حسب النص. ",
  skipZone: "تجاوز: حل عام",
  materialTitle: "المواد",
  materialKicker: "مواد خام، قيود، وهدف هندسي",
  constraintHint: "Core يتعرف على المواد والمهمة والقيود. اختر ظروف التشغيل الواقعية أدناه؛ النظام يقدر المقاومة والرطوبة والتكلفة منطقيا.",
  chooseMethod: "اختيار منهجية التخليق",
  methodTitle: "منهجية التخليق",
  methodKicker: "اختر عمق التحليل التكنولوجي",
  productTitle: "بدائل المنتج",
  productKicker: "المنطقة: {zone} // الطريقة: {method} // العمق: {depth}",
  shownVariants: "تم عرض {shown} من {total} بديل",
  variantSummary: "Core يرتب الحلول حسب AI-fit والمواد الخام ومنطقة التطبيق والطريقة وجاهزية التكنولوجيا.",
  otherVariants: "بدائل أخرى",
  showMoreVariants: "عرض {next} أخرى",
  remainingVariants: "متبقي {hidden}",
  collapseVariants: "العودة إلى البدائل الأولى",
  fullReport: "التقرير الهندسي الكامل",
  engineeringBasis: "الأساس الهندسي",
  syntheticVisual: "تصور صناعي",
  favorite: "إضافة إلى المفضلة",
  exportReport: "تصدير التقرير",
  detailMeta: "القطاع: {sector} / المنطقة: {zone} / الطريقة: {method} / AI-fit: {score}%",
  tabs: {
    overview: "نظرة عامة",
    composition: "التركيبة",
    business: "دراسة اقتصادية",
    equipment: "المعدات",
    lab: "المختبر",
    technology: "التكنولوجيا",
    tests: "الاختبارات",
    comparison: "المقارنة"
  },
  processCaption: "مخطط العملية الإنتاجية",
  processSub: "معاينة التخليق الحية",
  constraints: {
    environment: {
      label: "بيئة التشغيل",
      dry: ["مكان جاف", "جدران، أسقف، قواطع"],
      wet: ["منطقة رطبة", "حمامات، قواعد، مناطق غسيل"],
      outdoor: ["خارجي / واجهة", "تجمد، مطر، شمس"]
    },
    priority: {
      label: "الأولوية الرئيسية",
      economy: ["أقل تكلفة", "مواد محلية وعملية بسيطة"],
      balanced: ["توازن", "تكلفة، مقاومة، إنتاج"],
      performance: ["أعلى أداء", "مقاومة، ماء، متانة"]
    },
    scale: {
      label: "مرحلة المشروع",
      lab: ["مختبر", "بحث عن تركيبة وفرضيات"],
      pilot: ["تجريبي", "دفعة 50-200 كغ"],
      factory: ["إنتاج", "خط مستقر ورقابة"]
    },
    production: {
      label: "المواد الخام والإضافات",
      local: ["مواد محلية", "أوزبكستان، محاجر، مخلفات"],
      standard: ["سوق قياسي", "مواد بناء متاحة"],
      advanced: ["إضافات متقدمة", "بوليمرات، إضافات دقيقة ونانوية"]
    }
  },
  depth: {
    fast: "هندسي",
    deep: "عميق",
    research: "R&D",
    fastLong: "هندسي",
    deepLong: "عميق",
    researchLong: "بحثي"
  },
  methods: {
    conventional: {
      title: "طريقة تقليدية",
      copy: "مواد خام تقليدية، تكرارية صناعية، ونقل سريع إلى الإنتاج.",
      tags: ["CAPEX منخفض", "GOST/ISO", "قوالب كاسيت"]
    },
    nano: {
      title: "طريقة نانو",
      copy: "تعديل دقيق ونانوي، ضبط مراكز التبلور والحدود البينية.",
      tags: ["تسليح دقيق", "SEM/XRD", "خطة DOE"]
    },
    hybrid: {
      title: "R&D هجين",
      copy: "تحسين مختبري أولا، ثم خط تجريبي مع ضبط تباين التركيبة.",
      tags: ["digital twin", "FEM", "pilot 50-200 kg"]
    }
  },
  processingSteps: [
    "التعرف على المواد الخام ومنطقة البناء",
    "تحليل الروابط البينية والتعارضات التكنولوجية",
    "مقارنة التركيبات والمعدات والتكلفة",
    "بناء خطة R&D والاختبارات الأولية",
    "تخليق التقرير الصناعي النهائي"
  ],
  compatibility: {
    allowed: "سيناريو أساسي",
    limited: "فقط كإضافة أو حل خاص",
    blocked: "القطاع غير مناسب لهذه المنطقة الإنشائية"
  },
  sectors: {
    inorganic: "روابط غير عضوية",
    ceramic: "سيراميك وزجاج",
    polymer: "بوليمرات وبلاستيك",
    metal: "معادن وسبائك",
    bio: "مواد حيوية وخشب",
    infra: "بنية تحتية وطرق",
    finish: "مواد تشطيب",
    composite: "مواد مركبة"
  },
  zones: {
    foundation: ["أساسات", "مقاومة زلزالية"],
    walls: ["جدران", "حاملة وقواطع"],
    facade: ["واجهة", "تشطيب وحماية"],
    floor: ["أرضيات", "مقاومة تآكل"],
    ceiling: ["سقف", "حماية من الحريق"],
    roads: ["طرق", "بنية تحتية"]
  }
};

appUiCopy.tr = {
  ...appUiCopy.en,
  technologist: "AI Teknolog",
  settings: "Gelişmiş R&D ayarları",
  themeToggle: "Açık/koyu temayı değiştir",
  favorites: "Favoriler",
  history: "Geçmiş",
  newProject: "Yeni proje",
  assistant: "AI asistan",
  heroTop: "Madde",
  heroAccent: "sentezi",
  heroKicker: "Otonom mühendislik laboratuvarı",
  inputPlaceholder: "Örnek: alçı, kil, bazalt unu; yangına dayanıklı ve akustik duvar paneli gerekli",
  inputHint: "Önce hammaddeyi, fikri veya görevi yazın. Core malzemeleri, sektörü ve uygun uygulama bölgelerini kendisi belirler.",
  analyze: "Metni analiz et ve bölgeyi seç",
  manualSector: "Veya sektörü elle seçin",
  detectedSector: "Algılanan sektör",
  materials: "Malzemeler",
  suggestedZones: "Önerilen bölgeler",
  notDetected: "algılanmadı",
  noMaterials: "henüz tanınmadı",
  zonesPending: "metinden çıkarılıyor",
  zoneTitleTop: "Bölge",
  zoneTitleAccent: "netleştirme",
  zoneKickerDetected: "Core metninize göre bölgeleri belirledi",
  zoneKickerDefault: "Karışım hangi yapı bölgesi için uyarlanacak?",
  back: "Geri",
  recommended: "Metne göre önerildi. ",
  skipZone: "Atla: evrensel çözüm",
  materialTitle: "Malzemeler",
  materialKicker: "Hammadde, sınırlamalar, mühendislik hedefi",
  constraintHint: "Core malzemeleri, görevi ve sınırlamaları algılar. Aşağıda gerçek çalışma koşullarını seçin; dayanım/nem/maliyet sistem tarafından hesaplanır.",
  chooseMethod: "Sentez metodolojisini seç",
  methodTitle: "Sentez metodolojisi",
  methodKicker: "Teknolojik derinliği seçin",
  productTitle: "Ürün alternatifleri",
  productKicker: "Bölge: {zone} // yöntem: {method} // derinlik: {depth}",
  shownVariants: "{shown} / {total} alternatif gösteriliyor",
  variantSummary: "Core çözümleri AI-fit, hammadde, uygulama bölgesi, yöntem ve teknoloji olgunluğuna göre sıralar.",
  otherVariants: "Diğer alternatifler",
  showMoreVariants: "{next} seçenek daha göster",
  remainingVariants: "{hidden} kaldı",
  collapseVariants: "İlk alternatiflere dön",
  fullReport: "Tam mühendislik raporu",
  engineeringBasis: "Mühendislik esası",
  syntheticVisual: "sentetik görsel",
  favorite: "Favorilere ekle",
  exportReport: "Raporu dışa aktar",
  detailMeta: "Sektör: {sector} / Bölge: {zone} / Yöntem: {method} / AI-fit: {score}%",
  tabs: {
    overview: "Özet",
    composition: "Bileşim",
    business: "İş modeli",
    equipment: "Ekipman",
    lab: "Laboratuvar",
    technology: "Teknoloji",
    tests: "Testler",
    comparison: "Karşılaştırma"
  },
  processCaption: "Üretim süreci şeması",
  processSub: "canlı sentez önizlemesi",
  constraints: {
    environment: {
      label: "Kullanım ortamı",
      dry: ["Kuru iç mekan", "duvarlar, tavanlar, bölmeler"],
      wet: ["Islak bölge", "banyo, kaide, yıkama alanı"],
      outdoor: ["Dış ortam / cephe", "don, yağmur, güneş"]
    },
    priority: {
      label: "Ana öncelik",
      economy: ["Minimum maliyet", "yerel hammadde, basit proses"],
      balanced: ["Denge", "maliyet, dayanım, üretim"],
      performance: ["Maksimum performans", "dayanım, su, uzun ömür"]
    },
    scale: {
      label: "Proje aşaması",
      lab: ["Laboratuvar", "reçete ve hipotez arama"],
      pilot: ["Pilot", "50-200 kg deneme partisi"],
      factory: ["Üretim", "stabil hat ve kontrol"]
    },
    production: {
      label: "Hammadde ve katkılar",
      local: ["Yerel hammadde", "Özbekistan, ocaklar, atıklar"],
      standard: ["Standart pazar", "erişilebilir yapı malzemeleri"],
      advanced: ["Gelişmiş katkılar", "polimerler, mikro ve nano katkılar"]
    }
  },
  depth: {
    fast: "Mühendislik",
    deep: "Derin",
    research: "R&D",
    fastLong: "mühendislik",
    deepLong: "derin",
    researchLong: "araştırma"
  },
  methods: {
    conventional: {
      title: "Klasik yöntem",
      copy: "Geleneksel hammadde, endüstriyel tekrarlanabilirlik ve üretime hızlı aktarım.",
      tags: ["düşük CAPEX", "GOST/ISO", "kaset kalıplar"]
    },
    nano: {
      title: "Nano yöntem",
      copy: "Mikro ve nano modifikasyon, kristalleşme merkezleri ve ara faz sınırlarının kontrolü.",
      tags: ["mikro takviye", "SEM/XRD", "DOE planı"]
    },
    hybrid: {
      title: "Hibrit R&D",
      copy: "Önce laboratuvar optimizasyonu, sonra bileşim varyasyon kontrolü olan pilot hat.",
      tags: ["digital twin", "FEM", "pilot 50-200 kg"]
    }
  },
  processingSteps: [
    "Hammadde ve yapı bölgesini tanıma",
    "Ara faz bağlarını ve teknolojik çatışmaları analiz etme",
    "Reçete, ekipman ve maliyeti karşılaştırma",
    "R&D planı ve ön testleri oluşturma",
    "Endüstriyel raporun son sentezi"
  ],
  compatibility: {
    allowed: "Ana senaryo",
    limited: "Sadece katkı veya özel çözüm olarak",
    blocked: "Bu sektör bu yapı bölgesi için zayıf uyumlu"
  },
  sectors: {
    inorganic: "İnorganik bağlayıcılar",
    ceramic: "Seramik ve cam",
    polymer: "Polimerler ve plastikler",
    metal: "Metaller ve alaşımlar",
    bio: "Biyo-malzemeler ve ahşap",
    infra: "Altyapı ve yollar",
    finish: "Kaplama malzemeleri",
    composite: "Kompozitler"
  },
  zones: {
    foundation: ["Temel", "sismik dayanım"],
    walls: ["Duvarlar", "taşıyıcı ve bölme"],
    facade: ["Cephe", "kaplama ve koruma"],
    floor: ["Zeminler", "aşınma dayanımı"],
    ceiling: ["Tavan", "yangın koruması"],
    roads: ["Yollar", "altyapı"]
  }
};

const defaultSettings = {
  tokens: 32000,
  region: "uzbekistan",
  language: "ru",
  theme: "dark",
  temperature: 0.3,
  grounding: true
};

const state = {
  screen: "start",
  sector: "inorganic",
  zone: null,
  method: null,
  input: defaultInput,
  constraints: {
    environment: "dry",
    priority: "balanced",
    scale: "pilot",
    production: "local"
  },
  depth: "research",
  activeProductId: null,
  activeTab: "overview",
  productVariantLimit: INITIAL_PRODUCT_VARIANT_LIMIT,
  microMode: "particle",
  photoSeed: 1,
  cloudImageCache: {},
  cloudImagePending: {},
  drawer: false,
  settingsOpen: false,
  historyOpen: false,
  favoritesOpen: false,
  exportModal: null,
  settingsPicker: null,
  settings: readJson("stroygen:settings", defaultSettings),
  assistantMessages: [],
  technologist: {
    language: readJson("stroygen:technologist:language", "auto"),
    provider: readJson("stroygen:technologist:provider", "auto"),
    threadId: readJson("stroygen:technologist:activeThreadId", null),
    threads: readJson("stroygen:technologist:threads", []),
    input: "",
    loading: false,
    error: null
  },
  integrationStatus: {
    checked: false,
    loading: false,
    error: null
  },
  inferredZones: [],
  inferredSector: null,
  favorites: readJson("stroygen:favorites", []),
  history: readJson("stroygen:history", [])
};

const app = document.querySelector("#app");
let processingTimer = null;

function readJson(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

async function loadIntegrationStatus(force = false) {
  if (state.integrationStatus.loading && !force) return;
  state.integrationStatus = {
    ...state.integrationStatus,
    loading: true,
    error: null
  };

  try {
    const response = await fetch("/api/integration-status", { cache: "no-store" });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    state.integrationStatus = {
      ...data,
      checked: true,
      loading: false,
      error: null
    };
  } catch (error) {
    state.integrationStatus = {
      checked: true,
      loading: false,
      error: error.message || String(error)
    };
  }

  if (state.screen === "technologist" || state.settingsOpen) {
    render();
  }
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function activeProduct() {
  return products.find((item) => item.id === state.activeProductId) ?? rankedProducts()[0].product;
}

function recognizedMaterials(input = state.input) {
  const normalized = input.toLowerCase();
  return materialDictionary.filter((material) =>
    material.labels.some((label) => normalized.includes(label.toLowerCase()))
  );
}

function inferProjectFromText(input = state.input) {
  const text = input.toLowerCase();
  const materials = recognizedMaterials(input);
  const sectorScores = Object.fromEntries(sectors.map((sector) => [sector.id, 0]));
  const zoneScores = Object.fromEntries(zones.map((zone) => [zone.id, 0]));

  const materialSectorMap = {
    gypsum: ["inorganic", "finish"],
    basalt: ["inorganic", "composite", "infra"],
    clay: ["ceramic", "inorganic", "finish"],
    cement: ["inorganic", "infra"],
    lime: ["inorganic", "finish"],
    polymer: ["polymer", "finish"],
    fiber: ["composite"],
    slag: ["infra", "inorganic"],
    wood: ["bio", "composite"],
    perlite: ["inorganic", "finish"],
    vermiculite: ["inorganic", "finish"],
    microsilica: ["inorganic", "composite"],
    metakaolin: ["ceramic", "inorganic"],
    liquidGlass: ["inorganic", "ceramic"],
    superplasticizer: ["inorganic"],
    hydrophobe: ["finish", "polymer"],
    sand: ["inorganic", "infra"],
    glassWaste: ["ceramic", "composite"],
    ceramicWaste: ["ceramic", "finish"],
    expandedClay: ["ceramic", "inorganic"]
  };

  materials.forEach((material) => {
    (materialSectorMap[material.key] || []).forEach((sectorId) => {
      sectorScores[sectorId] += 3;
    });
  });

  const sectorSignals = [
    { id: "inorganic", words: ["гипс", "цемент", "извест", "вяжущ", "раствор", "бетон"] },
    { id: "ceramic", words: ["керами", "стекл", "кирпич", "шамот", "каолин", "метакаолин"] },
    { id: "polymer", words: ["полимер", "смола", "латекс", "акрил", "мембрана"] },
    { id: "metal", words: ["металл", "арматур", "сталь", "сплав", "анкера"] },
    { id: "bio", words: ["дерево", "опилки", "био", "целлюлоз", "шелуха"] },
    { id: "infra", words: ["дорог", "грунт", "основан", "геополимер", "асфальт"] },
    { id: "finish", words: ["штукатур", "отдел", "паста", "фасад", "краска", "облицов"] },
    { id: "composite", words: ["композит", "фибра", "армир", "панель"] }
  ];

  sectorSignals.forEach((signal) => {
    signal.words.forEach((word) => {
      if (text.includes(word)) sectorScores[signal.id] += 4;
    });
  });

  const zoneSignals = [
    { id: "foundation", words: ["фундамент", "основание", "свая", "цоколь", "сейсм", "несущ"] },
    { id: "walls", words: ["стена", "стены", "стен", "перегород", "блок", "панель", "панел", "кладка"] },
    { id: "facade", words: ["фасад", "наруж", "облицов", "рестав", "штукатур", "дожд", "мороз"] },
    { id: "floor", words: ["пол", "полы", "стяжка", "износ", "покрытие", "промышленный пол"] },
    { id: "ceiling", words: ["потолок", "потол", "огнезащ", "огнестой", "короб", "вентиляц"] },
    { id: "roads", words: ["дорог", "трасса", "асфальт", "грунт", "щебень", "основание дороги"] }
  ];

  zoneSignals.forEach((signal) => {
    signal.words.forEach((word) => {
      if (text.includes(word)) zoneScores[signal.id] += 5;
    });
  });

  if (text.includes("акуст") || text.includes("шум")) {
    zoneScores.walls += 4;
    zoneScores.ceiling += 2;
  }
  if (text.includes("тепло") || text.includes("изоляц")) {
    zoneScores.walls += 3;
    zoneScores.facade += 3;
    zoneScores.ceiling += 2;
  }
  if (text.includes("влаг") || text.includes("водо")) {
    zoneScores.facade += 3;
    zoneScores.floor += 2;
    zoneScores.foundation += 1;
  }

  const inferredSector = Object.entries(sectorScores).sort((a, b) => b[1] - a[1])[0];
  const inferredZones = Object.entries(zoneScores)
    .filter(([, score]) => score > 0)
    .sort((a, b) => b[1] - a[1])
    .map(([id, score]) => ({ id, score }));

  return {
    materials,
    sector: inferredSector && inferredSector[1] > 0 ? inferredSector[0] : state.sector,
    sectorScore: inferredSector?.[1] || 0,
    zones: inferredZones
  };
}

function analyzeInputAndAdvance() {
  const inference = inferProjectFromText();
  state.inferredSector = inference.sector;
  state.inferredZones = inference.zones;
  state.sector = inference.sector;
  state.zone = null;
  state.screen = "zone";
}

const constraintOptions = {
  environment: [
    { id: "dry", label: "Сухое помещение", hint: "стены, потолки, перегородки" },
    { id: "wet", label: "Влажная зона", hint: "санузлы, цоколь, мойка" },
    { id: "outdoor", label: "Улица / фасад", hint: "мороз, дождь, солнце" }
  ],
  priority: [
    { id: "economy", label: "Минимальная цена", hint: "локальное сырье, простой процесс" },
    { id: "balanced", label: "Баланс", hint: "цена, прочность, производство" },
    { id: "performance", label: "Макс. свойства", hint: "прочность, вода, долговечность" }
  ],
  scale: [
    { id: "lab", label: "Лаборатория", hint: "поиск рецептуры и гипотез" },
    { id: "pilot", label: "Пилот", hint: "партия 50-200 кг" },
    { id: "factory", label: "Производство", hint: "стабильная линия и контроль" }
  ],
  production: [
    { id: "local", label: "Локальное сырье", hint: "Узбекистан, карьеры, отходы" },
    { id: "standard", label: "Стандартный рынок", hint: "доступные стройматериалы" },
    { id: "advanced", label: "Сложные добавки", hint: "полимеры, микро- и нано-добавки" }
  ]
};

function deriveRequirementWeights() {
  const weights = { strength: 5, eco: 5, budget: 5, moisture: 3 };

  if (state.zone === "foundation" || state.zone === "floor" || state.zone === "roads") weights.strength += 3;
  if (state.zone === "facade") {
    weights.moisture += 3;
    weights.strength += 1;
  }
  if (state.zone === "ceiling") weights.strength += 1;

  if (state.constraints.environment === "wet") {
    weights.moisture += 4;
    weights.strength += 1;
  }
  if (state.constraints.environment === "outdoor") {
    weights.moisture += 5;
    weights.strength += 2;
  }

  if (state.constraints.priority === "economy") {
    weights.budget += 4;
    weights.eco += 1;
  }
  if (state.constraints.priority === "performance") {
    weights.strength += 4;
    weights.moisture += 2;
    weights.budget -= 2;
  }

  if (state.constraints.scale === "factory") {
    weights.budget += 2;
    weights.strength += 1;
  }
  if (state.constraints.scale === "lab") {
    weights.budget -= 1;
  }

  if (state.constraints.production === "local") {
    weights.eco += 2;
    weights.budget += 2;
  }
  if (state.constraints.production === "advanced") {
    weights.strength += 2;
    weights.budget -= 2;
  }

  return {
    strength: clamp(weights.strength, 1, 10),
    eco: clamp(weights.eco, 1, 10),
    budget: clamp(weights.budget, 1, 10),
    moisture: clamp(weights.moisture, 1, 10)
  };
}

function requirementWeights() {
  return deriveRequirementWeights();
}

function materialRiskPenalty(materials, product) {
  const keys = materials.map((item) => item.key);
  const weights = requirementWeights();
  let penalty = 0;
  if (weights.moisture >= 7 && keys.some((key) => ["gypsum", "wood", "perlite", "vermiculite"].includes(key))) penalty += 5;
  if (weights.strength >= 8 && product.specs.some((spec) => /2\.5|3\.0|3\.5/.test(spec.synth))) penalty += 3;
  if (weights.budget >= 8 && keys.some((key) => ["polymer", "metakaolin", "microsilica", "liquidGlass"].includes(key))) penalty += 3;
  if (weights.eco >= 8 && keys.some((key) => ["glassWaste", "ceramicWaste", "wood", "slag"].includes(key))) penalty -= 2;
  return penalty;
}

function engineeringEvidence(product, parts) {
  const profile = selectedMethodProfile();
  const scaleBonus = { lab: -4, pilot: 2, factory: 5 }[state.constraints.scale] ?? 0;
  const textFactor = state.input.trim().length > 24 ? 1 : 0.55;
  const labCoverage = clamp(labPlanFor(product).length / 10, 0.35, 1);
  const materialConfidence = parts.materialFit * 18;
  const marketConfidence = parts.availability * 1.4;
  const maturityConfidence = parts.maturity * 2.2;
  const zoneConfidence = parts.zoneMatch ? 8 : -10;
  const methodConfidence = parts.methodMatch ? profile.matchBonus : -6;
  const riskDrag = Math.max(0, parts.penalty + parts.thermalPenalty) * 0.75;
  const confidence = Math.round(
    clamp(42 + materialConfidence + marketConfidence + maturityConfidence + zoneConfidence + methodConfidence + labCoverage * 8 + textFactor * 6 + scaleBonus + profile.confidenceBias - riskDrag, 28, 92)
  );

  let scoreCap = state.constraints.scale === "lab" ? 86 : state.constraints.scale === "pilot" ? 92 : 94;
  scoreCap += profile.capBias;
  if (parts.materialFit < 0.25) scoreCap -= 12;
  else if (parts.materialFit < 0.5) scoreCap -= 6;
  if (state.method && !parts.methodMatch) scoreCap -= 22;
  scoreCap += clamp((parts.methodSynergy || 0) * 0.22 + (parts.maturity - 6) * 0.55 + (parts.availability - 5) * 0.35, -6, 8);
  if (!parts.zoneMatch) scoreCap -= 10;
  if (parts.sectorZoneStatus === "limited") scoreCap -= 8;
  if (parts.sectorZoneStatus === "blocked") scoreCap = 68;
  scoreCap -= Math.min(6, parts.thermalPenalty || 0);

  return {
    confidence,
    confidenceLabel: confidence >= 74 ? "хорошая расчетная уверенность" : confidence >= 58 ? "средняя расчетная уверенность" : "низкая расчетная уверенность",
    scoreCap: Math.round(clamp(scoreCap, 55, 96)),
    labCoverage,
    validationStage: state.constraints.scale === "factory" ? "пилот + производственная проверка" : state.constraints.scale === "pilot" ? "пилотная валидация" : "лабораторная гипотеза",
    warning:
      "Показатели являются инженерным прогнозом. Для реального паспорта нужны образцы, протоколы испытаний, контроль партии и проверка стандарта страны применения."
  };
}

function specDirection(name) {
  const lower = name.toLowerCase();
  if (/водопоглощ|истира|усад|теплопровод|горюч|выщелач|пыль|брак/.test(lower)) return "lower";
  if (/pH|ph/.test(name)) return "band";
  return "higher";
}

function parseNumericRange(text) {
  const normalized = String(text || "").replace(",", ".");
  const numbers = normalized.match(/\d+(?:\.\d+)?/g)?.map(Number) || [];
  if (!numbers.length) return null;
  const unit = normalized.match(/(МПа|кг\/м3|кг\/м³|кг\/м2|кг\/м²|Вт\/мК|дБ|%|мм|см|pH)/i)?.[0] || "";
  const hasLess = /<|≤|не выше|ниже/i.test(normalized);
  const hasMore = />|≥|не ниже|выше/i.test(normalized);
  let low = numbers[0];
  let high = numbers.length > 1 ? numbers[1] : numbers[0];
  if (hasLess && numbers.length === 1) low = Math.max(0, numbers[0] * 0.75);
  if (hasMore && numbers.length === 1) high = numbers[0] * 1.18;
  if (low > high) [low, high] = [high, low];
  return { low, high, unit, hasLess, hasMore };
}

function formatRangeValue(low, high, unit) {
  const decimals = Math.max(low, high) < 10 && Math.abs(high - low) < 3 ? 1 : 0;
  const fmt = (value) => Number(value).toFixed(decimals).replace(/\.0$/, "");
  return `${fmt(low)}-${fmt(high)}${unit ? ` ${unit}` : ""}`;
}

function realisticIndicatorRows(product, fit = aiFitBreakdown(product)) {
  const profile = selectedMethodProfile(fit.methodProfile);
  const uncertainty = clamp(0.26 - fit.confidence / 520 + profile.uncertaintyBias, 0.06, 0.28);
  return product.specs.map((spec) => {
    const range = parseNumericRange(spec.synth);
    const standard = parseNumericRange(spec.standard);
    const direction = specDirection(spec.name);
    let corridor = spec.synth;
    let status = "требуется лабораторное подтверждение";
    if (range) {
      const pH = /pH/i.test(spec.name) || /pH/i.test(range.unit);
      const factor = pH || direction === "band" ? 1 : direction === "lower" ? profile.lowerFactor : profile.strengthFactor;
      const methodRange = {
        ...range,
        low: range.low * factor,
        high: range.high * factor
      };
      const spread = pH ? 0.3 : uncertainty;
      const low = pH ? methodRange.low - spread : methodRange.low * (1 - spread);
      const high = pH ? methodRange.high + spread : methodRange.high * (1 + spread);
      corridor = formatRangeValue(Math.max(0, low), Math.max(low, high), range.unit);
      if (standard) {
        const synthMid = (methodRange.low + methodRange.high) / 2;
        const stdMid = (standard.low + standard.high) / 2;
        const ratio = direction === "lower" ? stdMid / Math.max(0.01, synthMid) : synthMid / Math.max(0.01, stdMid);
        status = ratio >= 1.18 ? "есть расчетный запас" : ratio >= 0.92 ? "погранично, нужен DOE" : "риск недобора показателя";
      }
    }
    return {
      ...spec,
      corridor,
      status,
      direction,
      confidence: Math.round(clamp(fit.confidence - (direction === "band" ? 6 : 0), 24, 88)),
      gate: labGateForSpec(spec, product)
    };
  });
}

function labGateForSpec(spec, product) {
  const name = spec.name.toLowerCase();
  if (/сжат|изгиб|прочн/.test(name)) return "серия 7/14/28 суток, минимум 3-5 образцов";
  if (/плотн|водопоглощ|порист/.test(name)) return "плотность, насыщение водой, сушка до постоянной массы";
  if (/тепло/.test(name)) return "теплопроводность после стабилизации влажности";
  if (/адгез|сполз/.test(name)) return "pull-off и вертикальная проба на реальном основании";
  if (/огн|горюч/.test(name)) return "предварительный нагрев + аккредитованное огневое испытание";
  if (product.zones.includes("facade") || product.zones.includes("roads")) return "циклы влажность/мороз и контроль потери прочности";
  return "контрольная партия и сравнение с базовым материалом";
}

function intentScore(product, text) {
  const intents = [
    { words: ["огне", "негор", "пожар"], zones: ["ceiling", "facade", "walls"], materials: ["gypsum", "vermiculite", "perlite"], score: 5 },
    { words: ["акуст", "шум", "звуко"], zones: ["walls", "ceiling"], materials: ["basalt", "wood"], score: 4 },
    { words: ["тепло", "изоляц", "энерго"], zones: ["walls", "facade", "ceiling"], materials: ["perlite", "vermiculite", "expandedClay", "wood"], score: 5 },
    { words: ["влага", "водо", "фасад", "наруж"], zones: ["facade", "roads", "floor"], materials: ["cement", "hydrophobe", "microsilica"], score: 4 },
    { words: ["дорог", "грунт", "основан"], zones: ["roads", "foundation", "floor"], materials: ["slag", "cement", "basalt"], score: 5 },
    { words: ["рестав", "штукатур", "кирпич"], zones: ["facade", "walls"], materials: ["lime", "ceramicWaste", "sand"], score: 5 },
    { words: ["легк", "низкая масса"], zones: ["walls", "ceiling"], materials: ["perlite", "wood", "expandedClay"], score: 4 }
  ];

  return intents.reduce((sum, intent) => {
    if (!intent.words.some((word) => text.includes(word))) return sum;
    const zoneFit = !state.zone || state.zone === "universal" || intent.zones.some((zone) => product.zones.includes(zone)) ? 1 : 0;
    const materialFit = intent.materials.some((key) => product.matchMaterials.includes(key)) ? 1 : 0;
    return sum + intent.score + zoneFit * 2 + materialFit * 2;
  }, 0);
}

function productMaturity(product) {
  const equipmentCount = product.equipment.length;
  const researchCount = product.research.length;
  const hasMarket = product.market.length >= 2 ? 1 : 0;
  const complexityPenalty = product.matchMaterials.some((key) => ["liquidGlass", "metakaolin", "polymer"].includes(key)) ? 2 : 0;
  return clamp(equipmentCount * 0.45 + researchCount * 0.75 + hasMarket * 2 - complexityPenalty, 2, 9);
}

function methodSynergyScore(product, profile = selectedMethodProfile()) {
  const materialHits = (product.matchMaterials || []).filter((key) => profile.materials.includes(key)).length;
  const equipmentHits = (product.equipment || []).filter((id) => profile.equipmentFocus.includes(id)).length;
  const labHits = labPlanFor(product).flatMap((test) => test.equipment || []).filter((id) => profile.labFocus.includes(id)).length;
  const methodMatch = product.methodBoost?.includes(profile.id) ? 1 : 0;
  const advancedMaterialHits = (product.matchMaterials || []).filter((key) => ["fiber", "microsilica", "metakaolin", "polymer", "liquidGlass"].includes(key)).length;
  const industrialEquipmentHits = (product.equipment || []).filter((id) => ["forcedMixer", "molds", "vibro", "press", "dryer", "silo"].includes(id)).length;
  if (profile.id === "conventional") {
    const advancedDrag = advancedMaterialHits ? -8 - advancedMaterialHits * 2.4 : 6;
    const industrialTransfer = methodMatch ? 14 : -18;
    return clamp(industrialTransfer + industrialEquipmentHits * 1.6 + materialHits * 0.8 + advancedDrag, -24, 22);
  }
  if (profile.id === "nano") {
    const nanoCore = advancedMaterialHits || (product.matchMaterials || []).includes("basalt") ? 8 : -8;
    const validationDepth = labHits * 0.55 + (product.research || []).filter((item) => /SEM|XRD|DOE|MICRO|FIBER|CHEM/i.test(`${item.phase} ${item.method} ${item.aim}`)).length * 1.8;
    return clamp((methodMatch ? 16 : -22) + nanoCore + materialHits * 1.6 + validationDepth, -26, 26);
  }
  const pilotSignals = (product.research || []).filter((item) => /PILOT|FIELD|DOE|Cpk|50-200|пилот|опыт/i.test(`${item.phase} ${item.method} ${item.aim} ${item.expected}`)).length;
  return clamp((methodMatch ? 15 : -18) + materialHits * 1.05 + equipmentHits * 0.95 + labHits * 0.35 + pilotSignals * 1.8, -22, 24);
}

function marketAvailabilityScore(product) {
  const stockScore = product.market.reduce((sum, item) => {
    if (item.stock === "high") return sum + 3;
    if (item.stock === "medium") return sum + 1.8;
    return sum + 0.8;
  }, 0);
  const localSignal = product.market.some((item) => /локаль|местн|карьер|демонтаж|отход/i.test(item.source)) ? 2 : 0;
  return clamp(stockScore + localSignal, 1, 10);
}

function aiFitBreakdown(product) {
  const profile = selectedMethodProfile();
  const materials = recognizedMaterials();
  const materialKeys = materials.map((item) => item.key);
  const matchedMaterials = product.matchMaterials.filter((key) => materialKeys.includes(key));
  const sectorMatch = product.sectors.includes(state.sector) ? 1 : 0;
  const zoneMatch = !state.zone || state.zone === "universal" || product.zones.includes(state.zone) ? 1 : 0;
  const sectorZoneStatus = !state.zone || state.zone === "universal" ? "allowed" : zoneCompatibility(state.zone).status;
  const methodMatch = state.method && product.methodBoost.includes(state.method) ? 1 : 0;
  const text = state.input.toLowerCase();
  const materialFit = product.matchMaterials.length ? matchedMaterials.length / product.matchMaterials.length : 0;
  const weights = requirementWeights();
  const requirementFit =
    weights.strength * (product.zones.includes("foundation") || product.zones.includes("floor") || product.zones.includes("roads") ? 0.9 : 0.62) +
    weights.eco * (product.matchMaterials.some((key) => ["wood", "slag", "glassWaste", "ceramicWaste", "perlite"].includes(key)) ? 0.78 : 0.5) +
    weights.budget * (product.market.some((item) => item.stock === "high") ? 0.62 : 0.36) +
    (10 - weights.moisture) * (product.matchMaterials.includes("gypsum") || product.matchMaterials.includes("wood") ? 0.22 : 0.42);
  const intent = intentScore(product, text);
  const maturity = clamp(productMaturity(product) + profile.maturityBias, 1, 10);
  const availability = marketAvailabilityScore(product);
  const methodSynergy = methodSynergyScore(product, profile);
  const methodMismatchPenalty = state.method && !methodMatch ? 24 : 0;
  const penalty = Math.max(-4, materialRiskPenalty(materials, product) + profile.riskBias + methodMismatchPenalty - methodSynergy * 0.18);
  const thermalPenalty = thermalProfile(product).riskScore;
  const compatibilityPenalty = sectorZoneStatus === "blocked" ? 18 : sectorZoneStatus === "limited" ? 9 : 0;
  const evidence = engineeringEvidence(product, {
    materialFit,
    availability,
    maturity,
    zoneMatch,
    methodMatch,
    methodSynergy,
    penalty,
    thermalPenalty,
    sectorZoneStatus
  });
  const raw =
    34 +
    materialFit * 22 +
    sectorMatch * 10 +
    zoneMatch * 11 +
    methodMatch * profile.matchBonus +
    methodSynergy * 1.85 +
    profile.scoreBias +
    requirementFit * 0.9 +
    intent +
    maturity * 0.95 +
    availability * 0.8 -
    penalty -
    thermalPenalty -
    compatibilityPenalty;
  const baseScore = Math.round(clamp(raw, 25, 98));

  return {
    score: Math.round(clamp(baseScore, 25, evidence.scoreCap)),
    baseScore,
    scoreCap: evidence.scoreCap,
    confidence: evidence.confidence,
    confidenceLabel: evidence.confidenceLabel,
    validationStage: evidence.validationStage,
    labCoverage: evidence.labCoverage,
    evidenceWarning: evidence.warning,
    matchedMaterials,
    materialFit,
    sectorMatch,
    zoneMatch,
    methodMatch,
    methodProfile: profile.id,
    methodSynergy,
    intent,
    maturity,
    availability,
    penalty: penalty + compatibilityPenalty + thermalPenalty,
    thermalPenalty,
    sectorZoneStatus,
    weights
  };
}

function productScore(product) {
  return aiFitBreakdown(product).score;
}

function rankedProducts() {
  return products
    .map((product) => {
      const fit = aiFitBreakdown(product);
      return { product, score: fit.score, fit };
    })
    .sort((a, b) => {
      if (state.method && b.fit.methodMatch !== a.fit.methodMatch) return b.fit.methodMatch - a.fit.methodMatch;
      if (b.score !== a.score) return b.score - a.score;
      if (b.fit.methodSynergy !== a.fit.methodSynergy) return b.fit.methodSynergy - a.fit.methodSynergy;
      return b.fit.maturity - a.fit.maturity;
    });
}

function selectedSectorTitle() {
  return state.sector ? localizedSectorTitle(state.sector) : appText().notDetected;
}

function selectedZoneTitle() {
  if (!state.zone || state.zone === "universal") return appText().skipZone.replace(/^.*?:\s*/, "").toLowerCase();
  return localizedZoneText(state.zone).title;
}

function selectedMethodTitle() {
  const method = methods.find((item) => item.id === state.method);
  return method ? localizedMethod(method).title : appText().methodKicker.toLowerCase();
}

function depthTitle() {
  return appText().depth?.[`${state.depth}Long`] || state.depth;
}

function selectedConstraintLabel(group) {
  const option = constraintOptions[group].find((item) => item.id === state.constraints[group]);
  return option ? localizedConstraintOption(group, option).label : appText().notDetected;
}

function render() {
  const copy = appText();
  const settings = normalizedSettings();
  const language = settings.language;
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  document.documentElement.dataset.theme = settings.theme;
  document.body.classList.toggle("theme-light", settings.theme === "light");
  document.body.classList.toggle("theme-dark", settings.theme !== "light");
  app.innerHTML = `
    <div class="app-shell">
      ${renderTopbar()}
      ${renderMain()}
      <button class="fab assistant-fab" data-action="toggle-drawer" title="${escapeHtml(copy.assistant)}" aria-label="${escapeHtml(copy.assistant)}">${icon.assistant}</button>
      ${state.drawer ? renderDrawer() : ""}
      ${state.settingsOpen ? renderSettingsModal() : ""}
      ${state.historyOpen ? renderHistoryModal() : ""}
      ${state.favoritesOpen ? renderFavoritesModal() : ""}
      ${state.exportModal ? renderExportModal() : ""}
    </div>
  `;

  requestAnimationFrame(() => {
    drawMicrostructure();
    drawProductPhotos();
  });
}

function renderTopbar() {
  const copy = appText();
  return `
    <header class="topbar">
      <a class="brand" href="#" data-action="go-start" aria-label="${escapeHtml(BRAND_CORE_NAME)}">
        <span class="brand-mark">${icon.swirl}</span>
        <span class="brand-text">${escapeHtml(BRAND_NAME)}</span>
      </a>
      <div class="top-actions">
        <button class="tech-nav-btn" data-action="open-technologist" title="${escapeHtml(BRAND_NAME)} ${escapeHtml(copy.technologist)}">${icon.assistant}<span>${escapeHtml(copy.technologist)}</span></button>
        <button class="icon-btn" data-action="toggle-theme" title="${escapeHtml(copy.themeToggle)}" aria-label="${escapeHtml(copy.themeToggle)}">${icon.theme}</button>
        <button class="icon-btn" data-action="open-admin" title="${escapeHtml(copy.adminPanel || "Admin panel")}" aria-label="${escapeHtml(copy.adminPanel || "Admin panel")}">${icon.admin}</button>
        <button class="icon-btn" data-action="open-settings" title="${escapeHtml(copy.settings)}" aria-label="${escapeHtml(copy.settings)}">${icon.pulse}</button>
        <button class="icon-btn ${state.favorites.length ? "is-active" : ""}" data-action="show-favorites" title="${escapeHtml(copy.favorites)}" aria-label="${escapeHtml(copy.favorites)}">${icon.heart}</button>
        <button class="icon-btn ${state.history.length ? "has-items" : ""}" data-action="show-history" title="${escapeHtml(copy.history)}" aria-label="${escapeHtml(copy.history)}">${icon.history}</button>
        <button class="pill-btn" data-action="new-project">${escapeHtml(copy.newProject)}</button>
      </div>
    </header>
  `;
}

function renderMain() {
  switch (state.screen) {
    case "zone":
      return renderZoneScreen();
    case "material":
      return renderMaterialScreen();
    case "method":
      return renderMethodScreen();
    case "processing":
      return renderProcessingScreen();
    case "products":
      return renderProductsScreen();
    case "detail":
      return renderDetailScreen();
    case "technologist":
      return renderTechnologistScreen();
    default:
      return renderStartScreen();
  }
}

function renderStartScreen() {
  const inference = state.input.trim() ? inferProjectFromText() : null;
  const copy = appText();
  return `
    <main class="page centered">
      <h1 class="hero-title">${escapeHtml(copy.heroTop)}<br><span class="accent">${escapeHtml(copy.heroAccent)}</span></h1>
      <div class="hero-kicker">${escapeHtml(copy.heroKicker)}</div>
      <section class="project-input project-input--hero">
        <div class="dark-field">
          <textarea id="projectInput" spellcheck="false" placeholder="${escapeHtml(copy.inputPlaceholder)}">${state.input}</textarea>
        </div>
        <div class="field-hint">${escapeHtml(copy.inputHint)}</div>
        ${inference ? renderInferencePreview(inference) : ""}
        <button class="primary-btn" data-action="analyze-input">${escapeHtml(copy.analyze)}</button>
      </section>
      <div class="field-hint" style="text-align:center; margin-top: 28px;">${escapeHtml(copy.manualSector)}</div>
      <div class="sector-grid">
        ${sectors
          .map(
            (sector) => `
              <button class="sector-btn ${sector.id === state.sector ? "is-active" : ""}" data-action="select-sector" data-id="${sector.id}">
                ${escapeHtml(localizedSectorTitle(sector.id))}
              </button>
            `
          )
          .join("")}
      </div>
    </main>
  `;
}

function renderInferencePreview(inference) {
  const copy = appText();
  const materialNames = inference.materials.map((material) => material.name);
  const zoneNames = inference.zones.slice(0, 3).map((zone) => localizedZoneText(zone.id).title).filter(Boolean);
  return `
    <div class="inference-preview">
      <div>
        <span>${escapeHtml(copy.detectedSector)}</span>
        <strong>${escapeHtml(inference.sector ? localizedSectorTitle(inference.sector) : copy.notDetected)}</strong>
      </div>
      <div>
        <span>${escapeHtml(copy.materials)}</span>
        <strong>${escapeHtml(materialNames.length ? materialNames.join(", ") : copy.noMaterials)}</strong>
      </div>
      <div>
        <span>${escapeHtml(copy.suggestedZones)}</span>
        <strong>${escapeHtml(zoneNames.length ? zoneNames.join(", ") : copy.zonesPending)}</strong>
      </div>
    </div>
  `;
}

function renderZoneScreen() {
  const recommendedIds = new Set(state.inferredZones.map((zone) => zone.id));
  const copy = appText();
  return `
    <main class="page centered">
      <div class="headline-row">
        <h1>${escapeHtml(copy.zoneTitleTop)} <span class="accent">${escapeHtml(copy.zoneTitleAccent)}</span></h1>
        <div class="section-kicker">${escapeHtml(state.inferredZones.length ? copy.zoneKickerDetected : copy.zoneKickerDefault)}</div>
        <div><button class="ghost-btn compact back-btn" data-action="go-start">${icon.back} ${escapeHtml(copy.back)}</button></div>
      </div>
      <div class="zone-grid">
        ${zones
          .map((zone) => {
            const compatibility = zoneCompatibility(zone.id);
            const disabled = compatibility.status !== "allowed";
            const recommended = recommendedIds.has(zone.id);
            const zoneText = localizedZoneText(zone.id);
            return `
              <button class="zone-card zone-card--${compatibility.status} ${recommended ? "zone-card--recommended" : ""}" data-action="select-zone" data-id="${zone.id}" ${disabled ? "disabled" : ""}>
                <span class="zone-icon">${zone.icon}</span>
                <h3>${escapeHtml(zoneText.title)}</h3>
                <p>${escapeHtml(zoneText.sub)}</p>
                <small>${escapeHtml(recommended ? copy.recommended : "")}${escapeHtml(localizedCompatibilityNote(compatibility))}</small>
              </button>
            `;
          })
          .join("")}
      </div>
      <div class="project-input">
        <button class="ghost-btn" data-action="skip-zone">${escapeHtml(copy.skipZone)}</button>
      </div>
    </main>
  `;
}

function renderMaterialScreen() {
  const copy = appText();
  return `
    <main class="page centered">
      <div class="headline-row">
        <h1><span class="accent">${escapeHtml(copy.materialTitle)}</span></h1>
        <div class="section-kicker">${escapeHtml(copy.materialKicker)}</div>
      </div>
      <div class="sector-grid">
        ${sectors
          .map(
            (sector) => `
              <button class="sector-btn ${sector.id === state.sector ? "is-active" : ""}" data-action="set-sector-only" data-id="${sector.id}">
                ${escapeHtml(localizedSectorTitle(sector.id))}
              </button>
            `
          )
          .join("")}
      </div>
      <section class="project-input">
        <div class="dark-field">
          <textarea id="projectInput" spellcheck="false" placeholder="${escapeHtml(copy.inputPlaceholder)}">${escapeHtml(state.input)}</textarea>
        </div>
        <div class="field-hint">${escapeHtml(copy.constraintHint)}</div>
        <div class="controls-grid">
          ${renderConstraintCard("environment", localizedConstraintGroupLabel("environment", "Среда эксплуатации"))}
          ${renderConstraintCard("priority", localizedConstraintGroupLabel("priority", "Главный приоритет"))}
          ${renderConstraintCard("scale", localizedConstraintGroupLabel("scale", "Стадия проекта"))}
          ${renderConstraintCard("production", localizedConstraintGroupLabel("production", "Сырье и добавки"))}
        </div>
        <div class="method-tags">
          ${["fast", "deep", "research"]
            .map(
              (depth) => `
                <button class="micro-btn ${state.depth === depth ? "is-active" : ""}" data-action="set-depth" data-id="${depth}">
                  ${escapeHtml(copy.depth?.[depth] || depth)}
                </button>
              `
            )
            .join("")}
        </div>
        <button class="primary-btn" data-action="go-method">${escapeHtml(copy.chooseMethod)}</button>
      </section>
    </main>
  `;
}

function renderConstraintCard(id, label) {
  const options = constraintOptions[id];
  return `
    <div class="control-card control-card--select">
      <label>${label}</label>
      <div class="segmented-list">
        ${options
          .map(
            (option) => {
              const localized = localizedConstraintOption(id, option);
              return `
              <button class="segment-option ${state.constraints[id] === option.id ? "is-active" : ""}" data-action="set-constraint" data-group="${id}" data-id="${option.id}">
                <strong>${escapeHtml(localized.label)}</strong>
                <span>${escapeHtml(localized.hint)}</span>
              </button>
            `;
            }
          )
          .join("")}
      </div>
    </div>
  `;
}

function renderMethodScreen() {
  const copy = appText();
  return `
    <main class="page centered">
      <div class="headline-row">
        <h1>${escapeHtml(copy.methodTitle)}</h1>
        <div class="section-kicker">${escapeHtml(copy.methodKicker)}</div>
        <div><button class="ghost-btn compact back-btn" data-action="go-material">${icon.back} ${escapeHtml(copy.back)}</button></div>
      </div>
      <div class="method-grid">
        ${methods
          .map((method) => {
            const localized = localizedMethod(method);
            const profile = localizedMethodProfile(method.id);
            const signal = localizedMethodSignal(method.id);
            return `
              <button class="method-card method-card--${method.id}" data-action="select-method" data-id="${method.id}">
                <span class="method-orb">${method.icon}</span>
                <h3>${escapeHtml(localized.title)}</h3>
                <p>${escapeHtml(localized.copy)}</p>
                <div class="method-signal">
                  <span>${escapeHtml(signal.label)}</span>
                  <b>${escapeHtml(signal.effect)}</b>
                </div>
                <div class="method-thesis">${escapeHtml(profile.thesis)}</div>
                <div class="method-kpi-grid">
                  ${profile.kpis.map((item) => `<span>${escapeHtml(item)}</span>`).join("")}
                </div>
                <div class="method-flow">${profile.process.map((item) => `<em>${escapeHtml(item)}</em>`).join("")}</div>
                <small>${escapeHtml(profile.validation)}</small>
                <span class="method-tags">${localized.tags.map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("")}</span>
              </button>
            `;
          })
          .join("")}
      </div>
    </main>
  `;
}

function renderProcessingScreen() {
  const copy = appText();
  const previewProduct = rankedProducts()[0]?.product || products[0];
  const methodProfile = localizedMethodProfile(state.method);
  const steps = methodProfile.process?.length ? methodProfile.process : copy.processingSteps || appUiCopy.ru.processingSteps;
  return `
    <main class="processing">
      <div class="processing-inner">
        <div>
          <div class="core-ring"><span class="brand-mark">${icon.swirl}</span></div>
          <div class="process-list">
            ${steps.map((step) => `<div class="process-step"><strong>${escapeHtml(step)}</strong><span class="dot"></span></div>`).join("")}
          </div>
        </div>
        <figure class="processing-visual">
          <canvas class="product-photo-canvas" data-product-photo="${previewProduct.id}" data-photo-kind="process" aria-label="Сгенерированная схема технологического процесса"></canvas>
          <figcaption>
            <strong>${escapeHtml(copy.processCaption)}</strong>
            <span>${escapeHtml(previewProduct.code)} // ${escapeHtml(selectedMethodTitle())}</span>
          </figcaption>
        </figure>
      </div>
    </main>
  `;
}

function renderProductsScreen() {
  const copy = appText();
  const allRanking = rankedProducts();
  const visibleLimit = Math.min(state.productVariantLimit || INITIAL_PRODUCT_VARIANT_LIMIT, allRanking.length);
  const ranking = allRanking.slice(0, visibleLimit);
  const hiddenCount = Math.max(0, allRanking.length - visibleLimit);
  const variantsControl = renderMoreVariantsButton(hiddenCount, visibleLimit);
  return `
    <main class="page detail-page">
      <div class="headline-row">
        <h1>${escapeHtml(copy.productTitle)}</h1>
        <div class="section-kicker">${escapeHtml(interpolate(copy.productKicker, { zone: selectedZoneTitle(), method: selectedMethodTitle(), depth: depthTitle() }))}</div>
      </div>
      <div class="detail-actions" style="justify-content: space-between;">
        <button class="ghost-btn compact back-btn" data-action="go-material">${icon.back} ${escapeHtml(copy.back)}</button>
        <div class="product-actions-right">
          ${variantsControl}
          <button class="icon-btn" data-action="toggle-favorite" title="Избранное">${icon.heart}</button>
        </div>
      </div>
      <div class="variant-summary">
        <div>
          <span>${escapeHtml(interpolate(copy.shownVariants, { shown: visibleLimit, total: allRanking.length }))}</span>
          <p>${escapeHtml(copy.variantSummary)}</p>
        </div>
      </div>
      <section class="product-grid">
        ${ranking.map(({ product, score }) => renderProductCard(product, score)).join("")}
      </section>
      ${variantsControl ? `<div class="product-more-row">${variantsControl}</div>` : ""}
      ${renderFooter()}
    </main>
  `;
}

function renderMoreVariantsButton(hiddenCount, visibleLimit) {
  const copy = appText();
  if (hiddenCount > 0) {
    const nextCount = Math.min(PRODUCT_VARIANT_BATCH, hiddenCount);
    return `
      <button class="pill-btn more-variants-btn" data-action="show-more-products">
        <span class="more-variants-title">${escapeHtml(copy.otherVariants)}</span>
        <small>${escapeHtml(interpolate(copy.showMoreVariants, { next: nextCount }))} · ${escapeHtml(interpolate(copy.remainingVariants, { hidden: hiddenCount }))}</small>
      </button>
    `;
  }
  if (visibleLimit > INITIAL_PRODUCT_VARIANT_LIMIT) {
    return `<button class="ghost-btn compact more-variants-collapse" data-action="collapse-products">${escapeHtml(copy.collapseVariants)}</button>`;
  }
  return "";
}

function renderProductCard(product, score) {
  const language = normalizedSettings().language;
  const view = localizedProduct(product, language);
  const fit = aiFitBreakdown(product);
  const methodSignal = localizedMethodSignal(fit.methodProfile, language);
  const indicators = realisticIndicatorRows(product, fit).slice(0, 2).map((item) => localizedIndicatorRow(item, language));
  return `
    <article class="product-card">
      <canvas class="product-visual product-photo-canvas" data-product-photo="${product.id}" data-photo-kind="sample" aria-label="${escapeHtml(view.title)}"></canvas>
      <div class="product-content">
        <div class="product-evidence-line">
          <span class="product-score">AI-fit ${score}%</span>
          <span class="product-confidence">${fit.confidence}% ${escapeHtml(localizedConfidenceWord(language))}</span>
        </div>
        <h3>${escapeHtml(view.title)}<br>(${escapeHtml(product.code)})</h3>
        <div class="product-method-line">
          <span>${escapeHtml(methodSignal.label)}</span>
          <b>${escapeHtml(methodSignal.effect)}</b>
        </div>
        <div class="product-mini-specs">
          ${indicators
            .map(
              (item) => `
                <span>
                  <b>${escapeHtml(item.name)}</b>
                  ${escapeHtml(item.corridor)}
                </span>
              `
            )
            .join("")}
        </div>
        <div class="product-thumb-strip" aria-label="Мини-фото продукта">
          <canvas class="product-thumb-canvas product-photo-canvas" data-product-photo="${product.id}" data-photo-kind="sample"></canvas>
          <canvas class="product-thumb-canvas product-photo-canvas" data-product-photo="${product.id}" data-photo-kind="macro"></canvas>
          <canvas class="product-thumb-canvas product-photo-canvas" data-product-photo="${product.id}" data-photo-kind="lab"></canvas>
          <canvas class="product-thumb-canvas product-photo-canvas" data-product-photo="${product.id}" data-photo-kind="process"></canvas>
        </div>
        <div class="basis-box">
          <strong>${escapeHtml(appText().engineeringBasis)}</strong>
          <p>${escapeHtml(view.basis)}</p>
        </div>
        <button class="ghost-btn" data-action="open-product" data-id="${product.id}">${escapeHtml(appText().fullReport)}</button>
      </div>
    </article>
  `;
}

function renderGeneratedPhoto(product, kind, title) {
  return `
    <figure class="generated-photo">
      <canvas class="product-photo-canvas" data-product-photo="${product.id}" data-photo-kind="${kind}" aria-label="${title}"></canvas>
      <figcaption>
        <strong>${escapeHtml(title)}</strong>
        <span>${escapeHtml(product.code)} // ${escapeHtml(appText().syntheticVisual)}</span>
      </figcaption>
    </figure>
  `;
}

function technologistEngine() {
  return window.StroygenTechnologist;
}

function technologistLanguageOptions() {
  return technologistEngine()?.LANGUAGE_OPTIONS || [
    { id: "auto", short: "AUTO", label: "Auto" },
    { id: "ru", short: "RU", label: "Русский" },
    { id: "en", short: "EN", label: "English" },
    { id: "zh", short: "中文", label: "中文" },
    { id: "uz", short: "UZ", label: "O'zbek" },
    { id: "tr", short: "TR", label: "Türkçe" },
    { id: "ar", short: "AR", label: "العربية" }
  ];
}

function technologistProviderOptions() {
  return [
    { id: "auto", short: "AUTO", label: "Auto: cloud if configured, otherwise Building Gen AI Core" },
    { id: "local", short: "CORE", label: "Building Gen AI local engineering core" },
    { id: "openai", short: "GPT", label: "ChatGPT / OpenAI cloud reasoning" },
    { id: "gemini", short: "GEM", label: "Gemini cloud reasoning" }
  ];
}

function technologistStatusText() {
  const copy = {
    ru: {
      title: "Статус AI-движка",
      checking: "проверяю подключение",
      active: "Активно",
      local: "локальный Building Gen AI Core",
      openai: "ChatGPT / OpenAI",
      gemini: "Gemini",
      connected: "подключен",
      missing: "ключ не настроен",
      image: "Изображения",
      imageLocal: "локальная canvas-генерация",
      hint: "Для настоящего GPT/фотореалистичных изображений нужен OPENAI_API_KEY в .env.local и перезапуск сервера.",
      unavailable: "статус сервера недоступен"
    },
    uz: {
      title: "AI dvigatel holati",
      checking: "ulanish tekshirilmoqda",
      active: "Faol",
      local: "mahalliy Building Gen AI Core",
      openai: "ChatGPT / OpenAI",
      gemini: "Gemini",
      connected: "ulangan",
      missing: "kalit sozlanmagan",
      image: "Rasmlar",
      imageLocal: "mahalliy canvas-generatsiya",
      hint: "Haqiqiy GPT va fotorealistik rasm uchun .env.local ichida OPENAI_API_KEY kerak, keyin server qayta ishga tushiriladi.",
      unavailable: "server holati olinmadi"
    },
    en: {
      title: "AI engine status",
      checking: "checking connection",
      active: "Active",
      local: "local Building Gen AI Core",
      openai: "ChatGPT / OpenAI",
      gemini: "Gemini",
      connected: "connected",
      missing: "key not configured",
      image: "Images",
      imageLocal: "local canvas generation",
      hint: "Real GPT and photorealistic images need OPENAI_API_KEY in .env.local and a server restart.",
      unavailable: "server status unavailable"
    },
    zh: {
      title: "AI 引擎状态",
      checking: "正在检查连接",
      active: "当前",
      local: "本地 Building Gen AI Core",
      openai: "ChatGPT / OpenAI",
      gemini: "Gemini",
      connected: "已连接",
      missing: "未配置密钥",
      image: "图像",
      imageLocal: "本地 canvas 生成",
      hint: "真实 GPT 和写实图像需要在 .env.local 配置 OPENAI_API_KEY，然后重启服务器。",
      unavailable: "无法获取服务器状态"
    }
  };
  return copy[activeTechnologistLanguage()] || copy.en;
}

function effectiveTechnologistProvider(status = state.integrationStatus) {
  const requested = state.technologist.provider;
  if (requested === "local") return "local";
  if (requested === "openai") return status.openai?.configured ? "openai" : "local";
  if (requested === "gemini") return status.gemini?.configured ? "gemini" : "local";
  return status.technologistAutoProvider || "local";
}

function renderTechnologistIntegrationStatus() {
  const copy = technologistStatusText();
  const status = state.integrationStatus || {};

  if (status.loading && !status.checked) {
    return `
      <div class="tech-status-bar">
        <strong>${escapeHtml(copy.title)}</strong>
        <span>${escapeHtml(copy.checking)}</span>
      </div>
    `;
  }

  if (status.error) {
    return `
      <div class="tech-status-bar tech-status-bar--warn">
        <strong>${escapeHtml(copy.title)}</strong>
        <span>${escapeHtml(copy.unavailable)}: ${escapeHtml(status.error)}</span>
      </div>
    `;
  }

  const effective = effectiveTechnologistProvider(status);
  const effectiveLabel = {
    local: copy.local,
    openai: `${copy.openai} (${status.openai?.model || ""})`,
    gemini: `${copy.gemini} (${status.gemini?.model || ""})`
  }[effective] || copy.local;
  const imageProvider = status.imageAutoProvider || "local";
  const imageLabel =
    imageProvider === "openai"
      ? `${copy.openai} (${status.openai?.imageModel || ""})`
      : imageProvider === "gemini"
        ? `${copy.gemini} (${status.gemini?.imageModel || ""})`
        : copy.imageLocal;
  const warning =
    effective === "local" && (state.technologist.provider === "openai" || state.technologist.provider === "gemini" || state.technologist.provider === "auto");

  return `
    <div class="tech-status-bar ${warning ? "tech-status-bar--warn" : "tech-status-bar--ok"}">
      <div>
        <strong>${escapeHtml(copy.title)}</strong>
        <span>${escapeHtml(copy.active)}: ${escapeHtml(effectiveLabel)} · ${escapeHtml(copy.image)}: ${escapeHtml(imageLabel)}</span>
        ${warning ? `<small>${escapeHtml(copy.hint)}</small>` : ""}
      </div>
      <div class="tech-status-chips">
        <span class="${status.openai?.configured ? "is-ok" : "is-missing"}">GPT: ${escapeHtml(status.openai?.configured ? copy.connected : copy.missing)}</span>
        <span class="${status.gemini?.configured ? "is-ok" : "is-missing"}">Gemini: ${escapeHtml(status.gemini?.configured ? copy.connected : copy.missing)}</span>
      </div>
    </div>
  `;
}

const technologistUiCopy = {
  ru: {
    eyebrow: "Отдельный специальный модуль",
    title: "Building Gen AI Технолог",
    intro: "Инженерно-технологический агент по строительным материалам: от сырья, рецептуры и оборудования до испытаний, стандартов, экспорта и технических переводов.",
    back: "В Building Gen AI",
    newDialog: "Новый диалог",
    oldDialogs: "Прошлые диалоги",
    futureTitle: "Будущие инструменты",
    upload: "Загрузить файл",
    knowledge: "База знаний ГОСТ / ISO / EN / ASTM / GB",
    chatTitle: "ИИ-Технолог",
    isolated: "Изолированный чат-модуль. Основные расчеты Building Gen AI не меняются.",
    languageLabel: "Язык ответа",
    copyLast: "Копировать последний ответ",
    clear: "Очистить",
    deleteDialog: "Удалить диалог",
    scope: ["Сырье", "Рецептура", "Оборудование", "Испытания", "ГОСТ / ISO / EN / ASTM / GB", "Экспорт"],
    loading: "ИИ-Технолог анализирует сырье, технологию, стандарты и риски...",
    placeholder: "Например: предприятие имеет отходы базальтовой ваты. Как найти применение, какие испытания провести и какие документы подготовить?",
    send: "Отправить",
    user: "Пользователь",
    assistant: "Building Gen AI Технолог",
    copy: "Копировать",
    save: "Сохранить",
    saved: "Сохранено",
    useful: "Полезно",
    weak: "Слабый ответ",
    threadTitle: "Новый инженерный диалог",
    fallbackError: "Не удалось получить ответ через API, но модуль остался изолированным. Ошибка:",
    welcome: "Я Building Gen AI Технолог. Задайте вопрос по сырью, рецептуре, производству, оборудованию, браку, лабораторным испытаниям, стандартам, экспорту или техническому переводу. Я отвечу как инженер-технолог и отделю предварительные рекомендации от подтвержденных данных.",
    prompts: [
      "Сделай техническую спецификацию композитного профиля как в образце PDF",
      "Как снизить брак тротуарной плитки?",
      "Состав полистиролбетона D1000",
      "Какие стандарты проверить для экспорта в Европу?",
      "Отходы базальтовой ваты: программа НИР",
      "Подготовь техническое письмо китайскому партнеру"
    ]
  },
  en: {
    eyebrow: "Separate specialist module",
    title: "Building Gen AI Technologist",
    intro: "Engineering technologist for construction materials: from raw materials, mix design, and equipment to testing, standards, export, and technical translation.",
    back: "To Building Gen AI",
    newDialog: "New dialog",
    oldDialogs: "Previous dialogs",
    futureTitle: "Future tools",
    upload: "Upload file",
    knowledge: "Knowledge base: GOST / ISO / EN / ASTM / GB",
    chatTitle: "AI Technologist",
    isolated: "Isolated chat module. Core Building Gen AI calculations remain unchanged.",
    languageLabel: "Response language",
    copyLast: "Copy last answer",
    clear: "Clear",
    deleteDialog: "Delete dialog",
    scope: ["Raw materials", "Mix design", "Equipment", "Testing", "GOST / ISO / EN / ASTM / GB", "Export"],
    loading: "AI Technologist is analyzing raw materials, process, standards, and risks...",
    placeholder: "Example: a plant has basalt wool waste. How can it be reused, what tests are needed, and what documents should be prepared?",
    send: "Send",
    user: "User",
    assistant: "Building Gen AI Technologist",
    copy: "Copy",
    save: "Save",
    saved: "Saved",
    useful: "Useful",
    weak: "Weak answer",
    threadTitle: "New engineering dialog",
    fallbackError: "Could not get an API answer, but the module stayed isolated. Error:",
    welcome: "I am Building Gen AI Technologist. Ask about raw materials, mix design, production, equipment, defects, lab tests, standards, export, or technical translation. I will answer as an engineering technologist and separate preliminary recommendations from confirmed data.",
    prompts: [
      "Create a composite profile technical specification like the sample PDF",
      "How can paving tile defects be reduced?",
      "D1000 polystyrene concrete mix design",
      "Which standards should be checked for export to Europe?",
      "Basalt wool waste: R&D program",
      "Prepare a technical letter to a Chinese partner"
    ]
  },
  zh: {
    eyebrow: "独立专业模块",
    title: "Building Gen AI 工艺工程师",
    intro: "建筑材料工程技术代理：从原料、配方和设备到试验、标准、出口和技术翻译。",
    back: "返回 Building Gen AI",
    newDialog: "新对话",
    oldDialogs: "历史对话",
    futureTitle: "未来工具",
    upload: "上传文件",
    knowledge: "知识库：GOST / ISO / EN / ASTM / GB",
    chatTitle: "AI 工艺工程师",
    isolated: "独立聊天模块，不改变 Building Gen AI 主计算逻辑。",
    languageLabel: "回答语言",
    copyLast: "复制最后回答",
    clear: "清除",
    deleteDialog: "删除对话",
    scope: ["原料", "配方", "设备", "试验", "GOST / ISO / EN / ASTM / GB", "出口"],
    loading: "AI 工艺工程师正在分析原料、工艺、标准和风险...",
    placeholder: "例如：工厂产生玄武岩棉废料。如何找到应用方向，需要哪些试验，应准备哪些文件？",
    send: "发送",
    user: "用户",
    assistant: "Building Gen AI 工艺工程师",
    copy: "复制",
    threadTitle: "新的工程对话",
    fallbackError: "无法通过 API 获取回答，但模块保持隔离。错误：",
    welcome: "我是 Building Gen AI 工艺工程师。请提出关于原料、配方、生产、设备、缺陷、实验室试验、标准、出口或技术翻译的问题。我会以工程技术逻辑回答，并区分初步建议和已验证数据。",
    prompts: [
      "按 PDF 样例制作复合型材技术规格书",
      "如何降低路面砖废品率？",
      "D1000 聚苯乙烯混凝土配方",
      "出口欧洲需要核查哪些标准？",
      "玄武岩棉废料：研发计划",
      "给中国合作伙伴准备技术信函"
    ]
  },
  uz: {
    eyebrow: "Alohida maxsus modul",
    title: "Building Gen AI Texnolog",
    intro: "Qurilish materiallari bo'yicha muhandis-texnolog: xom ashyo, retseptura va uskunadan sinov, standart, eksport va texnik tarjimagacha.",
    back: "Building Gen AI ga",
    newDialog: "Yangi dialog",
    oldDialogs: "Oldingi dialoglar",
    futureTitle: "Kelajak vositalari",
    upload: "Fayl yuklash",
    knowledge: "Bilim bazasi: GOST / ISO / EN / ASTM / GB",
    chatTitle: "AI Texnolog",
    isolated: "Alohida chat-modul. Building Gen AI asosiy hisoblari o'zgarmaydi.",
    languageLabel: "Javob tili",
    copyLast: "Oxirgi javobni nusxalash",
    clear: "Tozalash",
    deleteDialog: "Dialogni o'chirish",
    scope: ["Xom ashyo", "Retseptura", "Uskuna", "Sinovlar", "GOST / ISO / EN / ASTM / GB", "Eksport"],
    loading: "AI Texnolog xom ashyo, texnologiya, standartlar va risklarni tahlil qilmoqda...",
    placeholder: "Masalan: korxonada bazalt paxtasi chiqindilari bor. Qanday qo'llash mumkin, qanday sinovlar va hujjatlar kerak?",
    send: "Yuborish",
    user: "Foydalanuvchi",
    assistant: "Building Gen AI Texnolog",
    copy: "Nusxalash",
    threadTitle: "Yangi muhandislik dialogi",
    fallbackError: "API orqali javob olinmadi, ammo modul izolyatsiyada qoldi. Xato:",
    welcome: "Men Building Gen AI Texnologman. Xom ashyo, retseptura, ishlab chiqarish, uskunalar, nuqsonlar, laboratoriya sinovlari, standartlar, eksport yoki texnik tarjima haqida savol bering.",
    prompts: [
      "PDF namunasi kabi kompozit profil texnik spetsifikatsiyasini tayyorla",
      "Trotuar plitkasida brakni qanday kamaytirish mumkin?",
      "D1000 polistirolbeton tarkibi",
      "Yevropaga eksport uchun qaysi standartlar tekshiriladi?",
      "Bazalt paxtasi chiqindilari: R&D dasturi",
      "Xitoylik hamkorga texnik xat tayyorla"
    ]
  },
  tr: {
    eyebrow: "Ayrı uzman modül",
    title: "Building Gen AI Teknolog",
    intro: "Yapı malzemeleri için mühendis-teknolog: hammaddeden reçete, ekipman, test, standart, ihracat ve teknik çeviriye kadar.",
    back: "Building Gen AI'e",
    newDialog: "Yeni dialog",
    oldDialogs: "Geçmiş dialoglar",
    futureTitle: "Gelecek araçlar",
    upload: "Dosya yükle",
    knowledge: "Bilgi tabanı: GOST / ISO / EN / ASTM / GB",
    chatTitle: "AI Teknolog",
    isolated: "İzole chat modülü. Building Gen AI ana hesapları değişmez.",
    languageLabel: "Yanıt dili",
    copyLast: "Son yanıtı kopyala",
    clear: "Temizle",
    deleteDialog: "Dialogu sil",
    scope: ["Hammadde", "Reçete", "Ekipman", "Testler", "GOST / ISO / EN / ASTM / GB", "İhracat"],
    loading: "AI Teknolog hammadde, teknoloji, standartlar ve riskleri analiz ediyor...",
    placeholder: "Örnek: tesiste bazalt yünü atığı var. Nasıl değerlendirilebilir, hangi testler ve belgeler gerekir?",
    send: "Gönder",
    user: "Kullanıcı",
    assistant: "Building Gen AI Teknolog",
    copy: "Kopyala",
    threadTitle: "Yeni mühendislik dialogu",
    fallbackError: "API yanıtı alınamadı, ancak modül izole kaldı. Hata:",
    welcome: "Ben Building Gen AI Teknolog. Hammadde, reçete, üretim, ekipman, kusurlar, laboratuvar testleri, standartlar, ihracat veya teknik çeviri hakkında soru sorun.",
    prompts: [
      "PDF örneği gibi kompozit profil teknik şartnamesi hazırla",
      "Parke taşı hataları nasıl azaltılır?",
      "D1000 polistiren beton reçetesi",
      "Avrupa'ya ihracat için hangi standartlar kontrol edilmeli?",
      "Bazalt yünü atığı: R&D programı",
      "Çinli ortağa teknik mektup hazırla"
    ]
  },
  ar: {
    eyebrow: "وحدة متخصصة مستقلة",
    title: "Building Gen AI Technologist",
    intro: "وكيل هندسي لمواد البناء: من المواد الخام والتركيبات والمعدات إلى الاختبارات والمعايير والتصدير والترجمة الفنية.",
    back: "إلى Building Gen AI",
    newDialog: "حوار جديد",
    oldDialogs: "الحوارات السابقة",
    futureTitle: "أدوات مستقبلية",
    upload: "رفع ملف",
    knowledge: "قاعدة معرفة: GOST / ISO / EN / ASTM / GB",
    chatTitle: "AI Technologist",
    isolated: "وحدة محادثة مستقلة. لا تتغير حسابات Building Gen AI الأساسية.",
    languageLabel: "لغة الإجابة",
    copyLast: "نسخ آخر إجابة",
    clear: "مسح",
    deleteDialog: "حذف الحوار",
    scope: ["المواد الخام", "التركيبة", "المعدات", "الاختبارات", "GOST / ISO / EN / ASTM / GB", "التصدير"],
    loading: "يقوم AI Technologist بتحليل المواد الخام والتقنية والمعايير والمخاطر...",
    placeholder: "مثال: لدى المصنع مخلفات صوف بازلت. كيف يمكن استخدامها، وما الاختبارات والوثائق المطلوبة؟",
    send: "إرسال",
    user: "المستخدم",
    assistant: "Building Gen AI Technologist",
    copy: "نسخ",
    threadTitle: "حوار هندسي جديد",
    fallbackError: "تعذر الحصول على إجابة عبر API، لكن الوحدة بقيت مستقلة. الخطأ:",
    welcome: "أنا Building Gen AI Technologist. اسأل عن المواد الخام أو التركيبات أو الإنتاج أو المعدات أو العيوب أو الاختبارات أو المعايير أو التصدير أو الترجمة الفنية.",
    prompts: [
      "أنشئ مواصفة فنية لبروفيل مركب مثل نموذج PDF",
      "كيف نقلل عيوب بلاط الرصف؟",
      "تركيبة خرسانة بوليسترين D1000",
      "ما المعايير المطلوبة للتصدير إلى أوروبا؟",
      "مخلفات صوف البازلت: برنامج R&D",
      "إعداد رسالة فنية لشريك صيني"
    ]
  }
};

function activeTechnologistLanguage() {
  const chosen = state.technologist.language === "auto" ? normalizedSettings().language : state.technologist.language;
  return technologistUiCopy[chosen] ? chosen : "ru";
}

function technologistText() {
  return technologistUiCopy[activeTechnologistLanguage()] || technologistUiCopy.ru;
}

function technologistLocale() {
  return languageOptions.find((item) => item.id === activeTechnologistLanguage())?.locale || "ru-RU";
}

function technologistWelcomeMessage() {
  const copy = technologistText();
  return {
    id: `tech-msg-${Date.now()}-welcome`,
    role: "assistant",
    text: copy.welcome,
    at: new Date().toISOString()
  };
}

function createTechnologistThread(title = technologistText().threadTitle) {
  const thread = {
    id: `tech-${Date.now()}-${Math.round(Math.random() * 9999)}`,
    title,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    messages: [technologistWelcomeMessage()]
  };
  state.technologist.threads = [thread, ...state.technologist.threads].slice(0, 12);
  state.technologist.threadId = thread.id;
  saveTechnologistState();
  return thread;
}

function ensureTechnologistThread() {
  if (!state.technologist.threads.length) return createTechnologistThread();
  const active = state.technologist.threads.find((thread) => thread.id === state.technologist.threadId);
  if (!active) {
    state.technologist.threadId = state.technologist.threads[0].id;
    saveTechnologistState();
  }
  return activeTechnologistThread();
}

function activeTechnologistThread() {
  return state.technologist.threads.find((thread) => thread.id === state.technologist.threadId) || null;
}

function saveTechnologistState() {
  writeJson("stroygen:technologist:threads", state.technologist.threads);
  writeJson("stroygen:technologist:activeThreadId", state.technologist.threadId);
  writeJson("stroygen:technologist:language", state.technologist.language);
  writeJson("stroygen:technologist:provider", state.technologist.provider);
}

function updateTechnologistThread(thread) {
  thread.updatedAt = new Date().toISOString();
  state.technologist.threads = [thread, ...state.technologist.threads.filter((item) => item.id !== thread.id)].slice(0, 12);
  state.technologist.threadId = thread.id;
  saveTechnologistState();
}

function renderTechnologistScreen() {
  const thread = ensureTechnologistThread();
  const languages = technologistLanguageOptions();
  const providers = technologistProviderOptions();
  const copy = technologistText();
  const locale = technologistLocale();
  const providerButtons = providers
    .map(
      (provider) => `
        <button class="tech-model-btn ${state.technologist.provider === provider.id ? "is-active" : ""}" type="button" data-action="tech-set-provider" data-id="${provider.id}" title="${escapeHtml(provider.label)}">
          <span>${escapeHtml(provider.short)}</span>
        </button>
      `
    )
    .join("");
  const languageButtons = languages
    .map(
      (language) => `
        <button class="tech-lang-btn ${state.technologist.language === language.id ? "is-active" : ""}" type="button" data-action="tech-set-language" data-id="${language.id}" title="${escapeHtml(language.label)}">
          <span>${escapeHtml(language.short)}</span>
        </button>
      `
    )
    .join("");
  return `
    <main class="page technologist-page">
      <section class="technologist-hero">
        <div>
          <div class="eyebrow accent">${escapeHtml(copy.eyebrow)}</div>
          <h1>${escapeHtml(copy.title)}</h1>
          <p>${escapeHtml(copy.intro)}</p>
        </div>
        <div class="technologist-hero-actions">
          <button class="ghost-btn compact back-btn" data-action="go-start">${icon.back} ${escapeHtml(copy.back)}</button>
          <button class="primary-btn tech-new-btn" data-action="tech-new-dialog">${escapeHtml(copy.newDialog)}</button>
        </div>
      </section>

      <section class="technologist-layout">
        <aside class="tech-sidebar">
          <button class="ghost-btn tech-sidebar-btn" data-action="tech-new-dialog">${icon.assistant} ${escapeHtml(copy.newDialog)}</button>
          <div class="tech-side-title">${escapeHtml(copy.oldDialogs)}</div>
          <div class="tech-thread-list">
            ${state.technologist.threads
              .map(
                (item) => `
                  <div class="tech-thread-row">
                    <button class="tech-thread ${item.id === thread.id ? "is-active" : ""}" data-action="tech-select-thread" data-id="${item.id}">
                      <strong>${escapeHtml(item.title)}</strong>
                      <span>${new Date(item.updatedAt).toLocaleString(locale)}</span>
                    </button>
                    <button class="tech-thread-delete" data-action="tech-delete-thread" data-id="${item.id}" title="${escapeHtml(copy.deleteDialog)}" aria-label="${escapeHtml(copy.deleteDialog)}">${icon.close}</button>
                  </div>
                `
              )
              .join("")}
          </div>
          <div class="tech-future-box">
            <strong>${escapeHtml(copy.futureTitle)}</strong>
            <span>Word / PDF / Excel</span>
            <span>${escapeHtml(copy.upload)}</span>
            <span>${escapeHtml(copy.knowledge)}</span>
          </div>
        </aside>

        <article class="tech-chat-panel">
          <header class="tech-chat-header">
            <div>
              <h2>${escapeHtml(copy.chatTitle)}</h2>
              <p>${escapeHtml(copy.isolated)}</p>
            </div>
            <div class="tech-chat-tools">
              <div class="tech-provider-switch" aria-label="AI provider">
                ${providerButtons}
              </div>
              <div class="tech-language-switch" aria-label="${escapeHtml(copy.languageLabel)}">
                ${languageButtons}
              </div>
              <button class="icon-btn" data-action="tech-copy-last" title="${escapeHtml(copy.copyLast)}">${icon.download}</button>
              <button class="ghost-btn compact" data-action="tech-clear-dialog">${escapeHtml(copy.clear)}</button>
            </div>
          </header>

          ${renderTechnologistIntegrationStatus()}

          <div class="tech-scope-strip">
            ${copy.scope.map((item) => `<span>${escapeHtml(item)}</span>`).join("")}
          </div>

          <div class="tech-messages" aria-live="polite">
            ${thread.messages.map(renderTechnologistMessage).join("")}
            ${state.technologist.loading ? `<div class="tech-loading"><span></span>${escapeHtml(copy.loading)}</div>` : ""}
          </div>

          <div class="tech-prompts">
            ${technologistQuickPrompts()
              .map((prompt) => `<button class="assistant-chip" data-action="tech-use-prompt" data-prompt="${escapeHtml(prompt)}">${escapeHtml(prompt)}</button>`)
              .join("")}
          </div>

          <div class="tech-compose">
            <textarea id="techInput" placeholder="${escapeHtml(copy.placeholder)}">${escapeHtml(state.technologist.input)}</textarea>
            <div class="tech-compose-actions">
              <button class="ghost-btn compact tech-disabled" disabled>${escapeHtml(copy.upload)}</button>
              <button class="ghost-btn compact tech-disabled" disabled>Word</button>
              <button class="ghost-btn compact tech-disabled" disabled>PDF</button>
              <button class="ghost-btn compact tech-disabled" disabled>Excel</button>
              <button class="primary-btn tech-send-btn" data-action="tech-send" ${state.technologist.loading ? "disabled" : ""}>${escapeHtml(copy.send)}</button>
            </div>
          </div>
        </article>
      </section>
    </main>
  `;
}

function renderTechnologistMessage(message) {
  const copy = technologistText();
  const savedLabel = copy.saved || "Saved";
  const saveLabel = copy.save || "Save";
  const usefulLabel = copy.useful || "Useful";
  const weakLabel = copy.weak || "Weak answer";
  return `
    <div class="tech-message ${message.role}">
      <div class="tech-message-meta">
        <strong>${message.role === "user" ? escapeHtml(copy.user) : escapeHtml(copy.assistant)}</strong>
        <span>${new Date(message.at).toLocaleTimeString(technologistLocale(), { hour: "2-digit", minute: "2-digit" })}</span>
      </div>
      <div class="tech-message-body">${formatTechnologistAnswer(message.text)}</div>
      ${
        message.role === "assistant"
          ? `<div class="tech-message-actions">
              <button class="tech-copy-inline" data-action="tech-copy-message" data-id="${message.id}">${escapeHtml(copy.copy)}</button>
              <button class="tech-copy-inline ${message.saved ? "is-active" : ""}" data-action="tech-save-message" data-id="${message.id}">${escapeHtml(message.saved ? savedLabel : saveLabel)}</button>
              <button class="tech-copy-inline ${message.feedbackRating === 5 ? "is-active" : ""}" data-action="tech-rate-message" data-id="${message.id}" data-rating="5">${escapeHtml(usefulLabel)}</button>
              <button class="tech-copy-inline ${message.feedbackRating === 2 ? "is-warning" : ""}" data-action="tech-rate-message" data-id="${message.id}" data-rating="2">${escapeHtml(weakLabel)}</button>
            </div>`
          : ""
      }
    </div>
  `;
}

function formatTechnologistAnswer(text) {
  const lines = escapeHtml(text).split("\n");
  const html = [];

  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];
    const trimmed = line.trim();

    if (/^\|.+\|$/.test(trimmed) && /^\|[\s:|\-]+$/.test((lines[index + 1] || "").trim())) {
      const headers = trimmed.split("|").slice(1, -1).map((cell) => cell.trim());
      const rows = [];
      index += 2;
      while (index < lines.length && /^\|.+\|$/.test(lines[index].trim())) {
        rows.push(lines[index].trim().split("|").slice(1, -1).map((cell) => cell.trim()));
        index += 1;
      }
      index -= 1;
      html.push(`
        <div class="tech-table-wrap">
          <table>
            <thead><tr>${headers.map((cell) => `<th>${cell}</th>`).join("")}</tr></thead>
            <tbody>${rows.map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join("")}</tr>`).join("")}</tbody>
          </table>
        </div>
      `);
      continue;
    }

    if (trimmed.startsWith("## ")) {
      html.push(`<h4>${trimmed.slice(3)}</h4>`);
      continue;
    }

    if (trimmed.startsWith("- ")) {
      html.push(`<div class="tech-bullet">${trimmed.slice(2)}</div>`);
      continue;
    }

    if (!trimmed) {
      html.push("<br>");
      continue;
    }

    html.push(`<p>${line}</p>`);
  }

  return html.join("");
}

function technologistQuickPrompts() {
  return technologistText().prompts;
}

function setTechnologistRoute(replace = false) {
  if (window.location.pathname === "/ai-technologist") return;
  const method = replace ? "replaceState" : "pushState";
  window.history[method]({ screen: "technologist" }, "", "/ai-technologist");
}

function setHomeRoute(replace = false) {
  if (window.location.pathname === "/") return;
  const method = replace ? "replaceState" : "pushState";
  window.history[method]({ screen: "start" }, "", "/");
}

function applyRouteFromLocation() {
  if (["/ai-technologist", "/materials-agent", "/stroygen-technologist"].includes(window.location.pathname)) {
    state.screen = "technologist";
  }
}

function openTechnologistModule(push = true) {
  ensureTechnologistThread();
  state.screen = "technologist";
  state.drawer = false;
  state.settingsOpen = false;
  state.historyOpen = false;
  state.favoritesOpen = false;
  state.exportModal = null;
  if (push) setTechnologistRoute(false);
  render();
  loadIntegrationStatus(true);
}

function newTechnologistDialog() {
  createTechnologistThread();
  state.technologist.input = "";
  state.technologist.error = null;
  render();
}

function clearTechnologistDialog() {
  const thread = ensureTechnologistThread();
  thread.messages = [technologistWelcomeMessage()];
  thread.title = technologistText().threadTitle;
  updateTechnologistThread(thread);
  state.technologist.input = "";
  render();
}

function deleteTechnologistThread(id) {
  const remainingThreads = state.technologist.threads.filter((thread) => thread.id !== id);
  if (!remainingThreads.length) {
    state.technologist.threads = [];
    state.technologist.threadId = null;
    state.technologist.input = "";
    state.technologist.error = null;
    createTechnologistThread();
    render();
    return;
  }

  state.technologist.threads = remainingThreads;
  if (state.technologist.threadId === id) {
    state.technologist.threadId = remainingThreads[0].id;
  }
  state.technologist.input = "";
  state.technologist.error = null;
  saveTechnologistState();
  render();
}

function selectTechnologistThread(id) {
  if (!state.technologist.threads.some((thread) => thread.id === id)) return;
  state.technologist.threadId = id;
  state.technologist.input = "";
  saveTechnologistState();
  render();
}

function appendTechnologistMessage(thread, role, text, meta = {}) {
  const defaultTitles = new Set(Object.values(technologistUiCopy).map((copy) => copy.threadTitle));
  const message = {
    id: `tech-msg-${Date.now()}-${Math.round(Math.random() * 9999)}`,
    role,
    text,
    at: new Date().toISOString(),
    ...meta
  };
  thread.messages.push(message);
  if (role === "user" && defaultTitles.has(thread.title)) {
    thread.title = text.slice(0, 56) || thread.title;
  }
  updateTechnologistThread(thread);
  return message;
}

async function sendTechnologistMessage(rawQuestion) {
  const question = String(rawQuestion || "").trim();
  if (!question || state.technologist.loading) return;
  const thread = ensureTechnologistThread();
  appendTechnologistMessage(thread, "user", question);
  state.technologist.input = "";
  state.technologist.loading = true;
  render();

  try {
    const answer = await requestTechnologistAnswer(question, thread);
    const active = ensureTechnologistThread();
    appendTechnologistMessage(active, "assistant", answer.answer, {
      requestId: answer.requestId || null,
      responseId: answer.responseId || null,
      provider: answer.provider || null,
      category: answer.category || null,
      market: answer.market || null,
      saved: false,
      feedbackRating: null
    });
  } catch (error) {
    const active = ensureTechnologistThread();
    const copy = technologistText();
    appendTechnologistMessage(
      active,
      "assistant",
      `${copy.fallbackError} ${error.message || error}`
    );
  } finally {
    state.technologist.loading = false;
    render();
  }
}

async function requestTechnologistAnswer(question, thread) {
  const payload = {
    question,
    language: state.technologist.language,
    provider: state.technologist.provider,
    region: normalizedSettings().region,
    threadId: thread.id,
    userId: "local-user",
    history: thread.messages.slice(-8)
  };

  const engine = technologistEngine();
  if (state.technologist.provider === "local" && engine?.buildTechnologistResponse) {
    return logLocalTechnologistResult(payload, engine.buildTechnologistResponse(payload));
  }

  try {
    const response = await fetch("/api/ai-technologist", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (response.ok) {
      const data = await response.json();
      if (data.answer) {
        const wantsCloud = state.technologist.provider === "openai" || state.technologist.provider === "gemini";
        const returnedProvider =
          data.provider ||
          (String(data.source || "").includes("openai")
            ? "openai"
            : String(data.source || "").includes("gemini")
              ? "gemini"
              : "local");
        const cloudNotUsed = wantsCloud && returnedProvider !== state.technologist.provider;
        const answerText = cloudNotUsed
          ? `${data.answer}\n\n---\nВыбран облачный режим ${state.technologist.provider === "openai" ? "ChatGPT/OpenAI" : "Gemini"}, но сервер использовал ${returnedProvider}. Проверьте API-ключ в .env.local и перезапустите сервер.`
          : data.answer;
        return {
          answer: answerText,
          requestId: data.requestId || null,
          responseId: data.responseId || null,
          provider: data.provider || returnedProvider,
          category: data.category || null,
          market: data.market || null
        };
      }
    }
  } catch (error) {
    // The static client keeps working even if the development server was not restarted.
    if (state.technologist.provider === "openai" || state.technologist.provider === "gemini") {
      const localAnswer = engine?.buildTechnologistResponse ? engine.buildTechnologistResponse(payload).answer : "";
      return {
        answer: `${localAnswer || "Локальный ответ недоступен."}\n\n---\nОблачный режим ${state.technologist.provider === "openai" ? "ChatGPT/OpenAI" : "Gemini"} не смог подключиться к серверу: ${error.message || error}.`,
        requestId: null,
        responseId: null,
        provider: "local-fallback"
      };
    }
  }

  if (engine?.buildTechnologistResponse) {
    return logLocalTechnologistResult(payload, engine.buildTechnologistResponse(payload));
  }

  return {
    answer: "Локальный движок Building Gen AI Технолог не загружен. Проверьте подключение ai-technologist-engine.js.",
    requestId: null,
    responseId: null,
    provider: "unavailable"
  };
}

async function logLocalTechnologistResult(payload, localResult) {
  const answer = localResult.answer || "";
  try {
    const response = await fetch("/api/ai/request-log", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...payload,
        module: "ai-technologist",
        answer,
        model: "local-technologist-engine",
        provider: "local",
        structured_result: {
          category: localResult.category,
          market: localResult.market,
          standards: localResult.standards,
          source: "local-technologist-engine"
        },
        confidence_score: 0.68
      })
    });
    if (response.ok) {
      const data = await response.json();
      return {
        answer,
        requestId: data.request?.id || null,
        responseId: data.response?.id || null,
        provider: "local",
        category: localResult.category || null,
        market: localResult.market || null
      };
    }
  } catch (_) {
    // Logging must never block the isolated local answer.
  }
  return {
    answer,
    requestId: null,
    responseId: null,
    provider: "local",
    category: localResult.category || null,
    market: localResult.market || null
  };
}

function lastTechnologistAssistantMessage() {
  const thread = activeTechnologistThread();
  return [...(thread?.messages || [])].reverse().find((message) => message.role === "assistant");
}

function copyTechnologistText(text) {
  if (!text) return;
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(text).catch(() => {});
  } else {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    textarea.remove();
  }
}

function findTechnologistMessage(messageId) {
  const thread = activeTechnologistThread();
  const message = thread?.messages.find((item) => item.id === messageId);
  return { thread, message };
}

function saveTechnologistMessage(messageId) {
  const { thread, message } = findTechnologistMessage(messageId);
  if (!thread || !message || message.role !== "assistant") return;
  message.saved = true;
  updateTechnologistThread(thread);
  const eventType = message.category === "recipe" ? "recipe_saved" : "technology_saved";
  window.BuildingGenAnalytics?.track?.(eventType, {
    module: "ai-technologist",
    request_id: message.requestId || null,
    response_id: message.responseId || null,
    category: message.category || null,
    provider: message.provider || null,
    action: "save-technologist-answer"
  });
  render();
}

async function rateTechnologistMessage(messageId, rating) {
  const { thread, message } = findTechnologistMessage(messageId);
  if (!thread || !message || message.role !== "assistant") return;
  const numericRating = Number(rating) || 0;
  message.feedbackRating = numericRating;
  message.feedbackAt = new Date().toISOString();
  updateTechnologistThread(thread);
  try {
    await fetch("/api/ai/feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        request_id: message.requestId || null,
        response_id: message.responseId || null,
        user_id: "local-user",
        rating: numericRating,
        feedback_text: numericRating >= 4 ? "Useful answer" : "Weak answer from quick feedback",
        error_type: numericRating >= 4 ? "positive_feedback" : "too_general",
        metadata: {
          module: "ai-technologist",
          category: message.category || null,
          provider: message.provider || null
        }
      })
    });
  } catch (_) {
    // Feedback is also kept in local thread state if the network is unavailable.
  }
  window.BuildingGenAnalytics?.track?.("feedback_submitted", {
    module: "ai-technologist",
    request_id: message.requestId || null,
    response_id: message.responseId || null,
    rating: numericRating
  });
  render();
}

function renderDetailScreen() {
  const product = activeProduct();
  const score = productScore(product);
  const copy = appText();
  const language = normalizedSettings().language;
  const view = localizedProduct(product, language);
  const tabs = ["overview", "composition", "business", "equipment", "lab", "technology", "tests", "comparison"];
  return `
    <main class="page detail-page">
      <section class="detail-hero">
        <button class="ghost-btn compact back-btn detail-back-btn" data-action="go-products">${icon.back} ${escapeHtml(copy.back)}</button>
        <div class="detail-title-wrap">
          <h1 class="detail-title">${escapeHtml(view.title)} (${escapeHtml(product.code)})</h1>
          <div class="detail-meta">
            ${escapeHtml(interpolate(copy.detailMeta, { sector: selectedSectorTitle(), zone: selectedZoneTitle(), method: selectedMethodTitle(), score }))}
          </div>
        </div>
        <div class="detail-actions">
          <button class="icon-btn ${state.favorites.includes(product.id) ? "is-active" : ""}" data-action="toggle-favorite" data-id="${product.id}" title="${escapeHtml(copy.favorite)}" aria-label="${escapeHtml(copy.favorite)}">${icon.heart}</button>
          <button class="pill-btn" data-action="export-report">${icon.download} ${escapeHtml(copy.exportReport)}</button>
        </div>
      </section>
      <nav class="tabs" aria-label="Разделы отчета">
        ${tabs
          .map(
            (id) => `
              <button class="tab-btn ${state.activeTab === id ? "is-active" : ""}" data-action="set-tab" data-id="${id}">
                ${escapeHtml(copy.tabs?.[id] || id)}
              </button>
            `
          )
          .join("")}
      </nav>
      ${renderActiveTab(product)}
      ${renderFooter()}
    </main>
  `;
}

function renderActiveTab(product) {
  switch (state.activeTab) {
    case "composition":
      return renderComposition(product);
    case "business":
      return renderBusiness(product);
    case "equipment":
      return renderEquipmentTab(product);
    case "lab":
      return renderLab(product);
    case "technology":
      return renderTechnology(product);
    case "tests":
      return renderTests(product);
    case "comparison":
      return renderComparison(product);
    default:
      return renderOverview(product);
  }
}

function renderOverview(product) {
  const reasoning = buildReasoning(product);
  const fit = aiFitBreakdown(product);
  const language = normalizedSettings().language;
  const view = localizedProduct(product, language);
  const photos = localizedPhotoLabels(language);
  const applications = localizedApplications(product, language);
  return `
    <section class="content-grid">
      <article class="panel">
        <h2><span class="mark"></span>Executive summary</h2>
        <p>${escapeHtml(view.summary)}</p>
        <div class="mini-grid">
          <div class="mini-card"><span>Цель синтеза</span><strong>${reasoning.goal}</strong></div>
          <div class="mini-card"><span>Локальный базис</span><strong>${reasoning.localBasis}</strong></div>
        </div>
      </article>
      <article class="panel quote-panel">
        <div class="eyebrow accent">Уникальность продукта</div>
        <p class="big-quote">"${escapeHtml(view.uniqueness)}"</p>
        <div class="stat-grid">
          <div class="stat-card"><span>AI-fit</span><strong>${productScore(product)}%</strong></div>
          <div class="stat-card"><span>Доверие расчета</span><strong>${fit.confidence}%</strong></div>
          <div class="stat-card"><span>Окупаемость</span><strong>${payback(product)}</strong></div>
          <div class="stat-card"><span>TRL</span><strong>${trl(product)}</strong></div>
        </div>
      </article>
      ${renderEngineeringRealityPanel(product, fit)}
      <article class="panel large">
        <h2><span class="mark"></span>Сгенерированные фото продукта</h2>
        <div class="photo-toolbar">
          <p>Core строит несколько визуальных кадров по рецептуре: образец материала, макро-структура, лабораторный контроль и технологический процесс.</p>
          <button class="ghost-btn compact" data-action="regenerate-photos">Сгенерировать заново</button>
        </div>
        <div class="photo-grid">
          ${renderGeneratedPhoto(product, "sample", photos.sample)}
          ${renderGeneratedPhoto(product, "macro", photos.macro)}
          ${renderGeneratedPhoto(product, "lab", photos.lab)}
          ${renderGeneratedPhoto(product, "process", photos.process)}
        </div>
      </article>
      <article class="panel large">
        <h2><span class="mark"></span>Логика R&D Core</h2>
        <div class="applications">
          ${reasoning.steps
            .map(
              (step) => `
                <div class="application-card">
                  <strong>${step.title}</strong>
                  <p>${step.text}</p>
                </div>
              `
            )
            .join("")}
        </div>
      </article>
      <article class="panel large">
        <h2><span class="mark"></span>Расчет AI-fit</h2>
        <div class="applications">
          <div class="application-card">
            <strong>Материальное совпадение</strong>
            <p>${Math.round(fit.materialFit * 100)}%: ${fit.matchedMaterials.length ? fit.matchedMaterials.join(", ") : "сырье не совпало напрямую, расчет идет от зоны и цели"}.</p>
          </div>
          <div class="application-card">
            <strong>Зона и метод</strong>
            <p>Сектор: ${fit.sectorMatch ? "совпадает" : "слабое совпадение"}; зона: ${fit.zoneMatch ? "подходит" : "нужна адаптация"}; метод: ${fit.methodMatch ? "подходит" : "альтернативный"}.</p>
          </div>
          <div class="application-card">
            <strong>Рынок и зрелость</strong>
            <p>Доступность сырья: ${fit.availability.toFixed(1)}/10; зрелость R&D: ${fit.maturity.toFixed(1)}/10; риск-поправка: -${Math.max(0, fit.penalty).toFixed(1)}; потолок оценки по доказательности: ${fit.scoreCap}%.</p>
          </div>
          <div class="application-card">
            <strong>Выведенные требования</strong>
            <p>Прочность ${fit.weights.strength}/10, влажность ${fit.weights.moisture}/10, стоимость ${fit.weights.budget}/10, экология ${fit.weights.eco}/10. Эти значения рассчитаны из условий, а не вводятся вручную.</p>
          </div>
        </div>
      </article>
      <article class="panel large">
        <h2><span class="mark"></span>Области применения</h2>
        <div class="applications">
          ${applications
            .map(
              (item) => `
                <div class="application-card">
                  <strong>${escapeHtml(item.title)}</strong>
                  <p>${escapeHtml(item.text)}</p>
                </div>
              `
            )
            .join("")}
        </div>
      </article>
    </section>
  `;
}

function renderEngineeringRealityPanel(product, fit) {
  const language = normalizedSettings().language;
  const rows = realisticIndicatorRows(product, fit).slice(0, 4).map((item) => localizedIndicatorRow(item, language));
  return `
    <article class="panel large realism-panel">
      <h2><span class="mark"></span>Реалистичные расчетные показатели</h2>
      <p>Building Gen AI показывает не одну красивую цифру, а инженерный коридор: прогноз, доверие расчета, лабораторный gate и статус риска. Это защищает проект от завышенных обещаний до протоколов испытаний.</p>
      <div class="realism-grid">
        <div class="realism-score">
          <span>Стадия доказательности</span>
          <strong>${fit.validationStage}</strong>
          <div class="evidence-meter"><i style="--w:${fit.confidence}%"></i></div>
          <p>${fit.confidenceLabel}. AI-fit ограничен потолком ${fit.scoreCap}% до подтверждения лабораторией и пилотной партией.</p>
        </div>
        <div class="indicator-grid">
          ${rows
            .map(
              (item) => `
                <div class="indicator-card">
                  <span>${escapeHtml(item.name)}</span>
                  <strong>${escapeHtml(item.corridor)}</strong>
                  <p>${escapeHtml(item.status)}</p>
                  <small>${escapeHtml(item.gate)}</small>
                </div>
              `
            )
            .join("")}
        </div>
      </div>
      <div class="note-box"><strong>Правило Core:</strong> ${fit.evidenceWarning}</div>
    </article>
  `;
}

function renderComposition(product) {
  const recipe = localizedRecipeRows(product, normalizedSettings().language);
  return `
    <section class="content-grid">
      <article class="panel">
        <h2><span class="mark"></span>Анализ рецептуры</h2>
        <div class="recipe-list">
          ${recipe.map(renderRecipeRow).join("")}
        </div>
      </article>
      <article class="panel">
        <h2><span class="mark"></span>Химическая совместимость</h2>
        <div class="chem-box">
          <div class="chem-line">${chemistryLine(product)}</div>
        </div>
        <div class="insight-box" style="margin-top: 20px;">
          <div class="eyebrow">Теоретический инсайт</div>
          <p>${compatibilityInsight(product)}</p>
        </div>
      </article>
      <article class="panel large micro-panel">
        <h2><span class="mark"></span>Поверхностный скан материала</h2>
        <div class="canvas-shell">
          <canvas class="micro-canvas" id="microCanvas"></canvas>
          <span class="scan-badge">Surface_scan_active</span>
          <div class="scan-copy">${microCopy(product)}</div>
        </div>
        <div class="micro-tabs">
          ${[
            ["particle", "Футуристик"],
            ["thermal", "Термальный"],
            ["electron", "Электронный"],
            ["atomic", "Атомный"]
          ]
            .map(
              ([id, title]) => `
                <button class="micro-btn ${state.microMode === id ? "is-active" : ""}" data-action="set-micro" data-id="${id}">
                  ${title}
                </button>
              `
            )
            .join("")}
        </div>
      </article>
    </section>
  `;
}

function renderRecipeRow(item) {
  const pct = item.name.toLowerCase().includes("вода") ? item.pct : item.pct;
  return `
    <div class="material-row">
      <header>
        <div>
          <strong>${item.name}</strong>
          <small>${item.role}</small>
        </div>
        <b>${pct}%</b>
      </header>
      <div class="bar-track"><div class="bar-fill" style="--w:${clamp(pct, 3, 100)}%"></div></div>
    </div>
  `;
}

function inferRawMaterialRegion(item) {
  const text = `${item.name || ""} ${item.source || ""}`.toLowerCase();
  const rules = [
    ["Каракалпакстан", /каракалпак|нукус|qoraqalpoq/],
    ["Навоийская обл.", /навои|навбахор|navai|navoi|nmmc/],
    ["Ташкентская обл.", /ташкент|tashkent|ангрен|ахангаран/],
    ["Самаркандская обл.", /самарканд|samarkand/],
    ["Бухарская обл.", /бухар|bukhara/],
    ["Кашкадарьинская обл.", /кашкадар|kashkadarya/],
    ["Ферганская долина", /ферган|андижан|наманган|ferghana|andijan|namangan/],
    ["Сырдарьинская / Джизакская зона", /сырдар|джизак|jizzakh|sirdarya/]
  ];
  const match = rules.find(([, pattern]) => pattern.test(text));
  return match ? match[0] : "Регион уточняется при закупке";
}

function rawMaterialRegions(product) {
  return (product.market || []).map((item) => ({
    ...item,
    region: item.region || inferRawMaterialRegion(item),
    material: String(item.name || "").split(",")[0]
  }));
}

function rawMaterialRegionMapText(product) {
  return rawMaterialRegions(product)
    .map((item) => `- ${item.region}: ${item.name}; источник: ${item.source}; ориентир: ${item.price}; доступность: ${item.stock}.`)
    .join("\n");
}

function renderBusiness(product) {
  const selectedMarket = selectedRegionOption();
  const rawRegions = rawMaterialRegions(product);
  return `
    <section class="content-grid">
      <article class="panel large">
        <h2><span class="mark"></span>Карта сырья и рынка</h2>
        <div class="field-hint">Настройка проекта: ${escapeHtml(selectedMarket.label)}. Ниже показаны регионы, где доступны исходные материалы; это сырьевая карта, а не выбор страны в настройках.</div>
        <div class="market-grid">
          ${rawRegions
            .map(
              (item) => `
                <div class="market-card">
                  <header>
                    <div><strong>${item.name}</strong><br><small>${item.source}</small></div>
                    <span class="market-price">${item.price}</span>
                  </header>
                  <div class="tag-list" style="justify-content: flex-start;">
                    <span class="tag">${escapeHtml(item.region)}</span>
                    <span class="tag green">stock: ${item.stock}</span>
                  </div>
                </div>
              `
            )
            .join("")}
        </div>
        <div class="field-hint">Цены и доступность указаны как ориентировочные данные для прототипа. Перед закупкой нужна сверка с поставщиками.</div>
      </article>
      <article class="panel">
        <h2>Экономический потенциал</h2>
        <p>${businessPotential(product)}</p>
        <div class="cost-stack">
          ${costLines(product)
            .map(
              (line) => `
                <div class="cost-line">
                  <span>${line.name}</span>
                  <div class="bar-track"><div class="bar-fill" style="--w:${line.pct}%"></div></div>
                  <b>${line.value}</b>
                </div>
              `
            )
            .join("")}
        </div>
      </article>
      <article class="panel">
        <h2>Масштабирование</h2>
        <p>Масштабируется через модульные узлы: дозирование, сухой премикс, формование, выдержка и контроль партии. Для пилота достаточно линии 50-200 кг/ч.</p>
        <div class="stat-card" style="margin-top: 26px; text-align: center;"><span>целевой сектор</span><strong>B2B / Gov / девелоперы</strong></div>
      </article>
    </section>
  `;
}

function uniqueEquipmentIds(product) {
  return [...new Set(product.equipment.filter((id) => equipmentCatalog[id]))];
}

function equipmentClass(id) {
  if (productionEquipmentIds.has(id)) return "производство";
  if (laboratoryEquipmentIds.has(id)) return "лаборатория / контроль качества";
  return "вспомогательное";
}

function equipmentProfile(id) {
  const item = equipmentCatalog[id];
  const procurement = equipmentProcurement[id] || {
    priority: "проверить по проекту линии",
    priceLow: 1000,
    priceHigh: 15000,
    channel: "локальные поставщики и международные производители",
    note: "запросить коммерческое предложение и паспорт оборудования"
  };
  return { id, ...item, ...procurement, type: equipmentClass(id) };
}

function formatUsd(value) {
  return `$${Math.round(value).toLocaleString("en-US")}`;
}

function formatUsdRange(low, high) {
  return `≈ ${formatUsd(low)}-${formatUsd(high)}`;
}

function capexSummary(ids) {
  return ids.reduce(
    (acc, id) => {
      const profile = equipmentProfile(id);
      acc.low += profile.priceLow;
      acc.high += profile.priceHigh;
      return acc;
    },
    { low: 0, high: 0 }
  );
}

function renderEquipmentTab(product) {
  const ids = uniqueEquipmentIds(product);
  const productionIds = ids.filter((id) => productionEquipmentIds.has(id));
  const labIds = ids.filter((id) => laboratoryEquipmentIds.has(id));
  const productionCapex = capexSummary(productionIds);
  const labCapex = capexSummary(labIds);
  const fullCapex = capexSummary(ids);

  return `
    <section class="content-grid">
      <article class="panel large">
        <h2><span class="mark"></span>Оборудование для производства</h2>
        <p>Ниже указана карта оборудования именно для выбранного материала: что нужно для линии, какую функцию выполняет узел, примерный CAPEX и где искать поставщиков. Цены являются ранним ориентиром, а не коммерческим предложением.</p>
        <div class="stat-grid equipment-summary">
          <div class="stat-card"><span>Производственная линия</span><strong>${formatUsdRange(productionCapex.low, productionCapex.high)}</strong><p>минимальный набор узлов для выпуска опытной или малой серии</p></div>
          <div class="stat-card"><span>Лаборатория контроля</span><strong>${formatUsdRange(labCapex.low, labCapex.high)}</strong><p>часть приборов можно заменить внешней лабораторией</p></div>
          <div class="stat-card"><span>Пилот + контроль</span><strong>${formatUsdRange(fullCapex.low, fullCapex.high)}</strong><p>полный ориентир без здания, монтажа, доставки и НДС</p></div>
        </div>
      </article>

      <article class="panel large">
        <h2><span class="mark"></span>Карта закупки оборудования</h2>
        <div class="procurement-table-wrap">
          <table class="procurement-table">
            <thead>
              <tr>
                <th>Узел</th>
                <th>Зачем нужен</th>
                <th>Параметр</th>
                <th>Ориентир цены</th>
                <th>Где искать</th>
              </tr>
            </thead>
            <tbody>${ids.map((id) => renderEquipmentProcurementRow(equipmentProfile(id))).join("")}</tbody>
          </table>
        </div>
      </article>

      <article class="panel">
        <h2>Где искать поставщиков</h2>
        <div class="source-grid">
          ${renderSourcingCards()}
        </div>
      </article>

      <article class="panel">
        <h2>Перед закупкой</h2>
        ${renderProcurementChecklist(product)}
      </article>
    </section>
  `;
}

function renderEquipmentProcurementRow(item) {
  return `
    <tr>
      <td>
        <strong>${item.name}</strong>
        <span>${item.type}</span>
      </td>
      <td>${item.role}<br><small>${item.priority}</small></td>
      <td>${item.spec}</td>
      <td><b>${formatUsdRange(item.priceLow, item.priceHigh)}</b><small>без доставки и монтажа</small></td>
      <td>${item.channel}<br><small>${item.note}</small></td>
    </tr>
  `;
}

function renderSourcingCards() {
  const sources = [
    {
      title: "Узбекистан",
      text: "металлообработка, формы, вибростолы, аспирация, монтаж, сервис и автоматика; удобно для быстрых доработок линии."
    },
    {
      title: "Китай",
      text: "мельницы, дозирование, сухие смеси, лабораторные приборы, автоклавы и полные линии; обязательно требовать видео FAT и спецификацию."
    },
    {
      title: "Турция / Европа",
      text: "дороже, но часто лучше по сервису, безопасности, документации и стабильности промышленного оборудования."
    },
    {
      title: "Аутсорсинг лаборатории",
      text: "SEM/EDS, XRD, огневые, акустические и теплотехнические испытания выгоднее сначала заказать как услугу."
    }
  ];
  return sources
    .map(
      (item) => `
        <div class="source-card">
          <strong>${item.title}</strong>
          <p>${item.text}</p>
        </div>
      `
    )
    .join("");
}

function renderProcurementChecklist(product) {
  const checks = [
    "Сначала изготовить 20-50 лабораторных образцов и подтвердить ключевые показатели.",
    "Запросить у поставщика паспорт оборудования, чертежи, мощность, расход воздуха, гарантию и список расходников.",
    "Проверить совместимость производительности узлов: помол, дозирование, смешивание, формование и сушка не должны конфликтовать.",
    "Для пылевых материалов сразу заложить аспирацию, СИЗ, фильтры и уборку участка.",
    `Для продукта ${product.code} обязательно провести пилотную партию и сверить геометрию, прочность, влажность и стабильность рецептуры.`
  ];
  return `
    <div class="check-list">
      ${checks.map((item) => `<div class="check-item"><span>${icon.spark}</span><p>${item}</p></div>`).join("")}
    </div>
    <div class="note-box"><strong>Важно:</strong> цены оборудования зависят от производительности, комплектации, доставки, таможни, монтажа и автоматизации. Перед покупкой нужно запросить 2-3 коммерческих предложения и провести техническое сравнение.</div>
  `;
}

function renderLab(product) {
  return `
    <section class="lab-grid">
      <article class="panel micro-panel">
        <h2><span class="mark"></span>Визуализация микроструктуры</h2>
        <div class="canvas-shell">
          <canvas class="micro-canvas" id="microCanvas"></canvas>
          <span class="scan-badge">Live_stream</span>
          <div class="scan-copy">${microCopy(product)}</div>
        </div>
        <div class="micro-tabs">
          ${[
            ["particle", "Футуристик"],
            ["thermal", "Термальный"],
            ["electron", "Электронный"],
            ["atomic", "Атомный"]
          ]
            .map(
              ([id, title]) => `<button class="micro-btn ${state.microMode === id ? "is-active" : ""}" data-action="set-micro" data-id="${id}">${title}</button>`
            )
            .join("")}
        </div>
      </article>
      <article class="panel">
        <h2>Molecular_lab_analysis</h2>
        <div class="insight-box">
          <div class="eyebrow accent">Атомная структура</div>
          <p>${atomicInsight(product)}</p>
        </div>
        <div class="insight-box" style="margin-top: 20px;">
          <div class="eyebrow accent">Данные симуляции</div>
          <p>${simulationInsight(product)}</p>
        </div>
      </article>
      ${renderLabProgram(product)}
      ${renderLabEquipment(product)}
      <article class="panel large">
        <h2><span class="mark"></span>Примерные исследовательские данные</h2>
        <table class="research-table">
          <thead><tr><th>Фаза</th><th>Цель</th><th>Метод</th><th>Ожидаемый вывод</th></tr></thead>
          <tbody>
            ${product.research
              .map(
                (row) => `
                  <tr>
                    <td><strong>${row.phase}</strong></td>
                    <td>${row.aim}</td>
                    <td>${row.method}</td>
                    <td>${row.expected}</td>
                  </tr>
                `
              )
              .join("")}
          </tbody>
        </table>
      </article>
      <article class="panel large">
        <h2><span class="mark"></span>Гипотезы R&D</h2>
        <div class="note-box">${hypothesis(product)}</div>
      </article>
    </section>
  `;
}

function labPlanFor(product) {
  const tests = [
    {
      id: "moisture",
      group: "Сырье",
      name: "Влажность сырья",
      method: "сушка до постоянной массы / экспресс-влагомер",
      sample: "каждая партия песка, глины, базальта, древесины",
      gate: "корректировка воды затворения до смешивания",
      equipment: ["moistureMeter", "dryer"]
    },
    {
      id: "granulometry",
      group: "Сырье",
      name: "Гранулометрический состав",
      method: "ситовой анализ + при необходимости лазерный анализ",
      sample: "порошки, песок, отсев, базальтовая мука",
      gate: "d50/d90 и остаток на контрольных ситах",
      equipment: ["sieve", "laserAnalyzer"]
    },
    {
      id: "chemistry",
      group: "Сырье",
      name: "Химический и минералогический анализ",
      method: "XRF/XRD или внешняя лаборатория",
      sample: "активные минеральные добавки и отходы",
      gate: "нет вредных примесей, солей и нестабильных фаз",
      equipment: ["xrd"]
    },
    {
      id: "fresh",
      group: "Свежая смесь",
      name: "Реология и удобоукладываемость",
      method: "расплыв, тиксотропия, водоотделение",
      sample: "каждая лабораторная рецептура",
      gate: "смесь формуется без расслоения и комков",
      equipment: ["flowTable", "forcedMixer"]
    },
    {
      id: "setting",
      group: "Свежая смесь",
      name: "Сроки схватывания / рабочее окно",
      method: "игла Вика или технологический контроль",
      sample: "3 повтора на состав",
      gate: "рабочее окно подходит для реального формования",
      equipment: ["flowTable"]
    },
    {
      id: "strength",
      group: "Образцы",
      name: "Сжатие и изгиб",
      method: "серии 7/14/28 суток, не менее 3-5 образцов",
      sample: "кубы, призмы или фрагменты панели",
      gate: "сравнение с контрольным составом и целевым рынком",
      equipment: ["press"]
    },
    {
      id: "densityWater",
      group: "Образцы",
      name: "Плотность, пористость, водопоглощение",
      method: "масса/объем, насыщение водой, сушка",
      sample: "3-5 образцов после нормальной выдержки",
      gate: "нет критического роста водопоглощения",
      equipment: ["moistureMeter", "dryer"]
    },
    {
      id: "micro",
      group: "R&D",
      name: "Микроструктура и межфазная зона",
      method: "SEM/EDS, оптическая микроскопия",
      sample: "скол после испытания на изгиб",
      gate: "понять причину прочности, хрупкости или расслоения",
      equipment: ["sem"]
    }
  ];

  if (product.zones.includes("facade") || product.zones.includes("roads") || state.constraints.environment === "outdoor") {
    tests.push({
      id: "freeze",
      group: "Долговечность",
      name: "Морозостойкость и влажностные циклы",
      method: "25/50/100 циклов по назначению изделия",
      sample: "серии образцов после 28 суток",
      gate: "потеря массы и прочности в допустимом коридоре",
      equipment: ["freezeThaw", "climateChamber"]
    });
  }

  if (product.zones.includes("ceiling") || product.zones.includes("walls") || product.matchMaterials.includes("wood")) {
    tests.push({
      id: "fire",
      group: "Безопасность",
      name: "Огневая реакция / негорючесть",
      method: "предварительный нагрев, затем аккредитованные испытания",
      sample: "плиты или фрагменты готового изделия",
      gate: "нет горения, критических трещин и токсичных рисков",
      equipment: ["fireFurnace"]
    });
  }

  if (product.specs.some((spec) => spec.name.toLowerCase().includes("тепло"))) {
    tests.push({
      id: "thermal",
      group: "Эксплуатация",
      name: "Теплопроводность",
      method: "ГОСТ 7076 / ISO 8302 или внешняя лаборатория",
      sample: "плита заданной толщины после стабилизации влажности",
      gate: "подтверждение теплоизоляционного преимущества",
      equipment: ["thermalMeter", "climateChamber"]
    });
  }

  if (product.specs.some((spec) => spec.name.toLowerCase().includes("адгез")) || product.id.includes("trp") || product.id.includes("plaster")) {
    tests.push({
      id: "adhesion",
      group: "Применение",
      name: "Адгезия к основанию и сползание",
      method: "pull-off, вертикальная проба, открытое время",
      sample: "бетон, кирпич, штукатурное основание",
      gate: "нет отслоения и сползания при рабочем слое",
      equipment: ["press", "flowTable"]
    });
  }

  if (product.matchMaterials.includes("wood") || product.id.includes("pellet")) {
    tests.push({
      id: "eco",
      group: "Экология",
      name: "Санитарно-экологическая проверка",
      method: "pH, выщелачивание, органика, запах, биостойкость",
      sample: "сырье и готовый материал",
      gate: "обязательно перед тепличным или сельхоз применением",
      equipment: ["climateChamber"]
    });
  }

  return tests;
}

function renderLabProgram(product) {
  const tests = labPlanFor(product);
  return `
    <article class="panel large">
      <h2><span class="mark"></span>Программа лабораторных испытаний</h2>
      <p>Это не просто список приборов: испытания идут по цепочке сырье -> свежая смесь -> образец -> долговечность -> нормативное подтверждение.</p>
      <div class="procurement-table-wrap">
        <table class="procurement-table lab-program-table">
          <thead>
            <tr>
              <th>Блок</th>
              <th>Испытание</th>
              <th>Метод</th>
              <th>Образцы</th>
              <th>Критерий решения</th>
            </tr>
          </thead>
          <tbody>
            ${tests
              .map(
                (test) => `
                  <tr>
                    <td><span>${test.group}</span></td>
                    <td><strong>${test.name}</strong></td>
                    <td>${test.method}</td>
                    <td>${test.sample}</td>
                    <td>${test.gate}</td>
                  </tr>
                `
              )
              .join("")}
          </tbody>
        </table>
      </div>
    </article>
  `;
}

function renderLabEquipment(product) {
  const labIds = [...new Set(labPlanFor(product).flatMap((test) => test.equipment).filter((id) => equipmentCatalog[id]))];
  const labCapex = capexSummary(labIds);
  return `
    <article class="panel large">
      <h2><span class="mark"></span>Лабораторное оборудование и бюджет</h2>
      <div class="stat-grid">
        <div class="stat-card"><span>Минимальная лаборатория</span><strong>${formatUsdRange(labCapex.low, labCapex.high)}</strong><p>часть сложных испытаний можно вынести в университет или аккредитованную лабораторию</p></div>
        <div class="stat-card"><span>Количество испытаний</span><strong>${labPlanFor(product).length}</strong><p>для предварительного R&D и выбора рецептуры</p></div>
        <div class="stat-card"><span>Партии образцов</span><strong>3-5</strong><p>на каждый состав и срок выдержки</p></div>
      </div>
      <div class="equipment-grid lab-equipment-grid">
        ${labIds.map((id) => renderEquipment(equipmentCatalog[id])).join("")}
      </div>
    </article>
  `;
}

function renderTechnology(product) {
  const methodProfile = localizedMethodProfile(state.method);
  const method = selectedMethodProfile();
  const methodEquipment = [...new Set(method.equipmentFocus.filter((id) => equipmentCatalog[id]))];
  return `
    <section class="content-grid">
      <article class="panel large">
        <h2><span class="mark"></span>Промышленный регламент</h2>
        <div class="section-kicker">Технологическая цепочка синтеза</div>
        <div class="timeline" style="margin-top: 30px;">
          ${product.technology
            .map(
              (step, index) => `
                <div class="timeline-item">
                  <span class="timeline-index">${index + 1}</span>
                  <h3>${step.name}</h3>
                  <p>${step.text}</p>
                  <span class="critical">Критический контроль: ${step.critical}</span>
                </div>
              `
            )
            .join("")}
        </div>
      </article>
      <article class="panel large">
        <h2><span class="mark"></span>${escapeHtml(selectedMethodTitle())}: расчетная логика</h2>
        <p>${escapeHtml(methodProfile.thesis)}</p>
        <div class="applications">
          ${methodProfile.process
            .map(
              (step, index) => `
                <div class="application-card">
                  <strong>${index + 1}. ${escapeHtml(step)}</strong>
                  <p>${escapeHtml(methodProfile.validation)}</p>
                </div>
              `
            )
            .join("")}
        </div>
      </article>
      ${renderThermalProfile(product)}
      <article class="panel">
        <h2>Карта оборудования</h2>
        <div class="equipment-grid">
          ${[...new Set([...methodEquipment, ...product.equipment])].map((id) => renderEquipment(equipmentCatalog[id])).join("")}
        </div>
      </article>
      <article class="panel">
        <h2>Физика синтеза</h2>
        <p>${physicsCopy(product)}</p>
        <div class="insight-box" style="margin-top: 24px;">
          <div class="eyebrow">Суть процесса</div>
          <p>${processEssence(product)}</p>
        </div>
      </article>
    </section>
  `;
}

function renderThermalProfile(product) {
  const profile = thermalProfile(product);
  return `
    <article class="panel thermal-panel">
      <h2><span class="mark"></span>AI-температурный режим</h2>
      <div class="section-kicker">${profile.decision}</div>
      <div class="thermal-grid">
        ${profile.cards
          .map(
            (item) => `
              <div class="thermal-card">
                <span>${item.label}</span>
                <strong>${item.value}</strong>
                <p>${item.note}</p>
              </div>
            `
          )
          .join("")}
      </div>
      <div class="temp-alert ${profile.level}">
        <strong>${profile.alertTitle}</strong>
        <p>${profile.alert}</p>
      </div>
    </article>
  `;
}

function thermalProfile(product) {
  const text = state.input.toLowerCase();
  const materialKeys = recognizedMaterials().map((item) => item.key);
  const productHas = (key) => product.matchMaterials.includes(key);
  const inputHas = (key) => materialKeys.includes(key);
  const words = (...items) => items.some((word) => text.includes(word));
  const gypsum = productHas("gypsum");
  const organic = productHas("wood") || productHas("biochar");
  const polymer = productHas("polymer");
  const geopolymer = productHas("slag") || productHas("metakaolin") || productHas("liquidGlass") || product.id.includes("geo");
  const cement = productHas("cement");
  const inputMismatchWarnings = [];

  if ((inputHas("gypsum") || words("гипс", "gips", "caso4")) && !gypsum) {
    inputMismatchWarnings.push("Во вводе есть гипс, но выбранный продукт не является гипсовой матрицей; температурный режим считается по фактической рецептуре продукта.");
  }
  if ((inputHas("polymer") || words("полимер", "латекс", "акрил")) && !polymer) {
    inputMismatchWarnings.push("Полимер указан во вводе, но не входит в выбранный продукт как основной компонент; режим пленкообразования не применяется.");
  }

  let cards = [
    { label: "Смешивание", value: "18-24 °C", note: "Нормальная температура воды и сухих компонентов, без ускорения схватывания." },
    { label: "Выдержка", value: "20-25 °C", note: "Стабильный набор структуры без перегрева и пересушки поверхности." },
    { label: "Сушка", value: "35-45 °C", note: "Мягкая камерная сушка после начального твердения." },
    { label: "Стоп", value: "60 °C", note: "При превышении Core считает режим опасным для рецептуры." }
  ];
  let alertTitle = "Температура согласована";
  let alert = "Режим выбран по материалам, зоне применения и стадии проекта. Это расчетный коридор для лаборатории/пилота, перед серией нужен датчик температуры смеси и журнал партии.";
  let level = "ok";
  let riskScore = 0;

  if (gypsum) {
    cards = [
      { label: "Затворение", value: "18-22 °C", note: "Гипс быстро реагирует: теплая вода сокращает рабочее окно." },
      { label: "Схватывание", value: "20-25 °C", note: "Первые 30-60 минут без сквозняка и перегрева." },
      { label: "Сушка", value: "35-45 °C", note: "После набора формы; быстрый нагрев вызывает трещины." },
      { label: "Жесткий предел", value: "≤55 °C", note: "Выше 60 °C возможна дегидратация гипса и потеря прочности." }
    ];
    alertTitle = "Гипсовая система: перегрев запрещен";
    alert = "Если в составе есть гипс, AI не должен предлагать высокотемпературную сушку. Безопасный режим: мягкая сушка 35-45 °C, аварийный стоп 55-60 °C, огневые испытания только на готовых образцах.";
    level = "warning";
    riskScore += 2;
  }

  if (organic) {
    cards = [
      { label: "Предсушка сырья", value: "35-45 °C", note: "Органику сушить мягко, чтобы не разрушить структуру и не дать запах." },
      { label: "Минерализация", value: "18-25 °C", note: "Соли и жидкое стекло работают лучше без резкого нагрева." },
      { label: "Сушка изделия", value: "30-40 °C", note: "Дольше, но безопаснее для био-компонента." },
      { label: "Стоп", value: "≤50 °C", note: "Выше растет риск усадки, запаха и растрескивания." }
    ];
    alertTitle = "Био-компонент: нужен мягкий тепловой режим";
    alert = "Органическое сырье нельзя сушить как минеральный бетон. Core ограничивает температуру и требует контроль влажности до и после минерализации.";
    level = "warning";
    riskScore += 2;
  }

  if (polymer) {
    cards = [
      { label: "Смешивание", value: "15-25 °C", note: "Не замораживать и не перегревать полимерную дисперсию." },
      { label: "Нанесение", value: "10-30 °C", note: "Основание без конденсата, температура выше точки росы." },
      { label: "Пленкообразование", value: "18-28 °C", note: "Нужна вентиляция без быстрого высушивания." },
      { label: "Стоп", value: "<5 / >35 °C", note: "Риск плохой адгезии, пузырей и трещин." }
    ];
    alertTitle = "Полимерная система: важна температура основания";
    alert = "Для паст и покрытий AI проверяет не только воздух, но и основание: нельзя наносить на холодную влажную поверхность или под прямым солнцем.";
    level = "warning";
    riskScore += 1;
  }

  if (geopolymer && !gypsum && !organic) {
    cards = [
      { label: "Активатор", value: "18-25 °C", note: "Щелочной раствор вводить без локального перегрева." },
      { label: "Экзотермия", value: "<45 °C", note: "Температура смеси не должна уходить в резкий пик." },
      { label: "Твердение", value: "25-40 °C", note: "Умеренно теплый режим ускоряет гель N-A-S-H / C-A-S-H." },
      { label: "Предел", value: "≤60 °C", note: "Выше возможны высолы, усадка и термотрещины." }
    ];
    alertTitle = "Геополимер/щелочная активация: контролировать экзотермию";
    alert = "Для щелочных систем температура считается по риску тепловыделения. Если смесь греется выше 45 °C, Core снижает AI-fit и требует меньшую партию или охлаждение воды.";
    level = "ok";
    riskScore += 1;
  }

  if (cement && !gypsum && !polymer && !organic) {
    cards = [
      { label: "Смесь", value: "15-25 °C", note: "Нормальный коридор для цементных плит, растворов и бетонов." },
      { label: "Влажное твердение", value: "20-30 °C", note: "Влажность важнее нагрева: не пересушивать первые сутки." },
      { label: "Тепловлажность", value: "40-60 °C", note: "Допустимо только после настройки рецептуры и без резкого старта." },
      { label: "Стоп", value: ">70 °C", note: "Риск усадки, микротрещин и потери долговечности." }
    ];
    alertTitle = "Цементная система: нагрев только после проверки";
    alert = "Для цементных композитов AI разрешает тепловлажностную обработку, но не как универсальное решение: сначала проверяется усадка, ранняя прочность и водопоглощение.";
    level = "ok";
  }

  if (state.constraints.environment === "outdoor") {
    alert += " Для наружной зоны добавлен запрет на сушку под прямым солнцем и требование циклов мороз/нагрев.";
    riskScore += 1;
  }
  if (state.constraints.environment === "wet") {
    alert += " Для влажной зоны после сушки нужна стабилизация водопоглощения, иначе расчет свойств считается неполным.";
    riskScore += 1;
  }
  if (state.constraints.scale === "factory") {
    alert += " Для производства обязательны термодатчик в смеси, датчик камеры и журнал отклонений партии.";
  }
  if (inputMismatchWarnings.length) {
    alert += ` ${inputMismatchWarnings.join(" ")}`;
  }

  return {
    decision: `Матрица: ${gypsum ? "гипс" : organic ? "био" : polymer ? "полимер" : geopolymer ? "щелочная/геополимерная" : cement ? "цементная" : "минеральная"} // зона: ${selectedZoneTitle()}`,
    cards,
    alertTitle,
    alert,
    level,
    riskScore: clamp(riskScore, 0, 6)
  };
}

function renderEquipment(item) {
  if (!item) return "";
  return `
    <div class="equipment-item">
      <span class="equipment-icon">${icon.spark}</span>
      <div>
        <strong>${item.name}</strong>
        <small>${item.spec}</small>
        <p style="margin: 6px 0 0; color: var(--muted); font-size: 12px;">${item.role}</p>
      </div>
    </div>
  `;
}

function standardsFor(product) {
  const zoneSet = new Set(product.zones);
  const relevant = standardsCatalog.filter((standard) => standard.applies.some((zone) => zoneSet.has(zone)));
  return relevant.slice(0, 6);
}

function comparisonFor(product) {
  if (comparisonCatalog[product.id]) return comparisonCatalog[product.id];
  const zoneText = product.zones.includes("facade") ? "фасадная система" : product.zones.includes("roads") ? "дорожный материал" : "строительный материал";
  return [
    {
      name: "Базовый рыночный аналог",
      family: zoneText,
      score: 58,
      availability: "зависит от региона",
      metrics: [
        ["Цена", "часто ниже", "за счет массового производства"],
        ["Технология", "известная", "меньше R&D-рисков"],
        ["Свойства", "средние", "не оптимизирован под локальное сырье"],
        ["Сертификация", "понятнее", "есть готовые документы"]
      ],
      verdict: "Хорош как контрольный состав, но не раскрывает потенциал локальных отходов и добавок."
    },
    {
      name: "Импортный премиальный аналог",
      family: "международный benchmark",
      score: 65,
      availability: "средняя",
      metrics: [
        ["Качество", "высокое", "стабильная заводская культура"],
        ["Цена", "выше", "логистика и валюта"],
        ["Документы", "сильные", "нужна адаптация под местный стандарт"],
        ["Сервис", "зависит", "требует поставщика"]
      ],
      verdict: "Подходит как верхний ориентир качества, но может быть дорогим для локального рынка."
    }
  ];
}

function productPros(product) {
  const fit = aiFitBreakdown(product);
  const indicators = realisticIndicatorRows(product, fit).map((item) => localizedIndicatorRow(item, normalizedSettings().language));
  const pros = [
    `${productScore(product)}% AI-fit при расчетном доверии ${fit.confidence}%`,
    fit.matchedMaterials.length ? `использует распознанное сырье: ${fit.matchedMaterials.join(", ")}` : "может быть адаптирован под локальное сырье",
    indicators[0] ? `${indicators[0].name}: реалистичный коридор ${indicators[0].corridor}` : "есть расчетная техническая гипотеза",
    product.applications[0] ? `первое применение: ${product.applications[0].title}` : "подходит для инженерной валидации"
  ];
  return pros;
}

function productCons(product) {
  const fit = aiFitBreakdown(product);
  return [
    `показатели расчетные: ${fit.validationStage}, confidence ${fit.confidence}%`,
    product.risks[0] || "нужен контроль сырья и повторяемости партии",
    "нужна нормативная проверка под страну применения",
    "перед серией требуется опытно-промышленная партия"
  ];
}

function renderComparison(product) {
  const analogs = comparisonFor(product);
  const language = normalizedSettings().language;
  const view = localizedProduct(product, language);
  const applications = localizedApplications(product, language);
  const productProsList = productPros(product);
  const productConsList = productCons(product);
  return `
    <section class="content-grid">
      <article class="panel large">
        <h2><span class="mark"></span>Сравнение нового материала с аналогами</h2>
        <p>Сравнение показывает не только плюсы, но и слабые места: где наш материал сильнее, где аналог практичнее, какие риски надо закрыть испытаниями и документами.</p>
        <div class="compare-hero-grid">
          <div class="compare-main-card">
            <span>Наш материал</span>
            <strong>${escapeHtml(view.title)} (${escapeHtml(product.code)})</strong>
            <div class="compare-score">AI-fit ${productScore(product)}%</div>
            <div class="pros-cons-grid">
              <div>
                <b>Плюсы</b>
                ${productProsList.map((item) => `<p>+ ${item}</p>`).join("")}
              </div>
              <div>
                <b>Минусы / что проверить</b>
                ${productConsList.map((item) => `<p>- ${item}</p>`).join("")}
              </div>
            </div>
          </div>
          ${analogs.slice(0, 2).map(renderAnalogSummary).join("")}
        </div>
      </article>

      <article class="panel large">
        <h2><span class="mark"></span>Таблица плюсов и минусов</h2>
        <div class="procurement-table-wrap">
          <table class="procurement-table compare-table">
            <thead>
              <tr>
                <th>Материал</th>
                <th>Плюсы</th>
                <th>Минусы</th>
                <th>Когда выбирать</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>${escapeHtml(view.title)}</strong><span>${escapeHtml(product.code)}</span></td>
                <td>${productProsList.slice(0, 3).join("<br>")}</td>
                <td>${productConsList.slice(0, 3).join("<br>")}</td>
                <td>${applications.map((item) => escapeHtml(item.title)).slice(0, 3).join("<br>")}</td>
              </tr>
              ${analogs.map(renderAnalogComparisonRow).join("")}
            </tbody>
          </table>
        </div>
      </article>

      <article class="panel large">
        <h2><span class="mark"></span>Детальный разбор аналогов</h2>
        <div class="analog-grid">
          ${analogs.map(renderAnalogDetail).join("")}
        </div>
      </article>
    </section>
  `;
}

function renderAnalogSummary(analog) {
  return `
    <div class="compare-analog-card">
      <span>${analog.family}</span>
      <strong>${analog.name}</strong>
      <div class="compare-score muted-score">Benchmark ${analog.score}%</div>
      <p>${analog.verdict}</p>
    </div>
  `;
}

function analogPros(analog) {
  return analog.metrics
    .filter((metric) => !/слаб|ниже|дороже|риск|тяжел|медлен|требует/i.test(`${metric[1]} ${metric[2]}`))
    .slice(0, 3)
    .map((metric) => `${metric[0]}: ${metric[1]}`);
}

function analogCons(analog) {
  return analog.metrics
    .filter((metric) => /слаб|ниже|дороже|риск|тяжел|медлен|требует|зависит/i.test(`${metric[1]} ${metric[2]}`))
    .slice(0, 3)
    .map((metric) => `${metric[0]}: ${metric[2]}`);
}

function renderAnalogComparisonRow(analog) {
  const pros = analogPros(analog);
  const cons = analogCons(analog);
  return `
    <tr>
      <td><strong>${analog.name}</strong><span>${analog.family}</span></td>
      <td>${(pros.length ? pros : [analog.availability]).join("<br>")}</td>
      <td>${(cons.length ? cons : [analog.verdict]).join("<br>")}</td>
      <td>${analog.verdict}</td>
    </tr>
  `;
}

function renderAnalogDetail(analog) {
  return `
    <div class="analog-card">
      <div class="analog-head">
        <div>
          <span>${analog.family}</span>
          <strong>${analog.name}</strong>
        </div>
        <b>${analog.score}%</b>
      </div>
      <div class="analog-metrics">
        ${analog.metrics
          .map(
            (metric) => `
              <div>
                <span>${metric[0]}</span>
                <strong>${metric[1]}</strong>
                <p>${metric[2]}</p>
              </div>
            `
          )
          .join("")}
      </div>
      <p class="analog-verdict">${analog.verdict}</p>
    </div>
  `;
}

function renderTests(product) {
  const fit = aiFitBreakdown(product);
  const indicators = realisticIndicatorRows(product, fit).map((item) => localizedIndicatorRow(item, normalizedSettings().language));
  return `
    <section class="content-grid">
      <article class="panel large">
        <h2><span class="mark"></span>Прогноз физико-механических свойств</h2>
        <div class="chart-wrap">
          <div class="bar-chart">
            ${product.chart
              .map(
                (item) => `
                  <div class="chart-pair">
                    <div class="chart-bar standard" style="--std:${(item.std / item.max) * 100}%"></div>
                    <div class="chart-bar synth" style="--syn:${(item.syn / item.max) * 100}%"></div>
                  </div>
                `
              )
              .join("")}
          </div>
          <div class="chart-labels">${product.chart.map((item) => `<span>${item.label}</span>`).join("")}</div>
        </div>
        <div class="tag-list">
          <span class="tag">светлый: базовый рынок</span>
          <span class="tag green">cyan: синтезированный показатель</span>
        </div>
      </article>
      <article class="panel large">
        <div class="spec-grid">
          ${indicators
            .map(
              (spec) => `
                <div class="stat-card indicator-stat-card">
                  <span>Расчетный коридор // confidence ${spec.confidence}%</span>
                  <strong>${spec.name}<br>${spec.corridor}</strong>
                  <p>${spec.status}. Базовый ориентир: ${spec.standard}. Gate: ${spec.gate}.</p>
                </div>
              `
            )
            .join("")}
        </div>
      </article>
      <article class="panel large">
        <h2><span class="mark"></span>Стандарты ГОСТ / ISO</h2>
        <div class="applications">
          ${standardsFor(product)
            .map(
              (standard) => `
                <div class="application-card">
                  <strong>${standard.title}</strong>
                  <p>${standard.area}</p>
                  <p>${standard.note}</p>
                </div>
              `
            )
            .join("")}
        </div>
      </article>
      <article class="panel large risk-panel">
        <h2><span class="mark"></span>Анализ техногенных рисков</h2>
        <div class="risk-grid">
          <div>
            <div class="eyebrow">Технические риски</div>
            <p>${product.risks[0]}</p>
            <p>${product.risks[1]}</p>
          </div>
          <div>
            <div class="eyebrow">Экологические и производственные риски</div>
            <p>${product.risks[2]}</p>
            <p>Все показатели являются расчетной гипотезой прототипа и требуют лабораторной валидации.</p>
          </div>
        </div>
        <div class="note-box"><strong>Стратегия минимизации:</strong> входной контроль каждой партии сырья, малые лабораторные пробы, аспирация на участке помола, журнал влажности и времени схватывания.</div>
      </article>
    </section>
  `;
}

function selectedRegionOption() {
  const settings = normalizedSettings();
  const region = rdRegionOptions.find((item) => item.id === settings.region) ?? rdRegionOptions[0];
  return localizedRegionOption(region, settings.language);
}

function selectedLanguageOption() {
  const settings = normalizedSettings();
  return languageOptions.find((item) => item.id === settings.language) ?? languageOptions[0];
}

function settingsText() {
  return settingsCopy[normalizedSettings().language] ?? settingsCopy.ru;
}

function appText() {
  return appUiCopy[normalizedSettings().language] || appUiCopy.en || appUiCopy.ru;
}

function localizedSectorTitle(id) {
  return appText().sectors?.[id] || sectors.find((sector) => sector.id === id)?.title || id;
}

function localizedZoneText(id) {
  const zone = zones.find((item) => item.id === id);
  const localized = appText().zones?.[id];
  return {
    title: localized?.[0] || zone?.title || id,
    sub: localized?.[1] || zone?.sub || ""
  };
}

function localizedCompatibilityNote(compatibility) {
  const languageId = normalizedSettings().language;
  if (languageId === "ru") return compatibility.note;
  return appText().compatibility?.[compatibility.status] || compatibility.note;
}

function localizedConstraintOption(group, option) {
  const localized = appText().constraints?.[group]?.[option.id];
  return {
    label: localized?.[0] || option.label,
    hint: localized?.[1] || option.hint
  };
}

function localizedConstraintGroupLabel(group, fallback) {
  return appText().constraints?.[group]?.label || fallback;
}

function localizedMethod(method) {
  const localized = appText().methods?.[method.id];
  if (typeof localized === "string") return { ...method, title: localized };
  return {
    ...method,
    title: localized?.title || method.title,
    copy: localized?.copy || method.copy,
    tags: localized?.tags || method.tags
  };
}

function interpolate(template, values) {
  return String(template || "").replace(/\{(\w+)\}/g, (_, key) => values[key] ?? "");
}

function localizedRegionOption(region, languageId = normalizedSettings().language) {
  const copy = regionLocaleCopy[languageId] || regionLocaleCopy.ru;
  return {
    ...region,
    label: copy.labels?.[region.id] || region.label,
    group: copy.groups?.[region.group] || region.group
  };
}

function renderRegionPicker(settings, copy) {
  const groups = [...new Set(rdRegionOptions.map((region) => region.group))];
  const selected = localizedRegionOption(rdRegionOptions.find((item) => item.id === settings.region) ?? rdRegionOptions[0], settings.language);
  const open = state.settingsPicker === "region";
  const groupedOptions = groups
    .map((group) => {
      const groupLabel = localizedRegionOption({ id: "", label: "", group }, settings.language).group;
      const options = rdRegionOptions
        .filter((region) => region.group === group)
        .map(
          (region) => {
            const localized = localizedRegionOption(region, settings.language);
            return `
            <button class="settings-option ${settings.region === region.id ? "is-active" : ""}" type="button" data-action="choose-settings-region" data-id="${region.id}">
              <span>${escapeHtml(localized.label)}</span>
              <small>${escapeHtml(localized.group)}</small>
            </button>
          `;
          }
        )
        .join("");
      return `
        <div class="settings-option-group">
          <div>${escapeHtml(groupLabel)}</div>
          ${options}
        </div>
      `;
    })
    .join("");

  return `
    <div class="settings-picker ${open ? "is-open" : ""}">
      <button class="settings-picker-trigger" type="button" data-action="toggle-settings-picker" data-picker="region" aria-expanded="${open}">
        <span>${escapeHtml(selected.group)}</span>
        <strong>${escapeHtml(selected.label)}</strong>
        <b>${icon.chevron}</b>
      </button>
      ${open ? `<div class="settings-options" role="listbox" aria-label="${escapeHtml(copy.chooseRegion)}">${groupedOptions}</div>` : ""}
    </div>
  `;
}

function renderRegionOptions(selectedId) {
  const groups = [...new Set(rdRegionOptions.map((region) => region.group))];
  const languageId = normalizedSettings().language;
  return groups
    .map((group) => {
      const groupLabel = localizedRegionOption({ id: "", label: "", group }, languageId).group;
      const options = rdRegionOptions
        .filter((region) => region.group === group)
        .map((region) => {
          const localized = localizedRegionOption(region, languageId);
          return `<option value="${region.id}" ${selectedId === region.id ? "selected" : ""}>${localized.label}</option>`;
        })
        .join("");
      return `<optgroup label="${groupLabel}">${options}</optgroup>`;
    })
    .join("");
}

function normalizeRegionId(id) {
  const legacyUzbekistanRegions = new Set(["tashkent", "samarkand", "navoi", "bukhara", "andijan", "ferghana", "kashkadarya"]);
  if (legacyUzbekistanRegions.has(id)) return "uzbekistan";
  return id;
}

function normalizedSettings() {
  const rawTemperature = Number(state.settings?.temperature);
  const regionId = normalizeRegionId(state.settings?.region);
  const theme = ["dark", "light"].includes(state.settings?.theme) ? state.settings.theme : defaultSettings.theme;
  return {
    tokens: clamp(Number(state.settings?.tokens) || defaultSettings.tokens, 8000, 64000),
    region: rdRegionOptions.some((item) => item.id === regionId) ? regionId : defaultSettings.region,
    language: languageOptions.some((item) => item.id === state.settings?.language) ? state.settings.language : defaultSettings.language,
    theme,
    temperature: clamp(Number.isFinite(rawTemperature) ? rawTemperature : defaultSettings.temperature, 0, 1),
    grounding: Boolean(state.settings?.grounding)
  };
}

function renderSettingsModal() {
  const settings = normalizedSettings();
  state.settings = settings;
  const copy = settingsText();
  const selectedLanguage = selectedLanguageOption();
  const languageButtons = languageOptions
    .map(
      (language) => `
        <button class="language-chip ${settings.language === language.id ? "is-active" : ""}" type="button" data-action="choose-settings-language" data-id="${language.id}">
          <span>${language.short}</span>
          <small>${language.label}</small>
        </button>
      `
    )
    .join("");
  const themeButtons = ["dark", "light"]
    .map((theme) => {
      const label = theme === "dark" ? copy.dark : copy.light;
      return `
        <button class="theme-chip ${settings.theme === theme ? "is-active" : ""}" type="button" data-action="choose-settings-theme" data-id="${theme}">
          ${theme === "dark" ? icon.theme : icon.swirl}
          <span>${escapeHtml(label)}</span>
        </button>
      `;
    })
    .join("");
  const locale = selectedLanguage.locale || "ru-RU";

  return `
    <div class="settings-backdrop" data-action="close-settings"></div>
    <section class="settings-modal" role="dialog" aria-modal="true" aria-label="${escapeHtml(copy.dialog)}">
      <header class="settings-header">
        <div>
          <h2>${escapeHtml(copy.dialog)}</h2>
          <p>${escapeHtml(copy.subtitle)}</p>
        </div>
        <button class="settings-close" data-action="close-settings" aria-label="Закрыть">${icon.close}</button>
      </header>

      <div class="settings-body">
        <label class="settings-field settings-field--wide" for="settingsTokens">
          <span>${escapeHtml(copy.tokens)}</span>
          <input id="settingsTokens" type="range" min="8000" max="64000" step="4000" value="${settings.tokens}">
          <div class="settings-range-row">
            <small>${escapeHtml(copy.fast)}</small>
            <b id="settingsTokensValue">${settings.tokens.toLocaleString(locale)} tokens</b>
            <small>${escapeHtml(copy.deep)}</small>
          </div>
        </label>

        <div class="settings-field">
          <span>${escapeHtml(copy.region)}</span>
          ${renderRegionPicker(settings, copy)}
        </div>

        <label class="settings-field" for="settingsTemperature">
          <span>${escapeHtml(copy.temperature)}</span>
          <input id="settingsTemperature" type="text" inputmode="decimal" value="${settings.temperature.toFixed(1)}">
        </label>

        <div class="settings-field settings-field--wide">
          <span>${escapeHtml(copy.language)}</span>
          <div class="language-grid" role="radiogroup" aria-label="Язык интерфейса">
            ${languageButtons}
          </div>
        </div>

        <div class="settings-field settings-field--wide">
          <span>${escapeHtml(copy.appearance)}</span>
          <div class="theme-grid" role="radiogroup" aria-label="${escapeHtml(copy.appearance)}">
            ${themeButtons}
          </div>
        </div>

        <div class="settings-switch-row">
          <div>
            <strong>${escapeHtml(copy.grounding)}</strong>
            <small>${escapeHtml(copy.groundingDesc)}</small>
          </div>
          <label class="settings-switch" for="settingsGrounding" aria-label="Google grounding">
            <input id="settingsGrounding" type="checkbox" ${settings.grounding ? "checked" : ""}>
            <span></span>
          </label>
        </div>

        <div class="settings-note">
          * ${escapeHtml(copy.note)}
        </div>
      </div>

      <footer class="settings-footer">
        <button class="primary-btn settings-apply" data-action="apply-settings">${escapeHtml(copy.apply)}</button>
      </footer>
    </section>
  `;
}

function persistSettingsFromControls() {
  const tokens = Number(document.querySelector("#settingsTokens")?.value);
  const temperature = Number(document.querySelector("#settingsTemperature")?.value);
  const settings = normalizedSettings();
  const grounding = Boolean(document.querySelector("#settingsGrounding")?.checked);

  state.settings = {
    tokens: clamp(tokens || defaultSettings.tokens, 8000, 64000),
    temperature: clamp(Number.isFinite(temperature) ? temperature : defaultSettings.temperature, 0, 1),
    region: settings.region,
    language: settings.language,
    theme: settings.theme,
    grounding
  };
  writeJson("stroygen:settings", state.settings);
}

function formatUtilityDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleString(selectedLanguageOption().locale || "ru-RU", {
    day: "2-digit",
    month: "2-digit",
    year: "2-digit",
    hour: "2-digit",
    minute: "2-digit"
  });
}

function openStoredProduct(id) {
  const product = products.find((item) => item.id === id);
  if (!product) return;
  state.activeProductId = product.id;
  state.activeTab = "overview";
  state.screen = "detail";
  state.drawer = false;
  state.settingsOpen = false;
  state.historyOpen = false;
  state.favoritesOpen = false;
  state.exportModal = null;
  setHomeRoute(false);
  render();
}

function renderHistoryModal() {
  const records = state.history
    .map((record) => ({ record, product: products.find((item) => item.id === record.productId) }))
    .filter((item) => item.product || item.record.title);
  const empty = `
    <div class="utility-empty">
      <strong>История пока пустая</strong>
      <p>После запуска R&D-Core здесь появятся последние инженерные варианты и отчеты.</p>
    </div>
  `;

  return `
    <div class="settings-backdrop utility-backdrop" data-action="close-history"></div>
    <section class="utility-modal" role="dialog" aria-modal="true" aria-label="История R&D">
      <header class="settings-header utility-header">
        <div>
          <h2>История R&D</h2>
          <p>Последние инженерные расчеты и выбранные материалы</p>
        </div>
        <button class="settings-close" data-action="close-history" aria-label="Закрыть">${icon.close}</button>
      </header>

      <div class="utility-body">
        ${records.length ? records.map(({ record, product }) => renderHistoryItem(record, product)).join("") : empty}
      </div>

      <footer class="utility-footer">
        <button class="ghost-btn compact" data-action="clear-history" ${records.length ? "" : "disabled"}>Очистить историю</button>
        <button class="primary-btn settings-apply" data-action="close-history">Закрыть</button>
      </footer>
    </section>
  `;
}

function renderHistoryItem(record, product) {
  const view = product ? localizedProduct(product, normalizedSettings().language) : null;
  const title = view?.title || record.title || "Инженерный отчет";
  const code = product?.code || "R&D";
  const input = String(record.input || "Без исходного описания").trim();
  return `
    <article class="utility-item">
      <button class="utility-item-main" data-action="open-history-record" data-id="${record.id}">
        <span>${formatUtilityDate(record.id)}</span>
        <strong>${escapeHtml(title)} (${escapeHtml(code)})</strong>
        <p>${escapeHtml(input.length > 120 ? `${input.slice(0, 120)}...` : input)}</p>
        <small>${escapeHtml(record.sector || "Сектор")} / ${escapeHtml(record.zone || "Зона")} / ${escapeHtml(record.method || "Метод")}</small>
      </button>
      <button class="utility-remove" data-action="remove-history-record" data-id="${record.id}" aria-label="Удалить запись">${icon.close}</button>
    </article>
  `;
}

function renderFavoritesModal() {
  const favoriteProducts = state.favorites.map((id) => products.find((product) => product.id === id)).filter(Boolean);
  const empty = `
    <div class="utility-empty">
      <strong>Избранных материалов пока нет</strong>
      <p>Откройте инженерный отчет и нажмите сердечко, чтобы сохранить материал для сравнения.</p>
    </div>
  `;

  return `
    <div class="settings-backdrop utility-backdrop" data-action="close-favorites"></div>
    <section class="utility-modal" role="dialog" aria-modal="true" aria-label="Избранные материалы">
      <header class="settings-header utility-header">
        <div>
          <h2>Избранное</h2>
          <p>Материалы, которые пользователь сохранил для анализа</p>
        </div>
        <button class="settings-close" data-action="close-favorites" aria-label="Закрыть">${icon.close}</button>
      </header>

      <div class="utility-body">
        ${favoriteProducts.length ? favoriteProducts.map(renderFavoriteItem).join("") : empty}
      </div>

      <footer class="utility-footer">
        <button class="ghost-btn compact" data-action="clear-favorites" ${favoriteProducts.length ? "" : "disabled"}>Очистить избранное</button>
        <button class="primary-btn settings-apply" data-action="close-favorites">Закрыть</button>
      </footer>
    </section>
  `;
}

const exportReportSections = [
  ["summary", "Обзор"],
  ["recipe", "Состав"],
  ["equipment", "Оборудование"],
  ["lab", "Лаборатория"],
  ["standards", "ГОСТ / ISO"],
  ["comparison", "Сравнение"],
  ["source", "Markdown"]
];

function exportReportProduct(report = state.exportModal) {
  if (!report?.productId) return null;
  return products.find((item) => item.id === report.productId) ?? null;
}

function renderExportModal() {
  const report = state.exportModal;
  const product = exportReportProduct(report);
  const view = product ? localizedProduct(product, normalizedSettings().language) : null;
  const section = report.section || "summary";
  return `
    <div class="settings-backdrop utility-backdrop" data-action="close-export-modal"></div>
    <section class="utility-modal export-modal" role="dialog" aria-modal="true" aria-label="Экспорт отчета">
      <header class="settings-header utility-header">
        <div>
          <h2>Интерактивный отчет</h2>
          <p>${product ? `${escapeHtml(view.title)} // ${escapeHtml(product.code)}` : escapeHtml(report.fileName || "building-gen-ai-report.md")}</p>
        </div>
        <button class="settings-close" data-action="close-export-modal" aria-label="Закрыть">${icon.close}</button>
      </header>

      <div class="utility-body export-body">
        ${report.error ? `<div class="note-box"><strong>Ошибка:</strong> ${escapeHtml(report.error)}</div>` : ""}
        ${product ? renderInteractiveExportReport(product, report, section) : renderExportSourcePanel(report)}
      </div>

      <footer class="utility-footer">
        <button class="ghost-btn compact" data-action="close-export-modal">Закрыть</button>
        <button class="primary-btn settings-apply" data-action="copy-export-report">${report.copied ? "Скопировано" : "Копировать"}</button>
      </footer>
    </section>
  `;
}

function renderInteractiveExportReport(product, report, activeSection) {
  const score = productScore(product);
  const fit = aiFitBreakdown(product);
  const view = localizedProduct(product, normalizedSettings().language);
  return `
    <div class="export-report-shell">
      <section class="export-report-cover">
        <div class="export-cover-copy">
          <span class="export-report-status">Engineer synthesis report // interactive</span>
          <h3>${escapeHtml(view.title)} <span>(${escapeHtml(product.code)})</span></h3>
          <p>${escapeHtml(view.summary)}</p>
        </div>
        <div class="export-cover-kpis">
          <div><span>AI-fit</span><strong>${score}%</strong></div>
          <div><span>TRL</span><strong>${trl(product)}</strong></div>
          <div><span>Окупаемость</span><strong>${payback(product)}</strong></div>
          <div><span>Рынок</span><strong>${escapeHtml(selectedRegionOption().label)}</strong></div>
        </div>
      </section>

      <nav class="export-report-tabs" aria-label="Разделы интерактивного отчета">
        ${exportReportSections
          .map(
            ([id, title]) => `
              <button class="${activeSection === id ? "is-active" : ""}" data-action="set-export-section" data-id="${id}">
                ${title}
              </button>
            `
          )
          .join("")}
      </nav>

      <section class="export-report-content">
        ${renderExportReportSection(product, report, activeSection, fit)}
      </section>
    </div>
  `;
}

function renderExportReportSection(product, report, activeSection, fit) {
  switch (activeSection) {
    case "recipe":
      return renderExportRecipeSection(product);
    case "equipment":
      return renderExportEquipmentSection(product);
    case "lab":
      return renderExportLabSection(product);
    case "standards":
      return renderExportStandardsSection(product);
    case "comparison":
      return renderExportComparisonSection(product);
    case "source":
      return renderExportSourcePanel(report);
    default:
      return renderExportSummarySection(product, fit);
  }
}

function renderExportSummarySection(product, fit) {
  const reasoning = buildReasoning(product);
  const language = normalizedSettings().language;
  const view = localizedProduct(product, language);
  const indicators = realisticIndicatorRows(product, fit).slice(0, 4).map((item) => localizedIndicatorRow(item, language));
  const rawRegions = rawMaterialRegions(product);
  const applications = localizedApplications(product, language);
  const photos = localizedPhotoLabels(language);
  return `
    <div class="export-report-grid">
      <article class="export-card export-card-wide">
        <h4>Краткий инженерный вывод</h4>
        <p>${escapeHtml(view.uniqueness)}</p>
        <div class="export-insight-grid">
          <div><span>Цель синтеза</span><strong>${escapeHtml(reasoning.goal)}</strong></div>
          <div><span>Локальный базис</span><strong>${escapeHtml(reasoning.localBasis)}</strong></div>
        </div>
      </article>
      <article class="export-card">
        <h4>AI-fit reasoning</h4>
        <div class="export-fit-line"><span>Материалы</span><b>${Math.round(fit.materialFit * 100)}%</b></div>
        <div class="export-fit-line"><span>Сырье</span><b>${fit.availability.toFixed(1)}/10</b></div>
        <div class="export-fit-line"><span>R&D зрелость</span><b>${fit.maturity.toFixed(1)}/10</b></div>
        <div class="export-fit-line"><span>Доверие</span><b>${fit.confidence}%</b></div>
        <div class="export-fit-line"><span>Потолок AI-fit</span><b>${fit.scoreCap}%</b></div>
        <p>Core вывел требования из текста и условий, а не из ручных слайдеров: прочность ${fit.weights.strength}/10, влажность ${fit.weights.moisture}/10, бюджет ${fit.weights.budget}/10. Оценка ограничена доказательностью: ${escapeHtml(fit.validationStage)}.</p>
      </article>
      <article class="export-card export-card-wide">
        <h4>Региональная карта исходного сырья</h4>
        <div class="export-spec-grid">
          ${rawRegions
            .map(
              (item) => `
                <div class="export-spec-card">
                  <span>${escapeHtml(item.region)}</span>
                  <strong>${escapeHtml(item.material)}</strong>
                  <p>${escapeHtml(item.source)}. Ориентир: ${escapeHtml(item.price)}; доступность: ${escapeHtml(item.stock)}.</p>
                </div>
              `
            )
            .join("")}
        </div>
      </article>
      <article class="export-card export-card-wide">
        <h4>Реалистичные показатели до протоколов</h4>
        <div class="export-spec-grid">
          ${indicators
            .map(
              (item) => `
                <div class="export-spec-card">
                  <span>${escapeHtml(item.name)}</span>
                  <strong>${escapeHtml(item.corridor)}</strong>
                  <p>${escapeHtml(item.status)}. Gate: ${escapeHtml(item.gate)}.</p>
                </div>
              `
            )
            .join("")}
        </div>
      </article>
      <article class="export-card">
        <h4>Применение</h4>
        ${applications
          .map((item) => `<div class="export-mini-row"><strong>${escapeHtml(item.title)}</strong><p>${escapeHtml(item.text)}</p></div>`)
          .join("")}
      </article>
      <article class="export-card export-card-wide">
        <h4>Визуальные кадры материала</h4>
        <div class="photo-grid export-photo-grid">
          ${renderGeneratedPhoto(product, "sample", photos.sample)}
          ${renderGeneratedPhoto(product, "macro", photos.macro)}
          ${renderGeneratedPhoto(product, "process", photos.process)}
        </div>
      </article>
    </div>
  `;
}

function renderExportRecipeSection(product) {
  const fit = aiFitBreakdown(product);
  const language = normalizedSettings().language;
  const indicators = realisticIndicatorRows(product, fit).map((item) => localizedIndicatorRow(item, language));
  const recipe = localizedRecipeRows(product, language);
  return `
    <div class="export-report-grid">
      <article class="export-card export-card-wide">
        <h4>Рецептура и технические показатели</h4>
        <div class="export-recipe-list">
          ${recipe
            .map(
              (item) => `
                <div class="export-recipe-row">
                  <div>
                    <strong>${escapeHtml(item.name)}</strong>
                    <span>${escapeHtml(item.role)}</span>
                  </div>
                  <b>${item.pct}%</b>
                  <i style="--pct:${Math.min(100, Number(item.pct) || 0)}%"></i>
                </div>
              `
            )
            .join("")}
        </div>
      </article>
      <article class="export-card export-card-wide">
        <h4>Прогноз свойств</h4>
        <div class="export-spec-grid">
          ${indicators
            .map(
              (spec) => `
                <div class="export-spec-card">
                  <span>${escapeHtml(spec.name)}</span>
                  <strong>${escapeHtml(spec.corridor)}</strong>
                  <p>Ориентир рынка: ${escapeHtml(spec.standard)}. ${escapeHtml(spec.status)}. ${escapeHtml(spec.impact)}</p>
                </div>
              `
            )
            .join("")}
        </div>
      </article>
    </div>
  `;
}

function renderExportEquipmentSection(product) {
  const ids = uniqueEquipmentIds(product);
  const productionIds = ids.filter((id) => productionEquipmentIds.has(id));
  const labIds = ids.filter((id) => laboratoryEquipmentIds.has(id));
  const productionCapex = capexSummary(productionIds);
  const labCapex = capexSummary(labIds);
  const fullCapex = capexSummary(ids);
  return `
    <div class="export-report-grid">
      <article class="export-card export-card-wide">
        <h4>Карта оборудования и CAPEX</h4>
        <div class="export-insight-grid">
          <div><span>Производственная линия</span><strong>${formatUsdRange(productionCapex.low, productionCapex.high)}</strong></div>
          <div><span>Лаборатория контроля</span><strong>${formatUsdRange(labCapex.low, labCapex.high)}</strong></div>
          <div><span>Пилот + контроль</span><strong>${formatUsdRange(fullCapex.low, fullCapex.high)}</strong></div>
        </div>
      </article>
      ${ids
        .map((id) => {
          const item = equipmentProfile(id);
          return `
            <article class="export-card equipment-export-card">
              <span>${escapeHtml(item.type)}</span>
              <h4>${escapeHtml(item.name)}</h4>
              <p>${escapeHtml(item.role)}</p>
              <div class="export-fit-line"><span>Параметр</span><b>${escapeHtml(item.spec)}</b></div>
              <div class="export-fit-line"><span>Цена</span><b>${formatUsdRange(item.priceLow, item.priceHigh)}</b></div>
              <small>${escapeHtml(item.channel)} // ${escapeHtml(item.note)}</small>
            </article>
          `;
        })
        .join("")}
    </div>
  `;
}

function renderExportLabSection(product) {
  const labIds = uniqueEquipmentIds(product).filter((id) => laboratoryEquipmentIds.has(id));
  return `
    <div class="export-report-grid">
      <article class="export-card export-card-wide">
        <h4>R&D программа</h4>
        <div class="export-timeline">
          ${product.research
            .map(
              (row, index) => `
                <div>
                  <b>${index + 1}</b>
                  <strong>${escapeHtml(row.phase)} // ${escapeHtml(row.aim)}</strong>
                  <p>${escapeHtml(row.method)}. Ожидаемый вывод: ${escapeHtml(row.expected)}.</p>
                </div>
              `
            )
            .join("")}
        </div>
      </article>
      <article class="export-card">
        <h4>Лабораторное оборудование</h4>
        ${labIds.length
          ? labIds.map((id) => `<div class="export-mini-row"><strong>${escapeHtml(equipmentProfile(id).name)}</strong><p>${escapeHtml(equipmentProfile(id).spec)}</p></div>`).join("")
          : `<p>Для первичной проверки можно использовать внешнюю аккредитованную лабораторию.</p>`}
      </article>
      <article class="export-card">
        <h4>Контроль рисков</h4>
        ${product.risks.map((item) => `<div class="export-mini-row"><strong>Риск</strong><p>${escapeHtml(item)}</p></div>`).join("")}
      </article>
    </div>
  `;
}

function renderExportStandardsSection(product) {
  return `
    <div class="export-report-grid">
      <article class="export-card export-card-wide">
        <h4>Нормативная проверка</h4>
        <p>Ниже указаны стандарты, которые нужно проверить для выбранного материала и зоны применения. Это не подтверждение соответствия, а инженерная карта проверки.</p>
      </article>
      ${standardsFor(product)
        .map(
          (standard) => `
            <article class="export-card">
              <span>Standard check</span>
              <h4>${escapeHtml(standard.title)}</h4>
              <p>${escapeHtml(standard.area)}</p>
              <small>${escapeHtml(standard.note)}</small>
            </article>
          `
        )
        .join("")}
      <article class="export-card export-card-wide warning-card">
        <h4>Обязательное предупреждение</h4>
        <p>Окончательное соответствие подтверждается только лабораторными испытаниями, протоколами, проверкой актуальной редакции стандарта и процедурой сертификации в стране применения.</p>
      </article>
    </div>
  `;
}

function renderExportComparisonSection(product) {
  const analogs = comparisonFor(product);
  return `
    <div class="export-report-grid">
      <article class="export-card export-card-wide">
        <h4>Сравнение с похожими материалами</h4>
        <div class="pros-cons-grid export-pros-cons">
          <div>
            <b>Плюсы ${escapeHtml(product.code)}</b>
            ${productPros(product).map((item) => `<p>+ ${escapeHtml(item)}</p>`).join("")}
          </div>
          <div>
            <b>Минусы / что проверить</b>
            ${productCons(product).map((item) => `<p>- ${escapeHtml(item)}</p>`).join("")}
          </div>
        </div>
      </article>
      ${analogs
        .map(
          (analog) => `
            <article class="export-card">
              <span>${escapeHtml(analog.family)}</span>
              <h4>${escapeHtml(analog.name)}</h4>
              <div class="export-fit-line"><span>Benchmark</span><b>${analog.score}%</b></div>
              <p>${escapeHtml(analog.verdict)}</p>
            </article>
          `
        )
        .join("")}
    </div>
  `;
}

function renderExportSourcePanel(report) {
  return `
    <div class="export-source-panel">
      <div class="export-actions-row">
        <button class="primary-btn" data-action="copy-export-report">${report.copied ? "Скопировано" : "Копировать отчет"}</button>
        <button class="ghost-btn compact" data-action="open-export-report">Открыть текстом</button>
        <button class="ghost-btn compact" data-action="download-export-report">Скачать .md</button>
      </div>
      <textarea class="export-preview" readonly spellcheck="false">${escapeHtml(report.text || "")}</textarea>
      <div class="field-hint">Во встроенном браузере скачивание файлов может быть недоступно. В этом случае используйте “Копировать отчет” или “Открыть текстом”.</div>
    </div>
  `;
}

function renderFavoriteItem(product) {
  const fit = productScore(product);
  const language = normalizedSettings().language;
  const view = localizedProduct(product, language);
  const zonesText = (product.zones || []).map((zoneId) => localizedZoneTitleForLanguage(zoneId, language)).join(" / ");
  return `
    <article class="utility-item">
      <button class="utility-item-main" data-action="open-favorite-record" data-id="${product.id}">
        <span>AI-fit ${fit}%</span>
        <strong>${escapeHtml(view.title)} (${escapeHtml(product.code)})</strong>
        <p>${escapeHtml(view.summary)}</p>
        <small>${escapeHtml(zonesText || selectedZoneTitle())}</small>
      </button>
      <button class="utility-remove" data-action="remove-favorite-record" data-id="${product.id}" aria-label="Убрать из избранного">${icon.close}</button>
    </article>
  `;
}

const assistantUiCopy = {
  ru: {
    eyebrow: "AI reasoning core",
    title: "AI ассистент",
    placeholder: "Спросите про рецептуру, температуру, оборудование...",
    send: "Ответить",
    you: "Вы",
    core: "Core",
    questions: [
      "Какая температура безопасна?",
      "Какое оборудование нужно?",
      "Какие риски у рецептуры?",
      "Какие ГОСТ/ISO проверить?",
      "Как страна/рынок влияет на стандарты?",
      "Почему такой AI-fit?",
      "Как сменить язык отчета?"
    ],
    recognized: (items) => `Я распознал сырье: ${items}.`,
    noMaterials: "Я пока не вижу точного сырья, но могу вести расчет от сектора и зоны.",
    route: (title, score, region, language) => `Текущий лучший маршрут: ${title}, AI-fit ${score}%. Рынок: ${region}; язык: ${language}.`,
    precision: "Чтобы расчет был точнее, ответьте: где будет работать материал, есть ли влажность/улица, что важнее - цена, прочность, огонь или акустика?",
    temperatureLead: (title) => `По температуре для ${title}:`,
    conclusion: "Вывод",
    equipmentLead: (code) => `Оборудование для ${code}:`,
    role: "Роль",
    recipeLead: (code) => `Базовая рецептура ${code}:`,
    recognizedInput: (items) => `Распознано из ввода: ${items || "пока нет точного совпадения сырья"}.`,
    standardsLead: (code) => `Стандарты для проверки ${code}:`,
    marketLead: (code, region, group) => `Рынок и сырье для ${code}. Фокус: ${region} (${group}).`,
    priceHint: "цена/ориентир",
    stock: "доступность",
    fitAvailability: (value, language) => `Доступность в AI-fit: ${value}/10. Язык вывода/отчета: ${language}.`,
    languageLead: (label, short) => `Текущий язык проекта: ${label} (${short}).`,
    marketBinding: (label, group) => `Страна/рынок проекта: ${label} (${group}).`,
    languageNote: "Выбор языка сразу применяется к ассистенту, ИИ-Технологу, новым ответам и будущим отчетам. Инженерная база материалов остается единой, чтобы не потерять технические данные.",
    risksLead: (code) => `Главные риски ${code}:`,
    penalties: (penalty, thermalPenalty) => `AI-fit штрафы: общий риск -${penalty}, температурный риск -${thermalPenalty}.`,
    fitLead: (code, score) => `AI-fit ${code}: ${score}%.`,
    confidence: (confidence, label, cap) => `Доверие расчета: ${confidence}% (${label}); потолок без протоколов: ${cap}%.`,
    materialFit: (value, items) => `Материальное совпадение: ${value}%; совпавшие материалы: ${items || "нет прямого совпадения"}.`,
    fitDetails: (zone, method, availability, maturity) => `Зона: ${zone}; метод: ${method}; рынок: ${availability}/10; зрелость R&D: ${maturity}/10.`,
    yes: "подходит",
    adapt: "нужна адаптация",
    alternative: "альтернативный",
    clarification:
      "Я бы уточнил у пользователя:\n1. Где будет работать материал: сухое помещение, влажная зона или улица?\n2. Что важнее: минимальная цена, прочность, огнестойкость, акустика или экологичность?\n3. Масштаб: лабораторный образец, пилотная партия или производство?\n4. Какие реальные материалы доступны локально и какая влажность сырья?\n5. Нужна ли сертификация по ГОСТ/ISO сразу или пока только R&D-гипотеза?",
    fallback: (title, score, risk) =>
      `Я понял вопрос как общий по ${title}.\nКоротко: текущая идея имеет AI-fit ${score}%, главный риск - ${risk}\nМожете спросить конкретнее: "температура", "оборудование", "состав", "рынок", "ГОСТ/ISO", "риски" или "почему AI-fit".`
  },
  uz: {
    eyebrow: "AI muhandislik yadrosi",
    title: "AI yordamchi",
    placeholder: "Retseptura, harorat, uskuna yoki standartlar haqida so'rang...",
    send: "Javob berish",
    you: "Siz",
    core: "Core",
    questions: [
      "Qaysi harorat xavfsiz?",
      "Qanday uskuna kerak?",
      "Retseptura risklari qanday?",
      "Qaysi GOST/ISO tekshiriladi?",
      "Mamlakat/bozor standartlarga qanday ta'sir qiladi?",
      "Nega AI-fit shunday?",
      "Hisobot tilini qanday o'zgartirish mumkin?"
    ],
    recognized: (items) => `Men xom ashyoni aniqladim: ${items}.`,
    noMaterials: "Aniq xom ashyo hali ko'rinmadi, lekin sektor va qo'llanish zonasi bo'yicha hisoblash mumkin.",
    route: (title, score, region, language) => `Hozirgi eng yaxshi yo'nalish: ${title}, AI-fit ${score}%. Bozor: ${region}; til: ${language}.`,
    precision: "Hisob aniqroq bo'lishi uchun material qayerda ishlashini, namlik/tashqi muhit borligini va nima muhimligini yozing: narx, mustahkamlik, olovga chidamlilik yoki akustika.",
    temperatureLead: (title) => `${title} uchun harorat bo'yicha:`,
    conclusion: "Xulosa",
    equipmentLead: (code) => `${code} uchun uskuna:`,
    role: "Vazifasi",
    recipeLead: (code) => `${code} uchun bazaviy retseptura:`,
    recognizedInput: (items) => `Matndan aniqlangan: ${items || "aniq xom ashyo mosligi hali yo'q"}.`,
    standardsLead: (code) => `${code} uchun tekshiriladigan standartlar:`,
    marketLead: (code, region, group) => `${code} uchun bozor va xom ashyo. Fokus: ${region} (${group}).`,
    priceHint: "narx/mo'ljal",
    stock: "mavjudlik",
    fitAvailability: (value, language) => `AI-fit bo'yicha mavjudlik: ${value}/10. Chiqish/hisobot tili: ${language}.`,
    languageLead: (label, short) => `Loyiha tili: ${label} (${short}).`,
    marketBinding: (label, group) => `Loyiha mamlakati/bozori: ${label} (${group}).`,
    languageNote: "Til tanlovi darhol yordamchi, AI Texnolog, yangi javoblar va keyingi hisobotlarga qo'llanadi. Texnik ma'lumotlar yo'qolmasligi uchun materiallar bazasi yagona qoladi.",
    risksLead: (code) => `${code} bo'yicha asosiy risklar:`,
    penalties: (penalty, thermalPenalty) => `AI-fit jarimalari: umumiy risk -${penalty}, harorat riski -${thermalPenalty}.`,
    fitLead: (code, score) => `AI-fit ${code}: ${score}%.`,
    confidence: (confidence, label, cap) => `Hisob ishonchliligi: ${confidence}% (${label}); protokolsiz yuqori chegara: ${cap}%.`,
    materialFit: (value, items) => `Material mosligi: ${value}%; mos kelgan materiallar: ${items || "to'g'ridan-to'g'ri moslik yo'q"}.`,
    fitDetails: (zone, method, availability, maturity) => `Zona: ${zone}; metod: ${method}; bozor: ${availability}/10; R&D yetukligi: ${maturity}/10.`,
    yes: "mos",
    adapt: "moslashtirish kerak",
    alternative: "muqobil",
    clarification:
      "Men foydalanuvchidan quyidagilarni aniqlashtirardim:\n1. Material qayerda ishlaydi: quruq xona, nam zona yoki tashqi muhit?\n2. Nima muhimroq: arzonlik, mustahkamlik, olovga chidamlilik, akustika yoki ekologiya?\n3. Miqyos: laboratoriya namunasi, pilot partiya yoki ishlab chiqarish?\n4. Mahalliy real xom ashyo va uning namligi qanday?\n5. Hozircha R&D gipotezami yoki darhol GOST/ISO sertifikatsiyasi kerakmi?",
    fallback: (title, score, risk) =>
      `Savolni ${title} bo'yicha umumiy savol sifatida tushundim.\nQisqacha: joriy g'oyaning AI-fit ko'rsatkichi ${score}%, asosiy risk - ${risk}\nAniqroq so'rashingiz mumkin: "harorat", "uskuna", "tarkib", "bozor", "GOST/ISO", "risklar" yoki "nega AI-fit".`
  },
  en: {
    eyebrow: "AI reasoning core",
    title: "AI assistant",
    placeholder: "Ask about recipe, temperature, equipment, standards...",
    send: "Answer",
    you: "You",
    core: "Core",
    questions: [
      "What temperature is safe?",
      "What equipment is required?",
      "What are the recipe risks?",
      "Which GOST/ISO standards should be checked?",
      "How does the country/market affect standards?",
      "Why this AI-fit?",
      "How do I change the report language?"
    ],
    recognized: (items) => `I recognized the raw materials: ${items}.`,
    noMaterials: "I do not see exact raw materials yet, but I can reason from the sector and application zone.",
    route: (title, score, region, language) => `Current best route: ${title}, AI-fit ${score}%. Market: ${region}; language: ${language}.`,
    precision: "For a more accurate calculation, specify where the material will work, whether moisture/outdoor exposure is present, and what matters most: cost, strength, fire resistance, or acoustics.",
    temperatureLead: (title) => `Temperature logic for ${title}:`,
    conclusion: "Conclusion",
    equipmentLead: (code) => `Equipment for ${code}:`,
    role: "Role",
    recipeLead: (code) => `Base recipe for ${code}:`,
    recognizedInput: (items) => `Recognized from input: ${items || "no exact raw-material match yet"}.`,
    standardsLead: (code) => `Standards to check for ${code}:`,
    marketLead: (code, region, group) => `Market and raw materials for ${code}. Focus: ${region} (${group}).`,
    priceHint: "price/reference",
    stock: "availability",
    fitAvailability: (value, language) => `AI-fit availability: ${value}/10. Output/report language: ${language}.`,
    languageLead: (label, short) => `Current project language: ${label} (${short}).`,
    marketBinding: (label, group) => `Project country/market: ${label} (${group}).`,
    languageNote: "Language selection is applied immediately to the assistant, AI Technologist, new answers, and future reports. The engineering material database remains unified so technical data is not lost.",
    risksLead: (code) => `Main risks for ${code}:`,
    penalties: (penalty, thermalPenalty) => `AI-fit penalties: general risk -${penalty}, thermal risk -${thermalPenalty}.`,
    fitLead: (code, score) => `AI-fit ${code}: ${score}%.`,
    confidence: (confidence, label, cap) => `Calculation confidence: ${confidence}% (${label}); cap without lab protocols: ${cap}%.`,
    materialFit: (value, items) => `Material match: ${value}%; matched materials: ${items || "no direct match"}.`,
    fitDetails: (zone, method, availability, maturity) => `Zone: ${zone}; method: ${method}; market: ${availability}/10; R&D maturity: ${maturity}/10.`,
    yes: "fits",
    adapt: "needs adaptation",
    alternative: "alternative",
    clarification:
      "I would clarify with the user:\n1. Where will the material work: dry room, wet zone, or outdoor exposure?\n2. What matters most: lowest cost, strength, fire resistance, acoustics, or ecology?\n3. Scale: lab sample, pilot batch, or production?\n4. Which local raw materials are actually available and what is their moisture?\n5. Is immediate GOST/ISO certification required, or is this still an R&D hypothesis?",
    fallback: (title, score, risk) =>
      `I understood this as a general question about ${title}.\nShort answer: the current idea has AI-fit ${score}%; the main risk is ${risk}\nYou can ask more specifically: "temperature", "equipment", "recipe", "market", "GOST/ISO", "risks", or "why AI-fit".`
  },
  zh: {
    eyebrow: "AI 推理核心",
    title: "AI 助手",
    placeholder: "询问配方、温度、设备或标准...",
    send: "回答",
    you: "您",
    core: "Core",
    questions: [
      "什么温度是安全的？",
      "需要哪些设备？",
      "配方有哪些风险？",
      "需要检查哪些 GOST/ISO 标准？",
      "国家/市场如何影响标准？",
      "为什么是这个 AI-fit？",
      "如何更改报告语言？"
    ],
    recognized: (items) => `我识别到原料：${items}。`,
    noMaterials: "我还没有看到明确原料，但可以根据行业和应用区域进行工程判断。",
    route: (title, score, region, language) => `当前最佳路线：${title}，AI-fit ${score}%。市场：${region}；语言：${language}。`,
    precision: "为了提高计算准确性，请说明材料使用位置、是否有潮湿/户外条件，以及最重要的是成本、强度、防火还是声学。",
    temperatureLead: (title) => `${title} 的温度逻辑：`,
    conclusion: "结论",
    equipmentLead: (code) => `${code} 所需设备：`,
    role: "作用",
    recipeLead: (code) => `${code} 基础配方：`,
    recognizedInput: (items) => `从输入中识别：${items || "尚未找到明确原料匹配"}。`,
    standardsLead: (code) => `${code} 需要检查的标准：`,
    marketLead: (code, region, group) => `${code} 的市场与原料。重点：${region}（${group}）。`,
    priceHint: "价格/参考",
    stock: "可获得性",
    fitAvailability: (value, language) => `AI-fit 可获得性：${value}/10。输出/报告语言：${language}。`,
    languageLead: (label, short) => `当前项目语言：${label}（${short}）。`,
    marketBinding: (label, group) => `项目国家/市场：${label}（${group}）。`,
    languageNote: "语言选择会立即应用到助手、AI 工艺工程师、新回答和后续报告。材料工程数据库保持统一，以避免丢失技术数据。",
    risksLead: (code) => `${code} 的主要风险：`,
    penalties: (penalty, thermalPenalty) => `AI-fit 扣分：一般风险 -${penalty}，温度风险 -${thermalPenalty}。`,
    fitLead: (code, score) => `AI-fit ${code}: ${score}%。`,
    confidence: (confidence, label, cap) => `计算置信度：${confidence}%（${label}）；无实验报告时上限：${cap}%。`,
    materialFit: (value, items) => `材料匹配：${value}%；匹配材料：${items || "没有直接匹配"}。`,
    fitDetails: (zone, method, availability, maturity) => `区域：${zone}；方法：${method}；市场：${availability}/10；R&D 成熟度：${maturity}/10。`,
    yes: "适合",
    adapt: "需要适配",
    alternative: "替代方案",
    clarification:
      "我会向用户确认：\n1. 材料使用在干燥室内、潮湿区域还是户外？\n2. 最重要的是低成本、强度、防火、声学还是环保？\n3. 阶段是实验样品、试生产批次还是量产？\n4. 当地实际可用原料有哪些，含水率是多少？\n5. 现在需要 GOST/ISO 认证，还是先做 R&D 假设？",
    fallback: (title, score, risk) =>
      `我把问题理解为关于 ${title} 的一般工程问题。\n简要结论：当前方案 AI-fit 为 ${score}%，主要风险是 ${risk}\n您可以更具体地询问：“温度”、“设备”、“配方”、“市场”、“GOST/ISO”、“风险”或“为什么 AI-fit”。`
  }
};

assistantUiCopy.tr = {
  ...assistantUiCopy.en,
  title: "AI asistan",
  placeholder: "Reçete, sıcaklık, ekipman veya standartları sorun...",
  send: "Yanıtla",
  you: "Siz",
  questions: [
    "Hangi sıcaklık güvenli?",
    "Hangi ekipman gerekir?",
    "Reçete riskleri nelerdir?",
    "Hangi GOST/ISO standartları kontrol edilmeli?",
    "Ülke/pazar standartları nasıl etkiler?",
    "Bu AI-fit neden böyle?",
    "Rapor dili nasıl değiştirilir?"
  ],
  route: (title, score, region, language) => `Mevcut en iyi rota: ${title}, AI-fit ${score}%. Pazar: ${region}; dil: ${language}.`,
  languageLead: (label, short) => `Mevcut proje dili: ${label} (${short}).`,
  marketBinding: (label, group) => `Proje ülkesi/pazarı: ${label} (${group}).`
};

assistantUiCopy.ar = {
  ...assistantUiCopy.en,
  title: "مساعد AI",
  placeholder: "اسأل عن التركيبة أو الحرارة أو المعدات أو المعايير...",
  send: "إجابة",
  you: "أنت",
  questions: [
    "ما درجة الحرارة الآمنة؟",
    "ما المعدات المطلوبة؟",
    "ما مخاطر التركيبة؟",
    "ما معايير GOST/ISO التي يجب فحصها؟",
    "كيف يؤثر البلد/السوق على المعايير؟",
    "لماذا هذه درجة AI-fit؟",
    "كيف أغير لغة التقرير؟"
  ],
  route: (title, score, region, language) => `أفضل مسار حالي: ${title}، AI-fit ${score}%. السوق: ${region}; اللغة: ${language}.`,
  languageLead: (label, short) => `لغة المشروع الحالية: ${label} (${short}).`,
  marketBinding: (label, group) => `بلد/سوق المشروع: ${label} (${group}).`
};

function assistantText() {
  return assistantUiCopy[normalizedSettings().language] || assistantUiCopy.ru;
}

function renderDrawer() {
  const product = state.screen === "detail" ? activeProduct() : rankedProducts()[0].product;
  const materials = recognizedMaterials();
  const fit = aiFitBreakdown(product);
  const messages = assistantConversation(product, materials, fit);
  const copy = assistantText();
  return `
    <div class="drawer-backdrop" data-action="close-drawer"></div>
    <aside class="ai-drawer" role="dialog" aria-label="R&D Core">
      <header>
        <div>
          <div class="eyebrow accent">${escapeHtml(copy.eyebrow)}</div>
          <h3>${escapeHtml(copy.title)}</h3>
        </div>
        <button class="icon-btn" data-action="close-drawer" title="Закрыть">${icon.close}</button>
      </header>
      <div class="assistant-chat" aria-live="polite">
        ${messages.map(renderAssistantMessage).join("")}
      </div>
      <div class="assistant-questions">
        ${assistantQuestions(product)
          .map((question, index) => `<button class="assistant-chip" data-action="ask-assistant" data-id="${index}">${question}</button>`)
          .join("")}
      </div>
      <div class="assistant-compose">
        <input id="assistantInput" class="assistant-input" type="text" placeholder="${escapeHtml(copy.placeholder)}" autocomplete="off">
        <button class="ghost-btn compact" data-action="send-assistant">${escapeHtml(copy.send)}</button>
      </div>
    </aside>
  `;
}

function assistantConversation(product, materials, fit) {
  const region = selectedRegionOption();
  const language = selectedLanguageOption();
  const copy = assistantText();
  const view = localizedProduct(product, language.id);
  if (state.assistantMessages.length) return state.assistantMessages;
  return [
    {
      role: "assistant",
      text:
        `${materials.length ? copy.recognized(materials.map((item) => item.name).join(", ")) : copy.noMaterials}\n` +
        `${copy.route(view.title, fit.score, region.label, language.short)}\n` +
        copy.precision
    }
  ];
}

function renderAssistantMessage(message) {
  const copy = assistantText();
  return `
    <div class="assistant-message ${message.role}">
      <span>${message.role === "user" ? escapeHtml(copy.you) : escapeHtml(copy.core)}</span>
      <p>${escapeHtml(message.text).replaceAll("\n", "<br>")}</p>
    </div>
  `;
}

function assistantQuestions(product = activeProduct()) {
  return assistantText().questions;
}

function submitAssistantQuestion(rawQuestion) {
  const question = String(rawQuestion || "").trim();
  if (!question) return;
  state.assistantMessages.push({ role: "user", text: question });
  state.assistantMessages.push({ role: "assistant", text: buildAssistantAnswer(question) });
  state.drawer = true;
  render();
}

function questionMatches(text, pattern) {
  return pattern.test(text);
}

function buildAssistantAnswer(question) {
  const product = state.screen === "detail" ? activeProduct() : rankedProducts()[0].product;
  const q = question.toLowerCase();
  const materials = recognizedMaterials();
  const fit = aiFitBreakdown(product);
  const thermal = thermalProfile(product);
  const region = selectedRegionOption();
  const language = selectedLanguageOption();
  const copy = assistantText();
  const view = localizedProduct(product, language.id);

  if (questionMatches(q, /темпера|суш|нагрев|тепл|градус|harorat|qurit|issiqlik|temp|dry|heat|thermal|temperature|温度|干燥|加热|热/)) {
    return (
      `${copy.temperatureLead(view.title)}\n` +
      thermal.cards.map((item) => `${item.label}: ${item.value}. ${item.note}`).join("\n") +
      `\n${copy.conclusion}: ${thermal.alertTitle}. ${thermal.alert}`
    );
  }

  if (questionMatches(q, /оборуд|станок|линия|смес|форма|пресс|мельниц|uskuna|liniya|aralashtir|qolip|press|tegirmon|equipment|machine|line|mixer|mixing|mold|mill|设备|生产线|搅拌|模具|压机|研磨/)) {
    return (
      `${copy.equipmentLead(product.code)}\n` +
      product.equipment
        .map((id) => equipmentCatalog[id])
        .filter(Boolean)
        .map((item) => `${item.name}: ${item.spec}. ${copy.role}: ${item.role}`)
        .join("\n")
    );
  }

  if (questionMatches(q, /рецеп|состав|материал|процент|сырь|retsept|tarkib|material|foiz|xom ashyo|recipe|composition|percent|raw material|materials|配方|组成|材料|原料|百分/)) {
    return (
      `${copy.recipeLead(product.code)}\n` +
      localizedRecipeRows(product, language.id).map((item) => `${item.name}: ${item.pct}%. ${item.role}`).join("\n") +
      `\n${copy.recognizedInput(materials.length ? materials.map((item) => item.name).join(", ") : "")}`
    );
  }

  if (questionMatches(q, /гост|iso|стандарт|сертифик|standart|sertifikat|standard|certificate|certification|标准|认证/)) {
    return (
      `${copy.standardsLead(product.code)}\n` +
      standardsFor(product)
        .slice(0, 5)
        .map((item) => `${item.title}: ${item.area}. ${item.note}`)
        .join("\n")
    );
  }

  if (questionMatches(q, /рын|цен|узбек|uzs|стоим|бюдж|bozor|narx|qiymat|budjet|o.zbek|market|price|cost|budget|uzbek|市场|价格|成本|预算|乌兹别克/)) {
    return (
      `${copy.marketLead(product.code, region.label, region.group)}\n` +
      rawMaterialRegions(product).map((item) => `${item.region}: ${item.name}; ${item.source}; ${copy.priceHint}: ${item.price}; ${copy.stock}: ${item.stock}.`).join("\n") +
      `\n${copy.fitAvailability(fit.availability.toFixed(1), language.label)}`
    );
  }

  if (questionMatches(q, /язык|language|til|locale|перевод|tarjima|translate|translation|语言|翻译/)) {
    return (
      `${copy.languageLead(language.label, language.short)}\n` +
      `${copy.marketBinding(region.label, region.group)}\n` +
      copy.languageNote
    );
  }

  if (questionMatches(q, /риск|опас|ошиб|проблем|ляп|почему нельзя|xavf|muammo|xato|risk|danger|problem|error|issue|风险|问题|错误/)) {
    return (
      `${copy.risksLead(product.code)}\n` +
      product.risks.map((risk, index) => `${index + 1}. ${risk}`).join("\n") +
      `\n${copy.penalties(Math.max(0, fit.penalty).toFixed(1), fit.thermalPenalty || 0)}`
    );
  }

  if (questionMatches(q, /fit|подход|почему|лучший|оцен|mos|nega|bahola|eng yaxshi|why|best|score|evaluate|rating|适配|为什么|评分|评估/)) {
    return (
      `${copy.fitLead(product.code, fit.score)}\n` +
      `${copy.confidence(fit.confidence, fit.confidenceLabel, fit.scoreCap)}\n` +
      `${copy.materialFit(Math.round(fit.materialFit * 100), fit.matchedMaterials.length ? fit.matchedMaterials.join(", ") : "")}\n` +
      copy.fitDetails(
        fit.zoneMatch ? copy.yes : copy.adapt,
        fit.methodMatch ? copy.yes : copy.alternative,
        fit.availability.toFixed(1),
        fit.maturity.toFixed(1)
      )
    );
  }

  if (questionMatches(q, /уточн|спрос|вопрос|заказчик|что нужно|aniql|savol|mijoz|nima kerak|clarify|question|customer|what is needed|澄清|问题|需要什么/)) {
    return copy.clarification;
  }

  return copy.fallback(view.title, fit.score, product.risks[0]);
}

function renderFooter() {
  return `
    <footer class="footer-line">
      <span>Building Gen AI platform // molecular engineering core v3.0</span>
      <span>Certification: lab-validation required</span>
      <span>Generated: ${new Date().toLocaleString("ru-RU")}</span>
    </footer>
  `;
}

function buildReasoning(product) {
  const language = normalizedSettings().language;
  const view = localizedProduct(product, language);
  const methodProfile = localizedMethodProfile(state.method, language);
  const materials = recognizedMaterials();
  const weights = requirementWeights();
  const materialText = materials.length ? materials.map((item) => item.name).join(", ") : "неполный ввод сырья";
  const goal = `Получить ${product.code} для зоны "${selectedZoneTitle()}" через "${selectedMethodTitle()}" с балансом прочности, себестоимости и технологической повторяемости.`;
  const localBasis = `${materialText}; метод: ${methodProfile.thesis}`;
  const steps = [
    {
      title: "1. Материальная совместимость",
      text: `${materialText} сопоставлены с матрицей продукта. Core ищет не только совпадения, но и риски: вода, пыль, усадка, комкование.`
    },
    {
      title: "2. Конструктивная зона",
      text: `Для "${selectedZoneTitle()}" Core сам вывел скрытые веса: прочность ${weights.strength}/10, влажность ${weights.moisture}/10, экологичность ${weights.eco}/10, стоимость ${weights.budget}/10.`
    },
    {
      title: "3. Метод синтеза",
      text: `${methodProfile.thesis} Цепочка: ${methodProfile.process.join(" -> ")}.`
    },
    {
      title: "4. Механизм продукта",
      text: `${view.basis} Это превращено в рецепт, контрольные точки и план испытаний.`
    },
    {
      title: "5. Проверка гипотезы",
      text: `${methodProfile.validation} Минимальная программа: ${product.research.map((item) => item.phase).join(" -> ")}. До сертификации данные считаются предварительными.`
    }
  ];
  return { goal, localBasis, steps };
}

function payback(product) {
  if (product.id === "barg-panel") return "8-12 мес.";
  if (product.id === "geo-road") return "10-16 мес.";
  if (product.id === "trp-system") return "6-10 мес.";
  return "12-18 мес.";
}

function trl(product) {
  if (product.id === "barg-panel") return "TRL 4-5";
  if (product.id === "trp-system") return "TRL 5";
  return "TRL 3-4";
}

function chemistryLine(product) {
  const lines = {
    "barg-panel":
      "CaSO4·0.5H2O + 1.5H2O -> CaSO4·2H2O; базальт химически инертен, но создает механические связи interlocking; глина регулирует воду и реологию.",
    "sma-pellet":
      "Al-Si clay + basalt fines + Ca/Mg buffer -> stable mineral shell; biochar pores hold water and salts through capillary sorption.",
    "trp-system":
      "Ca(OH)2 + CO2 -> CaCO3; polymer film improves adhesion; clay platelet network creates yield stress and thixotropic recovery.",
    "geo-road":
      "Aluminosilicate + alkaline activator -> N-A-S-H / C-A-S-H gel; basalt aggregate forms a rigid skeleton and crack deflection paths.",
    "bio-board":
      "Wood particle + mineral binder + silicate/borate -> protected bio-core; gypsum dehydration adds fire resistance during heating."
  };
  return lines[product.id] ?? lines["barg-panel"];
}

function compatibilityInsight(product) {
  return {
    "barg-panel":
      "Базальтовая мука служит центром кристаллизации для гипса и одновременно снижает долю открытых пор. Глина удерживает воду около полугидрата, но ее избыток может замедлить схватывание.",
    "sma-pellet":
      "Глина удерживает воду и ионы, базальт повышает минеральную устойчивость, а био-уголь формирует резервуар влаги. Главный конфликт - биостабильность и прочность мокрой гранулы.",
    "trp-system":
      "Полимер улучшает адгезию, глина создает тиксотропию, а минеральные наполнители снижают усадку. Необходимо удержать баланс между пластичностью и ранней прочностью.",
    "geo-road":
      "Активатор запускает образование геля, но требует стабильного соотношения Si/Al и контроля pH. Базальтовый отсев помогает уменьшить усадку и повысить модуль.",
    "bio-board":
      "Древесина может ингибировать гипс, поэтому нужна минерализация поверхности. При правильной обработке сохраняется теплоизоляция и растет огнестойкость."
  }[product.id];
}

function microCopy(product) {
  return {
    "barg-panel":
      "Иглообразные кристаллы дигидрата сульфата кальция обволакивают угловатые частицы алюмосиликатов (базальт). Отсутствие химической связи компенсируется шероховатостью и interlocking.",
    "sma-pellet":
      "Пористые био-частицы удерживают воду, глинистые пакеты формируют сорбционный слой, базальтовые включения повышают минеральный модуль гранулы.",
    "trp-system":
      "Пластинчатая глина образует обратимую сеть. При сдвиге сеть разрушается и паста течет, после нанесения быстро восстанавливается.",
    "geo-road":
      "Геополимерный гель заполняет межзерновое пространство, а базальтовые зерна создают жесткий скелет и отклоняют микротрещины.",
    "bio-board":
      "Минеральная оболочка вокруг древесной частицы снижает доступ кислорода и воды, сохраняя внутреннюю пористость."
  }[product.id];
}

function atomicInsight(product) {
  return {
    "barg-panel":
      "Кристаллы дигидрата гипса растут вокруг шероховатых частиц базальта. На границе фаз ожидается механическое сцепление, а не сильная химическая связь.",
    "sma-pellet":
      "Сорбционные центры глины удерживают воду в межпакетных зонах, а базальт добавляет Ca/Mg/Fe микроэлементы без быстрой растворимости.",
    "trp-system":
      "Полимерная пленка формирует мостики адгезии между минеральными частицами и основанием; глина регулирует предел текучести.",
    "geo-road":
      "N-A-S-H и C-A-S-H гели связывают зерна, но качество зависит от растворимого кремнезема и щелочного модуля.",
    "bio-board":
      "Минеральные соли на поверхности древесины блокируют часть сахаров, которые обычно мешают твердению вяжущего."
  }[product.id];
}

function simulationInsight(product) {
  return {
    "barg-panel":
      "Условная FEM-модель показывает, что при равномерном распределении базальта путь разрушения становится более извилистым, а изгибная прочность может вырасти на 25-45%.",
    "sma-pellet":
      "Модель влагообмена показывает удержание влаги в грануле после 3 циклов сушки, но прочность резко падает при избытке органики выше 30%.",
    "trp-system":
      "Реологическая модель предполагает оптимум глины 4-6%: ниже паста сползает, выше теряется прочность и удобство нанесения.",
    "geo-road":
      "Симуляция поровой структуры показывает снижение капиллярной проницаемости при повышении доли геля, но риск высолов растет при избытке активатора.",
    "bio-board":
      "Модель теплопереноса показывает выигрыш за счет пористости древесной фракции, но огневая стойкость полностью зависит от качества минерализации."
  }[product.id];
}

function hypothesis(product) {
  return {
    "barg-panel":
      "Чистый гипс имеет низкую прочность при изгибе и высокую хрупкость. Базальтовая мука и фибра должны повысить трещиностойкость, а глина - стабилизировать воду, но избыток глины замедлит схватывание.",
    "sma-pellet":
      "Гранула будет работоспособна, если минеральная оболочка берет на себя прочность, а био-компонент остается пористым резервуаром, а не источником гниения.",
    "trp-system":
      "Тиксотропия достигается только в узком коридоре: достаточно глины для предела текучести и достаточно полимера для адгезии без чрезмерной цены.",
    "geo-road":
      "Прочность геополимера определяется активностью алюмосиликата и режимом твердения. Базальт полезен как скелет, но не компенсирует слабый активатор.",
    "bio-board":
      "Био-плита станет промышленной только после доказанной минерализации древесины: иначе будут проблемы с огнем, влажностью и схватыванием."
  }[product.id];
}

function businessPotential(product) {
  return {
    "barg-panel":
      "Высокий. Рынок перегородок и огнезащитных облицовок потребляет большие объемы, а сырьевая база может быть локальной. Конкуренция идет с кирпичом, ГКЛ и гипсоблоком.",
    "sma-pellet":
      "Средний с хорошим ростом в проектах озеленения и рекультивации. Нужна полевая демонстрация, потому что продукт новый для рынка.",
    "trp-system":
      "Высокий в ремонте и отделке, если удастся удержать цену полимерной части. Быстрый путь к малым фасовкам и B2B-объектам.",
    "geo-road":
      "Высокий для инфраструктуры, но с длинным циклом согласований. Лучше начинать с промышленных площадок и стабилизации грунтов.",
    "bio-board":
      "Средний. Сильная экологическая история, но обязательна огневая сертификация и контроль влажности."
  }[product.id];
}

function costLines(product) {
  const byProduct = {
    "barg-panel": [
      { name: "сырье", pct: 38, value: "низко" },
      { name: "энергия", pct: 22, value: "помол/сушка" },
      { name: "труд", pct: 18, value: "средне" },
      { name: "логистика", pct: 16, value: "масса" }
    ],
    "sma-pellet": [
      { name: "сырье", pct: 30, value: "низко" },
      { name: "сушка", pct: 34, value: "ключ" },
      { name: "грануляция", pct: 20, value: "средне" },
      { name: "упаковка", pct: 12, value: "средне" }
    ],
    "trp-system": [
      { name: "полимер", pct: 46, value: "высоко" },
      { name: "минералы", pct: 18, value: "низко" },
      { name: "упаковка", pct: 18, value: "важно" },
      { name: "качество", pct: 12, value: "lab" }
    ],
    "geo-road": [
      { name: "активатор", pct: 42, value: "высоко" },
      { name: "отходы", pct: 12, value: "низко" },
      { name: "логистика", pct: 26, value: "участок" },
      { name: "контроль", pct: 18, value: "обяз." }
    ],
    "bio-board": [
      { name: "биосырье", pct: 16, value: "низко" },
      { name: "вяжущее", pct: 32, value: "средне" },
      { name: "сушка", pct: 24, value: "ключ" },
      { name: "сертификация", pct: 18, value: "огонь" }
    ]
  };
  return byProduct[product.id] ?? byProduct["barg-panel"];
}

function physicsCopy(product) {
  return {
    "barg-panel":
      "Растворение полугидрата -> образование пересыщенного раствора -> нуклеация на частицах базальта -> рост кристаллов дигидрата -> срастание в монолит.",
    "sma-pellet":
      "Влажная грануляция -> образование минеральной оболочки -> капиллярное удержание воды -> механическая стабилизация при сушке.",
    "trp-system":
      "Диспергирование полимера и глины -> формирование тиксотропной сетки -> разрушение сети при сдвиге -> восстановление после нанесения.",
    "geo-road":
      "Растворение алюмосиликатов в щелочной среде -> поликонденсация геля -> заполнение пор -> рост модуля и водостойкости.",
    "bio-board":
      "Минерализация древесины -> фиксация частиц в минеральной матрице -> сохранение пористости -> повышение огнезащиты поверхности."
  }[product.id];
}

function processEssence(product) {
  return {
    "barg-panel":
      "Литьевая технология с виброуплотнением. Ключ успеха - гомогенное распределение тяжелого базальта в легком гипсе до начала схватывания.",
    "sma-pellet":
      "Гранула должна получить прочную оболочку без полного закрытия пор. Поэтому важны влажность, скорость сушки и доля связующего.",
    "trp-system":
      "Паста должна быть мягкой при нанесении и жесткой в покое. Это достигается тиксотропной структурой глины и полимерной пленкой.",
    "geo-road":
      "Нельзя смешивать как обычный бетон. Здесь главный параметр - химический модуль активатора и режим влажного твердения.",
    "bio-board":
      "Древесная частица должна быть защищена минеральной пленкой, иначе органика нарушит твердение и огневую стойкость."
  }[product.id];
}

function startProcessing(methodId) {
  state.method = methodEngineeringProfiles[methodId] ? methodId : "conventional";
  state.productVariantLimit = INITIAL_PRODUCT_VARIANT_LIMIT;
  state.screen = "processing";
  render();
  clearTimeout(processingTimer);
  processingTimer = setTimeout(() => {
    const best = rankedProducts()[0].product;
    state.activeProductId = best.id;
    addHistory(best);
    state.screen = "products";
    render();
  }, 1900);
}

function addHistory(product) {
  const view = localizedProduct(product, normalizedSettings().language);
  const record = {
    id: Date.now(),
    productId: product.id,
    title: view.title,
    input: state.input,
    sector: selectedSectorTitle(),
    zone: selectedZoneTitle(),
    method: selectedMethodTitle()
  };
  state.history = [record, ...state.history].slice(0, 6);
  writeJson("stroygen:history", state.history);
}

function toggleFavorite(id = activeProduct().id) {
  if (state.favorites.includes(id)) {
    state.favorites = state.favorites.filter((item) => item !== id);
  } else {
    state.favorites = [...state.favorites, id];
  }
  writeJson("stroygen:favorites", state.favorites);
}

function reportFileName(product) {
  return `${product.code.toLowerCase()}-rd-report.md`.replace(/[^a-z0-9а-яё._-]+/gi, "-").replace(/-+/g, "-");
}

function exportReport() {
  try {
    const product = activeProduct();
    state.exportModal = {
      productId: product.id,
      fileName: reportFileName(product),
      text: buildReport(product),
      section: "summary",
      copied: false,
      error: null
    };
  } catch (error) {
    state.exportModal = {
      productId: null,
      fileName: "building-gen-ai-report.md",
      text: "",
      section: "source",
      copied: false,
      error: error.message || "Не удалось сформировать отчет."
    };
  }
  state.drawer = false;
  state.settingsOpen = false;
  state.historyOpen = false;
  state.favoritesOpen = false;
  render();
}

function downloadPreparedReport() {
  if (!state.exportModal?.text) return;
  const blob = new Blob([state.exportModal.text], { type: "text/markdown;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = state.exportModal.fileName || "building-gen-ai-report.md";
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1200);
}

function openPreparedReport() {
  if (!state.exportModal?.text) return;
  const blob = new Blob([state.exportModal.text], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const opened = window.open(url, "_blank", "noopener,noreferrer");
  if (!opened) {
    state.exportModal.error = "Браузер заблокировал открытие новой вкладки. Скопируйте отчет вручную из поля ниже.";
    render();
  }
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}

function copyPreparedReport() {
  if (!state.exportModal?.text) return;
  copyTechnologistText(state.exportModal.text);
  state.exportModal.copied = true;
  render();
}

function buildReport(product) {
  const reasoning = buildReasoning(product);
  const fit = aiFitBreakdown(product);
  const settingsLanguage = normalizedSettings().language;
  const view = localizedProduct(product, settingsLanguage);
  const indicators = realisticIndicatorRows(product, fit).map((item) => localizedIndicatorRow(item, settingsLanguage));
  const recipe = localizedRecipeRows(product, settingsLanguage);
  const region = selectedRegionOption();
  const language = selectedLanguageOption();
  return `# ${view.title} (${product.code})

## Контекст
- Сектор: ${selectedSectorTitle()}
- Зона: ${selectedZoneTitle()}
- Метод: ${selectedMethodTitle()}
- Страна / рынок: ${region.label} (${region.group})
- Язык отчета: ${language.label}
- Grounding рынка: ${normalizedSettings().grounding ? "включен" : "выключен"}
- Среда: ${selectedConstraintLabel("environment")}
- Приоритет: ${selectedConstraintLabel("priority")}
- Стадия: ${selectedConstraintLabel("scale")}
- Сырье/добавки: ${selectedConstraintLabel("production")}
- AI-fit: ${productScore(product)}%
- Доверие расчета: ${fit.confidence}% (${fit.confidenceLabel})
- Стадия доказательности: ${fit.validationStage}
- Потолок AI-fit без протоколов: ${fit.scoreCap}%
- Материальное совпадение: ${Math.round(fit.materialFit * 100)}%
- Доступность сырья: ${fit.availability.toFixed(1)}/10
- Зрелость R&D: ${fit.maturity.toFixed(1)}/10
- Ввод: ${state.input}

## Executive summary
${view.summary}

## Логика синтеза
${reasoning.steps.map((step) => `- ${step.title}: ${step.text}`).join("\n")}

## Состав
${recipe.map((item) => `- ${item.name}: ${item.pct}% - ${item.role}`).join("\n")}

## Региональная карта исходного сырья
${rawMaterialRegionMapText(product)}

## Оборудование
${uniqueEquipmentIds(product).map((id) => {
    const item = equipmentProfile(id);
    return `- ${item.name}: ${item.spec}; роль: ${item.role}; ориентир CAPEX: ${formatUsdRange(item.priceLow, item.priceHigh)}; где искать: ${item.channel}`;
  }).join("\n")}

## Лабораторные испытания
${labPlanFor(product).map((test) => `- ${test.group} / ${test.name}: ${test.method}; образцы: ${test.sample}; критерий: ${test.gate}`).join("\n")}

## Технические данные
${indicators.map((item) => `- ${item.name}: расчетный коридор ${item.corridor}; исходная гипотеза ${item.synth}; ориентир рынка: ${item.standard}; статус: ${item.status}; gate: ${item.gate}; влияние: ${item.impact}`).join("\n")}

## Стандарты ГОСТ/ISO
${standardsFor(product).map((item) => `- ${item.title}: ${item.area}. ${item.note}`).join("\n")}

## R&D программа
${product.research.map((item) => `- ${item.phase}: ${item.aim}; метод: ${item.method}; ожидаемо: ${item.expected}`).join("\n")}

## Риски
${product.risks.map((risk) => `- ${risk}`).join("\n")}

## Сравнение с аналогами
${comparisonFor(product).map((item) => `- ${item.name}: benchmark ${item.score}%. ${item.verdict}`).join("\n")}

Важно: данные являются предварительной инженерной гипотезой и требуют лабораторной проверки перед производством, сертификацией и закупкой оборудования.
`;
}

function showHistory() {
  state.historyOpen = true;
  state.favoritesOpen = false;
  state.drawer = false;
  state.settingsOpen = false;
  state.settingsPicker = null;
  state.exportModal = null;
  render();
}

function showFavorites() {
  state.favoritesOpen = true;
  state.historyOpen = false;
  state.drawer = false;
  state.settingsOpen = false;
  state.settingsPicker = null;
  state.exportModal = null;
  render();
}

function seededRandom(seedText) {
  let seed = 0;
  for (let i = 0; i < seedText.length; i += 1) seed = (seed * 31 + seedText.charCodeAt(i)) >>> 0;
  return () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

function drawProductPhotos() {
  document.querySelectorAll(".product-photo-canvas").forEach((canvas) => {
    const product = products.find((item) => item.id === canvas.dataset.productPhoto);
    if (!product) return;
    const kind = canvas.dataset.photoKind || "sample";
    drawProductPhoto(canvas, product, kind);
    upgradeProductCanvasWithCloudImage(canvas, product, kind);
  });
}

function formatImageRecipeItem(item) {
  if (!item || typeof item !== "object") return String(item || "");
  const pct = item.pct || item.pct === 0 ? ` ${item.pct}%` : "";
  const role = item.role ? ` (${item.role})` : "";
  return `${item.name || "component"}${pct}${role}`;
}

function formatImageSpecItem(item) {
  if (!item || typeof item !== "object") return String(item || "");
  const target = item.corridor ? `target corridor ${item.corridor}` : item.synth ? `target ${item.synth}` : "";
  const reference = item.standard ? `reference ${item.standard}` : "";
  return [item.name || "indicator", target, reference].filter(Boolean).join(": ");
}

function cloudProductImagePayload(product, kind) {
  const language = normalizedSettings().language;
  const view = localizedProduct(product, language);
  const fit = aiFitBreakdown(product);
  return {
    provider: "auto",
    kind,
    language,
    product: {
      id: product.id,
      code: product.code,
      title: view.title,
      basis: view.basis || view.summary || "",
      recipe: localizedRecipeRows(product, language).map(formatImageRecipeItem),
      specs: realisticIndicatorRows(product, fit).map((item) => formatImageSpecItem(localizedIndicatorRow(item, language))),
      technology: (product.technology || []).map((step) => step.name || step.text || String(step)),
      matchMaterials: product.matchMaterials || [],
      zones: product.zones || []
    }
  };
}

function cloudImageKey(product, kind) {
  return `${normalizedSettings().language}:${product.id}:${kind}:${state.photoSeed}`;
}

function shouldUseCloudImage(canvas, kind) {
  if (canvas.classList.contains("product-thumb-canvas")) return false;
  if (canvas.classList.contains("product-visual")) return false;
  const rect = canvas.getBoundingClientRect();
  const width = rect.width || canvas.clientWidth || 0;
  const height = rect.height || canvas.clientHeight || 0;
  return width >= 180 && height >= 120 && ["sample", "macro", "lab", "process"].includes(kind);
}

function drawImageUrlToCanvas(canvas, imageUrl) {
  const image = new Image();
  image.onload = () => {
    if (!canvas.isConnected) return;
    const rect = canvas.getBoundingClientRect();
    const isThumb = canvas.classList.contains("product-thumb-canvas");
    const width = Math.max(isThumb ? 96 : 320, Math.floor(rect.width || canvas.clientWidth || (isThumb ? 120 : 640)));
    const height = Math.max(isThumb ? 62 : 220, Math.floor(rect.height || canvas.clientHeight || (isThumb ? 62 : 420)));
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const sourceWidth = image.naturalWidth || image.width;
    const sourceHeight = image.naturalHeight || image.height;
    const scale = Math.max(width / sourceWidth, height / sourceHeight);
    const drawWidth = sourceWidth * scale;
    const drawHeight = sourceHeight * scale;
    const x = (width - drawWidth) / 2;
    const y = (height - drawHeight) / 2;
    ctx.clearRect(0, 0, width, height);
    ctx.drawImage(image, x, y, drawWidth, drawHeight);

    const vignette = ctx.createRadialGradient(width * 0.5, height * 0.48, height * 0.18, width * 0.5, height * 0.5, width * 0.75);
    vignette.addColorStop(0, "rgba(255,255,255,0)");
    vignette.addColorStop(1, "rgba(0,0,0,0.18)");
    ctx.fillStyle = vignette;
    ctx.fillRect(0, 0, width, height);
  };
  image.onerror = () => {
    console.warn("Unable to load AI generated product image");
  };
  image.src = imageUrl;
}

function upgradeProductCanvasWithCloudImage(canvas, product, kind) {
  if (!shouldUseCloudImage(canvas, kind)) return;
  const key = cloudImageKey(product, kind);
  if (Object.prototype.hasOwnProperty.call(state.cloudImageCache, key)) {
    if (state.cloudImageCache[key]) drawImageUrlToCanvas(canvas, state.cloudImageCache[key]);
    return;
  }
  if (state.cloudImagePending[key]) return;
  state.cloudImagePending[key] = true;

  fetch("/api/product-image", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(cloudProductImagePayload(product, kind))
  })
    .then((response) => response.json())
    .then((result) => {
      if (result.imageUrl) {
        state.cloudImageCache[key] = result.imageUrl;
        drawImageUrlToCanvas(canvas, result.imageUrl);
      } else if (result.cloudError) {
        state.cloudImageCache[key] = "";
        console.info("Building Gen AI image fallback:", result.cloudError);
      } else {
        state.cloudImageCache[key] = "";
      }
    })
    .catch((error) => {
      state.cloudImageCache[key] = "";
      console.info("Building Gen AI image unavailable:", error.message);
    })
    .finally(() => {
      delete state.cloudImagePending[key];
    });
}

function productPalette(product) {
  if (product.id.includes("basalt") || product.matchMaterials?.includes("basalt")) return ["#383d3d", "#0e1011", "#6f7776", "#c7cbc8"];
  if (product.id.includes("terrazzo") || product.id.includes("glass")) return ["#2d3030", "#090a0b", "#626b68", "#d7ded8"];
  if (product.id.includes("perlite")) return ["#d8ddd4", "#8ea29d", "#39494a", "#f0f3ee"];
  if (product.id.includes("facade") || product.id.includes("trp")) return ["#c4c5bf", "#7f8580", "#3f4442", "#e8e8df"];
  if (product.id.includes("ceramic")) return ["#b97844", "#6b4328", "#d6a46d", "#2a1b13"];
  if (product.id.includes("bio") || product.id.includes("sma")) return ["#8a5a35", "#4a3422", "#c48b54", "#1d1712"];
  if (product.id.includes("geo")) return ["#4b5552", "#1c2424", "#88928d", "#0d1111"];
  return ["#a8b0b3", "#586166", "#d9dddd", "#14171b"];
}

const visualProfileCopy = {
  ru: {
    pultrusionLabel: "композитный профиль",
    terrazzoLabel: "стекло-керамический терраццо",
    pelletLabel: "минеральные гранулы",
    pasteLabel: "тиксотропная паста",
    roadLabel: "дорожное вяжущее",
    fiberBoardLabel: "минерализованная плита",
    porousBlockLabel: "пористый блок",
    facadeBoardLabel: "фасадная фиброплита",
    plasterLabel: "известковая штукатурка",
    panelLabel: "гипсобетонная панель",
    pultrusion: ["ровинг", "смоляная ванна", "фильера", "протяжка", "отрезная пила", "склад"],
    terrazzo: ["стеклобой", "помол", "смеситель", "пресс", "шлифовка", "полировка"],
    pellet: ["дробление", "увлажнение", "гранулятор", "сушка", "фасовка"],
    paste: ["дозатор", "миксер", "деаэрация", "картридж", "адгезия"],
    road: ["помол", "активация", "смеситель", "укладка", "уплотнение"],
    fiberBoard: ["минерализация", "смешивание", "пресс", "сушка", "раскрой"],
    porousBlock: ["перлит", "вяжущее", "форма", "твердение", "контроль"],
    facadeBoard: ["цемент", "фибра", "листоформ", "пресс", "камера"],
    plaster: ["песок", "известь", "смешивание", "нанесение", "карбонизация"],
    panel: ["помол", "сухое смешивание", "литье", "виброуплотнение", "сушка"],
    raw: "сырье",
    product: "готовое изделие",
    process: "технологический процесс",
    granules: "гранулированный материал",
    plasterSample: "паста / штукатурная проба",
    roadLayer: "слой дорожной стабилизации",
    pultrusionTitle: "пултрузионный процесс",
    compositeProfile: "пултрузионный композитный профиль"
  },
  uz: {
    pultrusionLabel: "kompozit profil",
    terrazzoLabel: "shisha-keramika terrazzo",
    pelletLabel: "mineral granulalar",
    pasteLabel: "tiksotrop pasta",
    roadLabel: "yo'l bog'lovchisi",
    fiberBoardLabel: "minerallashgan plita",
    porousBlockLabel: "g'ovak blok",
    facadeBoardLabel: "fasad fibroplitasi",
    plasterLabel: "ohakli suvoq",
    panelLabel: "gipsbeton panel",
    pultrusion: ["roving", "smola vannasi", "filera", "tortish", "kesish arra", "ombor"],
    terrazzo: ["shisha siniqlari", "maydalash", "aralashtirgich", "press", "silliqlash", "polirovka"],
    pellet: ["maydalash", "namlash", "granulyator", "quritish", "qadoqlash"],
    paste: ["dozator", "mikser", "deaeratsiya", "kartrij", "adgeziya"],
    road: ["maydalash", "aktivatsiya", "mikser", "yotqizish", "zichlash"],
    fiberBoard: ["mineralizatsiya", "aralashtirish", "press", "quritish", "kesish"],
    porousBlock: ["perlit", "bog'lovchi", "qolip", "qotish", "nazorat"],
    facadeBoard: ["sement", "fibra", "list qolip", "press", "kamera"],
    plaster: ["qum", "ohak", "aralashtirish", "surtish", "karbonizatsiya"],
    panel: ["maydalash", "quruq aralash", "quyish", "vibro", "quritish"],
    raw: "xom ashyo",
    product: "tayyor mahsulot",
    process: "texnologik jarayon",
    granules: "granulali material",
    plasterSample: "pasta / suvoq namunasi",
    roadLayer: "yo'l stabilizatsiya qatlami",
    pultrusionTitle: "pultruziya jarayoni",
    compositeProfile: "pultruziya kompozit profili"
  },
  en: {
    pultrusionLabel: "composite profile",
    terrazzoLabel: "glass-ceramic terrazzo",
    pelletLabel: "mineral pellets",
    pasteLabel: "thixotropic paste",
    roadLabel: "road binder",
    fiberBoardLabel: "mineralized board",
    porousBlockLabel: "porous block",
    facadeBoardLabel: "fiber-cement facade board",
    plasterLabel: "lime plaster",
    panelLabel: "gypsum-concrete panel",
    pultrusion: ["roving", "resin bath", "die", "puller", "cut-off saw", "storage"],
    terrazzo: ["glass cullet", "grinding", "mixer", "press", "sanding", "polishing"],
    pellet: ["crushing", "wetting", "granulator", "drying", "packing"],
    paste: ["dosing", "mixer", "deaeration", "cartridge", "adhesion"],
    road: ["grinding", "activation", "mixer", "placing", "compaction"],
    fiberBoard: ["mineralization", "mixing", "press", "drying", "cutting"],
    porousBlock: ["perlite", "binder", "mold", "curing", "control"],
    facadeBoard: ["cement", "fiber", "sheet mold", "press", "chamber"],
    plaster: ["sand", "lime", "mixing", "application", "carbonation"],
    panel: ["grinding", "dry mixing", "casting", "vibration", "drying"],
    raw: "raw materials",
    product: "finished product",
    process: "production process",
    granules: "granulated material",
    plasterSample: "paste / plaster sample",
    roadLayer: "road stabilization layer",
    pultrusionTitle: "pultrusion process",
    compositeProfile: "pultruded composite profile"
  },
  zh: {
    pultrusionLabel: "复合型材",
    terrazzoLabel: "玻璃陶瓷水磨石",
    pelletLabel: "矿物颗粒",
    pasteLabel: "触变膏体",
    roadLabel: "道路胶结料",
    fiberBoardLabel: "矿化板材",
    porousBlockLabel: "多孔砌块",
    facadeBoardLabel: "纤维水泥外墙板",
    plasterLabel: "石灰砂浆",
    panelLabel: "石膏混凝土板",
    pultrusion: ["粗纱", "树脂槽", "模具", "牵引", "切割锯", "仓储"],
    terrazzo: ["玻璃碎料", "粉磨", "搅拌机", "压制", "打磨", "抛光"],
    pellet: ["破碎", "加湿", "造粒机", "干燥", "包装"],
    paste: ["计量", "搅拌", "脱气", "包装筒", "粘结"],
    road: ["粉磨", "激发", "搅拌", "铺筑", "压实"],
    fiberBoard: ["矿化", "混合", "压制", "干燥", "切割"],
    porousBlock: ["珍珠岩", "胶凝料", "模具", "养护", "控制"],
    facadeBoard: ["水泥", "纤维", "板模", "压制", "养护室"],
    plaster: ["砂", "石灰", "混合", "施工", "碳化"],
    panel: ["粉磨", "干混", "浇注", "振动", "干燥"],
    raw: "原料",
    product: "成品",
    process: "生产工艺",
    granules: "颗粒材料",
    plasterSample: "膏体 / 砂浆样品",
    roadLayer: "道路稳定层",
    pultrusionTitle: "拉挤工艺",
    compositeProfile: "拉挤复合型材"
  }
};

visualProfileCopy.ar = {
  pultrusionLabel: "بروفيل مركب",
  terrazzoLabel: "تيرازو زجاجي سيراميكي",
  pelletLabel: "حبيبات معدنية",
  pasteLabel: "معجون ثيكسوتروبي",
  roadLabel: "رابط طرق",
  fiberBoardLabel: "لوح ممعدن",
  porousBlockLabel: "بلوك مسامي",
  facadeBoardLabel: "لوح واجهة أسمنتي ليفي",
  plasterLabel: "لياسة جيرية",
  panelLabel: "لوح جبس-خرسانة",
  pultrusion: ["ألياف مستمرة", "حمام راتنج", "قالب سحب", "سحب", "منشار قطع", "تخزين"],
  terrazzo: ["كسر زجاج", "طحن", "خلاط", "كبس", "صنفرة", "تلميع"],
  pellet: ["تكسير", "ترطيب", "محبب", "تجفيف", "تعبئة"],
  paste: ["جرعات", "خلاط", "نزع هواء", "خرطوشة", "التصاق"],
  road: ["طحن", "تنشيط", "خلاط", "فرش", "دمك"],
  fiberBoard: ["تمعدن", "خلط", "كبس", "تجفيف", "تقطيع"],
  porousBlock: ["بيرلايت", "رابط", "قالب", "تصلب", "رقابة"],
  facadeBoard: ["أسمنت", "ألياف", "قالب لوحي", "كبس", "غرفة معالجة"],
  plaster: ["رمل", "جير", "خلط", "تطبيق", "كربنة"],
  panel: ["طحن", "خلط جاف", "صب", "اهتزاز", "تجفيف"],
  raw: "مواد خام",
  product: "منتج نهائي",
  process: "عملية إنتاج",
  granules: "مادة حبيبية",
  plasterSample: "عينة معجون / لياسة",
  roadLayer: "طبقة تثبيت طريق",
  pultrusionTitle: "عملية البولتروجن",
  compositeProfile: "بروفيل مركب مسحوب"
};

visualProfileCopy.tr = {
  pultrusionLabel: "kompozit profil",
  terrazzoLabel: "cam-seramik terrazzo",
  pelletLabel: "mineral pelet",
  pasteLabel: "tiksotrop macun",
  roadLabel: "yol bağlayıcısı",
  fiberBoardLabel: "mineralize levha",
  porousBlockLabel: "gözenekli blok",
  facadeBoardLabel: "lifli çimento cephe levhası",
  plasterLabel: "kireç sıvası",
  panelLabel: "alçı-beton panel",
  pultrusion: ["roving", "reçine banyosu", "kalıp", "çekici", "kesme testeresi", "depo"],
  terrazzo: ["cam kırığı", "öğütme", "mikser", "pres", "zımpara", "parlatma"],
  pellet: ["kırma", "nemlendirme", "granülatör", "kurutma", "paketleme"],
  paste: ["dozaj", "mikser", "hava alma", "kartuş", "aderans"],
  road: ["öğütme", "aktivasyon", "mikser", "serme", "sıkıştırma"],
  fiberBoard: ["mineralizasyon", "karıştırma", "pres", "kurutma", "kesim"],
  porousBlock: ["perlit", "bağlayıcı", "kalıp", "kür", "kontrol"],
  facadeBoard: ["çimento", "lif", "levha kalıbı", "pres", "kür odası"],
  plaster: ["kum", "kireç", "karıştırma", "uygulama", "karbonasyon"],
  panel: ["öğütme", "kuru karışım", "döküm", "vibrasyon", "kurutma"],
  raw: "hammadde",
  product: "bitmiş ürün",
  process: "üretim süreci",
  granules: "granül malzeme",
  plasterSample: "macun / sıva numunesi",
  roadLayer: "yol stabilizasyon tabakası",
  pultrusionTitle: "pultrüzyon süreci",
  compositeProfile: "pultrüzyon kompozit profili"
};

function visualCopy() {
  return visualProfileCopy[normalizedSettings().language] || visualProfileCopy.en;
}

function productVisualProfile(product) {
  const copy = visualCopy();
  if (product.id.includes("profile") || product.code.includes("PROFILE")) return { type: "pultrusion", label: copy.pultrusionLabel, process: copy.pultrusion };
  if (product.id.includes("terrazzo") || product.id.includes("glass-ceramic")) return { type: "terrazzo", label: copy.terrazzoLabel, process: copy.terrazzo };
  if (product.id === "sma-pellet") return { type: "pellet", label: copy.pelletLabel, process: copy.pellet };
  if (product.id === "trp-system") return { type: "paste", label: copy.pasteLabel, process: copy.paste };
  if (product.id === "geo-road") return { type: "road", label: copy.roadLabel, process: copy.road };
  if (product.id === "bio-board") return { type: "fiberBoard", label: copy.fiberBoardLabel, process: copy.fiberBoard };
  if (product.id === "perlite-geo-block") return { type: "porousBlock", label: copy.porousBlockLabel, process: copy.porousBlock };
  if (product.id === "basalt-fc-board") return { type: "facadeBoard", label: copy.facadeBoardLabel, process: copy.facadeBoard };
  if (product.id === "ceramic-lime-plaster") return { type: "plaster", label: copy.plasterLabel, process: copy.plaster };
  return { type: "panel", label: copy.panelLabel, process: copy.panel };
}

function roundedRect(ctx, x, y, width, height, radius = 8) {
  const r = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + width - r, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + r);
  ctx.lineTo(x + width, y + height - r);
  ctx.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
  ctx.lineTo(x + r, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function fillRoundedRect(ctx, x, y, width, height, radius, fillStyle) {
  roundedRect(ctx, x, y, width, height, radius);
  ctx.fillStyle = fillStyle;
  ctx.fill();
}

function strokeRoundedRect(ctx, x, y, width, height, radius, strokeStyle, lineWidth = 1) {
  roundedRect(ctx, x, y, width, height, radius);
  ctx.strokeStyle = strokeStyle;
  ctx.lineWidth = lineWidth;
  ctx.stroke();
}

function drawLabelTag(ctx, text, x, y, dark = "rgba(0,0,0,0.58)") {
  ctx.save();
  ctx.font = "900 10px Inter, Arial";
  const w = Math.min(180, ctx.measureText(text).width + 20);
  fillRoundedRect(ctx, x, y, w, 24, 7, dark);
  ctx.fillStyle = "#14c9dc";
  ctx.fillText(text.toUpperCase(), x + 10, y + 16);
  ctx.restore();
}

function drawProductPhoto(canvas, product, kind) {
  const rect = canvas.getBoundingClientRect();
  const isThumb = canvas.classList.contains("product-thumb-canvas");
  const width = Math.max(isThumb ? 96 : 320, Math.floor(rect.width || canvas.clientWidth || (isThumb ? 120 : 640)));
  const height = Math.max(isThumb ? 62 : 220, Math.floor(rect.height || canvas.clientHeight || (isThumb ? 62 : 420)));
  const dpr = window.devicePixelRatio || 1;
  canvas.width = Math.floor(width * dpr);
  canvas.height = Math.floor(height * dpr);
  const ctx = canvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const rand = seededRandom(`${product.id}-${kind}-${state.photoSeed}`);
  const [base, dark, light, highlight] = productPalette(product);

  if (kind === "sample") {
    drawStudioMaterialSample(ctx, width, height, rand, product, base, dark, light, highlight);
    return;
  }

  if (kind === "process") {
    drawProcessScene(ctx, width, height, rand, product, base, dark, light, highlight);
    return;
  }

  const bg = ctx.createLinearGradient(0, 0, width, height);
  bg.addColorStop(0, light);
  bg.addColorStop(0.45, base);
  bg.addColorStop(1, dark);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  ctx.fillStyle = "rgba(0,0,0,0.18)";
  ctx.fillRect(0, height * 0.62, width, height * 0.38);

  if (kind === "macro") {
    drawMacroTexture(ctx, width, height, rand, product, base, dark, light, highlight);
  } else if (kind === "lab") {
    drawLabScene(ctx, width, height, rand, product, base, dark, light, highlight);
  } else {
    drawMaterialSample(ctx, width, height, rand, product, base, dark, light, highlight);
  }

  const vignette = ctx.createRadialGradient(width * 0.5, height * 0.42, height * 0.12, width * 0.5, height * 0.45, width * 0.72);
  vignette.addColorStop(0, "rgba(255,255,255,0.05)");
  vignette.addColorStop(1, "rgba(0,0,0,0.48)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, width, height);

  const markerWidth = isThumb ? Math.min(48, width * 0.34) : Math.min(120, width * 0.22);
  const markerHeight = isThumb ? 4 : 5;
  ctx.fillStyle = "rgba(20,201,220,0.72)";
  ctx.fillRect(isThumb ? 10 : 20, isThumb ? 10 : 20, markerWidth, markerHeight);
}

function drawStudioBackground(ctx, width, height) {
  const bg = ctx.createLinearGradient(0, 0, width, height);
  bg.addColorStop(0, "#f4f3ee");
  bg.addColorStop(0.58, "#e7e5de");
  bg.addColorStop(1, "#d8d6ce");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = "rgba(255,255,255,0.58)";
  ctx.fillRect(0, 0, width, height * 0.62);
  const shadow = ctx.createRadialGradient(width * 0.5, height * 0.86, 0, width * 0.5, height * 0.86, width * 0.55);
  shadow.addColorStop(0, "rgba(0,0,0,0.22)");
  shadow.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = shadow;
  ctx.fillRect(0, height * 0.62, width, height * 0.38);
}

function textureColors(product, base, dark, light, highlight) {
  const profile = productVisualProfile(product);
  if (profile.type === "terrazzo" || product.matchMaterials.includes("basalt")) {
    return { matrix: "#222627", pore: "#050607", chip: "#5f6664", lightChip: "#aeb5b0", edge: "#121516" };
  }
  if (profile.type === "fiberBoard" || product.matchMaterials.includes("wood")) {
    return { matrix: "#9b6a42", pore: "#4d3322", chip: "#c0905f", lightChip: "#e2c196", edge: "#3a2417" };
  }
  if (profile.type === "plaster" || product.matchMaterials.includes("ceramicWaste")) {
    return { matrix: "#c38a56", pore: "#70472c", chip: "#e0ad72", lightChip: "#f1d1a2", edge: "#4a2d1b" };
  }
  if (profile.type === "porousBlock" || product.matchMaterials.includes("perlite")) {
    return { matrix: "#d9ddd6", pore: "#8f9c99", chip: "#f0f2eb", lightChip: "#ffffff", edge: "#5b6967" };
  }
  if (profile.type === "pultrusion") {
    return { matrix: "#343737", pore: "#171919", chip: "#737a78", lightChip: "#d8ddd9", edge: "#0b0c0d" };
  }
  return { matrix: base, pore: dark, chip: light, lightChip: highlight, edge: dark };
}

function drawMaterialTexture(ctx, x, y, w, h, rand, product, colors, density = 1) {
  ctx.fillStyle = colors.matrix;
  ctx.fillRect(x, y, w, h);

  const grain = Math.floor((w * h) / 180 * density);
  for (let i = 0; i < grain; i += 1) {
    const alpha = 0.05 + rand() * 0.13;
    ctx.fillStyle = rand() > 0.55 ? `rgba(255,255,255,${alpha})` : `rgba(0,0,0,${alpha})`;
    ctx.fillRect(x + rand() * w, y + rand() * h, 0.8 + rand() * 2.4, 0.8 + rand() * 2.4);
  }

  const chips = Math.floor((w * h) / 1350 * density);
  for (let i = 0; i < chips; i += 1) {
    const cx = x + rand() * w;
    const cy = y + rand() * h;
    const r = 2 + rand() * Math.min(w, h) * 0.035;
    ctx.fillStyle = rand() > 0.72 ? colors.lightChip : rand() > 0.45 ? colors.chip : colors.pore;
    ctx.beginPath();
    const points = 5 + Math.floor(rand() * 4);
    for (let p = 0; p < points; p += 1) {
      const a = (p / points) * Math.PI * 2 + rand() * 0.35;
      const rr = r * (0.55 + rand() * 0.65);
      const px = cx + Math.cos(a) * rr;
      const py = cy + Math.sin(a) * rr;
      if (p === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
  }

  if (product.matchMaterials.includes("fiber") || product.matchMaterials.includes("basalt")) {
    ctx.globalAlpha = 0.35;
    ctx.strokeStyle = colors.pore;
    ctx.lineWidth = 1.1;
    const fibers = Math.floor((w * h) / 4200 * density);
    for (let i = 0; i < fibers; i += 1) {
      const sx = x + rand() * w;
      const sy = y + rand() * h;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(sx + (rand() - 0.5) * w * 0.32, sy + (rand() - 0.5) * h * 0.13);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }
}

function clipPolygon(ctx, points) {
  ctx.beginPath();
  points.forEach(([x, y], index) => {
    if (index === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.closePath();
}

function drawTexturedPolygon(ctx, points, rand, product, colors, density = 1) {
  const xs = points.map((point) => point[0]);
  const ys = points.map((point) => point[1]);
  const x = Math.min(...xs);
  const y = Math.min(...ys);
  const w = Math.max(...xs) - x;
  const h = Math.max(...ys) - y;
  ctx.save();
  clipPolygon(ctx, points);
  ctx.clip();
  drawMaterialTexture(ctx, x, y, w, h, rand, product, colors, density);
  ctx.restore();
}

function drawStudioMaterialSample(ctx, width, height, rand, product, base, dark, light, highlight) {
  const profile = productVisualProfile(product);
  drawStudioBackground(ctx, width, height);

  if (profile.type === "pellet") {
    drawStudioPellets(ctx, width, height, rand, product, base, dark, light, highlight);
    return;
  }
  if (profile.type === "paste" || profile.type === "plaster") {
    drawStudioPlaster(ctx, width, height, rand, product, base, dark, light, highlight);
    return;
  }
  if (profile.type === "road") {
    drawStudioRoadCore(ctx, width, height, rand, product, base, dark, light, highlight);
    return;
  }
  if (profile.type === "pultrusion") {
    drawStudioCompositeProfiles(ctx, width, height, rand, product, base, dark, light, highlight);
    return;
  }

  const colors = textureColors(product, base, dark, light, highlight);
  const leftX = width * 0.055;
  const leftY = height * 0.115;
  const leftW = width * 0.47;
  const leftH = height * 0.76;
  fillRoundedRect(ctx, leftX + width * 0.015, leftY + height * 0.02, leftW, leftH, 8, "rgba(0,0,0,0.12)");
  ctx.save();
  roundedRect(ctx, leftX, leftY, leftW, leftH, 8);
  ctx.clip();
  drawMaterialTexture(ctx, leftX, leftY, leftW, leftH, rand, product, colors, 1.25);
  ctx.restore();
  strokeRoundedRect(ctx, leftX, leftY, leftW, leftH, 8, colors.edge, 2);

  const x = width * 0.62;
  const y = height * 0.15;
  const w = width * 0.25;
  const h = height * 0.66;
  const d = width * 0.045;
  const front = [
    [x, y + height * 0.035],
    [x + w, y],
    [x + w, y + h],
    [x, y + h + height * 0.035]
  ];
  const side = [
    [x + w, y],
    [x + w + d, y + d * 0.62],
    [x + w + d, y + h + d * 0.62],
    [x + w, y + h]
  ];
  ctx.fillStyle = "rgba(0,0,0,0.18)";
  ctx.beginPath();
  ctx.ellipse(x + w * 0.52, y + h + height * 0.08, w * 0.72, height * 0.035, 0, 0, Math.PI * 2);
  ctx.fill();
  drawTexturedPolygon(ctx, front, rand, product, colors, 0.8);
  ctx.fillStyle = "rgba(0,0,0,0.34)";
  clipPolygon(ctx, side);
  ctx.fill();
  drawTexturedPolygon(ctx, side, rand, product, { ...colors, matrix: colors.edge, chip: colors.matrix }, 0.35);
  ctx.strokeStyle = colors.edge;
  ctx.lineWidth = 2;
  clipPolygon(ctx, front);
  ctx.stroke();
  clipPolygon(ctx, side);
  ctx.stroke();

  ctx.fillStyle = "rgba(12,14,16,0.86)";
  ctx.font = `${Math.max(10, width * 0.024)}px Inter, Arial`;
  ctx.fillText(profile.label.toUpperCase(), width * 0.06, height * 0.07);
}

function drawStudioPellets(ctx, width, height, rand, product, base, dark, light, highlight) {
  ctx.fillStyle = "rgba(0,0,0,0.13)";
  ctx.beginPath();
  ctx.ellipse(width * 0.5, height * 0.73, width * 0.36, height * 0.09, 0, 0, Math.PI * 2);
  ctx.fill();
  for (let i = 0; i < 120; i += 1) {
    const r = Math.min(width, height) * (0.018 + rand() * 0.028);
    const x = width * 0.2 + rand() * width * 0.58;
    const y = height * (0.35 + rand() * 0.34);
    const g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.45, r * 0.1, x, y, r);
    g.addColorStop(0, highlight);
    g.addColorStop(0.56, base);
    g.addColorStop(1, dark);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = "#171717";
  ctx.font = `${Math.max(11, width * 0.028)}px Inter, Arial`;
  ctx.fillText(visualCopy().granules.toUpperCase(), width * 0.08, height * 0.13);
}

function drawStudioPlaster(ctx, width, height, rand, product, base, dark, light, highlight) {
  fillRoundedRect(ctx, width * 0.14, height * 0.18, width * 0.56, height * 0.56, 18, "#ece4d8");
  ctx.strokeStyle = "rgba(90,65,44,0.34)";
  ctx.lineWidth = Math.max(3, width * 0.01);
  for (let i = 0; i < 18; i += 1) {
    const y = height * (0.26 + i * 0.024);
    ctx.beginPath();
    ctx.moveTo(width * 0.19, y);
    ctx.bezierCurveTo(width * 0.34, y + (rand() - 0.5) * 20, width * 0.55, y + (rand() - 0.5) * 16, width * 0.68, y);
    ctx.stroke();
  }
  ctx.save();
  ctx.translate(width * 0.58, height * 0.26);
  ctx.rotate(-0.2);
  fillRoundedRect(ctx, 0, 0, width * 0.24, height * 0.07, 8, "#2d3030");
  fillRoundedRect(ctx, width * 0.18, -height * 0.035, width * 0.24, height * 0.032, 4, "#14c9dc");
  ctx.restore();
  ctx.fillStyle = "#171717";
  ctx.font = `${Math.max(11, width * 0.028)}px Inter, Arial`;
  ctx.fillText(visualCopy().plasterSample.toUpperCase(), width * 0.08, height * 0.13);
}

function drawStudioRoadCore(ctx, width, height, rand, product, base, dark, light, highlight) {
  const colors = textureColors(product, base, dark, light, highlight);
  const x = width * 0.14;
  const y = height * 0.22;
  const w = width * 0.66;
  const layerH = height * 0.12;
  ["#2b3332", "#444d4b", "#202625"].forEach((color, index) => {
    ctx.fillStyle = color;
    ctx.fillRect(x, y + index * layerH, w, layerH);
    drawMaterialTexture(ctx, x, y + index * layerH, w, layerH, rand, product, colors, 0.45);
  });
  ctx.fillStyle = "#14c9dc";
  ctx.fillRect(x, y - 5, w, 5);
  ctx.fillStyle = "#171717";
  ctx.font = `${Math.max(11, width * 0.028)}px Inter, Arial`;
  ctx.fillText(visualCopy().roadLayer.toUpperCase(), width * 0.08, height * 0.13);
}

function drawStudioCompositeProfiles(ctx, width, height, rand, product, base, dark, light, highlight) {
  const colors = textureColors(product, base, dark, light, highlight);
  ctx.fillStyle = "rgba(0,0,0,0.16)";
  ctx.beginPath();
  ctx.ellipse(width * 0.5, height * 0.76, width * 0.37, height * 0.07, 0, 0, Math.PI * 2);
  ctx.fill();
  for (let i = 0; i < 4; i += 1) {
    const x = width * (0.17 + i * 0.12);
    const y = height * (0.36 + i * 0.045);
    const len = width * 0.44;
    const h = height * 0.055;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(-0.09);
    fillRoundedRect(ctx, 0, 0, len, h, 6, colors.matrix);
    strokeRoundedRect(ctx, 0, 0, len, h, 6, colors.edge, 1.4);
    for (let k = 0; k < 18; k += 1) {
      ctx.strokeStyle = k % 2 ? "rgba(255,255,255,0.16)" : "rgba(0,0,0,0.25)";
      ctx.beginPath();
      ctx.moveTo(rand() * len, 0);
      ctx.lineTo(rand() * len, h);
      ctx.stroke();
    }
    ctx.fillStyle = "rgba(20,201,220,0.72)";
    ctx.fillRect(len * 0.08, h * 0.15, len * 0.16, 3);
    ctx.restore();
  }
  ctx.fillStyle = "#171717";
  ctx.font = `${Math.max(11, width * 0.028)}px Inter, Arial`;
  ctx.fillText(visualCopy().compositeProfile.toUpperCase(), width * 0.08, height * 0.13);
}

function drawMaterialSample(ctx, width, height, rand, product, base, dark, light, highlight) {
  const profile = productVisualProfile(product);
  if (profile.type === "pellet") return drawPelletSample(ctx, width, height, rand, product, base, dark, light, highlight, profile);
  if (profile.type === "paste" || profile.type === "plaster") return drawPasteSample(ctx, width, height, rand, product, base, dark, light, highlight, profile);
  if (profile.type === "road") return drawRoadSample(ctx, width, height, rand, product, base, dark, light, highlight, profile);
  if (profile.type === "porousBlock") return drawPorousBlockSample(ctx, width, height, rand, product, base, dark, light, highlight, profile);
  if (profile.type === "facadeBoard") return drawFacadeBoardSample(ctx, width, height, rand, product, base, dark, light, highlight, profile);
  if (profile.type === "fiberBoard") return drawFiberBoardSample(ctx, width, height, rand, product, base, dark, light, highlight, profile);

  const cx = width * (0.48 + (rand() - 0.5) * 0.08);
  const cy = height * 0.52;
  const sampleW = width * 0.56;
  const sampleH = height * 0.28;
  const depth = height * 0.12;

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(-0.08 + rand() * 0.16);
  ctx.beginPath();
  ctx.moveTo(-sampleW / 2, -sampleH / 2);
  ctx.lineTo(sampleW / 2, -sampleH / 2);
  ctx.lineTo(sampleW / 2 - depth * 0.55, sampleH / 2);
  ctx.lineTo(-sampleW / 2 - depth * 0.55, sampleH / 2);
  ctx.closePath();
  ctx.fillStyle = light;
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(sampleW / 2, -sampleH / 2);
  ctx.lineTo(sampleW / 2 + depth, -sampleH / 2 + depth * 0.55);
  ctx.lineTo(sampleW / 2 + depth * 0.42, sampleH / 2 + depth * 0.55);
  ctx.lineTo(sampleW / 2 - depth * 0.55, sampleH / 2);
  ctx.closePath();
  ctx.fillStyle = dark;
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(-sampleW / 2 - depth * 0.55, sampleH / 2);
  ctx.lineTo(sampleW / 2 - depth * 0.55, sampleH / 2);
  ctx.lineTo(sampleW / 2 + depth * 0.42, sampleH / 2 + depth * 0.55);
  ctx.lineTo(-sampleW / 2 + depth * 0.22, sampleH / 2 + depth * 0.55);
  ctx.closePath();
  ctx.fillStyle = base;
  ctx.fill();

  ctx.globalAlpha = 0.42;
  for (let i = 0; i < 120; i += 1) {
    ctx.fillStyle = rand() > 0.72 ? dark : highlight;
    ctx.beginPath();
    ctx.arc(-sampleW / 2 + rand() * sampleW, -sampleH / 2 + rand() * sampleH, 0.7 + rand() * 2.4, 0, Math.PI * 2);
    ctx.fill();
  }
  if (product.matchMaterials.includes("fiber") || product.matchMaterials.includes("basalt")) {
    ctx.strokeStyle = "rgba(18,30,38,0.52)";
    ctx.lineWidth = 1.3;
    for (let i = 0; i < 28; i += 1) {
      ctx.beginPath();
      const x = -sampleW / 2 + rand() * sampleW;
      const y = -sampleH / 2 + rand() * sampleH;
      ctx.moveTo(x, y);
      ctx.lineTo(x + (rand() - 0.5) * 80, y + (rand() - 0.5) * 34);
      ctx.stroke();
    }
  }
  ctx.globalAlpha = 1;
  ctx.restore();
  drawLabelTag(ctx, profile.label, width * 0.08, height * 0.76);
}

function drawMacroTexture(ctx, width, height, rand, product, base, dark, light, highlight) {
  const profile = productVisualProfile(product);
  if (profile.type === "pellet") {
    ctx.fillStyle = "#21150f";
    ctx.fillRect(0, 0, width, height);
    for (let i = 0; i < 180; i += 1) {
      const r = 5 + rand() * 18;
      const x = rand() * width;
      const y = rand() * height;
      const g = ctx.createRadialGradient(x - r * 0.25, y - r * 0.35, r * 0.1, x, y, r);
      g.addColorStop(0, highlight);
      g.addColorStop(0.62, base);
      g.addColorStop(1, dark);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
      if (rand() > 0.62) {
        ctx.fillStyle = "rgba(0,0,0,0.22)";
        ctx.beginPath();
        ctx.arc(x + r * 0.2, y + r * 0.12, r * 0.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    drawLabelTag(ctx, "гранулы / пористость", width * 0.06, height * 0.08);
    return;
  }
  if (profile.type === "paste" || profile.type === "plaster") {
    ctx.fillStyle = light;
    ctx.fillRect(0, 0, width, height);
    ctx.strokeStyle = "rgba(0,0,0,0.28)";
    ctx.lineWidth = 4;
    for (let i = 0; i < 22; i += 1) {
      const y = height * 0.12 + i * height * 0.038;
      ctx.beginPath();
      ctx.moveTo(width * 0.05, y);
      ctx.bezierCurveTo(width * 0.28, y + (rand() - 0.5) * 22, width * 0.64, y + (rand() - 0.5) * 18, width * 0.96, y + (rand() - 0.5) * 12);
      ctx.stroke();
    }
    for (let i = 0; i < 140; i += 1) {
      ctx.fillStyle = rand() > 0.55 ? "rgba(120,82,52,0.45)" : "rgba(255,255,255,0.28)";
      ctx.beginPath();
      ctx.arc(rand() * width, rand() * height, 0.8 + rand() * 2.8, 0, Math.PI * 2);
      ctx.fill();
    }
    drawLabelTag(ctx, "мазок / зернистость", width * 0.06, height * 0.08);
    return;
  }
  if (profile.type === "road") {
    ctx.fillStyle = "#202526";
    ctx.fillRect(0, 0, width, height);
    for (let i = 0; i < 260; i += 1) {
      ctx.fillStyle = rand() > 0.5 ? "#687070" : "#303737";
      ctx.beginPath();
      ctx.ellipse(rand() * width, rand() * height, 2 + rand() * 10, 1 + rand() * 5, rand() * Math.PI, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.strokeStyle = "rgba(20,201,220,0.55)";
    ctx.lineWidth = 2;
    for (let i = 0; i < 6; i += 1) {
      ctx.beginPath();
      ctx.moveTo(0, height * (0.22 + i * 0.11));
      ctx.lineTo(width, height * (0.18 + i * 0.11 + (rand() - 0.5) * 0.05));
      ctx.stroke();
    }
    drawLabelTag(ctx, "минеральная матрица", width * 0.06, height * 0.08);
    return;
  }
  ctx.fillStyle = dark;
  ctx.globalAlpha = 0.28;
  for (let i = 0; i < 340; i += 1) {
    const r = product.matchMaterials.includes("perlite") || product.matchMaterials.includes("wood") ? 2 + rand() * 10 : 0.8 + rand() * 4;
    ctx.beginPath();
    ctx.arc(rand() * width, rand() * height, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 0.7;
  ctx.strokeStyle = product.matchMaterials.includes("fiber") ? "rgba(10,20,28,0.58)" : "rgba(255,255,255,0.18)";
  ctx.lineWidth = 1 + rand() * 1.4;
  for (let i = 0; i < 56; i += 1) {
    ctx.beginPath();
    const x = rand() * width;
    const y = rand() * height;
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x + rand() * 80, y - rand() * 60, x + rand() * 160, y + rand() * 70, x + rand() * 220, y + (rand() - 0.5) * 100);
    ctx.stroke();
  }
  ctx.globalAlpha = 0.5;
  for (let i = 0; i < 90; i += 1) {
    ctx.fillStyle = rand() > 0.5 ? light : highlight;
    ctx.fillRect(rand() * width, rand() * height, 1 + rand() * 28, 1 + rand() * 5);
  }
  ctx.globalAlpha = 1;
  drawLabelTag(ctx, `${profile.label} / структура`, width * 0.06, height * 0.08);
}

function drawLabScene(ctx, width, height, rand, product, base, dark, light, highlight) {
  const profile = productVisualProfile(product);
  ctx.fillStyle = "rgba(255,255,255,0.12)";
  for (let i = 0; i < 8; i += 1) {
    const x = width * 0.1 + i * width * 0.12;
    ctx.fillRect(x, 0, 2, height);
  }
  ctx.fillStyle = "rgba(0,0,0,0.36)";
  ctx.fillRect(width * 0.08, height * 0.62, width * 0.84, height * 0.12);

  for (let i = 0; i < 4; i += 1) {
    const x = width * (0.18 + i * 0.18);
    const y = height * (0.42 + rand() * 0.12);
    ctx.fillStyle = i % 2 ? base : light;
    ctx.fillRect(x, y, width * 0.12, height * 0.18);
    ctx.fillStyle = "rgba(0,0,0,0.28)";
    ctx.fillRect(x + width * 0.015, y + height * 0.03, width * 0.09, height * 0.035);
  }

  ctx.strokeStyle = "#14c9dc";
  ctx.lineWidth = 2;
  ctx.globalAlpha = 0.72;
  ctx.beginPath();
  ctx.moveTo(width * 0.08, height * 0.25);
  for (let i = 0; i < 7; i += 1) {
    ctx.lineTo(width * (0.08 + i * 0.13), height * (0.25 + (rand() - 0.5) * 0.16));
  }
  ctx.stroke();
  ctx.globalAlpha = 1;

  ctx.fillStyle = "rgba(0,0,0,0.42)";
  ctx.fillRect(width * 0.68, height * 0.18, width * 0.22, height * 0.28);
  ctx.fillStyle = "#f6f8fb";
  ctx.font = "900 12px Inter, Arial";
  ctx.fillText(product.code, width * 0.7, height * 0.25);
  ctx.fillStyle = "rgba(20,201,220,0.9)";
  ctx.font = "800 10px ui-monospace, Consolas, monospace";
  ctx.fillText(profile.label.toUpperCase().slice(0, 18), width * 0.7, height * 0.31);
  drawMiniSpecimen(ctx, width * 0.12, height * 0.2, width * 0.28, height * 0.22, profile, base, dark, light, rand);
}

function drawPelletSample(ctx, width, height, rand, product, base, dark, light, highlight, profile) {
  fillRoundedRect(ctx, width * 0.13, height * 0.24, width * 0.74, height * 0.52, 18, "rgba(0,0,0,0.34)");
  ctx.fillStyle = "#17110d";
  ctx.fillRect(width * 0.17, height * 0.58, width * 0.66, height * 0.1);
  for (let i = 0; i < 58; i += 1) {
    const r = Math.min(width, height) * (0.025 + rand() * 0.025);
    const x = width * 0.2 + rand() * width * 0.6;
    const y = height * 0.32 + rand() * height * 0.32;
    const g = ctx.createRadialGradient(x - r * 0.25, y - r * 0.35, r * 0.1, x, y, r);
    g.addColorStop(0, highlight);
    g.addColorStop(0.58, base);
    g.addColorStop(1, dark);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  drawLabelTag(ctx, profile.label, width * 0.1, height * 0.12);
}

function drawPasteSample(ctx, width, height, rand, product, base, dark, light, highlight, profile) {
  fillRoundedRect(ctx, width * 0.13, height * 0.16, width * 0.72, height * 0.56, 14, "rgba(235,236,229,0.88)");
  ctx.strokeStyle = "rgba(70,74,72,0.35)";
  ctx.lineWidth = Math.max(2, width * 0.009);
  for (let i = 0; i < 12; i += 1) {
    const y = height * (0.24 + i * 0.034);
    ctx.beginPath();
    ctx.moveTo(width * 0.18, y);
    ctx.bezierCurveTo(width * 0.34, y - 10 + rand() * 20, width * 0.58, y - 8 + rand() * 16, width * 0.8, y);
    ctx.stroke();
  }
  ctx.save();
  ctx.translate(width * 0.66, height * 0.28);
  ctx.rotate(-0.22);
  fillRoundedRect(ctx, 0, 0, width * 0.22, height * 0.075, 6, "rgba(20,24,27,0.8)");
  fillRoundedRect(ctx, width * 0.18, -height * 0.03, width * 0.18, height * 0.035, 4, "rgba(20,201,220,0.76)");
  ctx.restore();
  drawLabelTag(ctx, profile.label, width * 0.1, height * 0.78);
}

function drawRoadSample(ctx, width, height, rand, product, base, dark, light, highlight, profile) {
  const baseY = height * 0.34;
  ctx.fillStyle = "#343b3b";
  ctx.fillRect(width * 0.06, baseY, width * 0.88, height * 0.12);
  ctx.fillStyle = "#202626";
  ctx.fillRect(width * 0.06, baseY + height * 0.12, width * 0.88, height * 0.16);
  ctx.fillStyle = "#121717";
  ctx.fillRect(width * 0.06, baseY + height * 0.28, width * 0.88, height * 0.1);
  for (let i = 0; i < 90; i += 1) {
    ctx.fillStyle = rand() > 0.5 ? light : base;
    ctx.beginPath();
    ctx.arc(width * 0.08 + rand() * width * 0.84, baseY + height * (0.05 + rand() * 0.24), 1.2 + rand() * 4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = "rgba(20,201,220,0.72)";
  ctx.fillRect(width * 0.06, baseY - 5, width * 0.88, 4);
  ctx.save();
  ctx.translate(width * 0.68, height * 0.18);
  ctx.fillStyle = "rgba(0,0,0,0.52)";
  ctx.fillRect(0, 0, width * 0.18, height * 0.08);
  ctx.fillRect(width * 0.035, height * 0.08, width * 0.11, height * 0.08);
  ctx.fillStyle = "#151515";
  ctx.beginPath();
  ctx.arc(width * 0.03, height * 0.17, height * 0.035, 0, Math.PI * 2);
  ctx.arc(width * 0.15, height * 0.17, height * 0.035, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  drawLabelTag(ctx, profile.label, width * 0.1, height * 0.76);
}

function drawPorousBlockSample(ctx, width, height, rand, product, base, dark, light, highlight, profile) {
  drawBlock(ctx, width * 0.22, height * 0.25, width * 0.5, height * 0.28, height * 0.12, light, base, dark);
  ctx.globalAlpha = 0.55;
  for (let i = 0; i < 95; i += 1) {
    ctx.fillStyle = rand() > 0.55 ? "rgba(255,255,255,0.8)" : "rgba(45,55,55,0.55)";
    ctx.beginPath();
    ctx.arc(width * 0.22 + rand() * width * 0.5, height * 0.25 + rand() * height * 0.28, 1 + rand() * 4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  drawLabelTag(ctx, profile.label, width * 0.1, height * 0.76);
}

function drawFacadeBoardSample(ctx, width, height, rand, product, base, dark, light, highlight, profile) {
  for (let i = 0; i < 3; i += 1) {
    const x = width * (0.18 + i * 0.19);
    const y = height * (0.22 + i * 0.025);
    fillRoundedRect(ctx, x, y, width * 0.22, height * 0.42, 8, i === 1 ? light : base);
    strokeRoundedRect(ctx, x, y, width * 0.22, height * 0.42, 8, "rgba(0,0,0,0.28)", 1.5);
    for (let p = 0; p < 22; p += 1) {
      ctx.fillStyle = rand() > 0.6 ? "rgba(255,255,255,0.22)" : "rgba(0,0,0,0.2)";
      ctx.fillRect(x + rand() * width * 0.2, y + rand() * height * 0.38, 1 + rand() * 8, 1 + rand() * 2);
    }
    ctx.fillStyle = "rgba(20,201,220,0.7)";
    ctx.fillRect(x + width * 0.03, y + height * 0.06, width * 0.16, 3);
  }
  drawLabelTag(ctx, profile.label, width * 0.1, height * 0.76);
}

function drawFiberBoardSample(ctx, width, height, rand, product, base, dark, light, highlight, profile) {
  drawBlock(ctx, width * 0.18, height * 0.26, width * 0.55, height * 0.22, height * 0.1, base, dark, light);
  ctx.strokeStyle = "rgba(245,245,235,0.3)";
  ctx.lineWidth = 1.2;
  for (let i = 0; i < 40; i += 1) {
    ctx.beginPath();
    const x = width * 0.19 + rand() * width * 0.52;
    const y = height * 0.27 + rand() * height * 0.21;
    ctx.moveTo(x, y);
    ctx.lineTo(x + (rand() - 0.5) * width * 0.18, y + (rand() - 0.5) * height * 0.08);
    ctx.stroke();
  }
  drawLabelTag(ctx, profile.label, width * 0.1, height * 0.76);
}

function drawBlock(ctx, x, y, w, h, d, topColor, sideColor, frontColor) {
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + w, y);
  ctx.lineTo(x + w + d, y + d * 0.5);
  ctx.lineTo(x + d, y + d * 0.5);
  ctx.closePath();
  ctx.fillStyle = topColor;
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x + w, y);
  ctx.lineTo(x + w + d, y + d * 0.5);
  ctx.lineTo(x + w + d, y + h + d * 0.5);
  ctx.lineTo(x + w, y + h);
  ctx.closePath();
  ctx.fillStyle = sideColor;
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + w, y);
  ctx.lineTo(x + w, y + h);
  ctx.lineTo(x, y + h);
  ctx.closePath();
  ctx.fillStyle = frontColor;
  ctx.fill();
  ctx.strokeStyle = "rgba(0,0,0,0.24)";
  ctx.lineWidth = 1.5;
  ctx.stroke();
}

function drawMiniSpecimen(ctx, x, y, w, h, profile, base, dark, light, rand) {
  ctx.save();
  if (profile.type === "pellet") {
    for (let i = 0; i < 18; i += 1) {
      ctx.fillStyle = i % 2 ? base : light;
      ctx.beginPath();
      ctx.arc(x + rand() * w, y + rand() * h, 3 + rand() * 7, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (profile.type === "paste" || profile.type === "plaster") {
    fillRoundedRect(ctx, x, y, w, h, 8, light);
    ctx.strokeStyle = dark;
    for (let i = 0; i < 5; i += 1) {
      ctx.beginPath();
      ctx.moveTo(x + 8, y + 8 + i * h * 0.14);
      ctx.lineTo(x + w - 8, y + 10 + i * h * 0.14);
      ctx.stroke();
    }
  } else {
    drawBlock(ctx, x, y, w * 0.72, h * 0.48, h * 0.28, light, dark, base);
  }
  ctx.restore();
}

function drawProcessScene(ctx, width, height, rand, product, base, dark, light, highlight) {
  const profile = productVisualProfile(product);
  ctx.fillStyle = "#f7f7f4";
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, width, height * 0.18);
  ctx.fillStyle = "rgba(0,155,150,0.13)";
  ctx.beginPath();
  ctx.moveTo(0, height * 0.24);
  ctx.bezierCurveTo(width * 0.28, height * 0.16, width * 0.55, height * 0.33, width, height * 0.23);
  ctx.lineTo(width, height * 0.74);
  ctx.bezierCurveTo(width * 0.7, height * 0.84, width * 0.38, height * 0.68, 0, height * 0.78);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#171717";
  ctx.font = `900 ${Math.max(10, width * 0.022)}px Inter, Arial`;
  ctx.fillText(`${product.code} // ${visualCopy().process.toUpperCase()}`, width * 0.045, height * 0.09, width * 0.72);

  if (profile.type === "pultrusion") {
    drawPultrusionProcessDiagram(ctx, width, height, rand, product);
  } else {
    drawGenericProcessDiagram(ctx, width, height, rand, product, profile);
  }
}

function drawMachineBase(ctx, x, y, w, h, fill = "#e8e4db", stroke = "#9f9b91") {
  fillRoundedRect(ctx, x, y, w, h, Math.min(10, h * 0.18), fill);
  strokeRoundedRect(ctx, x, y, w, h, Math.min(10, h * 0.18), stroke, 1.4);
  ctx.fillStyle = "rgba(0,0,0,0.08)";
  ctx.fillRect(x + w * 0.08, y + h * 0.78, w * 0.84, h * 0.08);
}

function drawProcessArrow(ctx, x1, y1, x2, y2, color = "#121212") {
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
  const angle = Math.atan2(y2 - y1, x2 - x1);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - 10 * Math.cos(angle - 0.48), y2 - 10 * Math.sin(angle - 0.48));
  ctx.lineTo(x2 - 10 * Math.cos(angle + 0.48), y2 - 10 * Math.sin(angle + 0.48));
  ctx.closePath();
  ctx.fill();
}

function drawProcessTextLabel(ctx, text, x, y, align = "center", maxWidth = 160) {
  ctx.save();
  ctx.fillStyle = "#151515";
  ctx.font = `800 ${Math.max(9, Math.min(18, ctx.canvas.width / (window.devicePixelRatio || 1) * 0.018))}px Inter, Arial`;
  ctx.textAlign = align;
  const words = text.toUpperCase().split(" ");
  let line = "";
  let lineY = y;
  words.forEach((word, index) => {
    const next = line ? `${line} ${word}` : word;
    if (ctx.measureText(next).width > maxWidth && line) {
      ctx.fillText(line, x, lineY);
      line = word;
      lineY += 16;
    } else {
      line = next;
    }
    if (index === words.length - 1) ctx.fillText(line, x, lineY);
  });
  ctx.restore();
}

function drawPultrusionProcessDiagram(ctx, width, height, rand, product) {
  const baseY = height * 0.58;
  const railY = height * 0.5;
  ctx.fillStyle = "#477062";
  ctx.fillRect(width * 0.04, height * 0.72, width * 0.88, height * 0.055);

  for (let row = 0; row < 3; row += 1) {
    for (let col = 0; col < 6; col += 1) {
      const x = width * 0.07 + col * width * 0.022;
      const y = height * 0.28 + row * height * 0.055;
      ctx.fillStyle = "#f8f8f5";
      ctx.fillRect(x, y, width * 0.015, height * 0.045);
      ctx.strokeStyle = "#d7d2c8";
      ctx.strokeRect(x, y, width * 0.015, height * 0.045);
    }
  }
  ctx.strokeStyle = "#d36b28";
  ctx.lineWidth = 2;
  for (let row = 0; row < 3; row += 1) {
    ctx.strokeRect(width * 0.065, height * (0.275 + row * 0.055), width * 0.15, height * 0.055);
  }

  ctx.strokeStyle = "#d9c232";
  ctx.lineWidth = Math.max(2, height * 0.01);
  ctx.beginPath();
  ctx.moveTo(width * 0.2, railY);
  ctx.lineTo(width * 0.86, railY);
  ctx.stroke();

  drawMachineBase(ctx, width * 0.25, height * 0.41, width * 0.13, height * 0.18, "#ece9df");
  ctx.fillStyle = "#f4d82f";
  ctx.fillRect(width * 0.275, height * 0.455, width * 0.08, height * 0.048);
  ctx.fillStyle = "#343434";
  ctx.fillRect(width * 0.305, height * 0.435, width * 0.018, height * 0.095);

  drawMachineBase(ctx, width * 0.39, height * 0.43, width * 0.24, height * 0.2, "#efebe2");
  for (let i = 0; i < 4; i += 1) {
    ctx.fillStyle = "#2d3030";
    ctx.fillRect(width * (0.42 + i * 0.045), height * 0.445, width * 0.032, height * 0.05);
  }

  ctx.fillStyle = "#f59a25";
  ctx.beginPath();
  ctx.ellipse(width * 0.67, height * 0.5, width * 0.04, height * 0.13, 0.15, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#c76f16";
  ctx.stroke();
  ctx.fillStyle = "#f59a25";
  ctx.fillRect(width * 0.62, height * 0.38, width * 0.07, height * 0.018);
  ctx.strokeRect(width * 0.62, height * 0.38, width * 0.07, height * 0.018);

  drawMachineBase(ctx, width * 0.74, height * 0.5, width * 0.1, height * 0.13, "#ece9df");
  ctx.fillStyle = "#f59a25";
  ctx.fillRect(width * 0.76, height * 0.455, width * 0.05, height * 0.06);
  ctx.fillStyle = "#d9c232";
  ctx.fillRect(width * 0.82, railY - 2, width * 0.1, 4);

  const labelY = height * 0.18;
  drawProcessTextLabel(ctx, "стеклонити / базальт ровинг", width * 0.08, labelY, "left", width * 0.22);
  drawProcessArrow(ctx, width * 0.1, labelY + 12, width * 0.13, height * 0.29);
  drawProcessTextLabel(ctx, "смоляная ванна", width * 0.31, height * 0.25, "center", width * 0.16);
  drawProcessArrow(ctx, width * 0.31, height * 0.29, width * 0.31, height * 0.43);
  drawProcessTextLabel(ctx, "фильера", width * 0.38, height * 0.78, "center", width * 0.12);
  drawProcessArrow(ctx, width * 0.39, height * 0.75, width * 0.39, height * 0.52);
  drawProcessTextLabel(ctx, "система протяжки", width * 0.58, height * 0.25, "center", width * 0.2);
  drawProcessArrow(ctx, width * 0.58, height * 0.3, width * 0.55, height * 0.45);
  drawProcessTextLabel(ctx, "отрезная пила", width * 0.76, height * 0.32, "center", width * 0.16);
  drawProcessArrow(ctx, width * 0.77, height * 0.36, width * 0.79, height * 0.48);

  ctx.fillStyle = "#e52020";
  ctx.fillRect(0, height * 0.9, width, height * 0.1);
  ctx.fillStyle = "#fff";
  ctx.font = `300 ${Math.max(18, width * 0.045)}px Inter, Arial`;
  ctx.textAlign = "center";
  ctx.fillText(visualCopy().pultrusionTitle.toUpperCase(), width * 0.5, height * 0.965, width * 0.86);
  ctx.textAlign = "start";
}

function drawGenericProcessDiagram(ctx, width, height, rand, product, profile) {
  const steps = profile.process;
  const baseY = height * 0.56;
  const startX = width * 0.08;
  const endX = width * 0.9;
  ctx.strokeStyle = "#222";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(startX, baseY);
  ctx.lineTo(endX, baseY);
  ctx.stroke();

  steps.forEach((step, index) => {
    const t = steps.length === 1 ? 0.5 : index / (steps.length - 1);
    const x = startX + t * (endX - startX);
    const y = baseY - (index % 2 ? height * 0.045 : 0);
    const w = width * 0.105;
    const h = height * 0.17;
    drawTechnicalProcessUnit(ctx, x - w / 2, y - h / 2, w, h, index, step, profile, rand);
    if (index < steps.length - 1) {
      drawProcessArrow(ctx, x + w * 0.5, baseY, startX + ((index + 1) / (steps.length - 1)) * (endX - startX) - w * 0.55, baseY, "#14a7b7");
    }
    const labelY = index % 2 ? height * 0.27 : height * 0.78;
    drawProcessTextLabel(ctx, step, x, labelY, "center", width * 0.16);
    drawProcessArrow(ctx, x, labelY + (index % 2 ? 18 : -10), x, y - h * 0.42, "#151515");
  });

  ctx.fillStyle = "#111";
  ctx.font = `900 ${Math.max(9, width * 0.018)}px Inter, Arial`;
  ctx.fillText(visualCopy().raw.toUpperCase(), startX - width * 0.035, baseY + height * 0.1);
  ctx.fillText(visualCopy().product.toUpperCase(), endX - width * 0.08, baseY + height * 0.1, width * 0.18);
}

function drawTechnicalProcessUnit(ctx, x, y, w, h, index, label, profile, rand) {
  const colors = ["#d7d2c4", "#c8d6d3", "#ece4d5", "#d4d6da", "#e7bd67", "#cbd0cd"];
  drawMachineBase(ctx, x, y, w, h, colors[index % colors.length], "#8d8d86");
  ctx.save();
  ctx.translate(x + w * 0.5, y + h * 0.43);
  ctx.strokeStyle = "#333";
  ctx.fillStyle = index % 2 ? "#14c9dc" : "#f0a72e";
  ctx.lineWidth = 2;
  if (/помол|мельниц|смеш|миксер|гранул/.test(label)) {
    ctx.beginPath();
    ctx.arc(0, 0, h * 0.22, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-h * 0.2, 0);
    ctx.lineTo(h * 0.2, 0);
    ctx.moveTo(0, -h * 0.2);
    ctx.lineTo(0, h * 0.2);
    ctx.stroke();
  } else if (/суш|камера|тверден|обжиг/.test(label)) {
    ctx.fillRect(-w * 0.22, -h * 0.14, w * 0.44, h * 0.28);
    ctx.strokeRect(-w * 0.22, -h * 0.14, w * 0.44, h * 0.28);
    ctx.strokeStyle = "#f05b2b";
    for (let i = 0; i < 3; i += 1) {
      ctx.beginPath();
      ctx.moveTo(-w * 0.15 + i * w * 0.15, h * 0.16);
      ctx.quadraticCurveTo(-w * 0.1 + i * w * 0.15, h * 0.28, -w * 0.05 + i * w * 0.15, h * 0.16);
      ctx.stroke();
    }
  } else if (/пресс|форма|лить|экструз|фильера/.test(label)) {
    ctx.fillRect(-w * 0.25, -h * 0.08, w * 0.5, h * 0.16);
    ctx.strokeRect(-w * 0.25, -h * 0.08, w * 0.5, h * 0.16);
    ctx.beginPath();
    ctx.moveTo(-w * 0.28, -h * 0.17);
    ctx.lineTo(w * 0.28, -h * 0.17);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.moveTo(-w * 0.24, h * 0.16);
    ctx.lineTo(-w * 0.12, -h * 0.16);
    ctx.lineTo(w * 0.16, -h * 0.16);
    ctx.lineTo(w * 0.24, h * 0.16);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}

function drawProcessUnit(ctx, x, y, w, h, index, label, profile, base, dark, light, highlight, rand) {
  fillRoundedRect(ctx, x, y, w, h, 8, "rgba(8,10,13,0.8)");
  strokeRoundedRect(ctx, x, y, w, h, 8, "rgba(20,201,220,0.28)", 1.2);
  ctx.save();
  ctx.translate(x + w * 0.5, y + h * 0.43);
  ctx.strokeStyle = "#14c9dc";
  ctx.fillStyle = index % 2 ? base : light;
  ctx.lineWidth = 2;
  if (index === 0) {
    ctx.beginPath();
    ctx.moveTo(-w * 0.26, h * 0.18);
    ctx.lineTo(-w * 0.12, -h * 0.16);
    ctx.lineTo(w * 0.2, -h * 0.16);
    ctx.lineTo(w * 0.28, h * 0.18);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (index === 1) {
    ctx.beginPath();
    ctx.arc(0, 0, h * 0.2, 0, Math.PI * 2);
    ctx.stroke();
    for (let i = 0; i < 4; i += 1) {
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(i * Math.PI * 0.5) * h * 0.2, Math.sin(i * Math.PI * 0.5) * h * 0.2);
      ctx.stroke();
    }
  } else if (index === 2) {
    ctx.fillRect(-w * 0.22, -h * 0.12, w * 0.44, h * 0.24);
    ctx.strokeRect(-w * 0.22, -h * 0.12, w * 0.44, h * 0.24);
  } else if (index === 3) {
    ctx.fillRect(-w * 0.26, -h * 0.08, w * 0.52, h * 0.16);
    ctx.strokeRect(-w * 0.26, -h * 0.08, w * 0.52, h * 0.16);
    ctx.beginPath();
    ctx.moveTo(-w * 0.3, -h * 0.16);
    ctx.lineTo(w * 0.3, -h * 0.16);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.moveTo(-w * 0.2, h * 0.08);
    ctx.lineTo(-w * 0.04, h * 0.2);
    ctx.lineTo(w * 0.24, -h * 0.18);
    ctx.stroke();
  }
  ctx.restore();
  ctx.fillStyle = "#f6f8fb";
  ctx.font = "900 9px Inter, Arial";
  ctx.textAlign = "center";
  ctx.fillText(label.toUpperCase(), x + w * 0.5, y + h - 10, w * 0.88);
  ctx.textAlign = "start";
}

function drawMicrostructure() {
  const canvas = document.querySelector("#microCanvas");
  if (!canvas) return;
  const product = activeProduct();
  const rect = canvas.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;
  canvas.width = Math.max(1, Math.floor(rect.width * dpr));
  canvas.height = Math.max(1, Math.floor(rect.height * dpr));
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  const w = rect.width;
  const h = rect.height;
  const rand = seededRandom(`${product.id}-${state.microMode}`);
  ctx.clearRect(0, 0, w, h);
  const gradient = ctx.createLinearGradient(0, 0, w, h);
  if (state.microMode === "thermal") {
    gradient.addColorStop(0, "#31120e");
    gradient.addColorStop(0.48, "#111018");
    gradient.addColorStop(1, "#06070a");
  } else if (state.microMode === "electron") {
    gradient.addColorStop(0, "#d8dde4");
    gradient.addColorStop(1, "#3b434a");
  } else if (state.microMode === "atomic") {
    gradient.addColorStop(0, "#08070f");
    gradient.addColorStop(1, "#121020");
  } else {
    gradient.addColorStop(0, "#071015");
    gradient.addColorStop(1, "#050507");
  }
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, w, h);

  if (state.microMode === "electron") {
    for (let i = 0; i < 180; i += 1) {
      ctx.fillStyle = `rgba(${190 + rand() * 55}, ${200 + rand() * 45}, ${210 + rand() * 35}, ${0.18 + rand() * 0.24})`;
      ctx.beginPath();
      ctx.arc(rand() * w, rand() * h, 1 + rand() * 3.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const nodeCount = state.microMode === "atomic" ? 36 : 62;
  const nodes = Array.from({ length: nodeCount }, () => ({
    x: 20 + rand() * (w - 40),
    y: 20 + rand() * (h - 40),
    r: state.microMode === "atomic" ? 3 + rand() * 6 : 1.5 + rand() * 4
  }));

  ctx.lineWidth = 1;
  nodes.forEach((a, i) => {
    nodes.slice(i + 1).forEach((b) => {
      const dx = a.x - b.x;
      const dy = a.y - b.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < (state.microMode === "atomic" ? 92 : 66)) {
        ctx.strokeStyle =
          state.microMode === "thermal"
            ? `rgba(244,184,74,${0.05 + rand() * 0.12})`
            : `rgba(20,201,220,${0.05 + rand() * 0.16})`;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
    });
  });

  nodes.forEach((node) => {
    const nodeGradient = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, node.r * 4);
    if (state.microMode === "thermal") {
      nodeGradient.addColorStop(0, "rgba(244,184,74,0.95)");
      nodeGradient.addColorStop(1, "rgba(255,93,108,0)");
    } else if (state.microMode === "electron") {
      nodeGradient.addColorStop(0, "rgba(255,255,255,0.75)");
      nodeGradient.addColorStop(1, "rgba(80,90,100,0)");
    } else if (state.microMode === "atomic") {
      nodeGradient.addColorStop(0, "rgba(125,115,255,0.95)");
      nodeGradient.addColorStop(1, "rgba(20,201,220,0)");
    } else {
      nodeGradient.addColorStop(0, "rgba(20,201,220,0.9)");
      nodeGradient.addColorStop(1, "rgba(20,201,220,0)");
    }
    ctx.fillStyle = nodeGradient;
    ctx.beginPath();
    ctx.arc(node.x, node.y, node.r * 4, 0, Math.PI * 2);
    ctx.fill();
  });

  if (product.id === "barg-panel" || product.id === "geo-road") {
    ctx.strokeStyle = state.microMode === "thermal" ? "rgba(244,184,74,0.5)" : "rgba(190,220,235,0.46)";
    ctx.lineWidth = 2;
    for (let i = 0; i < 20; i += 1) {
      ctx.beginPath();
      const x = rand() * w;
      const y = rand() * h;
      ctx.moveTo(x, y);
      ctx.lineTo(x + (rand() - 0.5) * 150, y + (rand() - 0.5) * 120);
      ctx.stroke();
    }
  }
}

document.addEventListener("click", (event) => {
  const target = event.target.closest("[data-action]");
  if (!target) return;
  event.preventDefault();
  const action = target.dataset.action;
  const id = target.dataset.id;

  if (action === "go-start") {
    state.screen = "start";
    state.drawer = false;
    state.settingsOpen = false;
    state.historyOpen = false;
    state.favoritesOpen = false;
    state.exportModal = null;
    setHomeRoute(false);
    render();
  }
  if (action === "new-project") {
    state.screen = "start";
    setHomeRoute(false);
    state.zone = null;
    state.method = null;
    state.activeProductId = null;
    state.activeTab = "overview";
    state.productVariantLimit = INITIAL_PRODUCT_VARIANT_LIMIT;
    state.input = "";
    state.inferredZones = [];
    state.inferredSector = null;
    state.assistantMessages = [];
    state.drawer = false;
    state.settingsOpen = false;
    state.historyOpen = false;
    state.favoritesOpen = false;
    state.exportModal = null;
    render();
  }
  if (action === "analyze-input") {
    state.assistantMessages = [];
    analyzeInputAndAdvance();
    render();
  }
  if (action === "select-sector") {
    state.sector = id;
    state.inferredZones = [];
    state.inferredSector = id;
    state.screen = "zone";
    state.assistantMessages = [];
    render();
  }
  if (action === "set-sector-only") {
    state.sector = id;
    state.inferredSector = id;
    if (state.zone && state.zone !== "universal" && !isZoneSelectable(state.zone, state.sector)) {
      state.zone = null;
      state.screen = "zone";
    }
    render();
  }
  if (action === "select-zone") {
    if (!isZoneSelectable(id)) {
      return;
    }
    state.zone = id;
    state.screen = "material";
    state.assistantMessages = [];
    render();
  }
  if (action === "skip-zone") {
    state.zone = "universal";
    state.screen = "material";
    state.assistantMessages = [];
    render();
  }
  if (action === "go-material") {
    state.screen = "material";
    render();
  }
  if (action === "go-method") {
    state.screen = "method";
    render();
  }
  if (action === "select-method") {
    startProcessing(id);
  }
  if (action === "go-products") {
    state.screen = "products";
    render();
  }
  if (action === "show-more-products") {
    state.productVariantLimit = Math.min(
      rankedProducts().length,
      (state.productVariantLimit || INITIAL_PRODUCT_VARIANT_LIMIT) + PRODUCT_VARIANT_BATCH
    );
    render();
  }
  if (action === "collapse-products") {
    state.productVariantLimit = INITIAL_PRODUCT_VARIANT_LIMIT;
    render();
  }
  if (action === "open-product") {
    state.activeProductId = id;
    state.activeTab = "overview";
    state.screen = "detail";
    state.assistantMessages = [];
    render();
  }
  if (action === "set-tab") {
    state.activeTab = id;
    render();
  }
  if (action === "set-micro") {
    state.microMode = id;
    render();
  }
  if (action === "regenerate-photos") {
    state.photoSeed += 1;
    render();
  }
  if (action === "set-depth") {
    state.depth = id;
    render();
  }
  if (action === "set-constraint") {
    state.constraints[target.dataset.group] = id;
    render();
  }
  if (action === "open-settings") {
    state.settingsOpen = true;
    state.settingsPicker = null;
    state.drawer = false;
    state.historyOpen = false;
    state.favoritesOpen = false;
    state.exportModal = null;
    render();
  }
  if (action === "toggle-theme") {
    const settings = normalizedSettings();
    state.settings = {
      ...settings,
      theme: settings.theme === "light" ? "dark" : "light"
    };
    writeJson("stroygen:settings", state.settings);
    render();
  }
  if (action === "close-settings") {
    state.settingsOpen = false;
    state.settingsPicker = null;
    render();
  }
  if (action === "toggle-settings-picker") {
    const picker = target.dataset.picker;
    state.settingsPicker = state.settingsPicker === picker ? null : picker;
    render();
  }
  if (action === "choose-settings-region") {
    if (rdRegionOptions.some((item) => item.id === id)) {
      state.settings.region = id;
      state.settingsPicker = null;
      writeJson("stroygen:settings", normalizedSettings());
      render();
    }
  }
  if (action === "choose-settings-language") {
    if (languageOptions.some((item) => item.id === id)) {
      state.settings = {
        ...normalizedSettings(),
        language: id
      };
      state.technologist.language = id;
      state.assistantMessages = [];
      state.cloudImageCache = {};
      state.cloudImagePending = {};
      state.settingsPicker = null;
      writeJson("stroygen:settings", state.settings);
      const thread = activeTechnologistThread();
      if (thread?.messages.length === 1 && thread.messages[0].id.includes("welcome")) {
        thread.messages = [technologistWelcomeMessage()];
        updateTechnologistThread(thread);
      }
      saveTechnologistState();
      render();
    }
  }
  if (action === "choose-settings-theme") {
    if (["dark", "light"].includes(id)) {
      state.settings = {
        ...normalizedSettings(),
        theme: id
      };
      writeJson("stroygen:settings", state.settings);
      render();
    }
  }
  if (action === "apply-settings") {
    persistSettingsFromControls();
    state.settingsOpen = false;
    state.settingsPicker = null;
    render();
  }
  if (action === "toggle-drawer") {
    state.drawer = !state.drawer;
    state.historyOpen = false;
    state.favoritesOpen = false;
    state.settingsOpen = false;
    state.exportModal = null;
    render();
  }
  if (action === "ask-assistant") {
    const question = assistantQuestions()[Number(id)];
    submitAssistantQuestion(question);
  }
  if (action === "send-assistant") {
    submitAssistantQuestion(document.querySelector("#assistantInput")?.value);
  }
  if (action === "close-drawer") {
    state.drawer = false;
    render();
  }
  if (action === "toggle-favorite") {
    toggleFavorite(id || activeProduct().id);
    render();
  }
  if (action === "export-report") {
    exportReport();
  }
  if (action === "set-export-section") {
    if (state.exportModal && exportReportSections.some(([sectionId]) => sectionId === id)) {
      state.exportModal.section = id;
      render();
    }
  }
  if (action === "close-export-modal") {
    state.exportModal = null;
    render();
  }
  if (action === "copy-export-report") {
    copyPreparedReport();
  }
  if (action === "open-export-report") {
    openPreparedReport();
  }
  if (action === "download-export-report") {
    downloadPreparedReport();
  }
  if (action === "show-history") {
    showHistory();
  }
  if (action === "close-history") {
    state.historyOpen = false;
    render();
  }
  if (action === "clear-history") {
    state.history = [];
    writeJson("stroygen:history", state.history);
    render();
  }
  if (action === "remove-history-record") {
    state.history = state.history.filter((record) => String(record.id) !== String(id));
    writeJson("stroygen:history", state.history);
    render();
  }
  if (action === "open-history-record") {
    const record = state.history.find((item) => String(item.id) === String(id));
    if (record?.productId) openStoredProduct(record.productId);
  }
  if (action === "show-favorites") {
    showFavorites();
  }
  if (action === "close-favorites") {
    state.favoritesOpen = false;
    render();
  }
  if (action === "clear-favorites") {
    state.favorites = [];
    writeJson("stroygen:favorites", state.favorites);
    render();
  }
  if (action === "remove-favorite-record") {
    state.favorites = state.favorites.filter((item) => item !== id);
    writeJson("stroygen:favorites", state.favorites);
    render();
  }
  if (action === "open-favorite-record") {
    openStoredProduct(id);
  }
  if (action === "open-technologist") {
    openTechnologistModule(true);
  }
  if (action === "open-admin") {
    window.BuildingGenAnalytics?.track?.("module_selected", { module: "admin", action: "open-admin-button" });
    window.location.href = "/admin";
  }
  if (action === "tech-new-dialog") {
    newTechnologistDialog();
  }
  if (action === "tech-clear-dialog") {
    clearTechnologistDialog();
  }
  if (action === "tech-delete-thread") {
    deleteTechnologistThread(id);
  }
  if (action === "tech-select-thread") {
    selectTechnologistThread(id);
  }
  if (action === "tech-set-language") {
    if (technologistLanguageOptions().some((item) => item.id === id)) {
      state.technologist.language = id;
      state.assistantMessages = [];
      if (languageOptions.some((item) => item.id === id)) {
        state.settings = {
          ...normalizedSettings(),
          language: id
        };
        state.cloudImageCache = {};
        state.cloudImagePending = {};
        writeJson("stroygen:settings", state.settings);
      }
      const thread = activeTechnologistThread();
      if (thread?.messages.length === 1 && thread.messages[0].id.includes("welcome")) {
        thread.messages = [technologistWelcomeMessage()];
        updateTechnologistThread(thread);
      }
      saveTechnologistState();
      render();
    }
  }
  if (action === "tech-set-provider") {
    if (technologistProviderOptions().some((item) => item.id === id)) {
      state.technologist.provider = id;
      saveTechnologistState();
      render();
      loadIntegrationStatus(true);
    }
  }
  if (action === "tech-use-prompt") {
    state.technologist.input = target.dataset.prompt || "";
    render();
  }
  if (action === "tech-send") {
    sendTechnologistMessage(document.querySelector("#techInput")?.value);
  }
  if (action === "tech-copy-last") {
    copyTechnologistText(lastTechnologistAssistantMessage()?.text);
  }
  if (action === "tech-copy-message") {
    const thread = activeTechnologistThread();
    const message = thread?.messages.find((item) => item.id === id);
    copyTechnologistText(message?.text);
  }
  if (action === "tech-save-message") {
    saveTechnologistMessage(id);
  }
  if (action === "tech-rate-message") {
    rateTechnologistMessage(id, target.dataset.rating);
  }
});

document.addEventListener("input", (event) => {
  const input = event.target;
  if (input.id === "projectInput") {
    state.input = input.value;
  }
  if (input.id === "techInput") {
    state.technologist.input = input.value;
  }
  if (input.id === "settingsTokens") {
    state.settings.tokens = clamp(Number(input.value) || defaultSettings.tokens, 8000, 64000);
    const valueNode = document.querySelector("#settingsTokensValue");
    if (valueNode) valueNode.textContent = `${state.settings.tokens.toLocaleString(selectedLanguageOption().locale || "ru-RU")} tokens`;
  }
  if (input.id === "settingsTemperature") {
    const value = Number(input.value);
    state.settings.temperature = clamp(Number.isFinite(value) ? value : defaultSettings.temperature, 0, 1);
  }
  if (input.id === "settingsGrounding") {
    state.settings.grounding = Boolean(input.checked);
  }
  if (input.id === "techLanguage") {
    state.technologist.language = input.value;
    saveTechnologistState();
  }
});

document.addEventListener("change", (event) => {
  const input = event.target;
  if (input.id === "settingsRegion") {
    state.settings.region = input.value;
  }
  if (input.id === "settingsGrounding") {
    state.settings.grounding = Boolean(input.checked);
  }
  if (input.id === "techLanguage") {
    state.technologist.language = input.value;
    saveTechnologistState();
  }
});

document.addEventListener("keydown", (event) => {
  const input = event.target;
  if (input.id === "assistantInput" && event.key === "Enter") {
    event.preventDefault();
    submitAssistantQuestion(input.value);
  }
  if (input.id === "techInput" && event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
    event.preventDefault();
    sendTechnologistMessage(input.value);
  }
  if (event.key === "Escape" && state.settingsOpen) {
    state.settingsOpen = false;
    render();
  }
  if (event.key === "Escape" && (state.historyOpen || state.favoritesOpen)) {
    state.historyOpen = false;
    state.favoritesOpen = false;
    render();
  }
  if (event.key === "Escape" && state.exportModal) {
    state.exportModal = null;
    render();
  }
});

window.addEventListener("popstate", () => {
  state.screen = "start";
  applyRouteFromLocation();
  render();
});

applyRouteFromLocation();
render();
loadIntegrationStatus();
