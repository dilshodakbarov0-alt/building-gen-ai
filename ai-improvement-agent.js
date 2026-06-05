const analytics = require("./analytics-store.js");

const DEFAULT_PERIOD_DAYS = 30;
const AGENT_NAME = "AI Improvement Agent";
const VALID_TASK_STATUSES = ["new", "reviewed", "approved", "in_progress", "done", "rejected"];
const VALID_MODES = ["observe", "analyze", "recommend", "draft_fix", "admin_approval_required"];
const VALID_PROPOSAL_STATUSES = [
  "draft",
  "waiting_admin_review",
  "approved",
  "rejected",
  "needs_revision",
  "applied_to_staging",
  "applied_to_production",
  "rolled_back"
];
const DEFAULT_FEATURE_FLAGS = [
  { key: "enable_ai_improvement_agent", enabled: true },
  { key: "enable_ai_agent_auto_analysis", enabled: true },
  { key: "enable_ai_agent_staging_apply", enabled: true },
  { key: "enable_new_cost_optimization_module", enabled: false },
  { key: "enable_prompt_version_v2", enabled: false },
  { key: "enable_new_material_analytics_dashboard", enabled: false }
];

let schedulerTimer = null;
let lastDailyRunKey = null;
let lastWeeklyRunKey = null;

function nowIso() {
  return new Date().toISOString();
}

function inLastDays(value, days) {
  if (!value) return false;
  return Date.now() - new Date(value).getTime() <= days * 86400000;
}

function normalizeText(value) {
  return String(value || "").trim();
}

function lower(value) {
  return normalizeText(value).toLowerCase();
}

function safeArray(value) {
  return Array.isArray(value) ? value : [];
}

function groupCount(rows, keyFn) {
  const map = new Map();
  for (const row of rows) {
    const key = keyFn(row);
    if (!key) continue;
    map.set(key, (map.get(key) || 0) + 1);
  }
  return [...map.entries()].map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count);
}

function average(values) {
  const clean = values.map(Number).filter((value) => Number.isFinite(value));
  if (!clean.length) return null;
  return clean.reduce((sum, value) => sum + value, 0) / clean.length;
}

function tokens(text) {
  const stopwords = new Set([
    "как",
    "что",
    "для",
    "надо",
    "нужно",
    "можно",
    "это",
    "если",
    "при",
    "или",
    "the",
    "and",
    "for",
    "with",
    "from",
    "need",
    "make",
    "материал",
    "материалы",
    "технология",
    "производство"
  ]);
  return lower(text)
    .replace(/[^\p{L}\p{N}\s-]/gu, " ")
    .split(/\s+/)
    .map((word) => word.trim())
    .filter((word) => word.length >= 4 && !stopwords.has(word))
    .slice(0, 18);
}

function detectGoal(prompt, requestType) {
  const text = lower(prompt);
  if (requestType === "cost_optimization" || /себестоим|удешев|эконом|cost|price|maliyet/.test(text)) return "cost_reduction";
  if (requestType === "recipe_generation" || /рецепт|состав|дозиров|formulation|mix design/.test(text)) return "recipe_generation";
  if (requestType === "technology_improvement" || /улучш|модерниз|линия|process|technology/.test(text)) return "technology_improvement";
  if (requestType === "defect_analysis" || /брак|трещ|крош|defect|crack/.test(text)) return "defect_analysis";
  if (requestType === "standard_check" || /гост|iso|astm|en |gb|standard/.test(text)) return "standard_check";
  if (requestType === "comparison" || /сравн|аналог|compare|versus/.test(text)) return "comparison";
  if (requestType === "lab_plan" || /испыт|лаборат|test|protocol/.test(text)) return "lab_plan";
  if (requestType === "report_generation" || /отчет|паспорт|техкарт|report|datasheet/.test(text)) return "technical_document";
  return requestType || "general_question";
}

function weaknessType(feedback, response, request) {
  const text = lower([feedback?.feedback_text, feedback?.error_type, response?.response_text, request?.user_prompt].join(" "));
  if (/мало цифр|нет цифр|no numbers|calculation|расчет|расчёт/.test(text)) return "missing_numbers_or_calculation";
  if (/стандарт|гост|iso|astm|en |gb|норматив/.test(text)) return "missing_standard_logic";
  if (/общий|слишком общий|general|vague|не конкрет/.test(text)) return "too_generic";
  if (/рецепт|состав|дозиров/.test(text)) return "weak_recipe_detail";
  if (/оборуд|линия|параметр|температур|режим/.test(text)) return "weak_production_parameters";
  if (/себестоим|цена|эконом/.test(text)) return "weak_economics";
  if (/язык|перевод|араб|китай|узбек|turkish|language/.test(text)) return "language_quality_issue";
  return feedback?.error_type || "unspecified_low_quality";
}

function similarityKey(request) {
  const material = lower(request.extracted_material || "unknown_material").replace(/\s+/g, "_");
  const goal = detectGoal(request.user_prompt, request.request_type);
  const words = tokens(request.user_prompt).slice(0, 5).join("_");
  return `${goal}:${material}:${words}`;
}

function clusterRequests(requests) {
  const map = new Map();
  for (const request of requests) {
    const goal = detectGoal(request.user_prompt, request.request_type);
    const material = request.extracted_material || "unknown material";
    const intentKey = `${goal}:${lower(material)}`;
    const key = intentKey === "general_question:unknown material" ? similarityKey(request) : intentKey;
    if (!map.has(key)) {
      map.set(key, {
        key,
        goal,
        material,
        count: 0,
        request_ids: [],
        examples: [],
        keywords: new Map()
      });
    }
    const cluster = map.get(key);
    cluster.count += 1;
    cluster.request_ids.push(request.id);
    if (cluster.examples.length < 5) cluster.examples.push(request.user_prompt);
    for (const word of tokens(request.user_prompt)) cluster.keywords.set(word, (cluster.keywords.get(word) || 0) + 1);
  }
  return [...map.values()]
    .map((cluster) => ({
      ...cluster,
      keywords: [...cluster.keywords.entries()].sort((a, b) => b[1] - a[1]).slice(0, 10).map(([word, count]) => ({ word, count }))
    }))
    .sort((a, b) => b.count - a.count);
}

