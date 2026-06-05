(function () {
  const STORAGE_KEY = "building-gen-ai:anonymous-id";
  const SESSION_KEY = "building-gen-ai:session-id";

  function randomId(prefix) {
    const cryptoApi = window.crypto || window.msCrypto;
    if (cryptoApi?.randomUUID) return `${prefix}_${cryptoApi.randomUUID()}`;
    return `${prefix}_${Date.now()}_${Math.round(Math.random() * 1e9)}`;
  }

  function readOrCreate(key, prefix, sessionOnly = false) {
    const store = sessionOnly ? sessionStorage : localStorage;
    let value = store.getItem(key);
    if (!value) {
      value = randomId(prefix);
      store.setItem(key, value);
    }
    return value;
  }

  const anonymousId = readOrCreate(STORAGE_KEY, "anon");
  const sessionId = readOrCreate(SESSION_KEY, "session", true);
  const queue = [];
  let flushTimer = null;

  function currentContext() {
    return {
      anonymous_id: anonymousId,
      metadata: {
        session_id: sessionId,
        path: window.location.pathname,
        referrer: document.referrer || null,
        viewport: `${window.innerWidth}x${window.innerHeight}`
      }
    };
  }

  function normalizePayload(eventType, metadata = {}) {
    const context = currentContext();
    return {
      anonymous_id: anonymousId,
      event_type: eventType,
      page_path: window.location.pathname,
      metadata: {
        ...context.metadata,
        ...metadata
      }
    };
  }

  function send(payload, useBeacon = false) {
    const body = JSON.stringify(payload);
    if (useBeacon && navigator.sendBeacon) {
      const blob = new Blob([body], { type: "application/json" });
      navigator.sendBeacon("/api/analytics/event", blob);
      return Promise.resolve();
    }
    return fetch("/api/analytics/event", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
      keepalive: useBeacon
    }).catch(() => {});
  }

  function flush() {
    flushTimer = null;
    const batch = queue.splice(0, queue.length);
    batch.forEach((payload) => send(payload));
  }

  function track(eventType, metadata = {}) {
    const payload = normalizePayload(eventType, metadata);
    queue.push(payload);
    clearTimeout(flushTimer);
    flushTimer = setTimeout(flush, 180);
    return payload;
  }

  function mapAction(action, target) {
    const id = target.dataset.id || null;
    const group = target.dataset.group || null;
    const prompt = target.dataset.prompt || null;
    const table = {
      "select-sector": ["industry_selected", { industry_id: id, sector: id }],
      "set-sector-only": ["industry_selected", { industry_id: id, sector: id }],
      "select-zone": ["module_selected", { module: "application-zone", zone: id }],
      "skip-zone": ["module_selected", { module: "application-zone", zone: "universal" }],
      "set-depth": ["module_selected", { module: "reasoning-depth", depth: id }],
      "set-constraint": ["module_selected", { module: "constraints", group, value: id }],
      "go-method": ["module_selected", { module: "synthesis-methodology" }],
      "select-method": ["technology_generated", { module: "synthesis-methodology", method: id }],
      "analyze-input": ["prompt_submitted", { module: "material-synthesis" }],
      "open-product": ["material_selected", { material_id: id, module: "product-result" }],
      "toggle-favorite": ["recipe_saved", { material_id: id, action: "favorite" }],
      "export-report": ["report_generated", { action: "open-export-modal" }],
      "download-export-report": ["report_generated", { action: "download-md" }],
      "copy-export-report": ["report_generated", { action: "copy-report" }],
      "open-technologist": ["module_selected", { module: "ai-technologist" }],
      "open-admin": ["module_selected", { module: "admin", action: "open-admin-button" }],
      "tech-send": ["prompt_submitted", { module: "ai-technologist" }],
      "tech-use-prompt": ["prompt_submitted", { module: "ai-technologist", prompt }],
      "tech-new-dialog": ["module_selected", { module: "ai-technologist", action: "new-dialog" }],
      "tech-delete-thread": ["project_deleted", { module: "ai-technologist", thread_id: id }],
      "tech-save-message": ["technology_saved", { module: "ai-technologist", message_id: id }],
      "tech-rate-message": ["feedback_submitted", { module: "ai-technologist", message_id: id, rating: target.dataset.rating || null }],
      "tech-set-provider": ["module_selected", { module: "ai-provider", provider: id }],
      "tech-set-language": ["module_selected", { module: "ai-technologist-language", language: id }],
      "choose-settings-language": ["module_selected", { module: "settings-language", language: id }],
      "choose-settings-region": ["module_selected", { module: "settings-region", region: id }],
      "new-project": ["project_created", { source: "new-project-button" }],
      "show-more-products": ["module_selected", { module: "product-variants", action: "show-more" }],
      "regenerate-photos": ["technology_generated", { module: "product-images", action: "regenerate" }]
    };
    return table[action] || null;
  }

  document.addEventListener(
    "click",
    (event) => {
      const target = event.target.closest("[data-action]");
      if (!target) return;
      const action = target.dataset.action;
      const mapped = mapAction(action, target);
      if (!mapped) return;
      const [eventType, metadata] = mapped;
      track(eventType, { ...metadata, action });
    },
    true
  );

  const originalFetch = window.fetch.bind(window);
  function enrichRequest(url, init = {}) {
    if (!url.includes("/api/ai-technologist") && !url.includes("/api/product-image") && !url.includes("/api/ai/")) return init;
    if (!init || typeof init.body !== "string") return init;
    try {
      const payload = JSON.parse(init.body || "{}");
      if (!payload.anonymous_id) payload.anonymous_id = anonymousId;
      if (!payload.anonymousId) payload.anonymousId = anonymousId;
      payload.metadata = {
        ...(payload.metadata || {}),
        session_id: sessionId,
        page_path: window.location.pathname
      };
      return { ...init, body: JSON.stringify(payload) };
    } catch (_) {
      return init;
    }
  }

  window.fetch = async function trackedFetch(input, init = {}) {
    const url = typeof input === "string" ? input : input?.url || "";
    const started = performance.now();
    try {
      const response = await originalFetch(input, enrichRequest(url, init));
      if (url.includes("/api/product-image")) {
        track("technology_generated", {
          module: "product-image",
          status: response.ok ? "ok" : "error",
          latency_ms: Math.round(performance.now() - started)
        });
      }
      if (url.includes("/api/ai-technologist")) {
        response
          .clone()
          .json()
          .then((data) => {
            track("ai_response_generated", {
              module: "ai-technologist",
              status: response.ok ? "ok" : "error",
              provider: data.provider || null,
              category: data.category || null,
              request_id: data.requestId || null,
              response_id: data.responseId || null,
              latency_ms: Math.round(performance.now() - started)
            });
          })
          .catch(() => {});
      }
      return response;
    } catch (error) {
      track("error_occurred", {
        module: "fetch",
        url,
        message: error.message || String(error)
      });
      throw error;
    }
  };

  window.addEventListener("error", (event) => {
    track("error_occurred", {
      module: "frontend",
      message: event.message,
      source: event.filename,
      line: event.lineno
    });
  });

  window.addEventListener("beforeunload", () => {
    send(
      normalizePayload("user_left_page", {
        duration_ms: Math.round(performance.now())
      }),
      true
    );
  });

  window.BuildingGenAnalytics = {
    anonymousId,
    sessionId,
    track,
    flush
  };
})();
