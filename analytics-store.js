const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const root = __dirname;
const dataDir = path.join(root, "data");
const dbPath = process.env.ANALYTICS_DB_PATH || path.join(dataDir, "stroygen-analytics.json");

const TABLES = [
  "users",
  "organizations",
  "organization_members",
  "roles",
  "subscriptions",
  "industries",
  "industry_modules",
  "module_fields",
  "projects",
  "project_files",
  "project_results",
  "materials",
  "material_categories",
  "material_properties",
  "material_interest_logs",
  "recipes",
  "recipe_components",
  "recipe_results",
  "recipe_versions",
  "production_technologies",
  "technology_steps",
  "technology_parameters",
  "technology_improvements",
  "ai_requests",
  "ai_responses",
  "ai_results",
  "ai_feedback",
  "ai_errors",
  "analytics_events",
  "user_interest_profiles",
  "material_trends",
  "problem_trends",
  "ai_quality_metrics",
  "technologist_memory",
  "technologist_lessons",
  "technologist_recommendations",
  "technologist_verified_results",
  "test_results",
  "ai_insights",
  "ai_improvement_tasks",
  "ai_improvement_reports",
  "ai_prompt_versions",
  "ai_agent_actions",
  "ai_detected_patterns",
  "agent_change_proposals",
  "agent_approval_requests",
  "agent_change_versions",
  "agent_rollbacks",
  "agent_admin_feedback",
  "feature_flags",
  "admin_audit_logs"
];

const DEFAULT_FEATURE_FLAGS = [
  ["enable_ai_improvement_agent", true, "Enable the internal AI Improvement Agent analysis module."],
  ["enable_ai_agent_auto_analysis", true, "Allow scheduled daily and weekly AI Improvement Agent runs."],
  ["enable_ai_agent_staging_apply", true, "Allow approved proposals to be marked as applied to staging."],
  ["enable_new_cost_optimization_module", false, "Gate future Cost Optimization module rollout."],
  ["enable_prompt_version_v2", false, "Gate future active AI Technologist prompt v2 rollout."],
  ["enable_new_material_analytics_dashboard", false, "Gate future advanced material analytics dashboard."]
];

const INDUSTRIES = [
  ["inorganic", "Inorganic binders"],
  ["ceramic", "Ceramics and glass"],
  ["polymer", "Polymers and plastics"],
  ["metal", "Metals and alloys"],
  ["bio", "Bio-materials and wood"],
  ["infra", "Infrastructure and roads"],
  ["finish", "Finishing materials"],
  ["composite", "Composites"]
];

const MATERIAL_ALIASES = [
  ["concrete", "бетон", "beton", "concrete", "خرسانة", "混凝土"],
  ["aerated concrete", "газоблок", "газобетон", "gas block", "aerated", "加气混凝土"],
  ["foam concrete", "пеноблок", "пенобетон", "foam concrete"],
  ["polystyrene concrete", "полистиролбетон", "polystyrene concrete"],
  ["brick", "кирпич", "brick", "tuğla", "砖"],
  ["hyperpressed brick", "гиперпресс", "hyperpressed"],
  ["basalt fiber", "базальтовая фибра", "basalt fiber", "bazalt lif"],
  ["basalt rebar", "базальтовая арматура", "basalt rebar"],
  ["composite profile", "композитный проф", "профнастил", "composite profile"],
  ["thermal insulation", "теплоизоля", "insulation", "ısı yalıtım"],
  ["facade panel", "фасадн", "facade panel", "cephe"],
  ["gypsum", "гипс", "gypsum", "alçı", "石膏"],
  ["cement material", "цемент", "cement", "çimento", "水泥"],
  ["polymer composite", "полимер", "polymer", "polimer"],
  ["basalt flour", "базальтовая мука", "basalt flour"],
  ["dry mix", "сухая смесь", "dry mix"],
  ["geopolymer", "геополимер", "geopolymer"],
  ["perlite", "перлит", "perlite"],
  ["slag", "шлак", "slag"],
  ["lime", "известь", "lime"],
  ["clay", "глина", "clay", "kil"]
];

const REQUEST_PATTERNS = [
  ["cost_optimization", /себесто|стоим|цена|удешев|эконом|cost|price|maliyet/i],
  ["recipe_generation", /рецепт|состав|дозиров|mix design|formulation|retsept/i],
  ["technology_improvement", /технолог|улучш|модерниз|производ|process|technology|improve|üretim/i],
  ["defect_analysis", /брак|трещ|крош|рассл|дефект|crack|defect|efflorescence/i],
  ["standard_check", /гост|iso|astm|en |gb|din|bs|tse|стандарт|сертиф|standard|certification/i],
  ["comparison", /сравн|аналог|плюс|минус|compare|versus|alternative/i],
  ["lab_plan", /лаборатор|испыт|протокол|test|testing|sinov/i],
  ["report_generation", /отчет|паспорт|техкарт|report|datasheet|passport/i],
  ["material_creation", /новый материал|создать материал|new material/i]
];