function buildContext(periodDays = DEFAULT_PERIOD_DAYS) {
  const store = analytics.readStore();
  const periodFilter = (row) => inLastDays(row.created_at, periodDays);
  const requests = store.tables.ai_requests.filter(periodFilter);
  const responses = store.tables.ai_responses.filter(periodFilter);
  const feedback = store.tables.ai_feedback.filter(periodFilter);
  const events = store.tables.analytics_events.filter(periodFilter);
  const materialLogs = store.tables.material_interest_logs.filter(periodFilter);
  const errors = store.tables.ai_errors.filter(periodFilter);
  const responseByRequest = new Map();
  for (const response of store.tables.ai_responses) {
    if (!responseByRequest.has(response.request_id)) responseByRequest.set(response.request_id, []);
    responseByRequest.get(response.request_id).push(response);
  }
  const requestById = new Map(store.tables.ai_requests.map((row) => [row.id, row]));
  const responseById = new Map(store.tables.ai_responses.map((row) => [row.id, row]));
  return {
    store,
    periodDays,
    requests,
    responses,
    feedback,
    events,
    materialLogs,
    errors,
    responseByRequest,
    requestById,
    responseById
  };
}

function analyzeUserNeeds(options = {}) {
  const ctx = buildContext(options.periodDays || DEFAULT_PERIOD_DAYS);
  const topMaterials = analytics.materialsAnalytics().slice(0, 15);
  const topTasks = groupCount(ctx.requests, (row) => row.request_type).slice(0, 12);
  const topProblems = groupCount(ctx.requests, (row) => row.extracted_problem).slice(0, 12);
  const topIndustries = groupCount(ctx.events, (row) => row.industry_id || row.metadata?.sector).slice(0, 12);
  const clusters = clusterRequests(ctx.requests);
  const lightweightMaterials = ["газоблок", "пеноблок", "полистиролбетон", "aerated concrete", "foam concrete", "polystyrene concrete"];
  const costLightweight = ctx.requests.filter((row) => {
    const material = lower(row.extracted_material || row.user_prompt);
    return row.request_type === "cost_optimization" && lightweightMaterials.some((item) => material.includes(lower(item)));
  });
  const standardsDemand = ctx.requests.filter((row) => row.request_type === "standard_check");
  const labDemand = ctx.requests.filter((row) => row.request_type === "lab_plan");
  const equipmentDemand = ctx.requests.filter((row) => /оборуд|линия|станок|сушил|смесител|press|mixer|dryer|line/i.test(row.user_prompt || ""));
  const newNeeds = [];
  if (costLightweight.length >= 3) {
    newNeeds.push({
      title: "Cost Optimization for Lightweight Concrete Materials",
      category: "monetization_opportunity",
      requests_count: costLightweight.length,
      materials: lightweightMaterials,
      suggested_module: "Cost Optimization for Lightweight Concrete Materials"
    });
  }
  if (standardsDemand.length >= 3) {
    newNeeds.push({
      title: "Standards/RAG knowledge base",
      category: "missing_standard",
      requests_count: standardsDemand.length,
      suggested_module: "GOST / ISO / ASTM / EN / GB Standards Navigator"
    });
  }
  if (labDemand.length >= 3) {
    newNeeds.push({
      title: "Laboratory Plan Generator",
      category: "new_feature",
      requests_count: labDemand.length,
      suggested_module: "R&D lab plan and DOE matrix"
    });
  }
  if (equipmentDemand.length >= 2) {
    newNeeds.push({
      title: "Equipment and Production Line Finder",
      category: "new_feature",
      requests_count: equipmentDemand.length,
      suggested_module: "Equipment price ranges, suppliers, capacity and process parameters"
    });
  }
  for (const cluster of clusters.filter((item) => item.count >= 4).slice(0, 5)) {
    newNeeds.push({
      title: `Repeated need: ${cluster.goal} / ${cluster.material}`,
      category: cluster.goal === "cost_reduction" ? "monetization_opportunity" : "product_feature_request",
      requests_count: cluster.count,
      keywords: cluster.keywords,
      suggested_module: `Focused workflow for ${cluster.material} (${cluster.goal})`
    });
  }
  return {
    analyzed_requests: ctx.requests.length,
    analyzed_events: ctx.events.length,
    top_materials: topMaterials,
    top_tasks: topTasks,
    top_problems: topProblems,
    top_industries: topIndustries,
    request_clusters: clusters.slice(0, 20),
    new_user_needs: newNeeds
  };
}

function analyzeAIWeaknesses(options = {}) {
  const ctx = buildContext(options.periodDays || DEFAULT_PERIOD_DAYS);
  const badFeedback = ctx.feedback.filter((row) => Number(row.rating) <= 2);
  const joinedBad = badFeedback.map((row) => {
    const request = ctx.requestById.get(row.request_id) || {};
    const response = ctx.responseById.get(row.response_id) || safeArray(ctx.responseByRequest.get(row.request_id))[0] || {};
    return {
      feedback: row,
      request,
      response,
      weakness_type: weaknessType(row, response, request)
    };
  });
  const lowConfidence = ctx.responses.filter((row) => Number(row.confidence_score || 0) > 0 && Number(row.confidence_score) < 0.55);
  const standardRequestsWithoutSources = ctx.requests.filter((request) => {
    if (request.request_type !== "standard_check") return false;
    const responses = safeArray(ctx.responseByRequest.get(request.id));
    return !responses.some((response) => safeArray(response.used_standards).length || /ГОСТ|ISO|ASTM|EN|GB|DIN|BS/i.test(response.response_text || ""));
  });
  const weakByType = groupCount(joinedBad, (row) => row.weakness_type).slice(0, 12);
  const weakThemes = clusterRequests(joinedBad.map((row) => row.request).filter((row) => row.id)).slice(0, 12);
  const promptImprovements = [];
  if (weakByType.some((row) => row.name === "missing_numbers_or_calculation")) {
    promptImprovements.push({
      problem: "Users report missing numbers or weak calculations.",
      new_instruction: "For technical answers, always include realistic parameter ranges, preliminary recipe ranges, expected properties, cost drivers, laboratory validation plan and risk notes.",
      expected_effect: "More concrete engineering answers and fewer low ratings about vague output."
    });
  }
  if (standardRequestsWithoutSources.length) {
    promptImprovements.push({
      problem: "Standard-check requests do not always include enough standard logic.",
      new_instruction: "When standards are requested, separate possible standards, indicators to test, required protocols, and final certification warning. Never claim compliance without lab protocols.",
      expected_effect: "Safer international-standard answers and clearer certification boundaries."
    });
  }
  if (weakByType.some((row) => row.name === "weak_production_parameters")) {
    promptImprovements.push({
      problem: "Production answers need more equipment parameters.",
      new_instruction: "For production questions, include equipment map, capacity range, moisture/temperature/time controls, critical control points, and defect-prevention checks.",
      expected_effect: "More useful plant-level recommendations."
    });
  }
  return {
    bad_feedback_count: badFeedback.length,
    average_rating: average(ctx.feedback.map((row) => row.rating)),
    weak_by_type: weakByType,
    weak_themes: weakThemes,
    low_confidence_responses: lowConfidence.slice(0, 20),
    missing_standard_sources: standardRequestsWithoutSources.slice(0, 20),
    prompt_improvements: promptImprovements,
    examples: joinedBad.slice(0, 20).map((row) => ({
      request_id: row.request.id,
      response_id: row.response.id,
      weakness_type: row.weakness_type,
      prompt: row.request.user_prompt,
      rating: row.feedback.rating,
      feedback: row.feedback.feedback_text,
      response_preview: normalizeText(row.response.response_text).slice(0, 700)
    }))
  };
}

