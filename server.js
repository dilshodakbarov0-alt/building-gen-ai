const http = require("http");
const fs = require("fs");
const path = require("path");
const { buildTechnologistResponse } = require("./ai-technologist-engine.js");
const analytics = require("./analytics-store.js");
const improvementAgent = require("./ai-improvement-agent.js");

const root = __dirname;

function loadLocalEnv() {
  for (const fileName of [".env.local", ".env"]) {
    const filePath = path.join(root, fileName);
    if (!fs.existsSync(filePath)) continue;
    const lines = fs.readFileSync(filePath, "utf8").split(/\r?\n/);
    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const separator = trimmed.indexOf("=");
      if (separator < 1) continue;
      const key = trimmed.slice(0, separator).trim();
      const value = trimmed.slice(separator + 1).trim().replace(/^["']|["']$/g, "");
      if (!process.env[key]) process.env[key] = value;
    }
  }
}

loadLocalEnv();

const port = Number(process.env.PORT || 4173);
const host = "127.0.0.1";
const promptPath = path.join(root, "ai-technologist-system-prompt.md");
const logDir = path.join(root, "logs");
const technologistLogPath = path.join(logDir, "ai-technologist.jsonl");
const productImageLogPath = path.join(logDir, "product-images.jsonl");
const openaiModel = process.env.OPENAI_MODEL || "gpt-4o-mini";
const geminiModel = process.env.GEMINI_MODEL || "gemini-2.5-flash";
const openaiImageModel = process.env.OPENAI_IMAGE_MODEL || "gpt-image-1.5";
const geminiImageModel = process.env.GEMINI_IMAGE_MODEL || "gemini-3.1-flash-image-preview";

const types = {
  ".html": "text/html;charset=utf-8",
  ".css": "text/css;charset=utf-8",
  ".js": "text/javascript;charset=utf-8",
  ".json": "application/json;charset=utf-8",
  ".svg": "image/svg+xml",
  ".pdf": "application/pdf",
  ".md": "text/markdown;charset=utf-8"
};

function readBody(req, limit = 1024 * 256) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
      if (body.length > limit) {
        reject(new Error("Request body is too large"));
        req.destroy();
      }
    });
    req.on("end", () => resolve(body));
    req.on("error", reject);
  });
}

function sendJson(res, status, payload) {
  res.writeHead(status, {
    "Content-Type": "application/json;charset=utf-8",
    "Cache-Control": "no-store, max-age=0",
    Pragma: "no-cache"
  });
  res.end(JSON.stringify(payload));
}

function requestUrl(req) {
  return new URL(req.url || "/", `http://${req.headers.host || `${host}:${port}`}`);
}

function isLocalRequest(req) {
  const remote = req.socket?.remoteAddress || "";
  return ["127.0.0.1", "::1", "::ffff:127.0.0.1", "localhost"].some((item) => remote.includes(item));
}

function requireAdmin(req, res) {
  const configuredToken = String(process.env.ADMIN_API_TOKEN || "").trim();
  if (!configuredToken && isLocalRequest(req)) return true;
  const url = requestUrl(req);
  const auth = String(req.headers.authorization || "").replace(/^Bearer\s+/i, "");
  const provided = String(req.headers["x-admin-token"] || auth || url.searchParams.get("admin_token") || "").trim();
  if (configuredToken && provided === configuredToken) return true;
  sendJson(res, 401, {
    error: "Admin access required",
    hint: configuredToken ? "Set X-Admin-Token header." : "Local admin access is allowed only from localhost."
  });
  return false;
}

async function readJsonBody(req, limit) {
  const raw = await readBody(req, limit);
  return raw ? JSON.parse(raw) : {};
}

function queryObject(url) {
  return Object.fromEntries(url.searchParams.entries());
}

function appendTechnologistLog(entry) {
  try {
    fs.mkdirSync(logDir, { recursive: true });
    fs.appendFileSync(technologistLogPath, `${JSON.stringify(entry)}\n`, "utf8");
  } catch (error) {
    console.warn("Unable to write AI technologist log:", error.message);
  }
}

function appendProductImageLog(entry) {
  try {
    fs.mkdirSync(logDir, { recursive: true });
    fs.appendFileSync(productImageLogPath, `${JSON.stringify(entry)}\n`, "utf8");
  } catch (error) {
    console.warn("Unable to write product image log:", error.message);
  }
}