function nowIso() {
  return new Date().toISOString();
}

function uuid() {
  return crypto.randomUUID();
}

function hash(value) {
  return crypto.createHash("sha256").update(String(value || "")).digest("hex").slice(0, 32);
}

function emptyStore() {
  const tables = {};
  for (const table of TABLES) tables[table] = [];
  return {
    meta: {
      name: "Building Gen AI analytics store",
      version: 1,
      created_at: nowIso(),
      updated_at: nowIso()
    },
    tables
  };
}

function ensureShape(store) {
  if (!store || typeof store !== "object") store = emptyStore();
  if (!store.meta) store.meta = emptyStore().meta;
  if (!store.tables) store.tables = {};
  for (const table of TABLES) {
    if (!Array.isArray(store.tables[table])) store.tables[table] = [];
  }
  seedReferenceData(store);
  return store;
}

function seedReferenceData(store) {
  if (!store.tables.roles.length) {
    store.tables.roles.push(
      { id: "super_admin", name: "super_admin", created_at: nowIso() },
      { id: "admin", name: "admin", created_at: nowIso() },
      { id: "organization_owner", name: "organization_owner", created_at: nowIso() },
      { id: "organization_member", name: "organization_member", created_at: nowIso() },
      { id: "user", name: "user", created_at: nowIso() }
    );
  }
  if (!store.tables.industries.length) {
    store.tables.industries.push(
      ...INDUSTRIES.map(([id, name]) => ({
        id,
        name,
        created_at: nowIso()
      }))
    );
  }
  if (!store.tables.material_categories.length) {
    store.tables.material_categories.push(
      { id: "binders", name: "Binders", created_at: nowIso() },
      { id: "aggregates", name: "Aggregates", created_at: nowIso() },
      { id: "composites", name: "Composites", created_at: nowIso() },
      { id: "insulation", name: "Insulation", created_at: nowIso() },
      { id: "finishing", name: "Finishing materials", created_at: nowIso() }
    );
  }
  for (const [key, enabled, description] of DEFAULT_FEATURE_FLAGS) {
    if (!store.tables.feature_flags.some((flag) => flag.key === key || flag.id === key)) {
      store.tables.feature_flags.push({
        id: key,
        key,
        enabled,
        description,
        source: "system_default",
        created_at: nowIso()
      });
    }
  }
}

function readStore() {
  try {
    fs.mkdirSync(dataDir, { recursive: true });
    if (!fs.existsSync(dbPath)) {
      const store = ensureShape(emptyStore());
      writeStore(store);
      return store;
    }
    const store = JSON.parse(fs.readFileSync(dbPath, "utf8"));
    return ensureShape(store);
  } catch (error) {
    try {
      if (fs.existsSync(dbPath)) {
        fs.copyFileSync(dbPath, `${dbPath}.corrupt-${Date.now()}.bak`);
      }
    } catch (_) {
      // keep startup resilient
    }
    const store = ensureShape(emptyStore());
    writeStore(store);
    return store;
  }
}