function analyzeProductUX(options = {}) {
  const ctx = buildContext(options.periodDays || DEFAULT_PERIOD_DAYS);
  const byType = groupCount(ctx.events, (row) => row.event_type);
  const byModule = groupCount(ctx.events, (row) => row.module_id || row.metadata?.module);
  const sessions = new Map();
  for (const event of ctx.events) {
    const key = event.metadata?.session_id || event.anonymous_id || event.user_id || "unknown";
    if (!sessions.has(key)) sessions.set(key, []);
    sessions.get(key).push(event);
  }
  const sessionSummaries = [...sessions.values()].map((events) => {
    const types = new Set(events.map((event) => event.event_type));
    const modules = new Set(events.map((event) => event.module_id || event.metadata?.module).filter(Boolean));
    return {
      started_prompt: types.has("prompt_submitted"),
      got_response: types.has("ai_response_generated"),
      created_project: types.has("project_created"),
      report_generated: types.has("report_generated"),
      modules: [...modules],
      last_event: events.slice().sort((a, b) => String(a.created_at).localeCompare(String(b.created_at))).at(-1)?.event_type
    };
  });
  const promptSessions = sessionSummaries.filter((session) => session.started_prompt);
  const abandonedAfterPrompt = promptSessions.filter((session) => !session.got_response && !session.created_project && !session.report_generated);
  const expectedFeatures = [
    "report_generated",
    "feedback_submitted",
    "comparison_requested",
    "lab_plan_generated",
    "recipe_saved",
    "technology_saved",
    "standard_check_requested"
  ];
  const unusedFeatures = expectedFeatures.filter((type) => !ctx.events.some((event) => event.event_type === type));
  const errorGroups = groupCount(ctx.errors, (row) => row.error_type || row.message).slice(0, 10);
  const recommendations = [];
  const abandonmentRate = promptSessions.length ? abandonedAfterPrompt.length / promptSessions.length : 0;
  if (abandonmentRate > 0.35 && promptSessions.length >= 5) {
    recommendations.push({
      title: "Improve task completion after prompt submission",
      affected_module: "main-workflow",
      evidence: { prompt_sessions: promptSessions.length, abandoned: abandonedAfterPrompt.length, abandonment_rate: abandonmentRate },
      action: "Add clearer progress state, retry action, and result-saving guidance after AI generation."
    });
  }
  if (unusedFeatures.includes("feedback_submitted")) {
    recommendations.push({
      title: "Make AI feedback easier to submit",
      affected_module: "ai-technologist",
      evidence: { unused_feature: "feedback_submitted" },
      action: "Add visible like/dislike and correction form under each AI answer."
    });
  }
  if (unusedFeatures.includes("lab_plan_generated")) {
    recommendations.push({
      title: "Expose laboratory plan generator",
      affected_module: "r-and-d",
      evidence: { unused_feature: "lab_plan_generated" },
      action: "Add a lab plan CTA in product reports and AI Technologist answers."
    });
  }
  return {
    analyzed_events: ctx.events.length,
    event_types: byType,
    modules: byModule,
    sessions_analyzed: sessionSummaries.length,
    prompt_sessions: promptSessions.length,
    abandonment_rate_after_prompt: abandonmentRate,
    unused_features: unusedFeatures,
    repeated_errors: errorGroups,
    recommendations
  };
}

function analyzeTechnologistMemory(options = {}) {
  const ctx = buildContext(options.periodDays || DEFAULT_PERIOD_DAYS);
  const memory = ctx.store.tables.technologist_memory;
  const lessons = ctx.store.tables.technologist_lessons;
  const verified = ctx.store.tables.technologist_verified_results;
  const byType = groupCount(memory, (row) => row.memory_type);
  const byVerification = groupCount(memory, (row) => row.verification_status);
  const successfulRecipes = memory.filter((row) => row.memory_type === "successful_recipe" || row.verification_status === "lab_verified" || row.verification_status === "expert_verified");
  const weakOrHypothesis = memory.filter((row) => ["hypothesis", "ai_generated", "user_claim"].includes(row.verification_status));
  const rejected = memory.filter((row) => row.verification_status === "rejected" || row.memory_type === "failed_recipe");
  const unreliableCandidates = [...weakOrHypothesis, ...rejected].slice(0, 25).map((row) => ({
    id: row.id,
    title: row.title,
    memory_type: row.memory_type,
    verification_status: row.verification_status,
    reason: row.verification_status === "rejected" ? "Rejected knowledge should not guide production recommendations." : "Needs lab/expert verification before use as a strong recommendation."
  }));
  return {
    memory_count: memory.length,
    lessons_count: lessons.length,
    verified_results_count: verified.length,
    by_type: byType,
    by_verification: byVerification,
    successful_recipes: successfulRecipes.slice(0, 20),
    hypotheses_or_unverified: weakOrHypothesis.slice(0, 20),
    unreliable_candidates: unreliableCandidates,
    recommendation: memory.length
      ? "Use only lab_verified/expert_verified records as strong evidence; keep hypotheses visible but clearly marked."
      : "Start feeding corrected answers, lab protocols, successful recipes and rejected experiments into technologist_memory."
  };
}

function upsertByTitle(table, record) {
  const store = analytics.readStore();
  const existing = store.tables[table].find(
    (row) =>
      row.title === record.title &&
      (table !== "ai_improvement_tasks" || !["done", "rejected"].includes(row.status))
  );
  if (existing) return analytics.updateById(table, existing.id, record);
  return analytics.insert(table, record);
}

function createTask(record) {
  return upsertByTitle("ai_improvement_tasks", {
    status: "new",
    created_by_agent: true,
    priority: "medium",
    risk_level: "low",
    ...record
  });
}

function createPattern(record) {
  return upsertByTitle("ai_detected_patterns", {
    status: "new",
    confidence_score: 0.6,
    ...record
  });
}

function envFlagOverride(key) {
  const candidates = [key.toUpperCase()];
  if (key === "enable_ai_improvement_agent") candidates.push("AI_IMPROVEMENT_AGENT_ENABLED");
  for (const name of candidates) {
    if (process.env[name] === undefined) continue;
    const raw = String(process.env[name]).trim().toLowerCase();
    if (["true", "1", "yes", "on"].includes(raw)) return true;
    if (["false", "0", "no", "off"].includes(raw)) return false;
  }
  return null;
}