function hasEnvKey(name) {
  return Boolean(String(process.env[name] || "").trim());
}

function readSystemPrompt() {
  return fs.existsSync(promptPath) ? fs.readFileSync(promptPath, "utf8") : "";
}

function resolveTechnologistProvider(requestedProvider) {
  const provider = ["auto", "local", "openai", "gemini"].includes(requestedProvider) ? requestedProvider : "auto";
  if (provider === "local") return "local";
  if (provider === "openai") return hasEnvKey("OPENAI_API_KEY") ? "openai" : "local";
  if (provider === "gemini") return hasEnvKey("GEMINI_API_KEY") ? "gemini" : "local";
  if (hasEnvKey("OPENAI_API_KEY")) return "openai";
  if (hasEnvKey("GEMINI_API_KEY")) return "gemini";
  return "local";
}

function resolveImageProvider(requestedProvider) {
  const configured = (process.env.IMAGE_PROVIDER || "auto").toLowerCase();
  const raw = requestedProvider || configured;
  const provider = ["auto", "local", "openai", "gemini"].includes(raw) ? raw : "auto";
  if (provider === "local") return "local";
  if (provider === "openai") return hasEnvKey("OPENAI_API_KEY") ? "openai" : "local";
  if (provider === "gemini") return hasEnvKey("GEMINI_API_KEY") ? "gemini" : "local";
  if (configured === "openai" && hasEnvKey("OPENAI_API_KEY")) return "openai";
  if (configured === "gemini" && hasEnvKey("GEMINI_API_KEY")) return "gemini";
  if (hasEnvKey("GEMINI_API_KEY")) return "gemini";
  if (hasEnvKey("OPENAI_API_KEY")) return "openai";
  return "local";
}

function buildIntegrationStatus() {
  return {
    openai: {
      configured: hasEnvKey("OPENAI_API_KEY"),
      model: openaiModel,
      imageModel: openaiImageModel
    },
    gemini: {
      configured: hasEnvKey("GEMINI_API_KEY"),
      model: geminiModel,
      imageModel: geminiImageModel
    },
    technologistAutoProvider: resolveTechnologistProvider("auto"),
    imageAutoProvider: resolveImageProvider("auto"),
    imageProviderSetting: process.env.IMAGE_PROVIDER || "auto",
    promptVersion: fs.existsSync(promptPath) ? "ai-technologist-system-prompt.md" : "embedded-fallback"
  };
}

function compactList(value, limit = 8) {
  if (!Array.isArray(value)) return "";
  return value
    .filter(Boolean)
    .slice(0, limit)
    .map((item) => String(item))
    .join(", ");
}

function buildProductImagePrompt(payload) {
  const product = payload.product || {};
  const kind = payload.kind || "sample";
  const language = String(payload.language || "ru").trim();
  const title = String(product.title || "construction material product").trim();
  const code = String(product.code || product.id || "Building Gen AI material").trim();
  const basis = String(product.basis || product.summary || "").trim();
  const recipe = compactList(product.recipe, 10);
  const specs = Array.isArray(product.specs)
    ? compactList(product.specs, 8)
    : product.specs && typeof product.specs === "object"
    ? Object.entries(product.specs)
        .slice(0, 8)
        .map(([key, value]) => `${key}: ${value}`)
        .join("; ")
    : "";
  const technology = compactList(product.technology, 8);
  const materials = compactList(product.matchMaterials, 10);
  const zones = compactList(product.zones, 8);
  const shared = [
    "Create a realistic engineering visual for a construction-material R&D platform.",
    `Product: ${title} (${code}).`,
    basis ? `Engineering basis: ${basis}.` : "",
    recipe ? `Raw materials and recipe clues: ${recipe}.` : "",
    specs ? `Target technical indicators: ${specs}.` : "",
    technology ? `Production process clues: ${technology}.` : "",
    materials ? `Material tags: ${materials}.` : "",
    zones ? `Application zones: ${zones}.` : "",
    `Interface/report language code: ${language}.`,
    "The material must look physically plausible and specific, not abstract.",
    "No UI mockups, no futuristic neon decoration, no fictional logo, no random words, no unreadable fake text."
  ].filter(Boolean);

  if (kind === "process") {
    return [
      ...shared,
      "Visual type: clean technical production-process diagram.",
      "Show the actual production chain with industrial equipment, arrows, raw material input, mixing/forming/curing or pultrusion/cutting steps as relevant.",
      "Use clear short technical labels in the requested language when possible; otherwise use numbered callouts only.",
      "Style should be like a serious factory equipment schematic or engineering presentation, white or light neutral background, accurate proportions."
    ].join("\n");
  }

  if (kind === "macro") {
    return [
      ...shared,
      "Visual type: photorealistic macro close-up of the material surface and internal texture.",
      "Show pores, mineral particles, fibers, chips, binder matrix, grains or reinforcement according to the recipe.",
      "No decorative overlay and no text in the image. It must look like a real laboratory material sample."
    ].join("\n");
  }

  if (kind === "lab") {
    return [
      ...shared,
      "Visual type: realistic laboratory or pilot production scene.",
      "Show material samples, molds, measuring tools, small testing equipment or prepared specimens.",
      "Keep the scene clean, technical, and credible for construction material testing. Do not put text or labels inside the image."
    ].join("\n");
  }

  return [
    ...shared,
    "Visual type: photorealistic studio product photo.",
    "Show several physical material samples: a front slab/panel/profile and one angled 3D piece so thickness and texture are visible.",
    "Use a neutral light studio background, natural shadows, realistic roughness, pores, mineral inclusions, fibers or chips according to the material.",
    "Composition should look like a serious catalog photo for industrial construction materials. No text, no labels, no logo."
  ].join("\n");
}