function writeStore(store) {
  fs.mkdirSync(dataDir, { recursive: true });
  store.meta.updated_at = nowIso();
  const tmpPath = `${dbPath}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(store, null, 2), "utf8");
  fs.renameSync(tmpPath, dbPath);
}

function insert(table, record) {
  const store = readStore();
  const row = {
    id: record.id || uuid(),
    ...record,
    created_at: record.created_at || nowIso()
  };
  store.tables[table].push(row);
  writeStore(store);
  return row;
}

function updateById(table, id, patch) {
  const store = readStore();
  const row = store.tables[table].find((item) => String(item.id) === String(id));
  if (!row) return null;
  Object.assign(row, patch, { updated_at: nowIso() });
  writeStore(store);
  return row;
}

function clientContext(req, payload = {}) {
  const forwarded = req?.headers?.["x-forwarded-for"];
  const ip = String(forwarded || req?.socket?.remoteAddress || "local").split(",")[0].trim();
  const ua = req?.headers?.["user-agent"] || "unknown";
  return {
    user_id: payload.user_id || payload.userId || null,
    anonymous_id: payload.anonymous_id || payload.anonymousId || `anon_${hash(`${ip}:${ua}`)}`,
    organization_id: payload.organization_id || payload.organizationId || null,
    project_id: payload.project_id || payload.projectId || null
  };
}

function normalizeText(value) {
  return String(value || "").trim();
}

function inferMaterial(text) {
  const lower = normalizeText(text).toLowerCase();
  const found = MATERIAL_ALIASES.find(([canonical, ...aliases]) => aliases.some((alias) => lower.includes(alias.toLowerCase())));
  return found ? found[0] : null;
}

function inferRequestType(text, explicitType) {
  if (explicitType) return explicitType;
  const lower = normalizeText(text);
  const found = REQUEST_PATTERNS.find(([, pattern]) => pattern.test(lower));
  return found ? found[0] : "general_question";
}

function inferProblem(text) {
  const lower = normalizeText(text).toLowerCase();
  const rules = [
    ["cracking", /трещ|crack|yorilish/],
    ["crumbling", /крош|сып|crumb|powdering/],
    ["segregation", /рассл|segregation|ажрал/],
    ["efflorescence", /высол|efflorescence/],
    ["high_cost", /себесто|дорог|цена|cost|maliyet/],
    ["low_strength", /низк.*проч|слаб.*проч|low strength/],
    ["high_water_absorption", /водопоглощ|влага|water absorption/],
    ["missing_standard", /стандарт|гост|iso|astm|gb|en /]
  ];
  const found = rules.find(([, pattern]) => pattern.test(lower));
  return found ? found[0] : null;
}

function inferGoal(text) {
  const lower = normalizeText(text).toLowerCase();
  if (/сниз|уменьш|дешев|cost|maliyet/.test(lower)) return "cost_reduction";
  if (/проч|strength|dayan/.test(lower)) return "strength_increase";
  if (/технолог|process|üretim/.test(lower)) return "technology_improvement";
  if (/стандарт|сертиф|iso|astm|gb|en /.test(lower)) return "standard_validation";
  if (/лаборатор|испыт|test|sinov/.test(lower)) return "lab_validation";
  if (/сравн|compare|аналог/.test(lower)) return "comparison";
  return "engineering_answer";
}

function detectLanguage(text, fallback = "ru") {
  const value = normalizeText(text);
  if (/[\u4e00-\u9fff]/.test(value)) return "zh";
  if (/[\u0600-\u06ff]/.test(value)) return "ar";
  if (/[а-яё]/i.test(value)) return "ru";
  const lower = value.toLowerCase();
  if (/\b(qanday|kerak|ishlab|chiqarish|qurilish)\b/.test(lower)) return "uz";
  if (/\b(nasil|nasıl|malzeme|çimento|üretim|maliyet)\b/.test(lower)) return "tr";
  return fallback || "en";
}

function estimateTokens(text) {
  return Math.max(1, Math.ceil(normalizeText(text).length / 4));
}

function logAnalyticsEvent(payload, req) {
  const context = clientContext(req, payload);
  const metadata = payload.metadata && typeof payload.metadata === "object" ? payload.metadata : {};
  const row = insert("analytics_events", {
    ...context,
    event_type: normalizeText(payload.event_type || payload.eventType || "unknown_event"),
    industry_id: payload.industry_id || payload.industryId || payload.sector || metadata.sector || null,
    module_id: payload.module_id || payload.moduleId || payload.module || metadata.module || null,
    material_id: payload.material_id || payload.materialId || null,
    request_id: payload.request_id || payload.requestId || null,
    metadata,
    page_path: payload.page_path || payload.path || metadata.path || null
  });

  if (row.event_type.includes("material") || metadata.material || metadata.materialName) {
    logMaterialInterest(
      {
        ...context,
        material_id: row.material_id,
        material_name: metadata.materialName || metadata.material || inferMaterial(JSON.stringify(metadata)) || row.material_id,
        industry_id: row.industry_id,
        action_type: row.event_type.replace(/^material_/, "") || "viewed",
        goal: metadata.goal || null,
        metadata
      },
      false
    );
  }

  return row;
}

function logMaterialInterest(payload, persist = true) {
  const store = persist ? readStore() : null;
  const row = {
    id: uuid(),
    user_id: payload.user_id || null,
    anonymous_id: payload.anonymous_id || null,
    material_id: payload.material_id || null,
    material_name: payload.material_name || "unknown material",
    industry_id: payload.industry_id || null,
    action_type: payload.action_type || "viewed",
    goal: payload.goal || null,
    metadata: payload.metadata || {},
    created_at: nowIso()
  };
  if (persist) {
    store.tables.material_interest_logs.push(row);
    writeStore(store);
  } else {
    const current = readStore();
    current.tables.material_interest_logs.push(row);
    writeStore(current);
  }
  return row;
}

function createAiRequest(payload, req) {
  const context = clientContext(req, payload);
  const prompt = normalizeText(payload.user_prompt || payload.userPrompt || payload.question || payload.prompt);
  const material = payload.extracted_material || payload.extractedMaterial || inferMaterial(prompt);
  const requestType = inferRequestType(prompt, payload.request_type || payload.requestType);
  const row = insert("ai_requests", {
    ...context,
    industry_id: payload.industry_id || payload.industryId || payload.sector || null,
    module_id: payload.module_id || payload.moduleId || payload.module || payload.category || null,
    material_id: payload.material_id || payload.materialId || null,
    language: payload.language && payload.language !== "auto" ? payload.language : detectLanguage(prompt, payload.language || "ru"),
    request_type: requestType,
    user_prompt: prompt,
    extracted_goal: payload.extracted_goal || payload.extractedGoal || inferGoal(prompt),
    extracted_material: material,
    extracted_problem: payload.extracted_problem || payload.extractedProblem || inferProblem(prompt),
    extracted_constraints: payload.extracted_constraints || payload.extractedConstraints || {
      region: payload.region || null,
      provider: payload.provider || null
    }
  });

  logAnalyticsEvent(
    {
      ...context,
      event_type: "prompt_submitted",
      request_id: row.id,
      industry_id: row.industry_id,
      module_id: row.module_id,
      material_id: row.material_id,
      metadata: {
        request_type: row.request_type,
        language: row.language,
        material: row.extracted_material,
        goal: row.extracted_goal
      }
    },
    req
  );

  if (material) {
    logMaterialInterest({
      ...context,
      material_id: row.material_id,
      material_name: material,
      industry_id: row.industry_id,
      action_type: requestType === "comparison" ? "compared" : requestType === "cost_optimization" ? "cost_optimized" : "searched",
      goal: row.extracted_goal,
      metadata: { request_type: row.request_type, request_id: row.id }
    });
  }

  return row;
}

function createAiResponse(requestId, payload, req) {
  const responseText = normalizeText(payload.response_text || payload.responseText || payload.answer);
  const row = insert("ai_responses", {
    request_id: requestId,
    model_name: payload.model_name || payload.modelName || payload.model || payload.provider || "local",
    response_text: responseText,
    structured_result: payload.structured_result || payload.structuredResult || {},
    used_sources: payload.used_sources || payload.usedSources || [],
    used_standards: payload.used_standards || payload.usedStandards || [],
    confidence_score: Number(payload.confidence_score || payload.confidenceScore || 0),
    risk_warnings: payload.risk_warnings || payload.riskWarnings || [],
    token_input: Number(payload.token_input || payload.tokenInput || estimateTokens(payload.user_prompt || payload.question || "")),
    token_output: Number(payload.token_output || payload.tokenOutput || estimateTokens(responseText)),
    estimated_cost: Number(payload.estimated_cost || payload.estimatedCost || 0),
    latency_ms: Number(payload.latency_ms || payload.latencyMs || 0)
  });

  const request = readStore().tables.ai_requests.find((item) => item.id === requestId);
  logAnalyticsEvent(
    {
      user_id: request?.user_id,
      anonymous_id: request?.anonymous_id,
      organization_id: request?.organization_id,
      project_id: request?.project_id,
      request_id: requestId,
      event_type: "ai_response_generated",
      industry_id: request?.industry_id,
      module_id: request?.module_id,
      material_id: request?.material_id,
      metadata: {
        response_id: row.id,
        model: row.model_name,
        latency_ms: row.latency_ms,
        token_input: row.token_input,
        token_output: row.token_output,
        request_type: request?.request_type
      }
    },
    req
  );

  return row;
}

function logAiExchange(payload, result, req, runtime = {}) {
  const categoryRequestTypes = {
    recipe: "recipe_generation",
    technology: "technology_improvement",
    defect: "defect_analysis",
    standards: "standard_check",
    testing: "lab_plan",
    economics: "cost_optimization",
    comparison: "comparison",
    report: "report_generation",
    specification: "report_generation",
    equipment: "technology_improvement",
    waste: "technology_improvement",
    communication: "general_question",
    translation: "general_question",
    general: "general_question",
    "off-topic": "general_question",
    empty: "general_question"
  };
  const request = createAiRequest(
    {
      ...payload,
      request_type: payload.request_type || categoryRequestTypes[result.category] || undefined,
      module: "ai-technologist"
    },
    req
  );
  const response = createAiResponse(
    request.id,
    {
      ...payload,
      ...runtime,
      answer: result.answer,
      model: result.model || result.provider || result.source || "local",
      structured_result: {
        category: result.category,
        market: result.market,
        standards: result.standards,
        provider: result.provider,
        source: result.source
      },
      confidence_score: result.provider === "local-fallback" ? 0.48 : 0.68
    },
    req
  );
  return { request, response };
}

function recordFeedback(payload, req) {
  const context = clientContext(req, payload);
  const row = insert("ai_feedback", {
    request_id: payload.request_id || payload.requestId || null,
    response_id: payload.response_id || payload.responseId || null,
    user_id: context.user_id,
    rating: Number(payload.rating || 0),
    feedback_text: normalizeText(payload.feedback_text || payload.feedbackText || payload.comment),
    error_type: payload.error_type || payload.errorType || null,
    corrected_answer: payload.corrected_answer || payload.correctedAnswer || null
  });
  logAnalyticsEvent(
    {
      ...context,
      event_type: "feedback_submitted",
      request_id: row.request_id,
      metadata: {
        response_id: row.response_id,
        rating: row.rating,
        error_type: row.error_type
      }
    },
    req
  );
  if (row.rating && row.rating <= 2) {
    insert("technologist_lessons", {
      source_type: "feedback",
      lesson_type: "weak_ai_answer",
      title: row.error_type || "Low rated AI response",
      content: row.feedback_text,
      request_id: row.request_id,
      response_id: row.response_id,
      priority: "high"
    });
  }
  return row;
}

function recordAiError(payload, req) {
  const context = clientContext(req, payload);
  const row = insert("ai_errors", {
    ...context,
    request_id: payload.request_id || payload.requestId || null,
    error_type: payload.error_type || payload.errorType || "server_error",
    message: normalizeText(payload.message || payload.error || "Unknown error"),
    stack_preview: payload.stack ? String(payload.stack).slice(0, 1200) : null,
    metadata: payload.metadata || {}
  });
  logAnalyticsEvent(
    {
      ...context,
      event_type: "error_occurred",
      request_id: row.request_id,
      metadata: {
        error_type: row.error_type,
        message: row.message
      }
    },
    req
  );
  return row;
}

function createTechnologistMemory(payload, req) {
  const row = insert("technologist_memory", {
    material_id: payload.material_id || payload.materialId || null,
    recipe_id: payload.recipe_id || payload.recipeId || null,
    technology_id: payload.technology_id || payload.technologyId || null,
    source_type: payload.source_type || payload.sourceType || "admin",
    memory_type: payload.memory_type || payload.memoryType || "useful_feedback",
    title: normalizeText(payload.title || "Technologist memory"),
    content: normalizeText(payload.content || payload.text),
    structured_data: payload.structured_data || payload.structuredData || {},
    confidence_level: payload.confidence_level || payload.confidenceLevel || "medium",
    verification_status: payload.verification_status || payload.verificationStatus || "hypothesis",
    created_from_request_id: payload.created_from_request_id || payload.createdFromRequestId || null,
    created_by: clientContext(req, payload).user_id || clientContext(req, payload).anonymous_id
  });
  return row;
}

function inLastDays(date, days) {
  if (!date) return false;
  return new Date(date).getTime() >= Date.now() - days * 86400000;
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

function activityByDay(events, days = 14) {
  const buckets = new Map();
  for (let i = days - 1; i >= 0; i -= 1) {
    const date = new Date(Date.now() - i * 86400000).toISOString().slice(0, 10);
    buckets.set(date, 0);
  }
  for (const event of events) {
    const day = String(event.created_at || "").slice(0, 10);
    if (buckets.has(day)) buckets.set(day, buckets.get(day) + 1);
  }
  return [...buckets.entries()].map(([date, count]) => ({ date, count }));
}

function average(values) {
  const clean = values.map(Number).filter((value) => Number.isFinite(value));
  if (!clean.length) return null;
  return clean.reduce((sum, value) => sum + value, 0) / clean.length;
}

function adminDashboard() {
  const store = readStore();
  const events30 = store.tables.analytics_events.filter((item) => inLastDays(item.created_at, 30));
  const events7 = store.tables.analytics_events.filter((item) => inLastDays(item.created_at, 7));
  const events1 = store.tables.analytics_events.filter((item) => inLastDays(item.created_at, 1));
  const requests30 = store.tables.ai_requests.filter((item) => inLastDays(item.created_at, 30));
  const feedback30 = store.tables.ai_feedback.filter((item) => inLastDays(item.created_at, 30));
  const materialLogs30 = store.tables.material_interest_logs.filter((item) => inLastDays(item.created_at, 30));
  const users = listUsers();
  const badFeedback = feedback30.filter((item) => Number(item.rating) <= 2);
  return {
    generated_at: nowIso(),
    metrics: {
      users: users.length,
      active_day: new Set(events1.map((item) => item.user_id || item.anonymous_id).filter(Boolean)).size,
      active_week: new Set(events7.map((item) => item.user_id || item.anonymous_id).filter(Boolean)).size,
      active_month: new Set(events30.map((item) => item.user_id || item.anonymous_id).filter(Boolean)).size,
      projects: store.tables.projects.length + events30.filter((item) => item.event_type === "project_created").length,
      ai_requests: store.tables.ai_requests.length,
      recipes_generated: requests30.filter((item) => item.request_type === "recipe_generation").length + events30.filter((item) => item.event_type === "recipe_generated").length,
      material_analyses: requests30.filter((item) => item.request_type === "material_creation" || item.request_type === "general_question").length,
      cost_optimization: requests30.filter((item) => item.request_type === "cost_optimization").length,
      average_ai_rating: average(feedback30.map((item) => item.rating)),
      bad_ratings: badFeedback.length
    },
    top_industries: groupCount(events30, (item) => item.industry_id || item.metadata?.sector).slice(0, 10),
    top_materials: groupCount(materialLogs30, (item) => item.material_name).slice(0, 10),
    top_tasks: groupCount(requests30, (item) => item.request_type).slice(0, 10),
    frequent_problems: groupCount(requests30, (item) => item.extracted_problem).slice(0, 10),
    expensive_ai_requests: store.tables.ai_responses
      .slice()
      .sort((a, b) => Number(b.estimated_cost || 0) - Number(a.estimated_cost || 0))
      .slice(0, 10),
    activity_by_day: activityByDay(events30, 14)
  };
}

function listUsers() {
  const store = readStore();
  const map = new Map();
  for (const user of store.tables.users) {
    map.set(user.id, {
      id: user.id,
      email: user.email || "",
      name: user.name || user.full_name || "User",
      organization: user.organization || "",
      registered_at: user.created_at || null,
      last_seen_at: user.last_seen_at || null,
      projects: 0,
      ai_requests: 0,
      status: user.status || "active",
      plan: user.plan || "local"
    });
  }
  const touch = (key, patch) => {
    if (!key) return;
    if (!map.has(key)) {
      map.set(key, {
        id: key,
        email: "",
        name: key.startsWith("anon_") ? "Anonymous user" : key,
        organization: "",
        registered_at: patch.created_at || null,
        last_seen_at: patch.created_at || null,
        projects: 0,
        ai_requests: 0,
        status: "active",
        plan: "local"
      });
    }
    const row = map.get(key);
    if (patch.created_at && (!row.last_seen_at || patch.created_at > row.last_seen_at)) row.last_seen_at = patch.created_at;
    if (patch.created_at && (!row.registered_at || patch.created_at < row.registered_at)) row.registered_at = patch.created_at;
    if (patch.ai_requests) row.ai_requests += patch.ai_requests;
    if (patch.projects) row.projects += patch.projects;
  };
  for (const request of store.tables.ai_requests) {
    touch(request.user_id || request.anonymous_id, { created_at: request.created_at, ai_requests: 1 });
  }
  for (const event of store.tables.analytics_events) {
    touch(event.user_id || event.anonymous_id, {
      created_at: event.created_at,
      projects: event.event_type === "project_created" ? 1 : 0
    });
  }
  return [...map.values()].sort((a, b) => String(b.last_seen_at || "").localeCompare(String(a.last_seen_at || "")));
}

function listRequests(filters = {}) {
  const store = readStore();
  const responsesByRequest = new Map();
  for (const response of store.tables.ai_responses) {
    if (!responsesByRequest.has(response.request_id)) responsesByRequest.set(response.request_id, []);
    responsesByRequest.get(response.request_id).push(response);
  }
  const feedbackByRequest = new Map();
  for (const feedback of store.tables.ai_feedback) {
    if (!feedbackByRequest.has(feedback.request_id)) feedbackByRequest.set(feedback.request_id, []);
    feedbackByRequest.get(feedback.request_id).push(feedback);
  }
  return store.tables.ai_requests
    .filter((row) => {
      if (filters.language && row.language !== filters.language) return false;
      if (filters.task && row.request_type !== filters.task) return false;
      if (filters.material && !String(row.extracted_material || "").toLowerCase().includes(String(filters.material).toLowerCase())) return false;
      if (filters.industry && row.industry_id !== filters.industry) return false;
      if (filters.rating) {
        const ratings = (feedbackByRequest.get(row.id) || []).map((item) => Number(item.rating));
        if (!ratings.includes(Number(filters.rating))) return false;
      }
      return true;
    })
    .map((row) => ({
      ...row,
      responses: responsesByRequest.get(row.id) || [],
      feedback: feedbackByRequest.get(row.id) || [],
      saved: store.tables.analytics_events.some((event) => event.request_id === row.id && /saved|project_created/.test(event.event_type)),
      created_project: store.tables.analytics_events.some((event) => event.request_id === row.id && event.event_type === "project_created"),
      generated_recipe: row.request_type === "recipe_generation" || store.tables.analytics_events.some((event) => event.request_id === row.id && event.event_type === "recipe_generated"),
      has_error: store.tables.ai_errors.some((error) => error.request_id === row.id)
    }))
    .sort((a, b) => String(b.created_at || "").localeCompare(String(a.created_at || "")));
}

function materialsAnalytics() {
  const store = readStore();
  const logs30 = store.tables.material_interest_logs.filter((item) => inLastDays(item.created_at, 30));
  const requests30 = store.tables.ai_requests.filter((item) => inLastDays(item.created_at, 30));
  const names = new Set([
    ...logs30.map((item) => item.material_name).filter(Boolean),
    ...requests30.map((item) => item.extracted_material).filter(Boolean)
  ]);
  return [...names]
    .map((name) => {
      const logs = logs30.filter((item) => item.material_name === name);
      const requests = requests30.filter((item) => item.extracted_material === name);
      const saves = logs.filter((item) => item.action_type === "saved").length;
      const compares = logs.filter((item) => item.action_type === "compared").length + requests.filter((item) => item.request_type === "comparison").length;
      const cost = logs.filter((item) => item.action_type === "cost_optimized").length + requests.filter((item) => item.request_type === "cost_optimization").length;
      const strength = requests.filter((item) => item.extracted_goal === "strength_increase").length;
      const tech = requests.filter((item) => item.request_type === "technology_improvement").length;
      const total = logs.length + requests.length;
      return {
        material_name: name,
        total_interest: total,
        searched: logs.filter((item) => item.action_type === "searched").length,
        compared: compares,
        cost_optimized: cost,
        strength_improved: strength,
        technology_improved: tech,
        saved: saves,
        commercial_potential: Math.min(100, total * 8 + saves * 15 + cost * 12 + compares * 10)
      };
    })
    .sort((a, b) => b.total_interest - a.total_interest);
}

function feedbackRows() {
  const requests = new Map(readStore().tables.ai_requests.map((row) => [row.id, row]));
  const responses = new Map(readStore().tables.ai_responses.map((row) => [row.id, row]));
  return readStore().tables.ai_feedback
    .map((feedback) => ({
      ...feedback,
      request: requests.get(feedback.request_id) || null,
      response: responses.get(feedback.response_id) || null
    }))
    .sort((a, b) => String(b.created_at || "").localeCompare(String(a.created_at || "")));
}

function technologistResults() {
  const requests = listRequests({});
  return requests
    .filter((item) => item.module_id === "ai-technologist" || item.responses.length)
    .map((item) => ({
      request_id: item.id,
      user_prompt: item.user_prompt,
      request_type: item.request_type,
      material: item.extracted_material,
      problem: item.extracted_problem,
      language: item.language,
      response: item.responses[0] || null,
      feedback: item.feedback,
      needs_lab_check: /recipe|technology|standard|defect|cost/.test(item.request_type)
    }))
    .slice(0, 100);
}

function upsertInsight(store, insight) {
  const existing = store.tables.ai_insights.find((row) => row.insight_type === insight.insight_type && row.title === insight.title && row.status !== "done" && row.status !== "ignored");
  if (existing) {
    Object.assign(existing, {
      description: insight.description,
      evidence: insight.evidence,
      priority: insight.priority,
      recommended_action: insight.recommended_action,
      updated_at: nowIso()
    });
    return existing;
  }
  const row = {
    id: uuid(),
    status: "new",
    created_at: nowIso(),
    ...insight
  };
  store.tables.ai_insights.push(row);
  return row;
}

function analyzeUserData() {
  const store = readStore();
  const requests30 = store.tables.ai_requests.filter((item) => inLastDays(item.created_at, 30));
  const events30 = store.tables.analytics_events.filter((item) => inLastDays(item.created_at, 30));
  const materials = materialsAnalytics().slice(0, 5);
  const problems = groupCount(requests30, (item) => item.extracted_problem).slice(0, 5);
  const badFeedback = store.tables.ai_feedback.filter((item) => inLastDays(item.created_at, 30) && Number(item.rating) <= 2);
  const standards = requests30.filter((item) => item.request_type === "standard_check");
  const cost = requests30.filter((item) => item.request_type === "cost_optimization");
  const openedAdmin = events30.filter((item) => item.event_type === "module_selected" && item.metadata?.action === "open-admin");

  if (materials[0]) {
    upsertInsight(store, {
      insight_type: "popular_material",
      title: `Popular material: ${materials[0].material_name}`,
      description: `${materials[0].material_name} is the strongest material signal in the last 30 days.`,
      evidence: { top_materials: materials },
      priority: materials[0].total_interest >= 10 ? "high" : "medium",
      recommended_action: "Add more recipes, standards, lab plans, equipment ranges, and comparison data for this material."
    });
  }

  if (problems[0]) {
    upsertInsight(store, {
      insight_type: "popular_problem",
      title: `Frequent problem: ${problems[0].name}`,
      description: `${problems[0].count} recent requests mention this problem pattern.`,
      evidence: { top_problems: problems },
      priority: problems[0].count >= 5 ? "high" : "medium",
      recommended_action: "Create a focused defect-analysis flow and add verified causes, tests, and mitigation recipes."
    });
  }

  if (badFeedback.length) {
    upsertInsight(store, {
      insight_type: "weak_ai_answer",
      title: "Low-rated AI answers need review",
      description: `${badFeedback.length} low ratings were submitted in the last 30 days.`,
      evidence: { bad_feedback: badFeedback.slice(0, 10) },
      priority: badFeedback.length >= 3 ? "high" : "medium",
      recommended_action: "Review prompts, add missing knowledge-base documents, and convert corrected answers into technologist lessons."
    });
  }

  if (standards.length) {
    upsertInsight(store, {
      insight_type: "missing_standard",
      title: "Standards are repeatedly requested",
      description: `${standards.length} standard-check requests were submitted in the last 30 days.`,
      evidence: { requests: standards.slice(0, 10).map((item) => ({ id: item.id, prompt: item.user_prompt, material: item.extracted_material })) },
      priority: standards.length >= 5 ? "high" : "medium",
      recommended_action: "Prioritize a standards knowledge base for GOST/ISO/EN/ASTM/GB and add document-source tracking."
    });
  }

  if (cost.length) {
    upsertInsight(store, {
      insight_type: "monetization_opportunity",
      title: "Cost optimization can become a paid module",
      description: `${cost.length} recent requests ask for cost optimization.`,
      evidence: { materials: groupCount(cost, (item) => item.extracted_material).slice(0, 10) },
      priority: cost.length >= 5 ? "high" : "medium",
      recommended_action: "Create a Cost Optimization module with BOM, energy, equipment, market price, and payback analysis."
    });
  }

  if (openedAdmin.length) {
    upsertInsight(store, {
      insight_type: "ui_improvement",
      title: "Admin module is being used",
      description: `${openedAdmin.length} admin navigation events were recorded.`,
      evidence: { events: openedAdmin.slice(0, 10) },
      priority: "low",
      recommended_action: "Use admin navigation telemetry to improve dashboard layout and filters."
    });
  }

  writeStore(store);
  return store.tables.ai_insights.sort((a, b) => String(b.created_at || "").localeCompare(String(a.created_at || "")));
}

function insights() {
  return analyzeUserData();
}

function auditAdmin(req, action, metadata = {}) {
  try {
    const context = clientContext(req, {});
    insert("admin_audit_logs", {
      ...context,
      action,
      metadata,
      ip_hash: hash(req?.socket?.remoteAddress || "local")
    });
  } catch (_) {
    // audit logging must not break admin reads
  }
}

function exportAdminSettings() {
  return {
    db_path: dbPath,
    tables: TABLES,
    admin_auth: process.env.ADMIN_API_TOKEN ? "token_required" : "local_dev_allowed",
    retention: {
      analytics_events_days: Number(process.env.ANALYTICS_RETENTION_DAYS || 365),
      pii_policy: "Admin-only personal fields; public analytics should use anonymous_id."
    },
    ai_improvement_agent: {
      enabled: String(process.env.AI_IMPROVEMENT_AGENT_ENABLED || "true").toLowerCase() !== "false",
      daily_hour: Number(process.env.AI_IMPROVEMENT_AGENT_DAILY_HOUR || 3),
      weekly_day: Number(process.env.AI_IMPROVEMENT_AGENT_WEEKLY_DAY || 1),
      safety_mode: "admin_approval_required_for_code_database_prompt_changes"
    },
    feature_flags: readStore().tables.feature_flags
  };
}

module.exports = {
  dbPath,
  TABLES,
  readStore,
  insert,
  updateById,
  logAnalyticsEvent,
  createAiRequest,
  createAiResponse,
  logAiExchange,
  recordFeedback,
  recordAiError,
  createTechnologistMemory,
  adminDashboard,
  listUsers,
  listRequests,
  materialsAnalytics,
  feedbackRows,
  technologistResults,
  analyzeUserData,
  insights,
  auditAdmin,
  exportAdminSettings
};