function featureFlags() {
  const flags = safeArray(analytics.readStore().tables.feature_flags);
  return DEFAULT_FEATURE_FLAGS.map((fallback) => {
    const stored = flags.find((flag) => flag.key === fallback.key || flag.id === fallback.key);
    const envOverride = envFlagOverride(fallback.key);
    return {
      id: stored?.id || fallback.key,
      key: fallback.key,
      enabled: envOverride === null ? (stored ? Boolean(stored.enabled) : fallback.enabled) : envOverride,
      description: stored?.description || "",
      source: envOverride === null ? (stored?.source || "system_default") : "env_override",
      updated_at: stored?.updated_at || null
    };
  });
}

function isFeatureEnabled(key) {
  const flag = featureFlags().find((item) => item.key === key);
  return flag ? Boolean(flag.enabled) : false;
}

function setFeatureFlag(key, enabled, context = {}) {
  const store = analytics.readStore();
  const existing = safeArray(store.tables.feature_flags).find((flag) => flag.key === key || flag.id === key);
  const patch = {
    key,
    enabled: Boolean(enabled),
    source: context.source || "agent_change_control",
    changed_by: context.changed_by || null,
    proposal_id: context.proposal_id || null
  };
  if (existing) return analytics.updateById("feature_flags", existing.id, patch);
  return analytics.insert("feature_flags", { id: key, ...patch });
}

function adminLearningNotes(limit = 8) {
  return safeArray(analytics.readStore().tables.agent_admin_feedback)
    .filter((row) => row.agent_should_learn !== false && row.comment)
    .slice()
    .sort((a, b) => String(b.created_at || "").localeCompare(String(a.created_at || "")))
    .slice(0, limit)
    .map((row) => ({
      proposal_id: row.proposal_id,
      feedback_type: row.feedback_type,
      comment: row.comment,
      created_at: row.created_at
    }));
}

function riskForTask(task = {}) {
  const text = lower([task.title, task.description, task.recommended_action, task.affected_module, task.category].join(" "));
  if (/auth|authorization|billing|payment|tariff|delete user|production database|core architecture|rls|security/i.test(text)) return "high";
  if (["database_improvement", "missing_standard", "new_feature", "prompt_improvement", "ai_technologist_improvement"].includes(task.category)) return "medium";
  if (task.risk_level === "high" || task.risk_level === "medium" || task.risk_level === "low") return task.risk_level;
  return "low";
}

function featureFlagForTask(task = {}) {
  const text = lower([task.title, task.description, task.recommended_action, task.affected_module, task.category].join(" "));
  if (/cost optimization|cost_optimization|cost|СЃРµР±РµСЃС‚РѕРёРј|СЌРєРѕРЅРѕРј/.test(text)) return "enable_new_cost_optimization_module";
  if (task.category === "prompt_improvement" || /prompt/.test(text)) return "enable_prompt_version_v2";
  if (task.category === "ui_improvement" || /dashboard|analytics/.test(text)) return "enable_new_material_analytics_dashboard";
  return null;
}

function versionTypeForProposal(proposal = {}) {
  const category = proposal.category || "";
  if (category === "prompt_improvement") return "prompt";
  if (category === "database_improvement") return "database_migration";
  if (category === "missing_standard") return "rag_settings";
  if (category === "ui_improvement") return "ui_config";
  if (category === "new_feature" || category === "monetization_opportunity") return "module_config";
  if (category === "analytics_improvement") return "analytics_rule";
  return "system_setting";
}

function proposalStatusForMode(mode) {
  if (mode === "draft_fix") return "draft";
  return "waiting_admin_review";
}

function buildChangeProposalFromTask(task, analyses = {}, options = {}) {
  const riskLevel = riskForTask(task);
  const featureFlag = featureFlagForTask(task);
  const learningNotes = adminLearningNotes();
  return {
    title: task.title,
    description: task.description || task.recommended_action || "",
    category: task.category || "ui_improvement",
    priority: task.priority || "medium",
    risk_level: riskLevel,
    affected_module: task.affected_module || "Building Gen AI",
    current_state: {
      task_id: task.id,
      current_status: task.status || "new",
      current_limitation: task.description || "The improvement is currently handled manually or as a generic workflow.",
      feature_flag: featureFlag ? featureFlags().find((flag) => flag.key === featureFlag) || null : null
    },
    proposed_change: {
      solution: task.recommended_action || task.description || "Prepare a safe implementation plan.",
      change_mode: options.mode || "recommend",
      feature_flag: featureFlag,
      admin_approval_required: true,
      staging_required: riskLevel !== "low",
      draft_fix: {
        technical_plan: task.recommended_action || "",
        affected_files_or_modules: [task.affected_module || "unknown"],
        do_not_apply_automatically: true
      }
    },
    evidence: {
      task_evidence: task.evidence || {},
      source_task_id: task.id,
      period_days: options.periodDays || DEFAULT_PERIOD_DAYS,
      admin_learning_notes: learningNotes,
      latest_report_summary: summarizeReportPreview(analyses)
    },
    expected_impact: task.expected_impact || "Can improve product quality without changing production until admin approval.",
    rollback_plan: featureFlag
      ? `Rollback by disabling feature flag ${featureFlag} and restoring the previous version record.`
      : "Rollback by restoring the previous version record and marking this proposal as rolled_back.",
    status: proposalStatusForMode(options.mode),
    created_by_agent: true
  };
}

function summarizeReportPreview(analyses = {}) {
  return {
    top_material: analyses.user_needs?.top_materials?.[0]?.material_name || analyses.user_needs?.top_materials?.[0]?.name || null,
    top_task: analyses.user_needs?.top_tasks?.[0]?.name || null,
    top_weakness: analyses.ai_weaknesses?.weak_by_type?.[0]?.name || null
  };
}

function upsertChangeProposal(record) {
  const store = analytics.readStore();
  const existing = safeArray(store.tables.agent_change_proposals).find(
    (row) =>
      row.title === record.title &&
      !["rejected", "rolled_back", "applied_to_production"].includes(row.status)
  );
  if (!existing) return analytics.insert("agent_change_proposals", record);
  const patch = { ...record };
  if (["approved", "applied_to_staging", "applied_to_production"].includes(existing.status)) delete patch.status;
  return analytics.updateById("agent_change_proposals", existing.id, patch);
}

function generateChangeProposals(tasks, analyses = {}, options = {}) {
  if (!["recommend", "draft_fix", "admin_approval_required"].includes(options.mode || "recommend")) return [];
  return safeArray(tasks)
    .filter((task) => !["done", "rejected"].includes(task.status))
    .slice(0, 20)
    .map((task) => upsertChangeProposal(buildChangeProposalFromTask(task, analyses, options)));
}