function extractGeminiImage(data) {
  const parts = (data.candidates || []).flatMap((candidate) => candidate.content?.parts || []);
  const imagePart = parts.find((part) => part.inlineData?.data);
  if (!imagePart) return null;
  const mimeType = imagePart.inlineData.mimeType || "image/png";
  return `data:${mimeType};base64,${imagePart.inlineData.data}`;
}

async function callOpenAiImage(prompt) {
  const response = await fetch("https://api.openai.com/v1/images/generations", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`
    },
    body: JSON.stringify({
      model: openaiImageModel,
      prompt,
      size: "1024x1024",
      quality: "high",
      output_format: "png"
    })
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error?.message || `OpenAI image request failed: ${response.status}`);
  const item = data.data?.[0] || {};
  if (item.b64_json) {
    return { imageUrl: `data:image/png;base64,${item.b64_json}`, model: openaiImageModel };
  }
  if (item.url) {
    return { imageUrl: item.url, model: openaiImageModel };
  }
  throw new Error("OpenAI returned no image data");
}

async function callGeminiImage(prompt) {
  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(geminiImageModel)}:generateContent`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": process.env.GEMINI_API_KEY
    },
    body: JSON.stringify({
      contents: [
        {
          parts: [{ text: prompt }]
        }
      ],
      generationConfig: {
        responseModalities: ["Image"]
      }
    })
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error?.message || `Gemini image request failed: ${response.status}`);
  const imageUrl = extractGeminiImage(data);
  if (!imageUrl) throw new Error("Gemini returned no image data");
  return { imageUrl, model: geminiImageModel };
}

async function buildProductImageApiResponse(payload) {
  const prompt = buildProductImagePrompt(payload);
  const provider = resolveImageProvider(payload.provider);
  if (provider === "local") {
    return {
      provider: "local",
      source: "canvas-fallback",
      prompt,
      imageUrl: null,
      message: "No image API key is configured. Building Gen AI is using the local canvas fallback."
    };
  }

  try {
    const result = provider === "openai" ? await callOpenAiImage(prompt) : await callGeminiImage(prompt);
    return {
      provider,
      source: provider === "openai" ? "openai-images-api" : "gemini-generate-content-image",
      model: result.model,
      prompt,
      imageUrl: result.imageUrl
    };
  } catch (error) {
    return {
      provider: "local-fallback",
      requestedProvider: provider,
      source: "canvas-fallback",
      prompt,
      imageUrl: null,
      cloudError: error.message
    };
  }
}

