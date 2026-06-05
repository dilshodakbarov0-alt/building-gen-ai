(function () {
  const ADMIN_ROOT = "/admin";
  if (!window.location.pathname.startsWith(ADMIN_ROOT)) return;

  const TOKEN_KEY = "building-gen-ai:admin-token";
  const app = document.getElementById("app");
  if (!app) return;

  const state = {
    token: localStorage.getItem(TOKEN_KEY) || "",
    route: routeFromPath(),
    loading: false
  };

  const navItems = [
    ["dashboard", "Dashboard"],
    ["users", "Users"],
    ["requests", "User Requests"],
    ["materials", "Materials Analytics"],
    ["feedback", "Feedback"],
    ["insights", "Insights"],
    ["ai-improvement-agent", "AI Improvement Agent"],
    ["technologist-memory", "AI Memory"],
    ["settings", "Settings"]
  ];

  function routeFromPath() {
    const cleaned = window.location.pathname.replace(/^\/admin\/?/, "").replace(/\/$/, "");
    return cleaned || "dashboard";
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function formatDate(value) {
    if (!value) return "-";
    try {
      return new Intl.DateTimeFormat("ru-RU", {
        day: "2-digit",
        month: "2-digit",
        year: "2-digit",
        hour: "2-digit",
        minute: "2-digit"
      }).format(new Date(value));
    } catch (_) {
      return String(value);
    }
  }

  function number(value) {
    if (value === null || value === undefined || Number.isNaN(Number(value))) return "-";
    return new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 2 }).format(Number(value));
  }

  async function api(path, options = {}) {
    const headers = {
      Accept: "application/json",
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      ...(state.token ? { "X-Admin-Token": state.token } : {}),
      ...(options.headers || {})
    };
    const response = await fetch(path, { ...options, headers });
    if (response.status === 401) {
      renderLocked();
      throw new Error("Admin token required");
    }
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.error || `Request failed: ${response.status}`);
    return data;
  }

  function setToken(value) {
    state.token = value.trim();
    if (state.token) localStorage.setItem(TOKEN_KEY, state.token);
    else localStorage.removeItem(TOKEN_KEY);
  }

  function trackAdmin(action, metadata = {}) {
    window.BuildingGenAnalytics?.track?.("module_selected", {
      module: "admin",
      action,
      route: state.route,
      ...metadata
    });
  }

  function navigate(route) {
    state.route = route;
    window.history.pushState({}, "", `${ADMIN_ROOT}/${route === "dashboard" ? "" : route}`.replace(/\/$/, "") || ADMIN_ROOT);
    renderRoute();
  }

  function shell(inner) {
    return `
      <div class="admin-shell">
        <aside class="admin-sidebar">
          <a class="admin-brand" href="/" data-admin-link-home>
            <span class="admin-brand-mark">BG</span>
            <span>
              <strong>Building Gen AI</strong>
              <small>Admin intelligence</small>
            </span>
          </a>
          <nav class="admin-nav">
            ${navItems
              .map(
                ([route, label]) => `
                  <button class="admin-nav-item ${state.route === route ? "is-active" : ""}" data-admin-route="${route}">
                    ${escapeHtml(label)}
                  </button>`
              )
              .join("")}
          </nav>
          <div class="admin-sidebar-note">
            Аналитика хранится локально и готова к переносу в PostgreSQL/Supabase по SQL-миграции.
          </div>
        </aside>
        <main class="admin-main">
          <header class="admin-topbar">
            <div>
              <p class="admin-kicker">STROYGEN DATA CORE</p>
              <h1>${escapeHtml(navItems.find(([route]) => route === state.route)?.[1] || "Admin")}</h1>
            </div>
            <div class="admin-topbar-actions">
              <button class="admin-button ghost" data-admin-refresh>Обновить</button>
              <a class="admin-button" href="/">В программу</a>
            </div>
          </header>
          <section id="admin-view" class="admin-view">${inner}</section>
        </main>
      </div>`;
  }

  function loading(title = "Загрузка данных") {
    return `<div class="admin-card admin-loading"><h2>${escapeHtml(title)}</h2><p>Собираю показатели без изменения основной программы.</p></div>`;
  }

  function metricCard(label, value, hint = "") {
    return `<article class="admin-metric"><span>${escapeHtml(label)}</span><strong>${escapeHtml(value)}</strong><small>${escapeHtml(hint)}</small></article>`;
  }

  function listBlock(title, rows, empty = "Нет данных") {
    return `
      <article class="admin-card">
        <h2>${escapeHtml(title)}</h2>
        <div class="admin-list">
          ${(rows || []).length
            ? rows
                .map(
                  (row) => `
                    <div class="admin-list-row">
                      <span>${escapeHtml(row.name || row.title || row.material_name || row.request_type || "-")}</span>
                      <strong>${escapeHtml(row.count ?? row.total_interest ?? row.total ?? "")}</strong>
                    </div>`
                )
                .join("")
            : `<p class="admin-empty">${escapeHtml(empty)}</p>`}
        </div>
      </article>`;
  }

  function table(headers, rows, renderRow) {
    return `
      <div class="admin-table-wrap">
        <table class="admin-table">
          <thead><tr>${headers.map((header) => `<th>${escapeHtml(header)}</th>`).join("")}</tr></thead>
          <tbody>
            ${(rows || []).length
              ? rows.map(renderRow).join("")
              : `<tr><td colspan="${headers.length}" class="admin-empty">Данных пока нет</td></tr>`}
          </tbody>
        </table>
      </div>`;
  }

  function renderLocked() {
    app.innerHTML = shell(`
      <div class="admin-card admin-token-card">
        <h2>Доступ администратора</h2>
        <p>Введите <code>ADMIN_API_TOKEN</code>, если он задан в окружении. На локальном сервере без токена вход разрешается только с localhost.</p>
        <form data-admin-token-form class="admin-token-form">
          <input class="admin-input" type="password" name="token" value="${escapeHtml(state.token)}" placeholder="Admin API token" />
          <button class="admin-button primary" type="submit">Войти</button>
        </form>
      </div>`);
  }

  async function renderDashboard() {
    const data = await api("/api/admin/dashboard");
    const metrics = data.metrics || {};
    return `
      <div class="admin-metrics-grid">
        ${metricCard("Пользователи", number(metrics.users), "все профили")}
        ${metricCard("Активные сегодня", number(metrics.active_day), "DAU")}
        ${metricCard("Активные за неделю", number(metrics.active_week), "WAU")}
        ${metricCard("AI-запросы", number(metrics.ai_requests), "накоплено")}
        ${metricCard("Рецептуры", number(metrics.recipes_generated), "30 дней")}
        ${metricCard("Анализы материалов", number(metrics.material_analyses), "30 дней")}
        ${metricCard("Снижение себестоимости", number(metrics.cost_optimization), "30 дней")}
        ${metricCard("Средняя оценка AI", metrics.average_ai_rating ? number(metrics.average_ai_rating) : "-", `${number(metrics.bad_ratings)} плохих оценок`)}
      </div>
      <div class="admin-grid two">
        ${listBlock("Топ отраслей", data.top_industries)}
        ${listBlock("Топ материалов", data.top_materials)}
        ${listBlock("Топ задач", data.top_tasks)}
        ${listBlock("Частые проблемы", data.frequent_problems)}
      </div>
      <article class="admin-card">
        <h2>Динамика активности</h2>
        <div class="admin-bars">
          ${(data.activity_by_day || [])
            .map((item) => {
              const max = Math.max(1, ...(data.activity_by_day || []).map((row) => Number(row.count) || 0));
              const height = Math.max(6, Math.round(((Number(item.count) || 0) / max) * 120));
              return `<div class="admin-bar" title="${escapeHtml(item.date)}: ${number(item.count)}"><span style="height:${height}px"></span><small>${escapeHtml(item.date.slice(5))}</small></div>`;
            })
            .join("")}
        </div>
      </article>
      <article class="admin-card">
        <h2>Самые дорогие AI-запросы</h2>
        ${table(["Модель", "Стоимость", "Токены", "Дата"], data.expensive_ai_requests || [], (row) => `
          <tr>
            <td>${escapeHtml(row.model_name)}</td>
            <td>${number(row.estimated_cost)}</td>
            <td>${number((row.token_input || 0) + (row.token_output || 0))}</td>
            <td>${formatDate(row.created_at)}</td>
          </tr>`)}
      </article>`;
  }

  async function renderUsers() {
    const rows = await api("/api/admin/users");
    return `
      <article class="admin-card">
        <h2>Пользователи и доступ</h2>
        ${table(["Пользователь", "Организация", "Регистрация", "Последний вход", "Проекты", "AI", "Статус", "Тариф"], rows, (row) => `
          <tr>
            <td><strong>${escapeHtml(row.name)}</strong><small>${escapeHtml(row.email || row.id)}</small></td>
            <td>${escapeHtml(row.organization || "-")}</td>
            <td>${formatDate(row.registered_at)}</td>
            <td>${formatDate(row.last_seen_at)}</td>
            <td>${number(row.projects)}</td>
            <td>${number(row.ai_requests)}</td>
            <td><span class="admin-status">${escapeHtml(row.status)}</span></td>
            <td>${escapeHtml(row.plan)}</td>
          </tr>`)}
      </article>`;
  }

  async function renderRequests() {
    const qs = new URLSearchParams(window.location.search);
    const rows = await api(`/api/admin/requests?${qs.toString()}`);
    return `
      <article class="admin-card">
        <h2>Запросы пользователей</h2>
        <form class="admin-filters" data-admin-filters>
          <input class="admin-input" name="material" value="${escapeHtml(qs.get("material") || "")}" placeholder="Материал" />
          <input class="admin-input" name="task" value="${escapeHtml(qs.get("task") || "")}" placeholder="Тип задачи" />
          <input class="admin-input" name="language" value="${escapeHtml(qs.get("language") || "")}" placeholder="Язык" />
          <input class="admin-input" name="rating" value="${escapeHtml(qs.get("rating") || "")}" placeholder="Оценка" />
          <button class="admin-button primary" type="submit">Фильтр</button>
        </form>
        ${table(["Дата", "Запрос", "Материал", "Задача", "Язык", "Модель", "Оценка", "Результат"], rows, (row) => `
          <tr>
            <td>${formatDate(row.created_at)}</td>
            <td class="admin-wide"><strong>${escapeHtml(row.user_prompt).slice(0, 180)}</strong></td>
            <td>${escapeHtml(row.extracted_material || "-")}</td>
            <td>${escapeHtml(row.request_type || "-")}</td>
            <td>${escapeHtml(row.language || "-")}</td>
            <td>${escapeHtml(row.responses?.[0]?.model_name || "-")}</td>
            <td>${escapeHtml(row.feedback?.[0]?.rating || "-")}</td>
            <td>
              ${row.saved ? "<span class=\"admin-pill\">saved</span>" : ""}
              ${row.created_project ? "<span class=\"admin-pill\">project</span>" : ""}
              ${row.generated_recipe ? "<span class=\"admin-pill\">recipe</span>" : ""}
              ${row.has_error ? "<span class=\"admin-pill danger\">error</span>" : ""}
            </td>
          </tr>`)}
      </article>`;
  }

  async function renderMaterials() {
    const rows = await api("/api/admin/materials");
    return `
      <article class="admin-card">
        <h2>Аналитика материалов</h2>
        ${table(["Материал", "Интерес", "Искали", "Сравнили", "Себестоимость", "Прочность", "Технология", "Сохранено", "Потенциал"], rows, (row) => `
          <tr>
            <td><strong>${escapeHtml(row.material_name)}</strong></td>
            <td>${number(row.total_interest)}</td>
            <td>${number(row.searched)}</td>
            <td>${number(row.compared)}</td>
            <td>${number(row.cost_optimized)}</td>
            <td>${number(row.strength_improved)}</td>
            <td>${number(row.technology_improved)}</td>
            <td>${number(row.saved)}</td>
            <td><span class="admin-status">${number(row.commercial_potential)}%</span></td>
          </tr>`)}
      </article>`;
  }

  async function renderFeedback() {
    const rows = await api("/api/admin/feedback");
    return `
      <article class="admin-card">
        <h2>Качество ответов ИИ</h2>
        ${table(["Дата", "Оценка", "Тип ошибки", "Комментарий", "Запрос", "Исправление"], rows, (row) => `
          <tr>
            <td>${formatDate(row.created_at)}</td>
            <td><span class="admin-status">${escapeHtml(row.rating)}</span></td>
            <td>${escapeHtml(row.error_type || "-")}</td>
            <td class="admin-wide">${escapeHtml(row.feedback_text || "-")}</td>
            <td class="admin-wide">${escapeHtml(row.request?.user_prompt || "-").slice(0, 160)}</td>
            <td class="admin-wide">${escapeHtml(row.corrected_answer || "-").slice(0, 160)}</td>
          </tr>`)}
      </article>`;
  }

  async function renderInsights() {
    const rows = await api("/api/admin/insights");
    return `
      <div class="admin-insight-grid">
        ${(rows || [])
          .map(
            (row) => `
              <article class="admin-insight">
                <div class="admin-insight-head">
                  <span>${escapeHtml(row.insight_type)}</span>
                  <strong>${escapeHtml(row.priority || "medium")}</strong>
                </div>
                <h2>${escapeHtml(row.title)}</h2>
                <p>${escapeHtml(row.description)}</p>
                <div class="admin-evidence">
                  <strong>Почему:</strong>
                  <pre>${escapeHtml(JSON.stringify(row.evidence || {}, null, 2)).slice(0, 800)}</pre>
                </div>
                <p class="admin-action"><strong>Что сделать:</strong> ${escapeHtml(row.recommended_action || "-")}</p>
                <div class="admin-status-row">
                  ${["new", "reviewed", "in_progress", "done", "ignored"]
                    .map((status) => `<button class="admin-mini ${row.status === status ? "is-active" : ""}" data-admin-insight="${row.id}" data-admin-status="${status}">${status}</button>`)
                    .join("")}
                </div>
              </article>`
          )
          .join("") || `<article class="admin-card"><p class="admin-empty">Выводов пока нет. Они появятся после запросов и оценок пользователей.</p></article>`}
      </div>`;
  }

  async function renderTechnologistMemory() {
    const data = await api("/api/admin/technologist-memory");
    const memory = data.memory || [];
    const results = data.results || [];
    return `
      <div class="admin-grid two">
        <article class="admin-card">
          <h2>Добавить знание ИИ-технолога</h2>
          <form class="admin-form" data-memory-form>
            <input class="admin-input" name="title" placeholder="Название знания / урока" required />
            <input class="admin-input" name="memory_type" placeholder="memory_type: successful_recipe, defect_solution..." />
            <input class="admin-input" name="verification_status" placeholder="hypothesis / lab_verified / expert_verified" />
            <textarea class="admin-textarea" name="content" placeholder="Содержание знания, рецептура, вывод, ошибка или исправление"></textarea>
            <button class="admin-button primary" type="submit">Сохранить в память</button>
          </form>
        </article>
        <article class="admin-card">
          <h2>Результаты ИИ-технолога</h2>
          <div class="admin-list compact">
            ${results.slice(0, 12).map((row) => `<div class="admin-list-row"><span>${escapeHtml(row.material || row.request_type || "AI result")}</span><strong>${formatDate(row.response?.created_at)}</strong></div>`).join("") || "<p class=\"admin-empty\">Пока нет результатов.</p>"}
          </div>
        </article>
      </div>
      <article class="admin-card">
        <h2>Technologist Memory</h2>
        ${table(["Дата", "Тип", "Статус", "Название", "Содержание"], memory, (row) => `
          <tr>
            <td>${formatDate(row.created_at)}</td>
            <td>${escapeHtml(row.memory_type)}</td>
            <td>${escapeHtml(row.verification_status)}</td>
            <td><strong>${escapeHtml(row.title)}</strong></td>
            <td class="admin-wide">${escapeHtml(row.content || "").slice(0, 220)}</td>
          </tr>`)}
      </article>`;
  }

  function jsonBlock(value) {
    return `<pre class="admin-json">${escapeHtml(JSON.stringify(value || {}, null, 2)).slice(0, 2400)}</pre>`;
  }

  function improvementSubnav(active) {
    const views = [
      ["overview", "Overview"],
      ["needs", "User Needs Analysis"],
      ["weaknesses", "AI Weaknesses"],
      ["tasks", "Improvement Tasks"],
      ["proposals", "Change Proposals"],
      ["prompts", "Prompt Improvement"]
    ];
    return `
      <div class="admin-subnav">
        ${views
          .map(([view, label]) => `<button class="admin-mini ${active === view ? "is-active" : ""}" data-ai-agent-view="${view}">${escapeHtml(label)}</button>`)
          .join("")}
      </div>`;
  }

  function renderTaskCards(tasks) {
    return `
      <div class="admin-task-grid">
        ${(tasks || []).length
          ? tasks
              .map(
                (task) => `
                  <article class="admin-task-card">
                    <div class="admin-insight-head">
                      <span>${escapeHtml(task.category || "task")}</span>
                      <strong>${escapeHtml(task.priority || "medium")}</strong>
                    </div>
                    <h2>${escapeHtml(task.title)}</h2>
                    <p>${escapeHtml(task.description || "")}</p>
                    <p><strong>Модуль:</strong> ${escapeHtml(task.affected_module || "-")}</p>
                    <p><strong>Действие:</strong> ${escapeHtml(task.recommended_action || "-")}</p>
                    <p><strong>Риск:</strong> ${escapeHtml(task.risk_level || "-")} · <strong>Эффект:</strong> ${escapeHtml(task.expected_impact || "-")}</p>
                    <details>
                      <summary>Доказательства</summary>
                      ${jsonBlock(task.evidence)}
                    </details>
                    <div class="admin-status-row">
                      <button class="admin-mini ${task.status === "reviewed" ? "is-active" : ""}" data-ai-task-status="reviewed" data-task-id="${task.id}">reviewed</button>
                      <button class="admin-mini ${task.status === "approved" ? "is-active" : ""}" data-ai-task-approve data-task-id="${task.id}">approve</button>
                      <button class="admin-mini ${task.status === "in_progress" ? "is-active" : ""}" data-ai-task-status="in_progress" data-task-id="${task.id}">in_progress</button>
                      <button class="admin-mini ${task.status === "done" ? "is-active" : ""}" data-ai-task-status="done" data-task-id="${task.id}">done</button>
                      <button class="admin-mini ${task.status === "rejected" ? "is-active" : ""}" data-ai-task-reject data-task-id="${task.id}">reject</button>
                    </div>
                    <span class="admin-status">${escapeHtml(task.status || "new")}</span>
                  </article>`
              )
              .join("")
          : `<article class="admin-card"><p class="admin-empty">Задач пока нет. Запустите анализ.</p></article>`}
      </div>`;
  }

  function renderProposalCards(proposals) {
    return `
      <div class="admin-task-grid">
        ${(proposals || []).length
          ? proposals
              .map(
                (proposal) => `
                  <article class="admin-task-card">
                    <div class="admin-insight-head">
                      <span>${escapeHtml(proposal.category || "proposal")}</span>
                      <strong>${escapeHtml(proposal.risk_level || "low")} risk</strong>
                    </div>
                    <h2>${escapeHtml(proposal.title)}</h2>
                    <p>${escapeHtml(proposal.description || "")}</p>
                    <p><strong>Module:</strong> ${escapeHtml(proposal.affected_module || "-")}</p>
                    <p><strong>Priority:</strong> ${escapeHtml(proposal.priority || "medium")} · <strong>Status:</strong> ${escapeHtml(proposal.status || "draft")}</p>
                    <p><strong>Expected impact:</strong> ${escapeHtml(proposal.expected_impact || "-")}</p>
                    <p><strong>Rollback:</strong> ${escapeHtml(proposal.rollback_plan || "-")}</p>
                    <details>
                      <summary>View evidence</summary>
                      ${jsonBlock(proposal.evidence)}
                    </details>
                    <details>
                      <summary>View old version</summary>
                      ${jsonBlock(proposal.current_state)}
                    </details>
                    <details>
                      <summary>View new version</summary>
                      ${jsonBlock(proposal.proposed_change)}
                    </details>
                    <div class="admin-status-row">
                      <button class="admin-mini ${proposal.status === "approved" ? "is-active" : ""}" data-agent-proposal-action="approve" data-proposal-id="${proposal.id}">Approve</button>
                      <button class="admin-mini ${proposal.status === "rejected" ? "is-active" : ""}" data-agent-proposal-action="reject" data-proposal-id="${proposal.id}">Reject</button>
                      <button class="admin-mini ${proposal.status === "needs_revision" ? "is-active" : ""}" data-agent-proposal-action="revise" data-proposal-id="${proposal.id}">Send back</button>
                      <button class="admin-mini ${proposal.status === "applied_to_staging" ? "is-active" : ""}" data-agent-proposal-action="apply-staging" data-proposal-id="${proposal.id}">Apply staging</button>
                      <button class="admin-mini ${proposal.status === "applied_to_production" ? "is-active" : ""}" data-agent-proposal-action="apply-production" data-proposal-id="${proposal.id}">Apply production</button>
                      <button class="admin-mini ${proposal.status === "rolled_back" ? "is-active" : ""}" data-agent-proposal-action="rollback" data-proposal-id="${proposal.id}">Rollback</button>
                    </div>
                    <span class="admin-status">${escapeHtml(proposal.status || "draft")}</span>
                  </article>`
              )
              .join("")
          : `<article class="admin-card"><p class="admin-empty">No change proposals yet. Run analysis in Recommend or Draft Fix mode.</p></article>`}
      </div>`;
  }

  async function renderAIImprovementAgent() {
    const view = new URLSearchParams(window.location.search).get("view") || "overview";
    const [overview, reports, tasks, patterns, promptData, proposals, versions, rollbacks] = await Promise.all([
      api("/api/admin/ai-improvement-agent/overview"),
      api("/api/admin/ai-improvement-agent/reports"),
      api("/api/admin/ai-improvement-agent/tasks"),
      api("/api/admin/ai-improvement-agent/patterns"),
      api("/api/admin/ai-improvement-agent/prompt-suggestions"),
      api("/api/admin/agent/proposals"),
      api("/api/admin/agent/change-versions"),
      api("/api/admin/agent/rollbacks")
    ]);
    const latest = overview.latest_report || reports[0] || {};
    const head = `
      <article class="admin-card">
        <div class="admin-agent-head">
          <div>
            <p class="admin-kicker">INTERNAL SAFE AGENT</p>
            <h2>AI Improvement Agent</h2>
            <p>Анализирует поведение пользователей, качество ИИ-технолога, слабые ответы, UX и коммерческие возможности. Код, БД и промпты не меняет без подтверждения администратора.</p>
          </div>
          <div class="admin-agent-actions">
            <button class="admin-button primary" data-ai-agent-run data-ai-agent-run-mode="recommend">Run analysis now</button>
            <button class="admin-mini" data-ai-agent-run data-ai-agent-run-mode="observe">Observe</button>
            <button class="admin-mini" data-ai-agent-run data-ai-agent-run-mode="analyze">Analyze</button>
            <button class="admin-mini" data-ai-agent-run data-ai-agent-run-mode="draft_fix">Draft Fix</button>
            <span class="admin-status">${overview.scheduler?.enabled ? "scheduled enabled" : "scheduled disabled"}</span>
          </div>
        </div>
        ${improvementSubnav(view)}
      </article>`;

    if (view === "needs") {
      return `
        ${head}
        <div class="admin-grid two">
          ${listBlock("Популярные материалы", latest.user_needs?.top_materials || latest.popular_materials || [])}
          ${listBlock("Популярные задачи", latest.user_needs?.top_tasks || latest.popular_tasks || [])}
          ${listBlock("Частые проблемы", latest.user_needs?.top_problems || [])}
          ${listBlock("Отрасли", latest.user_needs?.top_industries || [])}
        </div>
        <article class="admin-card">
          <h2>Новые потребности пользователей</h2>
          ${jsonBlock(latest.user_needs?.new_user_needs || [])}
        </article>
        <article class="admin-card">
          <h2>Кластеры похожих запросов</h2>
          ${jsonBlock(latest.user_needs?.request_clusters || [])}
        </article>`;
    }

    if (view === "weaknesses") {
      return `
        ${head}
        <div class="admin-grid two">
          ${listBlock("Слабые места ответов", latest.ai_weaknesses?.weak_by_type || [])}
          ${listBlock("Паттерны", patterns.slice(0, 10).map((item) => ({ name: item.title, count: Math.round(Number(item.confidence_score || 0) * 100) })))}
        </div>
        <article class="admin-card">
          <h2>Плохие ответы и причины</h2>
          ${table(["Тип", "Оценка", "Запрос", "Комментарий"], latest.ai_weaknesses?.examples || [], (row) => `
            <tr>
              <td>${escapeHtml(row.weakness_type)}</td>
              <td>${escapeHtml(row.rating)}</td>
              <td class="admin-wide">${escapeHtml(row.prompt || "").slice(0, 180)}</td>
              <td class="admin-wide">${escapeHtml(row.feedback || "-")}</td>
            </tr>`)}
        </article>
        <article class="admin-card">
          <h2>Недостающие стандарты / слабая нормативная логика</h2>
          ${jsonBlock(latest.ai_weaknesses?.missing_standard_sources || [])}
        </article>`;
    }

    if (view === "tasks") {
      return `
        ${head}
        <div class="admin-metrics-grid">
          ${metricCard("Всего задач", number(overview.tasks_total), "agent backlog")}
          ${metricCard("High priority", number((overview.high_priority_tasks || []).length), "важно")}
          ${metricCard("Паттерны", number(overview.patterns_total), "detected")}
          ${metricCard("Отчёты", number(reports.length), "history")}
        </div>
        ${renderTaskCards(tasks)}`;
    }

    if (view === "proposals") {
      return `
        ${head}
        <div class="admin-metrics-grid">
          ${metricCard("Change proposals", number(proposals.length), "admin approval queue")}
          ${metricCard("Waiting review", number(proposals.filter((item) => item.status === "waiting_admin_review").length), "needs admin")}
          ${metricCard("Approved", number(proposals.filter((item) => item.status === "approved").length), "ready for staging")}
          ${metricCard("High risk", number(proposals.filter((item) => item.risk_level === "high").length), "staging required")}
          ${metricCard("Versions", number(versions.length), "change history")}
          ${metricCard("Rollbacks", number(rollbacks.length), "restore history")}
          ${metricCard("Feature flags", number(overview.feature_flags?.length || 0), "safe toggles")}
          ${metricCard("Learning notes", number(overview.admin_learning_notes?.length || 0), "admin feedback")}
        </div>
        <article class="admin-card">
          <h2>Feature flags</h2>
          <div class="admin-tags">
            ${(overview.feature_flags || [])
              .map((flag) => `<span>${escapeHtml(flag.key)}: ${flag.enabled ? "on" : "off"}</span>`)
              .join("")}
          </div>
        </article>
        ${renderProposalCards(proposals)}
        <article class="admin-card">
          <h2>Recent versions and rollbacks</h2>
          ${table(["Date", "Proposal", "Type", "Environment", "Active"], versions.slice(0, 12), (row) => `
            <tr>
              <td>${formatDate(row.created_at)}</td>
              <td>${escapeHtml(row.proposal_id || "-")}</td>
              <td>${escapeHtml(row.version_type || "-")}</td>
              <td>${escapeHtml(row.environment || "-")}</td>
              <td>${row.is_active ? "yes" : "no"}</td>
            </tr>`)}
          ${rollbacks.length ? `<h2>Rollbacks</h2>${jsonBlock(rollbacks.slice(0, 8))}` : ""}
        </article>`;
    }

    if (view === "prompts") {
      return `
        ${head}
        <div class="admin-grid two">
          <article class="admin-card">
            <h2>Prompt suggestions</h2>
            ${jsonBlock(promptData.suggestions || [])}
          </article>
          <article class="admin-card">
            <h2>Создать версию промпта</h2>
            <form class="admin-form" data-prompt-version-form>
              <input class="admin-input" name="prompt_name" value="ai-technologist-system-prompt" placeholder="prompt_name" />
              <input class="admin-input" name="reason_for_change" placeholder="Причина изменения" />
              <textarea class="admin-textarea" name="prompt_text" placeholder="Новая инструкция / draft prompt"></textarea>
              <button class="admin-button primary" type="submit">Сохранить draft-версию</button>
            </form>
          </article>
        </div>
        <article class="admin-card">
          <h2>История версий промптов</h2>
          ${table(["Дата", "Prompt", "Версия", "Статус", "Причина"], promptData.versions || [], (row) => `
            <tr>
              <td>${formatDate(row.created_at)}</td>
              <td>${escapeHtml(row.prompt_name)}</td>
              <td>${number(row.version)}</td>
              <td><span class="admin-status">${escapeHtml(row.status)}</span></td>
              <td class="admin-wide">${escapeHtml(row.reason_for_change || "-")}</td>
            </tr>`)}
        </article>`;
    }

    return `
      ${head}
      <div class="admin-metrics-grid">
        ${metricCard("Events", number(overview.analyzed?.analytics_events), "проанализировано")}
        ${metricCard("AI requests", number(overview.analyzed?.ai_requests), "запросы")}
        ${metricCard("Feedback", number(overview.analyzed?.ai_feedback), "оценки")}
        ${metricCard("Tasks", number(overview.tasks_total), "создано")}
        ${metricCard("Patterns", number(overview.patterns_total), "обнаружено")}
        ${metricCard("High priority", number((overview.high_priority_tasks || []).length), "срочно")}
        ${metricCard("Memory", number(overview.analyzed?.technologist_memory), "знания")}
        ${metricCard("Last run", overview.recent_actions?.[0]?.status || "-", "agent status")}
      </div>
      <article class="admin-card">
        <h2>Последний отчёт</h2>
        <p>${escapeHtml(latest.summary || "Анализ ещё не запускался. Нажмите Run analysis now.")}</p>
      </article>
      <div class="admin-grid two">
        ${listBlock("Высокий приоритет", overview.high_priority_tasks || [], "Нет срочных задач")}
        ${listBlock("Топ паттерны", overview.top_patterns?.map((item) => ({ name: item.title, count: Math.round(Number(item.confidence_score || 0) * 100) })) || [])}
      </div>
      <article class="admin-card">
        <h2>Режимы безопасности</h2>
        <div class="admin-tags">
          <span>Observe: только анализ</span>
          <span>Recommend: задачи и рекомендации</span>
          <span>Draft Fix: только draft/TЗ</span>
          <span>Admin Approval Required: изменения только после решения админа</span>
        </div>
      </article>`;
  }

  async function renderSettings() {
    const settings = await api("/api/admin/settings");
    return `
      <div class="admin-grid two">
        <article class="admin-card">
          <h2>Безопасность</h2>
          <p>Режим доступа: <strong>${escapeHtml(settings.admin_auth)}</strong></p>
          <form data-admin-token-form class="admin-token-form">
            <input class="admin-input" type="password" name="token" value="${escapeHtml(state.token)}" placeholder="Admin API token" />
            <button class="admin-button primary" type="submit">Сохранить токен</button>
          </form>
        </article>
        <article class="admin-card">
          <h2>Хранилище</h2>
          <p><strong>DB path:</strong> ${escapeHtml(settings.db_path)}</p>
          <p><strong>Retention:</strong> ${number(settings.retention?.analytics_events_days)} дней</p>
        </article>
      </div>
      <article class="admin-card">
        <h2>Таблицы фундамента</h2>
        <div class="admin-tags">${(settings.tables || []).map((name) => `<span>${escapeHtml(name)}</span>`).join("")}</div>
      </article>`;
  }

  async function renderRoute() {
    app.innerHTML = shell(loading());
    trackAdmin("open-admin");
    try {
      let html = "";
      if (state.route === "dashboard") html = await renderDashboard();
      else if (state.route === "users") html = await renderUsers();
      else if (state.route === "requests") html = await renderRequests();
      else if (state.route === "materials") html = await renderMaterials();
      else if (state.route === "feedback") html = await renderFeedback();
      else if (state.route === "insights") html = await renderInsights();
      else if (state.route === "ai-improvement-agent") html = await renderAIImprovementAgent();
      else if (state.route === "technologist-memory") html = await renderTechnologistMemory();
      else if (state.route === "settings") html = await renderSettings();
      else html = `<article class="admin-card"><h2>Раздел не найден</h2></article>`;
      document.getElementById("admin-view").innerHTML = html;
    } catch (error) {
      if (error.message === "Admin token required") return;
      document.getElementById("admin-view").innerHTML = `<article class="admin-card danger"><h2>Ошибка</h2><p>${escapeHtml(error.message)}</p></article>`;
    }
  }

  document.addEventListener("click", async (event) => {
    const routeButton = event.target.closest("[data-admin-route]");
    if (routeButton) {
      navigate(routeButton.dataset.adminRoute);
      return;
    }
    if (event.target.closest("[data-admin-refresh]")) {
      renderRoute();
      return;
    }
    const statusButton = event.target.closest("[data-admin-insight][data-admin-status]");
    if (statusButton) {
      await api(`/api/admin/insights/${encodeURIComponent(statusButton.dataset.adminInsight)}/status`, {
        method: "POST",
        body: JSON.stringify({ status: statusButton.dataset.adminStatus })
      });
      renderRoute();
      return;
    }
    const agentView = event.target.closest("[data-ai-agent-view]");
    if (agentView) {
      window.history.pushState({}, "", `${ADMIN_ROOT}/ai-improvement-agent?view=${encodeURIComponent(agentView.dataset.aiAgentView)}`);
      state.route = "ai-improvement-agent";
      renderRoute();
      return;
    }
    const agentRun = event.target.closest("[data-ai-agent-run]");
    if (agentRun) {
      await api("/api/admin/ai-improvement-agent/run", {
        method: "POST",
        body: JSON.stringify({ mode: agentRun.dataset.aiAgentRunMode || "recommend", periodDays: 30 })
      });
      window.history.pushState({}, "", `${ADMIN_ROOT}/ai-improvement-agent?view=${agentRun.dataset.aiAgentRunMode === "observe" || agentRun.dataset.aiAgentRunMode === "analyze" ? "overview" : "proposals"}`);
      state.route = "ai-improvement-agent";
      renderRoute();
      return;
    }
    const taskApprove = event.target.closest("[data-ai-task-approve]");
    if (taskApprove) {
      await api(`/api/admin/ai-improvement-agent/tasks/${encodeURIComponent(taskApprove.dataset.taskId)}/approve`, {
        method: "POST",
        body: JSON.stringify({})
      });
      renderRoute();
      return;
    }
    const taskReject = event.target.closest("[data-ai-task-reject]");
    if (taskReject) {
      await api(`/api/admin/ai-improvement-agent/tasks/${encodeURIComponent(taskReject.dataset.taskId)}/reject`, {
        method: "POST",
        body: JSON.stringify({})
      });
      renderRoute();
      return;
    }
    const taskStatus = event.target.closest("[data-ai-task-status]");
    if (taskStatus) {
      await api(`/api/admin/ai-improvement-agent/tasks/${encodeURIComponent(taskStatus.dataset.taskId)}/status`, {
        method: "POST",
        body: JSON.stringify({ status: taskStatus.dataset.aiTaskStatus })
      });
      renderRoute();
      return;
    }
    const proposalAction = event.target.closest("[data-agent-proposal-action]");
    if (proposalAction) {
      const action = proposalAction.dataset.agentProposalAction;
      const id = proposalAction.dataset.proposalId;
      const payload = {};
      if (["reject", "revise", "rollback"].includes(action)) {
        const comment = window.prompt(action === "rollback" ? "Rollback reason" : "Admin comment", "");
        if (comment === null) return;
        payload.admin_comment = comment;
        payload.comment = comment;
        payload.rollback_reason = comment;
      }
      if (["apply-staging", "apply-production"].includes(action)) {
        const ok = window.confirm(`Apply this proposal to ${action === "apply-staging" ? "staging" : "production"}?`);
        if (!ok) return;
      }
      await api(`/api/admin/agent/proposals/${encodeURIComponent(id)}/${action}`, {
        method: "POST",
        body: JSON.stringify(payload)
      });
      window.history.pushState({}, "", `${ADMIN_ROOT}/ai-improvement-agent?view=proposals`);
      state.route = "ai-improvement-agent";
      renderRoute();
      return;
    }
  });

  document.addEventListener("submit", async (event) => {
    const tokenForm = event.target.closest("[data-admin-token-form]");
    if (tokenForm) {
      event.preventDefault();
      setToken(new FormData(tokenForm).get("token") || "");
      renderRoute();
      return;
    }

    const filters = event.target.closest("[data-admin-filters]");
    if (filters) {
      event.preventDefault();
      const qs = new URLSearchParams();
      for (const [key, value] of new FormData(filters).entries()) {
        if (String(value).trim()) qs.set(key, String(value).trim());
      }
      window.history.pushState({}, "", `${ADMIN_ROOT}/requests${qs.toString() ? `?${qs}` : ""}`);
      state.route = "requests";
      renderRoute();
      return;
    }

    const memoryForm = event.target.closest("[data-memory-form]");
    if (memoryForm) {
      event.preventDefault();
      const payload = Object.fromEntries(new FormData(memoryForm).entries());
      await api("/api/technologist/memory", { method: "POST", body: JSON.stringify(payload) });
      memoryForm.reset();
      renderRoute();
      return;
    }

    const promptVersionForm = event.target.closest("[data-prompt-version-form]");
    if (promptVersionForm) {
      event.preventDefault();
      const payload = Object.fromEntries(new FormData(promptVersionForm).entries());
      await api("/api/admin/ai-improvement-agent/prompt-versions", {
        method: "POST",
        body: JSON.stringify(payload)
      });
      promptVersionForm.reset();
      renderRoute();
    }
  });

  window.addEventListener("popstate", () => {
    state.route = routeFromPath();
    renderRoute();
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderRoute);
  } else {
    renderRoute();
  }
})();