function listChangeProposals(filters = {}) {
  return safeArray(analytics.readStore().tables.agent_change_proposals)
    .filter((row) => {
      if (filters.status && row.status !== filters.status) return false;
      if (filters.category && row.category !== filters.category) return false;
      if (filters.priority && row.priority !== filters.priority) return false;
      if (filters.risk_level && row.risk_level !== filters.risk_level) return false;
      return true;
    })
    .sort((a, b) => {
      const priorityRank = { high: 3, medium: 2, low: 1 };
      return (priorityRank[b.priority] || 0) - (priorityRank[a.priority] || 0) || String(b.created_at || "").localeCompare(String(a.created_at || ""));
    });
}

function getChangeProposal(id) {
  return safeArray(analytics.readStore().tables.agent_change_proposals).find((row) => String(row.id) === String(id)) || null;
}

function createApprovalRequest(proposal, requestedAction, approvalStatus, payload = {}) {
  return analytics.insert("agent_approval_requests", {
    proposal_id: proposal.id,
    requested_action: requestedAction,
    requested_by_agent: payload.requested_by_agent !== false,
    approval_status: approvalStatus,
    approved_by: approvalStatus === "approved" ? payload.admin_id || payload.approved_by || null : null,
    rejected_by: approvalStatus === "rejected" ? payload.admin_id || payload.rejected_by || null : null,
    admin_comment: payload.admin_comment || payload.comment || null,
    reviewed_at: ["approved", "rejected", "needs_revision"].includes(approvalStatus) ? nowIso() : null
  });
}

function updateProposalStatus(id, status, patch = {}) {
  const normalized = VALID_PROPOSAL_STATUSES.includes(status) ? status : "waiting_admin_review";
  return analytics.updateById("agent_change_proposals", id, {
    ...patch,
    status: normalized
  });
}

function requireProposal(id) {
  const proposal = getChangeProposal(id);
  if (!proposal) throw new Error("Change proposal not found");
  return proposal;
}

function approveProposal(id, payload = {}) {
  const proposal = requireProposal(id);
  const updated = updateProposalStatus(id, "approved", {
    reviewed_by: payload.admin_id || payload.reviewed_by || null,
    admin_comment: payload.admin_comment || payload.comment || proposal.admin_comment || null
  });
  createApprovalRequest(proposal, "approve", "approved", payload);
  if (payload.admin_comment || payload.comment) {
    recordAdminFeedback({
      proposal_id: id,
      admin_id: payload.admin_id || payload.reviewed_by || null,
      feedback_type: "approved",
      comment: payload.admin_comment || payload.comment
    });
  }
  return updated;
}

function rejectProposal(id, payload = {}) {
  const proposal = requireProposal(id);
  const updated = updateProposalStatus(id, "rejected", {
    reviewed_by: payload.admin_id || payload.reviewed_by || null,
    admin_comment: payload.admin_comment || payload.comment || proposal.admin_comment || null
  });
  createApprovalRequest(proposal, "reject", "rejected", payload);
  recordAdminFeedback({
    proposal_id: id,
    admin_id: payload.admin_id || payload.reviewed_by || null,
    feedback_type: "rejected",
    comment: payload.admin_comment || payload.comment || "Rejected without comment",
    agent_should_learn: payload.agent_should_learn !== false
  });
  return updated;
}

function reviseProposal(id, payload = {}) {
  const proposal = requireProposal(id);
  const updated = updateProposalStatus(id, "needs_revision", {
    reviewed_by: payload.admin_id || payload.reviewed_by || null,
    admin_comment: payload.admin_comment || payload.comment || "Needs revision"
  });
  createApprovalRequest(proposal, "revise", "needs_revision", payload);
  recordAdminFeedback({
    proposal_id: id,
    admin_id: payload.admin_id || payload.reviewed_by || null,
    feedback_type: "needs_revision",
    comment: payload.admin_comment || payload.comment || "Needs revision",
    agent_should_learn: payload.agent_should_learn !== false
  });
  return updated;
}

function createChangeVersion(proposal, payload = {}, environment = "staging", isActive = false) {
  const featureFlagKey = proposal.proposed_change?.feature_flag || null;
  const currentFlag = featureFlagKey ? featureFlags().find((flag) => flag.key === featureFlagKey) || null : null;
  return analytics.insert("agent_change_versions", {
    proposal_id: proposal.id,
    version_type: versionTypeForProposal(proposal),
    version_name: `${proposal.title} / ${environment}`,
    old_value: {
      ...(proposal.current_state || {}),
      feature_flag: currentFlag,
      previous_status: proposal.status
    },
    new_value: {
      ...(proposal.proposed_change || {}),
      environment,
      applied_status: environment === "production" ? "applied_to_production" : "applied_to_staging"
    },
    applied_by: payload.admin_id || payload.applied_by || null,
    applied_at: nowIso(),
    is_active: Boolean(isActive),
    environment
  });
}

function applyProposalToStaging(id, payload = {}) {
  if (!isFeatureEnabled("enable_ai_agent_staging_apply")) {
    throw new Error("Staging apply is disabled by feature flag enable_ai_agent_staging_apply");
  }
  const proposal = requireProposal(id);
  if (proposal.status !== "approved") {
    throw new Error("Proposal must be approved by admin before staging apply");
  }
  const version = createChangeVersion(proposal, payload, "staging", false);
  const updated = updateProposalStatus(id, "applied_to_staging", {
    reviewed_by: payload.admin_id || payload.applied_by || null
  });
  createApprovalRequest(proposal, "apply-staging", "approved", payload);
  return { proposal: updated, version };
}

function applyProposalToProduction(id, payload = {}) {
  const proposal = requireProposal(id);
  if (proposal.risk_level === "high" && proposal.status !== "applied_to_staging") {
    throw new Error("High-risk proposals must be applied to staging before production");
  }
  if (!["approved", "applied_to_staging"].includes(proposal.status)) {
    throw new Error("Proposal must be approved before production apply");
  }
  const version = createChangeVersion(proposal, payload, "production", true);
  const featureFlagKey = proposal.proposed_change?.feature_flag;
  let featureFlag = null;
  if (featureFlagKey) {
    featureFlag = setFeatureFlag(featureFlagKey, true, {
      source: "agent_production_apply",
      changed_by: payload.admin_id || payload.applied_by || null,
      proposal_id: proposal.id
    });
  }
  const updated = updateProposalStatus(id, "applied_to_production", {
    reviewed_by: payload.admin_id || payload.applied_by || null
  });
  createApprovalRequest(proposal, "apply-production", "approved", payload);
  return { proposal: updated, version, feature_flag: featureFlag };
}