function cloudInput(payload, localResult) {
  const history = Array.isArray(payload.history) ? payload.history.slice(-6) : [];
  const historyText = history
    .map((message) => `${message.role === "assistant" ? "Assistant" : "User"}: ${String(message.text || "").slice(0, 1200)}`)
    .join("\n\n");
  return [
    "User question:",
    String(payload.question || ""),
    "",
    "Recent dialog:",
    historyText || "No previous dialog.",
    "",
    "Building Gen AI local analysis guardrail:",
    `Language: ${localResult.language}`,
    `Category: ${localResult.category}`,
    `Market: ${localResult.market}`,
    `Standards: ${(localResult.standards || []).join(", ")}`,
    "",
    "Improve the answer as Building Gen AI Технолог. Stay strictly within construction materials, production, equipment, testing, standards, economics, waste recycling, export, and technical translation. Do not claim certified compliance without lab protocols. Keep the final warning."
  ].join("\n");
}

function extractOpenAiText(data) {
  if (typeof data.output_text === "string" && data.output_text.trim()) return data.output_text.trim();
  const parts = [];
  for (const item of data.output || []) {
    for (const content of item.content || []) {
      if (content.type === "output_text" && content.text) parts.push(content.text);
      if (content.type === "text" && content.text) parts.push(content.text);
    }
  }
  return parts.join("\n").trim();
}

function extractGeminiText(data) {
  return (data.candidates || [])
    .flatMap((candidate) => candidate.content?.parts || [])
    .map((part) => part.text || "")
    .join("\n")
    .trim();
}

async function callOpenAiTechnologist(payload, prompt, localResult) {
  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`
    },
    body: JSON.stringify({
      model: openaiModel,
      instructions: prompt,
      input: cloudInput(payload, localResult),
      max_output_tokens: 4096,
      temperature: 0.3
    })
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error?.message || `OpenAI request failed: ${response.status}`);
  const answer = extractOpenAiText(data);
  if (!answer) throw new Error("OpenAI returned an empty answer");
  return answer;
}

async function callGeminiTechnologist(payload, prompt, localResult) {
  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(geminiModel)}:generateContent`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": process.env.GEMINI_API_KEY
    },
    body: JSON.stringify({
      systemInstruction: {
        parts: [{ text: prompt }]
      },
      contents: [
        {
          role: "user",
          parts: [{ text: cloudInput(payload, localResult) }]
        }
      ],
      generationConfig: {
        temperature: 0.3,
        maxOutputTokens: 4096
      }
    })
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error?.message || `Gemini request failed: ${response.status}`);
  const answer = extractGeminiText(data);
  if (!answer) throw new Error("Gemini returned an empty answer");
  return answer;
}

async function buildTechnologistApiResponse(payload) {
  const prompt = readSystemPrompt();
  const localResult = buildTechnologistResponse(payload);
  const provider = resolveTechnologistProvider(payload.provider);
  const canUseCloud = provider !== "local" && !["empty", "off-topic"].includes(localResult.category);

  if (!canUseCloud) {
    return {
      ...localResult,
      requestedProvider: payload.provider || "auto",
      provider: "local",
      promptVersion: prompt ? "ai-technologist-system-prompt.md" : "embedded-fallback",
      source: "local-technologist-engine"
    };
  }

  try {
    const answer =
      provider === "openai"
        ? await callOpenAiTechnologist(payload, prompt || localResult.answer, localResult)
        : await callGeminiTechnologist(payload, prompt || localResult.answer, localResult);
    return {
      ...localResult,
      answer,
      requestedProvider: payload.provider || "auto",
      provider,
      model: provider === "openai" ? openaiModel : geminiModel,
      promptVersion: prompt ? "ai-technologist-system-prompt.md" : "embedded-fallback",
      source: provider === "openai" ? "openai-responses-api" : "gemini-generate-content"
    };
  } catch (error) {
    return {
      ...localResult,
      answer: `${localResult.answer}\n\n---\nОблачный режим ${provider === "openai" ? "ChatGPT/OpenAI" : "Gemini"} сейчас недоступен: ${error.message}. Ответ выше сформирован локальным Building Gen AI Core.`,
      requestedProvider: payload.provider || "auto",
      provider: "local-fallback",
      cloudError: error.message,
      promptVersion: prompt ? "ai-technologist-system-prompt.md" : "embedded-fallback",
      source: "local-technologist-engine"
    };
  }
}

const server = http.createServer((req, res) => {
  const url = requestUrl(req);
  const cleanUrl = url.pathname;

  if (cleanUrl === "/api/analytics/event" && req.method === "POST") {
    readJsonBody(req, 1024 * 256)
      .then((payload) => {
        const row = analytics.logAnalyticsEvent(payload, req);
        sendJson(res, 200, { ok: true, event: row });
      })
      .catch((error) => {
        analytics.recordAiError({ error_type: "analytics_event_error", message: error.message, stack: error.stack }, req);
        sendJson(res, 400, { error: error.message || "Bad request" });
      });
    return;
  }

  if (cleanUrl === "/api/analytics/event" && req.method !== "POST") {
    sendJson(res, 405, { error: "Method not allowed" });
    return;
  }

  if (cleanUrl === "/api/ai/request-log" && req.method === "POST") {
    readJsonBody(req)
      .then((payload) => {
        const request = analytics.createAiRequest(payload, req);
        const response = payload.answer || payload.response_text || payload.responseText
          ? analytics.createAiResponse(request.id, payload, req)
          : null;
        sendJson(res, 200, { ok: true, request, response });
      })
      .catch((error) => {
        analytics.recordAiError({ error_type: "ai_request_log_error", message: error.message, stack: error.stack }, req);
        sendJson(res, 400, { error: error.message || "Bad request" });
      });
    return;
  }

  if (cleanUrl === "/api/ai/feedback" && req.method === "POST") {
    readJsonBody(req)
      .then((payload) => {
        const feedback = analytics.recordFeedback(payload, req);
        sendJson(res, 200, { ok: true, feedback });
      })
      .catch((error) => {
        analytics.recordAiError({ error_type: "ai_feedback_error", message: error.message, stack: error.stack }, req);
        sendJson(res, 400, { error: error.message || "Bad request" });
      });
    return;
  }

  if (cleanUrl === "/api/technologist/memory" && req.method === "POST") {
    if (!requireAdmin(req, res)) return;
    readJsonBody(req)
      .then((payload) => {
        const memory = analytics.createTechnologistMemory(payload, req);
        analytics.auditAdmin(req, "technologist_memory_created", { memory_id: memory.id, title: memory.title });
        sendJson(res, 200, { ok: true, memory });
      })
      .catch((error) => {
        analytics.recordAiError({ error_type: "technologist_memory_error", message: error.message, stack: error.stack }, req);
        sendJson(res, 400, { error: error.message || "Bad request" });
      });
    return;
  }

  if (cleanUrl.startsWith("/api/admin/")) {
    if (!requireAdmin(req, res)) return;

    const insightStatusMatch = cleanUrl.match(/^\/api\/admin\/insights\/([^/]+)\/status$/);
    if (insightStatusMatch && req.method === "POST") {
      readJsonBody(req)
        .then((payload) => {
          const updated = analytics.updateById("ai_insights", decodeURIComponent(insightStatusMatch[1]), {
            status: payload.status || "reviewed",
            reviewed_at: new Date().toISOString()
          });
          analytics.auditAdmin(req, "insight_status_updated", { id: insightStatusMatch[1], status: payload.status });
          sendJson(res, updated ? 200 : 404, updated ? { ok: true, insight: updated } : { error: "Insight not found" });
        })
        .catch((error) => sendJson(res, 400, { error: error.message || "Bad request" }));
      return;
    }

    const agentProposalActionMatch = cleanUrl.match(/^\/api\/admin\/agent\/proposals\/([^/]+)\/(approve|reject|revise|apply-staging|apply-production|rollback)$/);
    if (agentProposalActionMatch && req.method === "POST") {
      readJsonBody(req, 1024 * 512)
        .then((payload) => {
          const id = decodeURIComponent(agentProposalActionMatch[1]);
          const action = agentProposalActionMatch[2];
          let result = null;
          if (action === "approve") result = { proposal: improvementAgent.approveProposal(id, payload) };
          if (action === "reject") result = { proposal: improvementAgent.rejectProposal(id, payload) };
          if (action === "revise") result = { proposal: improvementAgent.reviseProposal(id, payload) };
          if (action === "apply-staging") result = improvementAgent.applyProposalToStaging(id, payload);
          if (action === "apply-production") result = improvementAgent.applyProposalToProduction(id, payload);
          if (action === "rollback") result = improvementAgent.rollbackProposal(id, payload);
          analytics.auditAdmin(req, "agent_change_proposal_action", { id, action, status: result?.proposal?.status });
          sendJson(res, 200, { ok: true, action, ...result });
        })
        .catch((error) => {
          analytics.recordAiError({ error_type: "agent_change_proposal_action_error", message: error.message, stack: error.stack }, req);
          sendJson(res, 400, { error: error.message || "Bad request" });
        });
      return;
    }

    if (cleanUrl === "/api/admin/agent/admin-feedback" && req.method === "POST") {
      readJsonBody(req, 1024 * 256)
        .then((payload) => {
          const feedback = improvementAgent.recordAdminFeedback(payload);
          analytics.auditAdmin(req, "agent_admin_feedback_created", { feedback_id: feedback.id, proposal_id: feedback.proposal_id });
          sendJson(res, 200, { ok: true, feedback });
        })
        .catch((error) => sendJson(res, 400, { error: error.message || "Bad request" }));
      return;
    }

    if (cleanUrl === "/api/admin/ai-improvement-agent/run" && req.method === "POST") {
      readJsonBody(req)
        .then((payload) => {
          const result = improvementAgent.runAnalysis({
            mode: payload.mode || "recommend",
            periodDays: payload.periodDays || payload.period_days || 30,
            trigger: "manual_admin"
          });
          analytics.auditAdmin(req, "ai_improvement_agent_run", {
            report_id: result.report?.id,
            tasks_count: result.tasks?.length,
            patterns_count: result.patterns?.length
          });
          sendJson(res, 200, result);
        })
        .catch((error) => {
          analytics.recordAiError({ error_type: "ai_improvement_agent_run_error", message: error.message, stack: error.stack }, req);
          sendJson(res, 400, { error: error.message || "Bad request" });
        });
      return;
    }

    const improvementTaskActionMatch = cleanUrl.match(/^\/api\/admin\/ai-improvement-agent\/tasks\/([^/]+)\/(approve|reject|status)$/);
    if (improvementTaskActionMatch && req.method === "POST") {
      readJsonBody(req)
        .then((payload) => {
          const id = decodeURIComponent(improvementTaskActionMatch[1]);
          const action = improvementTaskActionMatch[2];
          const reviewer = payload.reviewed_by || payload.reviewedBy || null;
          let task = null;
          if (action === "approve") task = improvementAgent.approveTask(id, reviewer);
          if (action === "reject") task = improvementAgent.rejectTask(id, reviewer);
          if (action === "status") task = improvementAgent.updateTaskStatus(id, payload.status || "reviewed", { reviewed_by: reviewer });
          analytics.auditAdmin(req, "ai_improvement_task_status_updated", { id, action, status: task?.status || payload.status });
          sendJson(res, task ? 200 : 404, task ? { ok: true, task } : { error: "Improvement task not found" });
        })
        .catch((error) => sendJson(res, 400, { error: error.message || "Bad request" }));
      return;
    }

    if (cleanUrl === "/api/admin/ai-improvement-agent/prompt-versions" && req.method === "POST") {
      readJsonBody(req, 1024 * 512)
        .then((payload) => {
          const version = improvementAgent.createPromptVersion(payload);
          analytics.auditAdmin(req, "ai_prompt_version_created", { id: version.id, prompt_name: version.prompt_name, version: version.version });
          sendJson(res, 200, { ok: true, version });
        })
        .catch((error) => sendJson(res, 400, { error: error.message || "Bad request" }));
      return;
    }

    if (req.method !== "GET") {
      sendJson(res, 405, { error: "Method not allowed" });
      return;
    }

    if (cleanUrl === "/api/admin/dashboard") {
      analytics.auditAdmin(req, "dashboard_read");
      sendJson(res, 200, analytics.adminDashboard());
      return;
    }
    if (cleanUrl === "/api/admin/agent/proposals") {
      analytics.auditAdmin(req, "agent_change_proposals_read", queryObject(url));
      sendJson(res, 200, improvementAgent.listChangeProposals(queryObject(url)));
      return;
    }
    const agentProposalGetMatch = cleanUrl.match(/^\/api\/admin\/agent\/proposals\/([^/]+)$/);
    if (agentProposalGetMatch) {
      const proposal = improvementAgent.getChangeProposal(decodeURIComponent(agentProposalGetMatch[1]));
      analytics.auditAdmin(req, "agent_change_proposal_read", { id: agentProposalGetMatch[1] });
      sendJson(res, proposal ? 200 : 404, proposal ? { proposal } : { error: "Change proposal not found" });
      return;
    }
    if (cleanUrl === "/api/admin/agent/change-versions") {
      analytics.auditAdmin(req, "agent_change_versions_read", queryObject(url));
      sendJson(res, 200, improvementAgent.listChangeVersions(queryObject(url)));
      return;
    }
    if (cleanUrl === "/api/admin/agent/rollbacks") {
      analytics.auditAdmin(req, "agent_rollbacks_read", queryObject(url));
      sendJson(res, 200, improvementAgent.listRollbacks(queryObject(url)));
      return;
    }
    if (cleanUrl === "/api/admin/users") {
      analytics.auditAdmin(req, "users_read");
      sendJson(res, 200, analytics.listUsers());
      return;
    }
    if (cleanUrl === "/api/admin/requests") {
      analytics.auditAdmin(req, "requests_read", queryObject(url));
      sendJson(res, 200, analytics.listRequests(queryObject(url)));
      return;
    }
    if (cleanUrl === "/api/admin/materials") {
      analytics.auditAdmin(req, "materials_read");
      sendJson(res, 200, analytics.materialsAnalytics());
      return;
    }
    if (cleanUrl === "/api/admin/feedback") {
      analytics.auditAdmin(req, "feedback_read");
      sendJson(res, 200, analytics.feedbackRows());
      return;
    }
    if (cleanUrl === "/api/admin/insights") {
      analytics.auditAdmin(req, "insights_read");
      sendJson(res, 200, analytics.insights());
      return;
    }
    if (cleanUrl === "/api/admin/technologist-results") {
      analytics.auditAdmin(req, "technologist_results_read");
      sendJson(res, 200, analytics.technologistResults());
      return;
    }
    if (cleanUrl === "/api/admin/technologist-memory") {
      analytics.auditAdmin(req, "technologist_memory_read");
      const store = analytics.readStore();
      sendJson(res, 200, {
        memory: store.tables.technologist_memory.slice().sort((a, b) => String(b.created_at || "").localeCompare(String(a.created_at || ""))),
        lessons: store.tables.technologist_lessons.slice().sort((a, b) => String(b.created_at || "").localeCompare(String(a.created_at || ""))),
        results: analytics.technologistResults()
      });
      return;
    }
    if (cleanUrl === "/api/admin/settings") {
      analytics.auditAdmin(req, "settings_read");
      sendJson(res, 200, analytics.exportAdminSettings());
      return;
    }
    if (cleanUrl === "/api/admin/ai-improvement-agent/overview") {
      analytics.auditAdmin(req, "ai_improvement_agent_overview_read");
      sendJson(res, 200, improvementAgent.overview());
      return;
    }
    if (cleanUrl === "/api/admin/ai-improvement-agent/reports") {
      analytics.auditAdmin(req, "ai_improvement_agent_reports_read");
      sendJson(res, 200, improvementAgent.listReports());
      return;
    }
    if (cleanUrl === "/api/admin/ai-improvement-agent/tasks") {
      analytics.auditAdmin(req, "ai_improvement_agent_tasks_read", queryObject(url));
      sendJson(res, 200, improvementAgent.listTasks(queryObject(url)));
      return;
    }
    if (cleanUrl === "/api/admin/ai-improvement-agent/patterns") {
      analytics.auditAdmin(req, "ai_improvement_agent_patterns_read");
      sendJson(res, 200, improvementAgent.listPatterns());
      return;
    }
    if (cleanUrl === "/api/admin/ai-improvement-agent/prompt-suggestions") {
      analytics.auditAdmin(req, "ai_improvement_agent_prompt_suggestions_read");
      sendJson(res, 200, improvementAgent.promptSuggestions());
      return;
    }

    sendJson(res, 404, { error: "Admin endpoint not found" });
    return;
  }

  if (cleanUrl === "/api/integration-status" && req.method === "GET") {
    sendJson(res, 200, buildIntegrationStatus());
    return;
  }

  if (cleanUrl === "/api/integration-status" && req.method !== "GET") {
    sendJson(res, 405, { error: "Method not allowed" });
    return;
  }

  if (cleanUrl === "/api/product-image" && req.method === "POST") {
    readBody(req, 1024 * 128)
      .then(async (body) => {
        const payload = body ? JSON.parse(body) : {};
        const result = await buildProductImageApiResponse(payload);
        analytics.logAnalyticsEvent(
          {
            user_id: payload.userId || payload.user_id || null,
            anonymous_id: payload.anonymousId || payload.anonymous_id || null,
            event_type: payload.kind === "process" ? "technology_generated" : "material_selected",
            material_id: payload.product?.id || null,
            metadata: {
              module: "product-image",
              kind: payload.kind || "sample",
              product_code: payload.product?.code || null,
              product_name: payload.product?.title || payload.product?.name || null,
              provider: result.provider,
              source: result.source,
              has_cloud_image: Boolean(result.imageUrl)
            }
          },
          req
        );
        appendProductImageLog({
          at: new Date().toISOString(),
          productId: payload.product?.id || null,
          productCode: payload.product?.code || null,
          kind: payload.kind || "sample",
          requestedProvider: payload.provider || process.env.IMAGE_PROVIDER || "auto",
          provider: result.provider,
          model: result.model || null,
          source: result.source,
          cloudError: result.cloudError || null,
          promptPreview: String(result.prompt || "").slice(0, 1200)
        });
        sendJson(res, 200, result);
      })
      .catch((error) => {
        sendJson(res, 400, { error: error.message || "Bad request" });
      });
    return;
  }

  if (cleanUrl === "/api/product-image" && req.method !== "POST") {
    sendJson(res, 405, { error: "Method not allowed" });
    return;
  }

  if (cleanUrl === "/api/ai-technologist" && req.method === "POST") {
    readBody(req)
      .then(async (body) => {
        const started = Date.now();
        const payload = body ? JSON.parse(body) : {};
        const result = await buildTechnologistApiResponse(payload);
        const logged = analytics.logAiExchange(payload, result, req, {
          latency_ms: Date.now() - started
        });
        const responsePayload = {
          ...result,
          requestId: logged.request.id,
          responseId: logged.response.id
        };
        appendTechnologistLog({
          at: new Date().toISOString(),
          userId: payload.userId || "local",
          threadId: payload.threadId || null,
          language: result.language,
          category: result.category,
          market: result.market,
          requestedProvider: result.requestedProvider,
          provider: result.provider,
          model: result.model || null,
          cloudError: result.cloudError || null,
          question: String(payload.question || "").slice(0, 2000),
          answerPreview: result.answer.slice(0, 1000)
        });
        sendJson(res, 200, responsePayload);
      })
      .catch((error) => {
        analytics.recordAiError({ error_type: "ai_technologist_api_error", message: error.message, stack: error.stack }, req);
        sendJson(res, 400, { error: error.message || "Bad request" });
      });
    return;
  }

  if (cleanUrl === "/api/ai-technologist" && req.method !== "POST") {
    sendJson(res, 405, { error: "Method not allowed" });
    return;
  }

  const requestPath = cleanUrl === "/" ? "/index.html" : decodeURIComponent(cleanUrl);
  const filePath = path.resolve(root, `.${requestPath}`);

  if (!filePath.startsWith(root)) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }

  fs.readFile(filePath, (error, data) => {
    if (error) {
      if (req.method === "GET" && (["/ai-technologist", "/materials-agent", "/stroygen-technologist"].includes(cleanUrl) || cleanUrl.startsWith("/admin"))) {
        const indexPath = path.join(root, "index.html");
        fs.readFile(indexPath, (indexError, indexData) => {
          if (indexError) {
            res.writeHead(404);
            res.end("Not found");
            return;
          }
          res.writeHead(200, {
            "Content-Type": types[".html"],
            "Cache-Control": "no-store, max-age=0",
            Pragma: "no-cache"
          });
          res.end(indexData);
        });
        return;
      }
      res.writeHead(404);
      res.end("Not found");
      return;
    }

    res.writeHead(200, {
      "Content-Type": types[path.extname(filePath)] || "application/octet-stream",
      "Cache-Control": "no-store, max-age=0",
      Pragma: "no-cache"
    });
    res.end(data);
  });
});

server.listen(port, host, () => {
  console.log(`Building Gen AI Core is running at http://${host}:${port}/`);
  const scheduler = improvementAgent.startScheduler();
  if (scheduler.enabled) {
    console.log(`AI Improvement Agent scheduler enabled: daily hour ${scheduler.daily_hour}, weekly day ${scheduler.weekly_day}`);
  }
});

setInterval(() => {}, 2147483647);