function rollbackProposal(id, payload = {}) {
  const proposal = requireProposal(id);
  const versions = safeArray(analytics.readStore().tables.agent_change_versions)
    .filter((version) => String(version.proposal_id) === String(id))
    .sort((a, b) => String(b.applied_at || b.created_at || "").localeCompare(String(a.applied_at || a.created_at || "")));
  const version = payload.version_id ? versions.find((row) => String(row.id) === String(payload.version_id)) : versions.find((row) => row.is_active) || versions[0];
  if (!version) throw new Error("No change version is available for rollback");
  const featureFlagKey = proposal.proposed_change?.feature_flag;
  let restoredFlag = null;
  if (featureFlagKey && version.old_value?.feature_flag) {
    restoredFlag = setFeatureFlag(featureFlagKey, Boolean(version.old_value.feature_flag.enabled), {
      source: "agent_rollback",
      changed_by: payload.admin_id || payload.rollback_by || null,
      proposal_id: proposal.id
    });
  }
  analytics.updateById("agent_change_versions", version.id, { is_active: false });
  const rollback = analytics.insert("agent_rollbacks", {
    proposal_id: proposal.id,
    version_id: version.id,
    rollback_reason: payload.rollback_reason || payload.reason || "Admin requested rollback",
    rollback_by: payload.admin_id || payload.rollback_by || null,
    old_value_restored: version.old_value || {},
    rollback_status: "completed"
  });
  const updated = updateProposalStatus(id, "rolled_back", {
    reviewed_by: payload.admin_id || payload.rollback_by || null,
    admin_comment: payload.admin_comment || payload.comment || proposal.admin_comment || null
  });
  createApprovalRequest(proposal, "rollback", "approved", payload);
  recordAdminFeedback({
    proposal_id: id,
    admin_id: payload.admin_id || payload.rollback_by || null,
    feedback_type: "rollback",
    comment: payload.rollback_reason || payload.reason || "Rollback requested",
    agent_should_learn: true
  });
  return { proposal: updated, rollback, restored_feature_flag: restoredFlag };
}

function listChangeVersions(filters = {}) {
  return safeArray(analytics.readStore().tables.agent_change_versions)
    .filter((row) => !filters.proposal_id || String(row.proposal_id) === String(filters.proposal_id))
    .sort((a, b) => String(b.created_at || "").localeCompare(String(a.created_at || "")));
}

function listRollbacks(filters = {}) {
  return safeArray(analytics.readStore().tables.agent_rollbacks)
    .filter((row) => !filters.proposal_id || String(row.proposal_id) === String(filters.proposal_id))
    .sort((a, b) => String(b.created_at || "").localeCompare(String(a.created_at || "")));
}

function recordAdminFeedback(payload = {}) {
  const row = analytics.insert("agent_admin_feedback", {
    proposal_id: payload.proposal_id || payload.proposalId || null,
    admin_id: payload.admin_id || payload.adminId || null,
    feedback_type: payload.feedback_type || payload.feedbackType || "comment",
    comment: normalizeText(payload.comment || payload.admin_comment || payload.adminComment),
    agent_should_learn: payload.agent_should_learn !== false
  });
  analytics.insert("ai_detected_patterns", {
    pattern_type: "admin_learning",
    title: `Admin feedback: ${row.feedback_type}`,
    description: row.comment || "Admin feedback saved for future proposal behavior.",
    evidence: { feedback_id: row.id, proposal_id: row.proposal_id },
    confidence_score: 0.8,
    suggested_action: "Use this admin feedback to make future change proposals safer and more incremental.",
    status: "new"
  });
  return row;
}

function generateDetectedPatterns(analyses, periodDays) {
  const patterns = [];
  for (const cluster of safeArray(analyses.user_needs.request_clusters).filter((item) => item.count >= 3).slice(0, 8)) {
    patterns.push(
      createPattern({
        pattern_type: "repeated_user_need",
        title: `Repeated request cluster: ${cluster.goal} / ${cluster.material}`,
        description: `${cluster.count} similar requests appeared in the last ${periodDays} days.`,
        evidence: { cluster },
        confidence_score: Math.min(0.94, 0.55 + cluster.count / 30),
        suggested_action: `Create a focused workflow or stronger answer template for ${cluster.material} and ${cluster.goal}.`
      })
    );
  }
  for (const weakness of safeArray(analyses.ai_weaknesses.weak_by_type).filter((item) => item.count >= 2).slice(0, 8)) {
    patterns.push(
      createPattern({
        pattern_type: "ai_weakness",
        title: `AI weakness pattern: ${weakness.name}`,
        description: `${weakness.count} low-quality feedback signals match this weakness.`,
        evidence: { weakness, examples: analyses.ai_weaknesses.examples?.filter((item) => item.weakness_type === weakness.name).slice(0, 5) },
        confidence_score: Math.min(0.92, 0.58 + weakness.count / 20),
        suggested_action: "Convert this weakness into a prompt rule, RAG source gap, or UI support task."
      })
    );
  }
  for (const ux of safeArray(analyses.product_ux.recommendations)) {
    patterns.push(
      createPattern({
        pattern_type: "ux_improvement",
        title: ux.title,
        description: `UX signal found in the last ${periodDays} days.`,
        evidence: ux.evidence,
        confidence_score: 0.72,
        suggested_action: ux.action
      })
    );
  }
  return patterns;
}

function generateImprovementTasks(analyses, options = {}) {
  const tasks = [];
  const periodDays = options.periodDays || DEFAULT_PERIOD_DAYS;

  for (const need of safeArray(analyses.user_needs.new_user_needs)) {
    tasks.push(
      createTask({
        title: need.title,
        description: `Detected recurring user need in the last ${periodDays} days. Suggested module: ${need.suggested_module}.`,
        category: need.category === "missing_standard" ? "missing_standard" : need.category || "new_feature",
        priority: need.requests_count >= 8 ? "high" : "medium",
        affected_module: need.suggested_module,
        evidence: need,
        recommended_action: `Prepare product specification and implementation plan for "${need.suggested_module}".`,
        risk_level: need.category === "missing_standard" ? "medium" : "low",
        expected_impact: need.category === "monetization_opportunity"
          ? "Can increase paid-plan value and retention for production users."
          : "Can improve task completion and professional usefulness of StroyGen AI."
      })
    );
  }

  for (const prompt of safeArray(analyses.ai_weaknesses.prompt_improvements)) {
    tasks.push(
      createTask({
        title: `Improve AI Technologist prompt: ${prompt.problem}`,
        description: `${prompt.problem} New instruction: ${prompt.new_instruction}`,
        category: "prompt_improvement",
        priority: "high",
        affected_module: "ai-technologist",
        evidence: { prompt, bad_feedback_count: analyses.ai_weaknesses.bad_feedback_count },
        recommended_action: "Create a new ai_prompt_versions record and test answers before replacing the active prompt.",
        risk_level: "medium",
        expected_impact: prompt.expected_effect
      })
    );
  }

  if (safeArray(analyses.ai_weaknesses.missing_standard_sources).length >= 2) {
    tasks.push(
      createTask({
        title: "Add standards knowledge base for frequent standard-check requests",
        description: "Users ask about standards, but responses do not always carry enough source/standard structure.",
        category: "missing_standard",
        priority: "high",
        affected_module: "standards-rag",
        evidence: { requests: analyses.ai_weaknesses.missing_standard_sources.slice(0, 10) },
        recommended_action: "Add GOST/ISO/EN/ASTM/GB/SHNK metadata tables and document ingestion workflow.",
        risk_level: "medium",
        expected_impact: "Improves safety, international quality and trust in certification-related answers."
      })
    );
  }

  for (const ux of safeArray(analyses.product_ux.recommendations)) {
    tasks.push(
      createTask({
        title: ux.title,
        description: ux.action,
        category: "ui_improvement",
        priority: ux.evidence?.abandonment_rate > 0.45 ? "high" : "medium",
        affected_module: ux.affected_module,
        evidence: ux.evidence,
        recommended_action: ux.action,
        risk_level: "low",
        expected_impact: "Can improve completion rate and reduce user confusion."
      })
    );
  }

  if (!analyses.technologist_memory.verified_results_count && analyses.technologist_memory.memory_count > 0) {
    tasks.push(
      createTask({
        title: "Separate verified technologist knowledge from hypotheses",
        description: "Technologist memory contains records, but no verified results are available.",
        category: "database_improvement",
        priority: "medium",
        affected_module: "technologist-memory",
        evidence: analyses.technologist_memory.by_verification,
        recommended_action: "Add lab protocol fields and verification workflow before using memory as strong evidence.",
        risk_level: "medium",
        expected_impact: "Reduces risk of presenting unverified recipes as production-ready knowledge."
      })
    );
  }

  return tasks;
}

function summarizeReport(analyses, tasks, patterns) {
  const topMaterial = analyses.user_needs.top_materials?.[0]?.material_name || analyses.user_needs.top_materials?.[0]?.name || "no material signal yet";
  const topTask = analyses.user_needs.top_tasks?.[0]?.name || "no task signal yet";
  const weakType = analyses.ai_weaknesses.weak_by_type?.[0]?.name || "no repeated weakness yet";
  return [
    `Analyzed ${analyses.user_needs.analyzed_requests} AI requests and ${analyses.product_ux.analyzed_events} user events.`,
    `Strongest material signal: ${topMaterial}.`,
    `Strongest task signal: ${topTask}.`,
    `Main AI weakness signal: ${weakType}.`,
    `Created/updated ${tasks.length} improvement tasks and ${patterns.length} detected patterns.`
  ].join(" ");
}

function runAnalysis(options = {}) {
  const mode = VALID_MODES.includes(options.mode) ? options.mode : "recommend";
  const periodDays = Number(options.periodDays || DEFAULT_PERIOD_DAYS);
  const action = analytics.insert("ai_agent_actions", {
    agent_name: AGENT_NAME,
    action_type: "run_analysis",
    action_summary: `Run ${mode} analysis for last ${periodDays} days`,
    input_data: { mode, periodDays, trigger: options.trigger || "manual" },
    output_data: {},
    status: "running",
    error_message: null
  });

  try {
    const analyses = {
      user_needs: analyzeUserNeeds({ periodDays }),
      ai_weaknesses: analyzeAIWeaknesses({ periodDays }),
      product_ux: analyzeProductUX({ periodDays }),
      technologist_memory: analyzeTechnologistMemory({ periodDays })
    };
    const patterns = mode === "observe" ? [] : generateDetectedPatterns(analyses, periodDays);
    const canRecommend = !["observe", "analyze"].includes(mode);
    const tasks = canRecommend ? generateImprovementTasks(analyses, { periodDays }) : [];
    const proposals = canRecommend ? generateChangeProposals(tasks, analyses, { periodDays, mode }) : [];
    const report = analytics.insert("ai_improvement_reports", {
      report_period: `last_${periodDays}_days`,
      summary: summarizeReport(analyses, tasks, patterns),
      user_needs: analyses.user_needs,
      popular_materials: analyses.user_needs.top_materials,
      popular_tasks: analyses.user_needs.top_tasks,
      ai_weaknesses: analyses.ai_weaknesses,
      product_ux_issues: analyses.product_ux,
      recommended_actions: {
        tasks: tasks.map((task) => ({ id: task.id, title: task.title, category: task.category, priority: task.priority })),
        patterns: patterns.map((pattern) => ({ id: pattern.id, title: pattern.title, pattern_type: pattern.pattern_type, confidence_score: pattern.confidence_score })),
        change_proposals: proposals.map((proposal) => ({
          id: proposal.id,
          title: proposal.title,
          status: proposal.status,
          risk_level: proposal.risk_level,
          affected_module: proposal.affected_module
        }))
      }
    });
    analytics.updateById("ai_agent_actions", action.id, {
      status: "completed",
      output_data: {
        report_id: report.id,
        tasks_count: tasks.length,
        patterns_count: patterns.length,
        proposals_count: proposals.length,
        summary: report.summary
      }
    });
    return { status: "completed", mode, periodDays, report, tasks, patterns, proposals, analyses, action_id: action.id };
  } catch (error) {
    analytics.updateById("ai_agent_actions", action.id, {
      status: "failed",
      error_message: error.message,
      output_data: { stack_preview: String(error.stack || "").slice(0, 1200) }
    });
    throw error;
  }
}

function latestReport() {
  return safeArray(analytics.readStore().tables.ai_improvement_reports)
    .slice()
    .sort((a, b) => String(b.created_at || "").localeCompare(String(a.created_at || "")))[0] || null;
}

function overview() {
  const store = analytics.readStore();
  const report = latestReport();
  const tasks = safeArray(store.tables.ai_improvement_tasks);
  const patterns = safeArray(store.tables.ai_detected_patterns);
  const proposals = safeArray(store.tables.agent_change_proposals);
  const adminFeedback = safeArray(store.tables.agent_admin_feedback);
  const latestActions = safeArray(store.tables.ai_agent_actions)
    .slice()
    .sort((a, b) => String(b.created_at || "").localeCompare(String(a.created_at || "")))
    .slice(0, 10);
  return {
    latest_report: report,
    analyzed: {
      analytics_events: store.tables.analytics_events.length,
      ai_requests: store.tables.ai_requests.length,
      ai_responses: store.tables.ai_responses.length,
      ai_feedback: store.tables.ai_feedback.length,
      ai_errors: store.tables.ai_errors.length,
      material_interest_logs: store.tables.material_interest_logs.length,
      technologist_memory: store.tables.technologist_memory.length,
      change_proposals: proposals.length,
      admin_feedback: adminFeedback.length
    },
    tasks_total: tasks.length,
    tasks_by_status: groupCount(tasks, (row) => row.status),
    high_priority_tasks: tasks.filter((row) => row.priority === "high" && !["done", "rejected"].includes(row.status)).slice(0, 12),
    change_proposals_total: proposals.length,
    change_proposals_by_status: groupCount(proposals, (row) => row.status),
    high_risk_proposals: proposals.filter((row) => row.risk_level === "high" && !["rejected", "rolled_back", "applied_to_production"].includes(row.status)).slice(0, 12),
    patterns_total: patterns.length,
    top_patterns: patterns.slice().sort((a, b) => Number(b.confidence_score || 0) - Number(a.confidence_score || 0)).slice(0, 12),
    feature_flags: featureFlags(),
    admin_learning_notes: adminLearningNotes(),
    scheduler: schedulerStatus(),
    recent_actions: latestActions
  };
}

function listReports() {
  return safeArray(analytics.readStore().tables.ai_improvement_reports)
    .slice()
    .sort((a, b) => String(b.created_at || "").localeCompare(String(a.created_at || "")));
}

function listTasks(filters = {}) {
  return safeArray(analytics.readStore().tables.ai_improvement_tasks)
    .filter((row) => {
      if (filters.status && row.status !== filters.status) return false;
      if (filters.category && row.category !== filters.category) return false;
      if (filters.priority && row.priority !== filters.priority) return false;
      return true;
    })
    .sort((a, b) => {
      const priorityRank = { high: 3, medium: 2, low: 1 };
      return (priorityRank[b.priority] || 0) - (priorityRank[a.priority] || 0) || String(b.created_at || "").localeCompare(String(a.created_at || ""));
    });
}

function listPatterns() {
  return safeArray(analytics.readStore().tables.ai_detected_patterns)
    .slice()
    .sort((a, b) => Number(b.confidence_score || 0) - Number(a.confidence_score || 0));
}

function promptSuggestions() {
  const report = latestReport();
  const promptTasks = listTasks({ category: "prompt_improvement" });
  const versions = safeArray(analytics.readStore().tables.ai_prompt_versions)
    .slice()
    .sort((a, b) => String(b.created_at || "").localeCompare(String(a.created_at || "")));
  return {
    suggestions: safeArray(report?.ai_weaknesses?.prompt_improvements),
    tasks: promptTasks,
    versions
  };
}

function createPromptVersion(payload = {}) {
  const store = analytics.readStore();
  const promptName = normalizeText(payload.prompt_name || payload.promptName || "ai-technologist-system-prompt");
  const existing = safeArray(store.tables.ai_prompt_versions).filter((row) => row.prompt_name === promptName);
  const version = Number(payload.version || (existing.reduce((max, row) => Math.max(max, Number(row.version || 0)), 0) + 1));
  return analytics.insert("ai_prompt_versions", {
    prompt_name: promptName,
    version,
    prompt_text: normalizeText(payload.prompt_text || payload.promptText),
    reason_for_change: normalizeText(payload.reason_for_change || payload.reasonForChange),
    performance_before: payload.performance_before || payload.performanceBefore || {},
    performance_after: payload.performance_after || payload.performanceAfter || {},
    status: payload.status || "draft"
  });
}

function updateTaskStatus(id, status, patch = {}) {
  const normalized = VALID_TASK_STATUSES.includes(status) ? status : "reviewed";
  return analytics.updateById("ai_improvement_tasks", id, {
    ...patch,
    status: normalized
  });
}

function approveTask(id, reviewedBy = null) {
  return updateTaskStatus(id, "approved", { reviewed_by: reviewedBy });
}

function rejectTask(id, reviewedBy = null) {
  return updateTaskStatus(id, "rejected", { reviewed_by: reviewedBy });
}

function shouldSchedulerRun() {
  const envEnabled = String(process.env.AI_IMPROVEMENT_AGENT_ENABLED || "true").toLowerCase() !== "false";
  return envEnabled && isFeatureEnabled("enable_ai_improvement_agent") && isFeatureEnabled("enable_ai_agent_auto_analysis");
}

function scheduledCheck() {
  if (!shouldSchedulerRun()) return;
  const date = new Date();
  const hour = Number(process.env.AI_IMPROVEMENT_AGENT_DAILY_HOUR || 3);
  const weeklyDay = Number(process.env.AI_IMPROVEMENT_AGENT_WEEKLY_DAY || 1);
  const dayKey = date.toISOString().slice(0, 10);
  const weekKey = `${date.getUTCFullYear()}-${Math.ceil((Number(date.toISOString().slice(8, 10)) + date.getUTCDay()) / 7)}-${date.getUTCMonth() + 1}`;
  if (date.getHours() >= hour && lastDailyRunKey !== dayKey) {
    lastDailyRunKey = dayKey;
    runAnalysis({ mode: "recommend", periodDays: DEFAULT_PERIOD_DAYS, trigger: "scheduled_daily" });
  }
  if (date.getDay() === weeklyDay && date.getHours() >= hour && lastWeeklyRunKey !== weekKey) {
    lastWeeklyRunKey = weekKey;
    runAnalysis({ mode: "recommend", periodDays: 90, trigger: "scheduled_weekly" });
  }
}

function startScheduler() {
  if (schedulerTimer || !shouldSchedulerRun()) return schedulerStatus();
  schedulerTimer = setInterval(() => {
    try {
      scheduledCheck();
    } catch (error) {
      analytics.insert("ai_agent_actions", {
        agent_name: AGENT_NAME,
        action_type: "scheduled_analysis_error",
        action_summary: "Scheduled AI improvement analysis failed",
        input_data: {},
        output_data: {},
        status: "failed",
        error_message: error.message
      });
    }
  }, 60 * 60 * 1000);
  return schedulerStatus();
}

function schedulerStatus() {
  return {
    enabled: shouldSchedulerRun(),
    running: Boolean(schedulerTimer),
    daily_hour: Number(process.env.AI_IMPROVEMENT_AGENT_DAILY_HOUR || 3),
    weekly_day: Number(process.env.AI_IMPROVEMENT_AGENT_WEEKLY_DAY || 1),
    last_daily_run_key: lastDailyRunKey,
    last_weekly_run_key: lastWeeklyRunKey
  };
}

module.exports = {
  AGENT_NAME,
  analyzeUserNeeds,
  analyzeAIWeaknesses,
  analyzeProductUX,
  analyzeTechnologistMemory,
  generateImprovementTasks,
  runAnalysis,
  overview,
  listReports,
  listTasks,
  listPatterns,
  featureFlags,
  generateChangeProposals,
  listChangeProposals,
  getChangeProposal,
  approveProposal,
  rejectProposal,
  reviseProposal,
  applyProposalToStaging,
  applyProposalToProduction,
  rollbackProposal,
  listChangeVersions,
  listRollbacks,
  recordAdminFeedback,
  promptSuggestions,
  createPromptVersion,
  updateTaskStatus,
  approveTask,
  rejectTask,
  startScheduler,
  schedulerStatus
};
