(() => {
  "use strict";

  const STORAGE_UI_KEY = "il_ml20_ui_v1";
  const STORAGE_QUESTS_KEY = "il_ml20_quests_v1";

  const META_20 = window.IL_META_20 || [];
  const STAGES = window.IL_STAGES || [];
  const TRAVEL_ATLAS = window.IL_TRAVEL_ATLAS || [];
  const GEAR_DATA = window.IL_GEAR_DATA || {};
  const QUESTS = window.IL_QUESTS || [];
  const MAP_ROUTES = window.IL_MAP_ROUTES || {};
  const CHARLIE_TABLE = window.IL_CHARLIE_TABLE || [];
  const FAME_SUMMARY = window.IL_FAME_SUMMARY || [];
  const TOOLS_DATA = window.IL_TOOLS_DATA || {};

  const QUEST_MAP = new Map(QUESTS.map((q) => [q.id, q]));

  const SUBTABS = [
    { id: "build", label: "📊 الستات والمهارات (SP & AP)" },
    { id: "maps", label: "❄️ خرائط التلفيل والـ Minidungeons" },
    { id: "travel", label: "🧭 الخريطة والتنقل للمرحلة" },
    { id: "gear", label: "🪄 الجير والأسلحة للمرحلة" },
    { id: "quests", label: "📜 مهمات المرحلة (Checklist)" }
  ];

  const GEAR_DROP_TABS = [
    { id: "hats", label: "القبعات (Zakum / Targa)" },
    { id: "overalls", label: "الدروع (Sauna / Baruna)" },
    { id: "glovesAndShields", label: "الجلفزات والدروع (Shields)" },
    { id: "shoes", label: "الشوز (Eisen / Nelly)" },
    { id: "earringsAndCapes", label: "الحلقان والكابات والـ Pendants" }
  ];

  const state = {
    view: "stages",
    stageIdx: 0,
    subtab: "build",
    travelQuery: "",
    gearDropTab: "hats",
    gearDropQuery: "",
    questQuery: "",
    questStageFilter: "all",
    questStatusFilter: "all",
    charlieQuery: "",
    quizQuery: "",
    quizCategory: "all",
    completedQuests: {}
  };

  function esc(val) {
    if (val === null || val === undefined) return "";
    return String(val)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function wrapBdiRuns(escapedHtml) {
    if (!escapedHtml) return "";
    const parts = String(escapedHtml).split(/(<[^>]+>)/g);
    let inIsolated = false;
    return parts
      .map((part) => {
        if (!part) return "";
        if (part[0] === "<") {
          const low = part.toLowerCase();
          if (low.startsWith("<code") || low.startsWith("<bdi")) inIsolated = true;
          else if (low.startsWith("</code") || low.startsWith("</bdi")) inIsolated = false;
          return part;
        }
        if (inIsolated) return part;
        const seg = part
          .replace(/&#39;/g, "\uE001")
          .replace(/&quot;/g, "\uE002")
          .replace(/&lt;/g, "\uE003")
          .replace(/&gt;/g, "\uE004")
          .replace(/&amp;/g, "\uE005");
        const w =
          "(?:[A-Za-z\\uac00-\\ud7af](?:[A-Za-z0-9\\uac00-\\ud7af%+#\\uE001]|\\.(?=[A-Za-z0-9]))*|[+#\\-]?\\d+(?:[.,:]\\d+)*(?:[A-Za-z%+#]+)?)";
        const tok =
          "(?:\\uE003" +
          w +
          "(?:\\s+" +
          w +
          ")*\\uE004|" +
          w +
          "(?:\\s*\\([A-Za-z0-9\\uac00-\\ud7af%+#.,!/\\-\\s–·&\\uE001\\uE005]+\\))?)";
        const sep =
          "(?:\\s*[\\-–~·/+→]\\s*|\\s*,\\s*(?=[A-Za-z0-9\\uac00-\\ud7af+#])|\\s*\\uE005\\s*|\\s+)";
        const pat = new RegExp("(" + tok + "(?:" + sep + tok + ")*)", "g");
        return seg
          .replace(pat, '<bdi dir="ltr">$1</bdi>')
          .replace(/\uE001/g, "&#39;")
          .replace(/\uE002/g, "&quot;")
          .replace(/\uE003/g, "&lt;")
          .replace(/\uE004/g, "&gt;")
          .replace(/\uE005/g, "&amp;");
      })
      .join("");
  }

  function bidiText(val) {
    return wrapBdiRuns(esc(val));
  }

  function rich(val) {
    const html = esc(val)
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/`([^`]+)`/g, '<code class="kr-tag">$1</code>');
    return wrapBdiRuns(html);
  }

  function formatNum(n) {
    if (!Number.isFinite(n)) return "0";
    return Math.round(n).toLocaleString("en-US");
  }

  function loadStorage() {
    try {
      const ui = JSON.parse(localStorage.getItem(STORAGE_UI_KEY) || "{}");
      if (ui && typeof ui === "object") {
        if (["stages", "travel", "gear", "quests", "tools"].includes(ui.view)) {
          state.view = ui.view;
        }
        if (Number.isInteger(ui.stageIdx) && ui.stageIdx >= 0 && ui.stageIdx < STAGES.length) {
          state.stageIdx = ui.stageIdx;
        }
        if (SUBTABS.some((t) => t.id === ui.subtab)) {
          state.subtab = ui.subtab;
        }
        if (GEAR_DROP_TABS.some((t) => t.id === ui.gearDropTab)) {
          state.gearDropTab = ui.gearDropTab;
        }
      }
      const qSaved = JSON.parse(localStorage.getItem(STORAGE_QUESTS_KEY) || "{}");
      if (qSaved && typeof qSaved === "object") {
        state.completedQuests = qSaved;
      }
    } catch (_) {}
  }

  function saveUiState() {
    try {
      localStorage.setItem(
        STORAGE_UI_KEY,
        JSON.stringify({
          view: state.view,
          stageIdx: state.stageIdx,
          subtab: state.subtab,
          gearDropTab: state.gearDropTab
        })
      );
    } catch (_) {}
  }

  function saveQuestState() {
    try {
      localStorage.setItem(STORAGE_QUESTS_KEY, JSON.stringify(state.completedQuests));
    } catch (_) {}
  }

  function updateQuestProgressPill() {
    const el = document.getElementById("questProgressText");
    if (!el) return;
    const total = QUESTS.length;
    const done = QUESTS.filter((q) => !!state.completedQuests[q.id]).length;
    el.textContent = `المهمات: ${done} / ${total}`;
  }

  // Reusable Arabic AI Prompt Assistant (stores prompts cleanly per deterministic key)
  const AI_PROMPT_STORE = new Map();

  function fallbackCopyText(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
    } catch (_) {}
    document.body.removeChild(ta);
  }

  function copyAiPrompt(promptKey, btnEl) {
    const text = AI_PROMPT_STORE.get(promptKey);
    if (!text) return;
    const markCopied = () => {
      if (!btnEl) return;
      if (!btnEl.dataset.origText) btnEl.dataset.origText = btnEl.textContent;
      btnEl.textContent = "✅ اتنسخ! الصقه في ChatGPT أو Gemini";
      btnEl.classList.add("copied");
      setTimeout(() => {
        btnEl.textContent = btnEl.dataset.origText;
        btnEl.classList.remove("copied");
      }, 2200);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(markCopied).catch(() => {
        fallbackCopyText(text);
        markCopied();
      });
    } else {
      fallbackCopyText(text);
      markCopied();
    }
  }

  function renderAiPromptWidget(key, headline, promptText, compact = false) {
    AI_PROMPT_STORE.set(key, promptText);
    return `
      <div class="ai-prompt-box ${compact ? "compact" : ""}">
        <div class="ai-prompt-bar">
          <div class="ai-prompt-head">
            <strong>🤖 ${esc(headline)}</strong>
            <span>لو عايز شرح أطول بالتفصيل الممل: انسخ البرومبت العربي ده واسأل ChatGPT أو Gemini فوراً</span>
          </div>
          <button type="button" class="btn-ai-copy" data-ai-key="${esc(key)}">📋 انسخ برومبت الشرح الممل للـ AI</button>
        </div>
        <details class="ai-prompt-preview">
          <summary>👁️ اعرض نص البرومبت الجاهز ▾</summary>
          <pre class="ai-prompt-pre">${esc(promptText)}</pre>
        </details>
      </div>
    `;
  }

  function renderFigure(src, caption, alt = "", title = "", lazy = true) {
    if (!src) return "";
    return `
      <figure class="zoomable-figure" data-src="${esc(src)}" data-title="${esc(title || caption || alt)}" data-caption="${esc(caption)}">
        <img src="${esc(src)}" alt="${esc(alt || caption)}" ${lazy ? 'loading="lazy"' : ""} />
        <span class="zoom-pill">🔍 تكبير الصورة</span>
        ${caption ? `<figcaption>${esc(caption)}</figcaption>` : ""}
      </figure>
    `;
  }

  let wmUid = 0;

  function buildWorldMapSvgOverlay(wm, idPrefix) {
    const W = wm.width || 640;
    const H = wm.height || 470;
    const paths = wm.paths || [];
    const nodes = wm.nodes || [];

    const defsHtml = paths
      .map((p, idx) => {
        const c = p.color || "#38bdf8";
        return `
          <marker id="wm-arrow-${idPrefix}-${idx}" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="${esc(c)}" stroke="#070b14" stroke-width="1.2" />
          </marker>
        `;
      })
      .join("");

    const linesHtml = paths
      .map((p, idx) => {
        const pts = (p.points || []).map((pt) => `${pt[0]},${pt[1]}`).join(" ");
        const c = p.color || "#38bdf8";
        const dash = p.dashed ? 'stroke-dasharray="7 5"' : "";
        return `
          <polyline points="${pts}" fill="none" stroke="rgba(6, 10, 18, 0.9)" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round" ${dash} />
          <polyline points="${pts}" fill="none" stroke="${esc(c)}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" ${dash} marker-end="url(#wm-arrow-${idPrefix}-${idx})" />
        `;
      })
      .join("");

    const nodesHtml = nodes
      .map((n) => {
        const c = n.color || "#fbbf24";
        const label = `${n.num}. ${n.kr}`;
        const pillW = Math.min(225, Math.max(82, label.length * 8.6 + 20));
        const pillH = 22;
        const rawCx = n.x + (n.dx || 0);
        const rawCy = n.y + (n.dy !== undefined ? n.dy : -26);
        const rx = Math.max(6, Math.min(W - pillW - 6, rawCx - pillW / 2));
        const ry = Math.max(6, Math.min(H - pillH - 6, rawCy - pillH / 2));
        const lx = rx + pillW / 2;
        const ly = ry + pillH / 2;

        return `
          <line x1="${n.x}" y1="${n.y}" x2="${lx}" y2="${ly}" stroke="${esc(c)}" stroke-width="1.4" stroke-dasharray="3 3" opacity="0.85" />
          <circle cx="${n.x}" cy="${n.y}" r="12" fill="rgba(7,11,20,0.88)" stroke="${esc(c)}" stroke-width="2.5" />
          <text x="${n.x}" y="${n.y + 4}" text-anchor="middle" fill="#ffffff" font-family="Cairo, sans-serif" font-size="11.5" font-weight="900">${esc(n.num)}</text>
          <rect x="${rx}" y="${ry}" width="${pillW}" height="${pillH}" rx="6" fill="rgba(7, 11, 20, 0.94)" stroke="${esc(c)}" stroke-width="1.6" />
          <text x="${lx}" y="${ry + 15}" text-anchor="middle" fill="#fde68a" font-family="Cairo, sans-serif" font-size="11" font-weight="800">${esc(label)}</text>
        `;
      })
      .join("");

    return `
      <svg class="wm-overlay-svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet">
        <defs>${defsHtml}</defs>
        ${linesHtml}
        ${nodesHtml}
      </svg>
    `;
  }

  function renderAnnotatedWorldMap(wm) {
    wmUid += 1;
    const svgHtml = buildWorldMapSvgOverlay(wm, wmUid);
    const legendHtml = (wm.nodes || [])
      .map(
        (n) => `
      <div class="wm-legend-item">
        <span class="wm-node-dot" style="background:${esc(n.color || "#fbbf24")};">${esc(n.num)}</span>
        <div class="wm-legend-text">
          <span class="wm-kr-big">${esc(n.kr)}</span>
          <span class="wm-sub">${esc(n.en)}</span>
        </div>
      </div>
    `
      )
      .join("");

    return `
      <div class="wm-annotated-card">
        <div class="wm-annotated-head">
          <div>
            <h3>🗺️ ${bidiText(wm.title)}</h3>
            ${wm.subtitle ? `<p style="margin:2px 0 0;font-size:0.86rem;color:var(--text-muted);">${bidiText(wm.subtitle)}</p>` : ""}
          </div>
          <span class="map-badge badge-primary">اضغط على الخريطة للتكبير بالأسهم</span>
        </div>
        <div class="wm-canvas-wrap" data-wm-title="${esc(wm.title)}" data-wm-sub="${esc(wm.subtitle || "")}">
          <img src="${esc(wm.image)}" alt="${esc(wm.title)}" />
          ${svgHtml}
          <span class="wm-zoom-hint">🔍 تكبير الخريطة والخطوط</span>
        </div>
        <div class="wm-legend-grid">${legendHtml}</div>
      </div>
    `;
  }

  function renderRouteStepsHtml(steps) {
    if (!steps || !steps.length) return "";
    return `
      <div class="route-steps">
        ${steps
          .map((st, idx) => {
            if (typeof st === "string") {
              return `
                <div class="route-step">
                  <span class="step-num">${idx + 1}</span>
                  <div>${rich(st)}</div>
                </div>
              `;
            }
            return `
              <div class="route-step">
                <span class="step-num">${idx + 1}</span>
                <div style="flex:1;min-width:0;">
                  <div class="route-transition-bar">
                    <span class="map-name-chip">${bidiText(st.fromEn)}${st.fromKr ? `<small class="kr-sub" dir="ltr">${esc(st.fromKr)}</small>` : ""}</span>
                    <span class="portal-dir-pill">◀ ${bidiText(st.portalHint)} ◀</span>
                    <span class="map-name-chip target-chip">${bidiText(st.toEn)}${st.toKr ? `<small class="kr-sub" dir="ltr">${esc(st.toKr)}</small>` : ""}</span>
                  </div>
                  <div>${rich(st.text)}</div>
                  ${
                    st.npcImg
                      ? `<div class="npc-inline-card"><img src="${esc(st.npcImg)}" alt="${esc(st.npcName)}" class="pixel-art" /><div><strong>${bidiText(st.npcName)}</strong><span style="font-size:0.77rem;color:var(--text-muted);">اضغط على الشخصية أو ادخل البوابة</span></div></div>`
                      : ""
                  }
                  ${
                    st.fromMinimap || st.toMinimap
                      ? `
                        <div class="step-minimap-pair">
                          ${
                            st.fromMinimap
                              ? `<div class="mini-map-thumb" data-src="${esc(st.fromMinimap)}" data-title="خريطة الانطلاق: ${esc(st.fromEn)}" data-caption="${esc(st.fromKr || st.fromEn)} — اضغط للتكبير"><img src="${esc(st.fromMinimap)}" alt="${esc(st.fromEn)}" /><span>من: ${bidiText(st.fromEn)} 🔍</span></div>`
                              : ""
                          }
                          <span class="mini-arrow-mid">◀ ${bidiText(st.portalHint)} ◀</span>
                          ${
                            st.toMinimap
                              ? `<div class="mini-map-thumb" data-src="${esc(st.toMinimap)}" data-title="الخريطة التالية: ${esc(st.toEn)}" data-caption="${esc(st.toKr || st.toEn)} — اضغط للتكبير"><img src="${esc(st.toMinimap)}" alt="${esc(st.toEn)}" /><span>إلى: ${bidiText(st.toEn)} 🔍</span></div>`
                              : ""
                          }
                        </div>
                      `
                      : ""
                  }
                </div>
              </div>
            `;
          })
          .join("")}
      </div>
    `;
  }

  function renderDetailedRoutes(routes) {
    if (!routes || !routes.length) return "";
    return routes
      .map(
        (route) => `
      <div class="route-card">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">
          <h4 style="margin:0;color:var(--gold);font-size:1.02rem;">📍 ${esc(route.title)}</h4>
          ${route.summaryTime ? `<span class="q-tag q-must">${esc(route.summaryTime)}</span>` : ""}
        </div>
        ${renderRouteStepsHtml(route.steps || [])}
        ${
          route.screenshot
            ? `<div style="margin-top:10px;">${renderFigure(route.screenshot, route.screenshotCaption || route.title, route.title, route.title)}</div>`
            : ""
        }
      </div>
    `
      )
      .join("");
  }

  // =========================================================================
  // HEADER META 2.0 + STAGE STEPPER + STAGE CARD
  // =========================================================================
  function renderPatch20Banner() {
    const grid = document.getElementById("patch20Grid");
    if (!grid) return;
    grid.innerHTML = META_20.map(
      (item) => `
      <div class="patch-pill">
        <strong>${esc(item.title)}</strong>
        <div>${rich(item.text)}</div>
      </div>
    `
    ).join("");
  }

  function renderStageStepper() {
    const stepper = document.getElementById("stageStepper");
    if (!stepper) return;
    stepper.innerHTML = STAGES.map((st, idx) => {
      const active = idx === state.stageIdx ? "active" : "";
      return `
        <button type="button" class="stage-step-btn ${active}" data-stage-idx="${idx}" role="tab" aria-selected="${idx === state.stageIdx}">
          <span class="step-lvl">${esc(st.levelRange)}</span>
          <span class="step-title">${esc(st.shortTitle)}</span>
          <span class="step-job">${esc(st.krJob)}</span>
        </button>
      `;
    }).join("");
  }

  function renderQuestCard(q) {
    const isDone = !!state.completedQuests[q.id];
    const prioClass =
      q.priorityType === "must" ? "q-must" : q.priorityType === "warn" ? "q-warn" : "q-opt";
    const stageObj = STAGES.find((s) => s.id === q.stageId);
    const choicesHtml =
      q.dialogueChoices && q.dialogueChoices.length
        ? `<div class="choice-guide-box">
            <div class="choice-guide-title">🎯 الاختيارات المطلوبة بالظبط جوه حوارات الـ NPC (عشان متغلطش):</div>
            <div class="choice-guide-list">
              ${q.dialogueChoices
                .map(
                  (c) => `
                <div class="choice-guide-row">
                  <div class="choice-npc">🗣️ ${bidiText(c.npc)}</div>
                  <div class="choice-pick">${rich(c.pick)}</div>
                  ${c.note ? `<div class="choice-note">${rich(c.note)}</div>` : ""}
                </div>
              `
                )
                .join("")}
            </div>
          </div>`
        : "";

    const questPrompt = [
      `أنا بلعب MapleLand 2.0 بشخصية Ice/Lightning Mage (${stageObj ? stageObj.levelRange : q.level}) وعايز أعمل مهمة: "${q.title}" (${q.krTitle}).`,
      `الـ NPCs: ${q.npc} | المكان: ${q.location}.`,
      `المتطلبات الموجودة في الدليل: ${(q.materials || []).join(" ، ")}.`,
      q.dialogueChoices && q.dialogueChoices.length
        ? `الاختيارات المذكورة: ${q.dialogueChoices.map((c) => `${c.npc} -> ${c.pick}`).join(" | ")}.`
        : "",
      `الخطوات المختصرة: ${(q.steps || []).join(" ثم ")}.`,
      `مطلوب منك تشرحلي المهمة دي باللهجة المصرية بالتفصيل الممل: أوصل للـ NPC إزاي خطوة بخطوة من أقرب مدينة؟ إيه كل رسالة/زر بالظبط اللي أضغط عليه بالعربي والكوري والإنجليزي؟ إزاي أجمع أو أشتري المواد بأقل تكلفة؟ وإيه الغلطات أو الأفخاخ اللي أتجنبها؟`
    ]
      .filter(Boolean)
      .join("\n");

    return `
      <div class="quest-card ${isDone ? "completed" : ""}" data-quest-id="${esc(q.id)}">
        <div class="quest-head">
          <label class="quest-check-label">
            <input type="checkbox" class="quest-toggle" data-qid="${esc(q.id)}" ${isDone ? "checked" : ""} />
            <span>${bidiText(q.title)}</span>
          </label>
          <div class="quest-tags">
            <span class="q-tag q-lvl">${esc(q.level)}</span>
            <span class="q-tag ${prioClass}">${esc(q.priority)}</span>
            <span class="q-tag q-npc">${bidiText(q.npc)}</span>
          </div>
        </div>
        <div style="font-size:0.82rem;color:var(--text-muted);margin-bottom:8px;">
          <span class="kr-tag" dir="ltr">${esc(q.krTitle)}</span> · 📍 <strong>المكان:</strong> ${bidiText(q.location)}
          ${stageObj ? ` · ⏱️ ${esc(stageObj.levelRange)}` : ""}
        </div>
        ${q.image ? `<div style="margin:10px 0;">${renderFigure(q.image, q.imageCaption || q.title, q.title, q.title)}</div>` : ""}
        ${choicesHtml}
        <div class="grid-2" style="gap:10px;margin-top:8px;">
          <div class="callout callout-info" style="margin:0;">
            <strong>📦 المتطلبات والمواد:</strong>
            <ul class="map-meta-list" style="margin-top:4px;">
              ${(q.materials || []).map((m) => `<li>${rich(m)}</li>`).join("")}
            </ul>
          </div>
          <div class="callout callout-tip" style="margin:0;">
            <strong>🎁 الجوائز والأرباح:</strong>
            <ul class="map-meta-list" style="margin-top:4px;">
              ${(q.rewards || []).map((r) => `<li>${rich(r)}</li>`).join("")}
            </ul>
          </div>
        </div>
        ${
          q.steps && q.steps.length
            ? `<div class="route-steps" style="margin-top:10px;margin-bottom:0;">
                ${q.steps
                  .map(
                    (s, i) => `
                  <div class="route-step">
                    <span class="step-num">${i + 1}</span>
                    <div>${rich(s)}</div>
                  </div>
                `
                  )
                  .join("")}
              </div>`
            : ""
        }
        ${renderAiPromptWidget(`quest_${q.id}`, "برومبت AI لشرح المهمة دي بالتفصيل الممل", questPrompt, true)}
      </div>
    `;
  }

  function renderStageSubtabBuild(stage) {
    const b = stage.build || {};
    const routesHtml = (b.skillRoutes || [])
      .map(
        (r) => `
      <div class="panel-box">
        <h4>${esc(r.name)}</h4>
        <p style="margin:0 0 8px;color:var(--text-muted);font-size:0.88rem;">${rich(r.desc)}</p>
        <div class="skill-flow">
          ${(r.sequence || [])
            .map(
              (s, idx) => `
            <div class="skill-chip">
              <span>${esc(s.skill)}</span>
              <span class="sp-lvl">${esc(s.sp)}</span>
            </div>
            ${idx < r.sequence.length - 1 ? '<span class="flow-arrow">←</span>' : ""}
          `
            )
            .join("")}
        </div>
      </div>
    `
      )
      .join("");

    const jobQuests = (stage.questIds || [])
      .map((id) => QUEST_MAP.get(id))
      .filter((q) => q && q.dialogueChoices && q.dialogueChoices.length);

    const jobChoicesBanner = jobQuests.length
      ? `<div class="panel-box" style="margin-top:16px;border-color:rgba(16,185,129,0.45);background:rgba(16,185,129,0.06);">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;">
            <h3 style="margin:0;color:#6ee7b7;">🎓 مهمات التحول والاختيارات الإجبارية للمرحلة</h3>
            <button type="button" class="subtab-btn btn-open-stage-quests">📜 افتح تبويب المهمات كامل بالصور</button>
          </div>
          ${jobQuests
            .map(
              (jq) => `
            <div style="margin-top:8px;">
              <strong style="color:#fde68a;font-size:0.9rem;">${bidiText(jq.title)}</strong>
              <div class="choice-guide-list" style="margin-top:6px;">
                ${jq.dialogueChoices
                  .map(
                    (c) => `
                  <div class="choice-guide-row">
                    <div class="choice-npc">🗣️ ${bidiText(c.npc)}</div>
                    <div class="choice-pick">${rich(c.pick)}</div>
                    ${c.note ? `<div class="choice-note">${rich(c.note)}</div>` : ""}
                  </div>
                `
                  )
                  .join("")}
              </div>
            </div>
          `
            )
            .join("")}
        </div>`
      : "";

    const buildPrompt = [
      `أنا بلعب MapleLand 2.0 بكلاس Ice/Lightning Mage وحالياً في: "${stage.fullTitle}" (${stage.jobTitle}).`,
      `قاعدة الستات (AP): ${b.statRule}`,
      `ترتيب السكيلات (SP): ${(b.skillRoutes || []).map((r) => `${r.name}: ${(r.sequence || []).map((s) => `${s.skill} (${s.sp})`).join(" ← ")}`).join(" | ")}.`,
      `لو سمحت اشرحلي باللهجة المصرية بالتفصيل الممل: ازاي أوزع نقط الـ AP والـ SP في كل لفل جوه المرحلة دي بالترتيب؟ ليه اخترنا ترتيب السكيلات ده بالتحديد؟ لو هتحوّل في المرحلة دي إيه الخطوات والاختيارات اللي أضغطها عشان ماغلطش؟ وإيه أسلوب اللعب الأمثل بمهاراتي في المرحلة دي؟`
    ].join("\n");

    return `
      <div class="callout callout-info">
        <strong>📌 توزيع الـ Stats (AP) في المرحلة دي:</strong>
        <div>${rich(b.statRule)}</div>
      </div>
      ${
        b.allLukWarning
          ? `<div class="callout callout-warn">
              <strong>⚠️ تحذير مهم جداً للمرحلة:</strong>
              <div>${rich(b.allLukWarning)}</div>
            </div>`
          : ""
      }
      <h3 style="margin:16px 0 10px;color:var(--ice);">⚡ ترتيب توزيع الـ Skills (SP)</h3>
      ${routesHtml}
      ${
        b.skillExplanations && b.skillExplanations.length
          ? `<div class="panel-box">
              <h3>🧠 ليه رتبنا السكيلات بالشكل ده؟</h3>
              <ul class="map-meta-list">
                ${b.skillExplanations.map((x) => `<li>${rich(x)}</li>`).join("")}
              </ul>
            </div>`
          : ""
      }
      ${
        b.patch20Alerts && b.patch20Alerts.length
          ? `<div class="callout callout-purple">
              <strong>🆕 تعديلات وفرص MapleLand 2.0 في المرحلة دي:</strong>
              <ul class="map-meta-list" style="margin-top:4px;color:var(--text-main);">
                ${b.patch20Alerts.map((a) => `<li>${rich(a)}</li>`).join("")}
              </ul>
            </div>`
          : ""
      }
      ${jobChoicesBanner}
      ${renderAiPromptWidget(`build_${stage.id}`, `برومبت AI لشرح بيلد ${stage.shortTitle} بالتفصيل الممل`, buildPrompt)}
    `;
  }

  function renderMapRouteGuide(routeGuide) {
    if (!routeGuide) return "";
    const wmHtml = routeGuide.worldMap
      ? `<div style="margin-top:10px;">${renderFigure(routeGuide.worldMap, routeGuide.worldMapCaption || routeGuide.fromWhere, "WorldMap", routeGuide.fromWhere)}</div>`
      : "";
    const galleryItems =
      Array.isArray(routeGuide.extraShots) && routeGuide.extraShots.length
        ? routeGuide.extraShots
        : routeGuide.extraShot
        ? [{ src: routeGuide.extraShot, caption: routeGuide.extraCaption || routeGuide.fromWhere }]
        : [];
    const extraHtml = galleryItems.length
      ? `<div class="map-route-gallery ${galleryItems.length > 1 ? "multi" : ""}">${galleryItems
          .map((shot) => renderFigure(shot.src, shot.caption || routeGuide.fromWhere, routeGuide.fromWhere, shot.caption || routeGuide.fromWhere))
          .join("")}</div>`
      : "";
    return `
      <details open class="map-route-details">
        <summary class="map-route-summary">
          <div class="map-route-title-wrap">
            <span class="map-route-kicker">🧭 الطريق التفصيلي لهنا من المكان اللي انت فيه حالياً (خطوة بخطوة بالصور):</span>
            <strong>${bidiText(routeGuide.fromWhere)}</strong>
          </div>
          ${routeGuide.timeNote ? `<span class="q-tag q-must">${bidiText(routeGuide.timeNote)}</span>` : ""}
        </summary>
        <div class="map-route-body">
          ${renderRouteStepsHtml(routeGuide.steps || [])}
          ${wmHtml}
          ${extraHtml}
        </div>
      </details>
    `;
  }

  function renderHuntingSpotCard(stageId, sp, spIdx) {
    const tier = sp.tier || "solo";
    const badgeCls =
      sp.badgeType === "mini" ? "badge-mini" : sp.badgeType === "party" ? "badge-party" : "badge-primary";
    const mediaCls = sp.render && sp.minimap ? "two-col" : "";
    const routeGuide = sp.routeGuide || MAP_ROUTES[`${stageId}#${spIdx}`];
    const routeSummary = routeGuide
      ? `${routeGuide.fromWhere} — الخطوات: ${(routeGuide.steps || []).map((s) => (typeof s === "string" ? s : s.text)).join(" | ")}`
      : "";
    const dropsText =
      sp.expensiveDrops && sp.expensiveDrops.length
        ? `الدروبات الغالية: ${sp.expensiveDrops.map((d) => `${d.name} (${d.note || ""})`).join("، ")}.`
        : "";
    const mapPrompt = [
      `أنا بلعب MapleLand 2.0 بكلاس Ice/Lightning Mage في لفل ${sp.levelRec} ورايح خريطة التلفيل: "${sp.name}" (${sp.krName}).`,
      `الوحوش: ${sp.mobs}.`,
      routeSummary ? `الطريق الموجود في الدليل: ${routeSummary}.` : "",
      dropsText,
      `مطلوب منك تشرحلي باللهجة المصرية بالتفصيل الممل: (1) إزاي أمشي خطوة بخطوة من مكاني لحد جوه الخريطة دي بالظبط بكل بوابة أو تاكسي أو سفينة عشان متوهش؟ (2) إيه أحسن وقفة (Safe Spot أو روتيشن منصات) للـ Ice/Lightning Mage هناك؟ (3) إيه شروط الـ M.ATT والـ Magic Accuracy والـ Potions المطلوبة عشان مكسبش أوفر صرف وموتش؟ (4) إمتى أنقل للخريطة اللي بعدها؟`
    ]
      .filter(Boolean)
      .join("\n");

    return `
      <div class="map-card tier-${esc(tier)}">
        ${sp.soloOrder ? `<div class="solo-order-strip">${bidiText(sp.soloOrder)}</div>` : ""}
        <div class="map-card-head">
          <div>
            <h4>${bidiText(sp.name)}</h4>
            <span class="kr-tag" dir="ltr">${esc(sp.krName)}</span> · <span style="font-size:0.8rem;color:var(--gold);font-weight:700;">${bidiText(sp.levelRec)}</span>
          </div>
          <span class="map-badge ${badgeCls}">${bidiText(sp.badge)}</span>
        </div>
        ${
          sp.render || sp.minimap
            ? `<div class="map-media-grid ${mediaCls}">
                ${sp.render ? renderFigure(sp.render, `صورة الخريطة: ${sp.name}`, sp.name, sp.name) : ""}
                ${sp.minimap ? renderFigure(sp.minimap, "الميني ماب (W)", `${sp.name} Minimap`, sp.name) : ""}
              </div>`
            : ""
        }
        <div class="map-card-body">
          <div><strong>👾 الوحوش والدروب:</strong> ${rich(sp.mobs)}</div>
          ${
            sp.expensiveDrops && sp.expensiveDrops.length
              ? `<div class="drops-showcase">
                  <div class="drops-showcase-title">💰 الدروبات الغالية فقط (الجاكبوت) في الخريطة دي:</div>
                  <div class="drops-grid">
                    ${sp.expensiveDrops
                      .map(
                        (d) => `
                      <div class="drop-chip">
                        <div class="drop-icon-box">
                          <img src="${esc(d.icon)}" alt="${esc(d.name)}" class="pixel-art" loading="lazy" />
                        </div>
                        <div class="drop-info">
                          <div class="drop-name">${esc(d.name)}</div>
                          ${d.krName ? `<span class="drop-kr">${esc(d.krName)}</span>` : ""}
                          ${d.note ? `<div class="drop-note">${esc(d.note)}</div>` : ""}
                        </div>
                      </div>
                    `
                      )
                      .join("")}
                  </div>
                </div>`
              : ""
          }
          <div style="margin-top:6px;"><strong>💡 ليه الساحر بيتألق هنا؟</strong> ${rich(sp.why)}</div>
          ${renderMapRouteGuide(routeGuide)}
          <div class="callout callout-tip" style="margin:10px 0 0;padding:8px 11px;">
            <strong>🚦 إشارة النقل للخريطة اللي بعدها:</strong>
            <div>${rich(sp.moveSignal)}</div>
          </div>
          ${renderAiPromptWidget(`map_${stageId}_${spIdx}`, "برومبت AI لشرح الخريطة والطريق بالتفصيل الممل", mapPrompt, true)}
        </div>
      </div>
    `;
  }

  function renderStageSubtabMaps(stage) {
    const m = stage.maps || {};
    const indexed = (m.huntingSpots || []).map((sp, spIdx) => ({ sp, spIdx }));
    const minis = m.minidungeons || [];

    const soloItems = indexed.filter((x) => !x.sp.tier || x.sp.tier === "solo");
    const partyItems = indexed.filter((x) => x.sp.tier === "party");
    const extraItems = indexed.filter((x) => x.sp.tier === "extra");

    const extractStepMeta = (sp, idx) => {
      const rawName = String(sp.name || "");
      const mName = rawName.match(/^([^:]+):\s*(.+)$/);
      const rangeLabel = mName ? mName[1].trim() : String(sp.recommendedLevels || "");
      const shortTitle = mName ? mName[2].trim() : rawName;
      return { num: idx + 1, rangeLabel, shortTitle };
    };

    const soloRoadmapHtml =
      soloItems.length > 0
        ? `
          <div class="solo-roadmap-bar">
            <div class="solo-roadmap-title">${
              soloItems.length > 1
                ? "🧭 خطوات التلفيل السولو بالترتيب داخل هذه المرحلة (اضغط على الخطوة للنزول إليها مباشرة):"
                : "🧭 الخطوة السولو الأساسية والوحيدة لهذه المرحلة:"
            }</div>
            <div class="solo-roadmap-steps">
              ${soloItems
                .map((x, idx) => {
                  const meta = extractStepMeta(x.sp, idx);
                  const arrow = idx < soloItems.length - 1 ? '<span class="roadmap-arrow">◀</span>' : "";
                  return `<button type="button" class="roadmap-pill-btn" data-target-id="solo-step-${esc(stage.id)}-${x.spIdx}"><span class="roadmap-pill-num">خطوة ${meta.num}</span><span class="roadmap-pill-lv">${bidiText(meta.rangeLabel)}</span><span class="roadmap-pill-name">${bidiText(meta.shortTitle)}</span></button>${arrow}`;
                })
                .join("")}
            </div>
            ${
              stage.id === "stage-4"
                ? `<div style="margin-top:10px;padding:8px 12px;border-radius:8px;background:rgba(251,191,36,0.12);border:1px solid rgba(251,191,36,0.35);color:#fde68a;font-size:0.84rem;">⚡ <strong>بداية المرحلة (من لفل 70 إلى 74):</strong> لو الماجيك أتاك أقل من 626 عند التحول التالت، اقعد بس 3–4 لفلات في <bdi dir="ltr">Magatia Lab 201</bdi> وبعدها اطلع فوراً على <bdi dir="ltr">Sky Nest 2</bdi> بالأسفل.</div>`
                : ""
            }
          </div>
        `
        : "";

    const soloTimelineHtml = soloItems
      .map((x, idx) => {
        const meta = extractStepMeta(x.sp, idx);
        const isLast = idx === soloItems.length - 1;
        const nextMeta = !isLast ? extractStepMeta(soloItems[idx + 1].sp, idx + 1) : null;
        const stepTitleWord = soloItems.length === 1 ? "الخطوة الوحيدة الأفضل (#1)" : `الخطوة رقم (${meta.num}) في هذه المرحلة`;
        const connectorHtml = nextMeta
          ? `<div class="solo-step-connector">⬇️ لما تخلّص <strong>الخطوة (${meta.num})</strong> وتوصل للفل المطلوب ⇐ انقل فوراً إلى <strong>الخطوة رقم (${nextMeta.num})</strong>: ${bidiText(nextMeta.rangeLabel)} — ${bidiText(nextMeta.shortTitle)} ⬇️</div>`
          : "";
        return `
          <div class="solo-timeline-item ${isLast ? "is-last" : ""}" id="solo-step-${esc(stage.id)}-${x.spIdx}">
            <div class="solo-step-rail">
              <span class="solo-step-circle" title="${esc(stepTitleWord)}">${meta.num}</span>
            </div>
            <div class="solo-timeline-content">
              <div class="solo-step-banner">
                <span>📍 ${bidiText(stepTitleWord)}: <strong>${bidiText(meta.shortTitle)}</strong></span>
                <span class="step-lv-pill">${bidiText(meta.rangeLabel)}</span>
              </div>
              ${renderHuntingSpotCard(stage.id, x.sp, x.spIdx)}
            </div>
          </div>
          ${connectorHtml}
        `;
      })
      .join("");

    const soloHtml = soloItems.length
      ? `
        <div class="tier-section tier-section-solo">
          <div class="tier-header tier-header-solo">
            <div>
              <h3>🥇 خطة السولو الأفضل (بالترتيب من فوق لتحت بدون تشتيت)</h3>
              <p>${rich("أسرع وأربح خطوات سولو مجربة لـ MapleLand 2.0 — امشي خطوة بخطوة بالترتيب من الخطوة 1 للآخرة.")}</p>
            </div>
          </div>
          ${soloRoadmapHtml}
          <div class="solo-timeline">
            ${soloTimelineHtml}
          </div>
        </div>
      `
      : "";

    const partyHtml = partyItems.length
      ? `
        <div class="tier-section tier-section-party">
          <div class="tier-header tier-header-party">
            <div>
              <h3>👥 لو حابب تلعب في جروب / بارتي (خيار ثانوي بعد السولو)</h3>
              <p>السولو فوق دايماً مفضّل عشان الحرية والميزو، لكن لو معاك صحاب أو بارتي جاهز فده أفضل خيار جماعي للمرحلة:</p>
            </div>
          </div>
          <div class="${partyItems.length === 1 ? "grid-1" : "grid-2"}" style="gap:16px;">
            ${partyItems.map((x) => renderHuntingSpotCard(stage.id, x.sp, x.spIdx)).join("")}
          </div>
        </div>
      `
      : "";

    const minisHtml = minis.length
      ? `
      <div class="panel-box" style="margin-top:16px;margin-bottom:0;">
        <h3>🌀 بوابات الـ Minidungeon (☆ — الغرف الخاصة 30~35 غرفة بدون زحمة)</h3>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>اسم الـ Minidungeon</th>
                <th>بوابة الدخول</th>
                <th>لفل الوحوش</th>
                <th>عدد الغرف</th>
                <th>تقييم الساحر (I/L)</th>
              </tr>
            </thead>
            <tbody>
              ${minis
                .map(
                  (md) => `
                <tr>
                  <td><strong>${bidiText(md.name)}</strong></td>
                  <td>${bidiText(md.entrance)}</td>
                  <td class="mono">${esc(md.level)}</td>
                  <td>${esc(md.rooms)}</td>
                  <td>${rich(md.verdict)}</td>
                </tr>
              `
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </div>
    `
      : "";

    const extraCount = extraItems.length + (minis.length ? 1 : 0);
    const extrasHtml =
      extraItems.length || minis.length
        ? `
        <details class="alt-spots-details">
          <summary class="alt-spots-summary">
            <div>
              <strong>🗂️ خيارات إضافية وبدائل (لو الماب السولو زحمة أو عايز فارم معين)</strong>
              <span>مخفية هنا عشان متتشتتش — افتحها بس لو احتجت بديل</span>
            </div>
            <span class="q-tag q-opt">عرض ${extraCount} إضافات ▾</span>
          </summary>
          <div class="alt-spots-body">
            ${
              extraItems.length
                ? `<div class="${extraItems.length === 1 ? "grid-1" : "grid-2"}" style="gap:16px;">
                    ${extraItems.map((x) => renderHuntingSpotCard(stage.id, x.sp, x.spIdx)).join("")}
                  </div>`
                : ""
            }
            ${minisHtml}
          </div>
        </details>
      `
        : "";

    return `
      <div class="callout callout-info">
        <strong>🗺️ القرار النهائي في المرحلة دي (السولو أولاً):</strong>
        <div>${rich(m.moveRuleSummary)}</div>
      </div>
      ${soloHtml}
      ${partyHtml}
      ${extrasHtml}
    `;
  }

  function renderStageSubtabTravel(stage) {
    const t = stage.travel || {};
    const annotatedHtml = (t.annotatedMaps || []).map((wm) => renderAnnotatedWorldMap(wm)).join("");
    const fallbackMapHtml =
      !annotatedHtml && t.worldMap
        ? `<div style="margin:12px 0 18px;">${renderFigure(t.worldMap, t.worldMapCaption || t.overview, "WorldMap", stage.shortTitle)}</div>`
        : "";
    const extraHtml =
      t.extraImages && t.extraImages.length
        ? `<div class="grid-2" style="margin:12px 0 16px;gap:12px;">
            ${t.extraImages.map((img) => renderFigure(img.src, img.caption, img.caption, stage.shortTitle)).join("")}
          </div>`
        : "";

    const travelPrompt = `أنا بلعب MapleLand 2.0 بكلاس Ice/Lightning Mage في ${stage.shortTitle} (${stage.levelRange}).\nملخص السفر للمرحلة: ${t.overview}\nمسارات التنقل الأساسية: ${(t.routes || []).map((r) => r.title).join(" ، ")}.\nاشرحلي باللهجة المصرية بالتفصيل الممل كل طرق السفر والتنقل بين المدن والخرائط والاختصارات (تكاسي، سفن، بوابات سرية، وتحذير الكابينة لو تحت Lv.70) للمرحلة دي خطوة بخطوة بدون ما أتوه.`;

    return `
      <div class="callout callout-info">
        <strong>🧭 مسار التنقل المصوّر في المرحلة دي (اضغط على الخريطة أو الميني ماب للتكبير):</strong>
        <div>${rich(t.overview)}</div>
      </div>
      ${annotatedHtml}
      ${fallbackMapHtml}
      ${extraHtml}
      ${renderDetailedRoutes(t.routes || [])}
      ${renderAiPromptWidget(`stage_travel_${stage.id}`, `برومبت AI لخريطة السفر في ${stage.shortTitle}`, travelPrompt)}
    `;
  }

  function renderStageSubtabGear(stage) {
    const g = stage.gear || {};
    const itemsHtml = (g.items || [])
      .map(
        (item) => `
      <div class="gear-card">
        <div class="gear-icon-frame">
          <img src="${esc(item.icon)}" alt="${esc(item.name)}" class="pixel-art" loading="lazy" />
        </div>
        <div class="gear-info">
          <span class="gear-slot-tag">${esc(item.slot)}</span>
          <h4>${esc(item.name)}</h4>
          <p>${rich(item.desc)}</p>
        </div>
      </div>
    `
      )
      .join("");

    const gearPrompt = `أنا بلعب MapleLand 2.0 بكلاس Ice/Lightning Mage في ${stage.shortTitle} (${stage.levelRange}).\nتوصية الجير الأساسية: ${g.priorityTip}\nالقطع المرشحة: ${(g.items || []).map((x) => `${x.slot}: ${x.name}`).join(" | ")}.\nاشرحلي باللهجة المصرية بالتفصيل الممل: أشتري إيه الأول بالميزانية بتاعتي؟ إزاي أتعامل مع شروط الـ LUK (All-INT vs Normal-INT)؟ أجيب كل قطعة منين بالظبط (مهمة دائمة ولا Free Market ولا Monster Drop)؟ وإزاي أسكرل القطع دي بسكرولات 100%/60%/10% بأذكى طريقة بدون ما أضيع ميزو؟`;

    return `
      <div class="callout callout-tip">
        <strong>🪄 أولوية ترقية الجير في المرحلة دي:</strong>
        <div>${rich(g.priorityTip)}</div>
      </div>
      <div class="gear-grid">
        ${itemsHtml}
      </div>
      ${renderAiPromptWidget(`stage_gear_${stage.id}`, `برومبت AI لخطة جير وتسكريل ${stage.shortTitle}`, gearPrompt)}
    `;
  }

  function renderStageSubtabQuests(stage) {
    const ids = stage.questIds || [];
    const list = ids.map((id) => QUEST_MAP.get(id)).filter(Boolean);
    if (!list.length) {
      return '<div class="callout callout-info">لا توجد مهمات مسجلة لهذه المرحلة.</div>';
    }
    return `
      <div class="callout callout-info">
        <strong>📜 مهمات المرحلة الأساسية و الاختيارية (تعلّم الصح بيتحفظ تلقائياً):</strong>
        <div>الصح هنا متوصل بتبويب "كل المهمات" والعداد اللي في الهيدر فوق.</div>
      </div>
      ${list.map((q) => renderQuestCard(q)).join("")}
    `;
  }

  function renderActiveStage() {
    const container = document.getElementById("stageContent");
    if (!container || !STAGES.length) return;
    const stage = STAGES[state.stageIdx] || STAGES[0];

    if (!SUBTABS.some((t) => t.id === state.subtab)) {
      state.subtab = "build";
    }

    const subtabsHtml = SUBTABS.map(
      (t) => `
      <button type="button" class="subtab-btn ${t.id === state.subtab ? "active" : ""}" data-subtab="${t.id}">
        ${esc(t.label)}
      </button>
    `
    ).join("");

    let bodyHtml = "";
    if (state.subtab === "build") bodyHtml = renderStageSubtabBuild(stage);
    else if (state.subtab === "maps") bodyHtml = renderStageSubtabMaps(stage);
    else if (state.subtab === "travel") bodyHtml = renderStageSubtabTravel(stage);
    else if (state.subtab === "gear") bodyHtml = renderStageSubtabGear(stage);
    else if (state.subtab === "quests") bodyHtml = renderStageSubtabQuests(stage);

    container.innerHTML = `
      <div class="stage-hero">
        <div class="stage-hero-title">
          <div class="stage-icon-box">
            <img src="${esc(stage.icon)}" alt="${esc(stage.shortTitle)}" class="pixel-art" />
          </div>
          <div>
            <h2>${bidiText(stage.fullTitle)}</h2>
            <p>${bidiText(stage.jobTitle)} · <span class="kr-tag" dir="ltr">${esc(stage.krJob)}</span></p>
          </div>
        </div>
        <div class="stage-kpis">
          ${(stage.kpis || [])
            .map(
              (k) => `
            <div class="kpi-chip">
              <span>${bidiText(k.label)}</span>
              <strong>${bidiText(k.val)}</strong>
            </div>
          `
            )
            .join("")}
        </div>
      </div>
      <div class="subtabs-bar" role="tablist">
        ${subtabsHtml}
      </div>
      <div class="subtab-panel active" style="display:block;">
        ${bodyHtml}
      </div>
      <div class="stage-footer-nav">
        <button type="button" class="btn-nav-stage" id="prevStageBtn" ${state.stageIdx <= 0 ? "disabled" : ""}>
          → المرحلة السابقة
        </button>
        <button type="button" class="btn-nav-stage" id="nextStageBtn" ${state.stageIdx >= STAGES.length - 1 ? "disabled" : ""}>
          المرحلة التالية ←
        </button>
      </div>
    `;
  }

  // =========================================================================
  // VIEW 2: FULL TRAVEL & MAP ATLAS
  // =========================================================================
  function renderTravelView() {
    const el = document.getElementById("view-travel");
    if (!el) return;
    const q = state.travelQuery.trim().toLowerCase();
    const filtered = TRAVEL_ATLAS.filter((reg) => {
      if (!q) return true;
      const hay = [
        reg.region,
        reg.krRegion,
        reg.worldMapCaption,
        ...(reg.annotatedMaps || []).flatMap((wm) => [wm.title, wm.subtitle, ...(wm.nodes || []).flatMap((n) => [n.kr, n.en])]),
        ...(reg.extraImages || []).map((x) => x.caption),
        ...(reg.routes || []).flatMap((r) => [
          r.title,
          r.summaryTime || "",
          ...(r.steps || []).map((s) => (typeof s === "string" ? s : `${s.fromKr} ${s.fromEn} ${s.portalHint} ${s.toKr} ${s.toEn} ${s.text}`))
        ])
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });

    const anchorChips = TRAVEL_ATLAS.map(
      (r) => `<a href="#${esc(r.id)}" class="subtab-btn" style="text-decoration:none;">${esc(r.region.split("(")[0].trim())}</a>`
    ).join("");

    const cardsHtml = filtered.length
      ? filtered
          .map((reg) => {
            const annotatedHtml = (reg.annotatedMaps || []).map((wm) => renderAnnotatedWorldMap(wm)).join("");
            const fallbackMap =
              !annotatedHtml && reg.worldMap
                ? `<div style="margin-bottom:14px;">${renderFigure(reg.worldMap, reg.worldMapCaption || reg.region, reg.region, reg.region)}</div>`
                : "";
            return `
              <div class="panel-box" id="${esc(reg.id)}">
                <h3>🗺️ ${esc(reg.region)} <span class="kr-tag">${esc(reg.krRegion)}</span></h3>
                ${annotatedHtml}
                ${fallbackMap}
                ${
                  reg.extraImages && reg.extraImages.length
                    ? `<div class="grid-2" style="margin-bottom:14px;gap:12px;">
                        ${reg.extraImages.map((img) => renderFigure(img.src, img.caption, img.caption, reg.region)).join("")}
                      </div>`
                    : ""
                }
                ${renderDetailedRoutes(reg.routes || [])}
                ${renderAiPromptWidget(
                  `atlas_${reg.id}`,
                  `برومبت AI لشرح التنقل في ${reg.region.split("(")[0].trim()} بالتفصيل الممل`,
                  `أنا بلعب MapleLand 2.0 بكلاس Ice/Lightning Mage وعايز أسافر جوه منطقة: ${reg.region} (${reg.krRegion}).\nالمسارات المذكورة: ${(reg.routes || []).map((r) => `${r.title}: ${(r.steps || []).map((s) => (typeof s === "string" ? s : s.text)).join(" ← ")}`).join("\n")}.\nاشرحلي باللهجة المصرية بالتفصيل الممل إزاي أوصل لكل نقطة في المنطقة دي من المدن الرئيسية، إيه أماكن البوابات والـ NPCs والتكاسي السرية بالتحديد، وإزاي أرجع بأسرع طريقة؟`,
                  true
                )}
              </div>
            `;
          })
          .join("")
      : '<div class="callout callout-warn">مفيش خريطة أو طريق مطابق لبحثك! جرب تبحث بكلمة زي: Orbis أو Elmos أو 44F أو Spinel أو Tot أو Leafre.</div>';

    el.innerHTML = `
      <div class="panel-box">
        <h3>🧭 أطلس التنقل الكامل بين القارات والخرائط (بالصور والخطوات)</h3>
        <p style="margin:0 0 12px;color:var(--text-muted);font-size:0.9rem;">كل السفن، التاكسيات السرية، اختصارات Eos/Orbis Tower، بوابات التحولات، وطرق دخول الخرائط بالصور. اضغط على أي صورة للتكبير!</p>
        <div class="filter-bar">
          <input type="search" id="travelSearchInput" placeholder="ابحث عن مدينة، بوابة، تاكسي، NPC، أو خريطة (مثلاً: Ant Tunnel, Spinel, Elmos, Gritto, Oblivion)..." value="${esc(state.travelQuery)}" />
          <button type="button" id="travelClearBtn" class="btn-gold-sm">مسح البحث</button>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;">
          ${anchorChips}
        </div>
      </div>
      ${cardsHtml}
    `;
  }

  // =========================================================================
  // VIEW 3: FULL GEAR & SCROLLS
  // =========================================================================
  function renderGearView() {
    const el = document.getElementById("view-gear");
    if (!el) return;

    const prioHtml = (GEAR_DATA.upgradePriority || [])
      .map(
        (p) => `
      <tr>
        <td class="mono" style="color:var(--gold);font-weight:800;">#${esc(p.step)}</td>
        <td><strong>${esc(p.goal)}</strong></td>
        <td><span style="color:var(--ice);font-weight:700;">${esc(p.item)}</span></td>
        <td>${rich(p.rule)}</td>
      </tr>
    `
      )
      .join("");

    const statRulesHtml = (GEAR_DATA.allIntVsNormal || [])
      .map(
        (r) => `
      <div class="callout callout-info" style="margin:0;">
        <strong>${esc(r.rule)}</strong>
        <div>${rich(r.detail)}</div>
      </div>
    `
      )
      .join("");

    const weaponsHtml = (GEAR_DATA.weapons || [])
      .map(
        (w) => `
      <tr>
        <td class="mono">Lv.${esc(w.level)}</td>
        <td>
          <div style="display:flex;align-items:center;gap:8px;">
            <img src="${esc(w.icon)}" alt="${esc(w.name)}" class="pixel-art" style="width:28px;height:28px;object-fit:contain;" loading="lazy" />
            <strong>${bidiText(w.name)}</strong>
          </div>
        </td>
        <td class="mono" style="color:var(--gold);font-weight:700;">${bidiText(w.reqLuk)}</td>
        <td class="mono" style="color:var(--ice);font-weight:700;">${bidiText(w.matt)}</td>
        <td>${bidiText(w.source)}</td>
        <td>${rich(w.note)}</td>
      </tr>
    `
      )
      .join("");

    const merchantsHtml = (GEAR_DATA.scrollMerchants || [])
      .map(
        (m) => `
      <div class="map-card">
        <div class="map-card-head">
          <div>
            <h4>${bidiText(m.npc)}</h4>
            <span class="kr-tag" dir="ltr">${esc(m.region)}</span>
          </div>
          <span class="map-badge badge-primary">${bidiText(m.price)}</span>
        </div>
        ${m.image ? `<div class="map-media-grid">${renderFigure(m.image, m.caption || m.npc, m.npc, m.npc)}</div>` : ""}
        <div class="map-card-body">
          <div><strong>🧭 الطريق:</strong> ${rich(m.path)}</div>
          <div style="margin-top:6px;"><strong>📜 أهم السكرولات:</strong> ${rich(m.exclusive)}</div>
        </div>
      </div>
    `
      )
      .join("");

    const dropRows = (GEAR_DATA.dropTables && GEAR_DATA.dropTables[state.gearDropTab]) || [];
    const dq = state.gearDropQuery.trim().toLowerCase();
    const filteredDrops = dropRows.filter((d) => {
      if (!dq) return true;
      return `${d.level} ${d.item} ${d.monsters} ${d.source}`.toLowerCase().includes(dq);
    });

    const dropTabsHtml = GEAR_DROP_TABS.map(
      (t) => `<button type="button" class="subtab-btn ${t.id === state.gearDropTab ? "active" : ""}" data-gear-tab="${t.id}">${esc(t.label)}</button>`
    ).join("");

    el.innerHTML = `
      <div class="panel-box">
        <h3>🪄 خطة ترقية الجير والـ All-INT vs Normal-INT (تحديث نوفمبر 2026)</h3>
        <div class="grid-2" style="gap:12px;margin-bottom:14px;">
          ${statRulesHtml}
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>خطوة</th>
                <th>الهدف</th>
                <th>الأداة المطلوبة</th>
                <th>القاعدة الذهبية</th>
              </tr>
            </thead>
            <tbody>${prioHtml}</tbody>
          </table>
        </div>
        ${renderAiPromptWidget(
          "master_gear_plan",
          "برومبت AI لاستشارة الجير والـ 100%/60% Scrolls بالتفصيل",
          `أنا بلعب MapleLand 2.0 بساحر Ice/Lightning Mage وعايز خطة تفصيلية للجير من Lv.8 لحد Lv.200: إمتى أمشي All-INT وإمتى أحط نقط في LUK؟ إزاي أجيب Zakum Helmet و Icarus Cape و Sauna Robe و Yellow Umbrella و Reverse Aeas Hand؟ واشتري إيه من Elmos و Barun و Mirgel 44F بـ 100% Scrolls وإيه أشتريه جاهز من الماركت؟ اشرحلي باللهجة المصرية بالتفصيل الممل وبأمثلة أرقام M.ATT و LUK.`
        )}
      </div>

      <div class="panel-box">
        <h3>⚔️ شجرة أسلحة الساحر الكاملة (من Wooden Wand لـ Reverse Aeas Hand)</h3>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>اللفل</th>
                <th>السلاح</th>
                <th>شرط LUK</th>
                <th>قوة M.ATT</th>
                <th>المصدر</th>
                <th>ملاحظات ومقارنة</th>
              </tr>
            </thead>
            <tbody>${weaponsHtml}</tbody>
          </table>
        </div>
      </div>

      <div class="panel-box">
        <h3>📜 أماكن تجار الـ 100% Scrolls السريين الـ 5 (بالصور — Elmos و Mirgel 44F الأهم!)</h3>
        <p style="margin:0 0 12px;color:var(--text-muted);font-size:0.88rem;">لازم تفتكر إن **Earring INT 100%** من باتش 28 أكتوبر بقى بيدّي **M.ATT +1** مباشرة — وعند **Mirgel (44F)** أرخص 1,000 ميزو + بيبيع **Secret Spell Scroll (10M)** بتاع 4th Job!</p>
        <div class="grid-2" style="gap:14px;">
          ${merchantsHtml}
        </div>
      </div>

      <div class="panel-box">
        <h3>🛡️ دليل الدروع، الحلقان، الشوز، والـ Pendants (أماكن الدروب والسوق)</h3>
        <div class="subtabs-bar" style="padding:10px 0;background:transparent;border:none;">
          ${dropTabsHtml}
        </div>
        <div class="filter-bar">
          <input type="search" id="gearDropSearchInput" placeholder="ابحث في الجدول (مثلاً: Zakum, Eisen, Gallopera, Horntail, Naricain, Holy Crossring)..." value="${esc(state.gearDropQuery)}" />
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>اللفل</th>
                <th>الأداة</th>
                <th>بتقع من فين / المصدر</th>
                <th>الأهمية والاستخدام</th>
              </tr>
            </thead>
            <tbody>
              ${filteredDrops
                .map(
                  (d) => `
                <tr>
                  <td class="mono">${esc(d.level)}</td>
                  <td><strong>${bidiText(d.item)}</strong></td>
                  <td>${bidiText(d.monsters)}</td>
                  <td>${rich(d.source)}</td>
                </tr>
              `
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  // =========================================================================
  // VIEW 4: MASTER QUEST TRACKER + CHARLIE + FAME
  // =========================================================================
  function renderQuestsView() {
    const el = document.getElementById("view-quests");
    if (!el) return;

    const qq = state.questQuery.trim().toLowerCase();
    const filtered = QUESTS.filter((q) => {
      if (state.questStageFilter !== "all" && q.stageId !== state.questStageFilter) return false;
      const done = !!state.completedQuests[q.id];
      if (state.questStatusFilter === "must" && q.priorityType !== "must") return false;
      if (state.questStatusFilter === "warn" && q.priorityType !== "warn") return false;
      if (state.questStatusFilter === "incomplete" && done) return false;
      if (state.questStatusFilter === "completed" && !done) return false;
      if (qq) {
        const hay = `${q.title} ${q.krTitle} ${q.npc} ${q.location} ${(q.materials || []).join(" ")} ${(q.rewards || []).join(" ")}`.toLowerCase();
        if (!hay.includes(qq)) return false;
      }
      return true;
    });

    const cq = state.charlieQuery.trim().toLowerCase();
    const charlieFiltered = CHARLIE_TABLE.filter((row) => {
      if (!cq) return true;
      return `${row.region} ${row.etcItem} ${row.scrollReward} ${row.normalReward}`.toLowerCase().includes(cq);
    });

    const stageOptions = STAGES.map(
      (s) => `<option value="${esc(s.id)}" ${state.questStageFilter === s.id ? "selected" : ""}>${esc(s.shortTitle)}</option>`
    ).join("");

    el.innerHTML = `
      <div class="panel-box">
        <h3>📜 سجل المهمات الشامل الـ Checklist (التحولات + GFA 60%/10% + PQs + الـ 999 في ToT)</h3>
        <div class="filter-bar">
          <input type="search" id="questSearchInput" placeholder="ابحث عن مهمة أو جائزة أو NPC (مثلاً: GFA, Alcaster, 4th, Papulatus, Fame, Evil Eye)..." value="${esc(state.questQuery)}" />
          <select id="questStageSelect">
            <option value="all" ${state.questStageFilter === "all" ? "selected" : ""}>كل المراحل (0 → 200)</option>
            ${stageOptions}
          </select>
          <select id="questStatusSelect">
            <option value="all" ${state.questStatusFilter === "all" ? "selected" : ""}>كل الحالات</option>
            <option value="must" ${state.questStatusFilter === "must" ? "selected" : ""}>الإجبارية والأساسية فقط</option>
            <option value="warn" ${state.questStatusFilter === "warn" ? "selected" : ""}>التحذيرات فقط (مثل Shammos)</option>
            <option value="incomplete" ${state.questStatusFilter === "incomplete" ? "selected" : ""}>لسه مخلصتش</option>
            <option value="completed" ${state.questStatusFilter === "completed" ? "selected" : ""}>اللي خلصتها ✅</option>
          </select>
          <button type="button" id="questResetBtn" class="btn-nav-stage" style="padding:7px 12px;font-size:0.82rem;">تصفير الصح</button>
        </div>
        <div style="font-size:0.85rem;color:var(--text-muted);margin-bottom:10px;">
          معروض الآن: <strong>${filtered.length}</strong> من أصل ${QUESTS.length} مهمة
        </div>
        ${filtered.length ? filtered.map((q) => renderQuestCard(q)).join("") : '<div class="callout callout-info">مفيش مهمات مطابقة للفلتر ده.</div>'}
      </div>

      <div class="panel-box">
        <h3>🎖️ ملخص تجميع الـ Fame المجاني (+92 أساسي + إضافات Mu Lung وتايلاند وماليزيا حتى +137!)</h3>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>المنطقة</th>
                <th>مجموع الـ Fame</th>
                <th>التفاصيل والمهمات</th>
              </tr>
            </thead>
            <tbody>
              ${FAME_SUMMARY.map(
                (f) => `
                <tr>
                  <td><strong>${esc(f.region)}</strong></td>
                  <td class="mono" style="color:var(--gold);font-weight:800;">${esc(f.total)}</td>
                  <td>${rich(f.breakdown)}</td>
                </tr>
              `
              ).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="panel-box">
        <h3>🎁 جدول استبدال السرجنت Charlie الكامل (كل 100 Etc بفرصة Scroll 10%/60% — مقالة 1130)</h3>
        <p style="margin:0 0 10px;color:var(--text-muted);font-size:0.86rem;">الصفوف المظللة بالدهبي/الأزرق هي كنوز الساحر والـ Big Money (**Earring INT 10%**, **Cape INT 60%**, **Cape LUK 10%**, **GFA 10%**)! (احتمال السكرول تقريبي ~1% — راجع السعر الأول لو بتشتري كميات).</p>
        <div class="filter-bar">
          <input type="search" id="charlieSearchInput" placeholder="ابحث عن دروب أو سكرول في جدول Charlie (مثلاً: 네펜데스, 귀지, 망토, Hector, Werewolf)..." value="${esc(state.charlieQuery)}" />
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>المنطقة</th>
                <th>100 Etc مطلوبة</th>
                <th>جائزة الـ Scroll الممكنة</th>
                <th>الجوائز العادية</th>
              </tr>
            </thead>
            <tbody>
              ${charlieFiltered
                .map(
                  (c) => `
                <tr style="${c.highlight ? "background:rgba(56,189,248,0.08);" : ""}">
                  <td>${esc(c.region)}</td>
                  <td><strong>${esc(c.etcItem)}</strong></td>
                  <td style="color:${c.highlight ? "var(--gold)" : "var(--text-main)"};font-weight:${c.highlight ? "800" : "600"};">${esc(c.scrollReward)}</td>
                  <td style="font-size:0.82rem;color:var(--text-muted);">${esc(c.normalReward)}</td>
                </tr>
              `
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  // =========================================================================
  // VIEW 5: MAGE CALCULATORS & 3RD JOB 60-QUESTION QUIZ
  // =========================================================================
  function updateExpCalcOutput() {
    const expTable = TOOLS_DATA.expTable1to200 || [];
    const curLv = Math.max(1, Math.min(199, parseInt(document.getElementById("calcCurLv")?.value || "70", 10) || 70));
    const curPct = Math.max(0, Math.min(99.99, parseFloat(document.getElementById("calcCurPct")?.value || "0") || 0));
    const targetLv = Math.max(curLv + 1, Math.min(200, parseInt(document.getElementById("calcTargetLv")?.value || "120", 10) || 120));
    const expPerHrM = Math.max(0.01, parseFloat(document.getElementById("calcExpHr")?.value || "3.5") || 3.5);

    const curNeed = expTable[curLv] || 1;
    const remCur = curNeed * (1 - curPct / 100);
    let totalRem = remCur;
    for (let lv = curLv + 1; lv < targetLv; lv++) {
      totalRem += expTable[lv] || 0;
    }

    const expHr = expPerHrM * 1_000_000;
    const hours = totalRem / expHr;
    const pctPerHrThisLv = (expHr / curNeed) * 100;

    const fiveMinNeed = expHr / 12;
    const permTip =
      curLv >= 140
        ? "معيار Lv.140–200 الدائم: Oblivion 2·4 / Beyond Memory ☆ / Deep Sea Gorge 2 (Big Bang 20 + 940+ M.ATT)."
        : curLv >= 120
        ? "معيار Lv.120–140 الدائم: Regrets 3·4 (143 Magic Acc) أو Restoring Memory ☆ أو Deep Sea Gorge 2."
        : curLv >= 85
        ? "معيار Lv.85–120 الدائم: Valley of the Antelope · Forest Crossroad · ماليزيا (Baichrola/Gallopera) · Squids."
        : curLv >= 70
        ? "معيار Lv.70–85 الدائم: Sky Nest 2 (626+ M.ATT لـ Steely) · Red-Nose 2 (650+ M.ATT لـ Chaos) · Romeo PQ."
        : curLv >= 45
        ? "معيار Lv.45–70 الدائم: Red Light Garden 2 (مكسب صافي) · Lab C-2/202 · Poisonous Mist PQ."
        : "معيار البداية الدائم: Ant Tunnel 2 / Cave ☆ (Lv.20–30) ← Magatia Lab 103 & B-1 (Lv.30–45).";

    const out = document.getElementById("expCalcResult");
    if (out) {
      out.innerHTML = `
        <div><strong>الخبرة المتبقية للمستوى الحالي (${curLv}→${curLv + 1}):</strong> <span class="mono" style="color:var(--ice);">${formatNum(remCur)} EXP</span> (معدل التقدم في اللفل ده: <strong>${pctPerHrThisLv.toFixed(1)}% / ساعة</strong>)</div>
        <div style="margin-top:4px;"><strong>إجمالي الـ EXP من Lv.${curLv} (${curPct}%) لـ Lv.${targetLv}:</strong> <span class="mono" style="color:var(--gold);">${formatNum(totalRem)} EXP</span></div>
        <div style="margin-top:4px;"><strong>الوقت المتوقع:</strong> <span class="mono" style="color:#6ee7b7;font-weight:800;">${hours.toFixed(1)} ساعة</span> (هدف كل 5 دقايق: <span class="mono">${formatNum(fiveMinNeed)} EXP</span>)</div>
        <div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border);font-size:0.84rem;">🧭 <strong>الخريطة الدائمة الأنسب ليك دلوقتي:</strong> ${permTip}</div>
      `;
    }
  }

  function updateLukCalcOutput() {
    const reqWeaponLuk = parseInt(document.getElementById("lukTargetWeapon")?.value || "98", 10) || 0;
    const helmBonus = parseInt(document.getElementById("lukHelmSelect")?.value || "15", 10) || 0;
    const pendantBonus = parseInt(document.getElementById("lukPendantSelect")?.value || "27", 10) || 0;
    const gearExtraLuk = Math.max(0, parseInt(document.getElementById("lukGearExtra")?.value || "15", 10) || 0);
    const useMw19 = document.getElementById("lukMwCheck")?.checked;

    const fixedBonus = helmBonus + pendantBonus + gearExtraLuk;
    let baseLuk = 4;
    if (reqWeaponLuk > 0) {
      // Find minimum Base LUK (>= 4) such that baseLuk + floor(baseLuk * mwBonus) + fixedBonus >= reqWeaponLuk
      for (let b = 4; b <= 300; b++) {
        const mwAdd = useMw19 ? Math.floor(b * 0.1) : 0;
        if (b + mwAdd + fixedBonus >= reqWeaponLuk) {
          baseLuk = b;
          break;
        }
      }
    }

    const totalGearPlusMw = baseLuk + (useMw19 ? Math.floor(baseLuk * 0.1) : 0) + fixedBonus;
    const extraOver4 = Math.max(0, baseLuk - 4);
    const overLukWarn =
      reqWeaponLuk === 0
        ? "إنت ماشي All-INT! LUK = 4 ومبتخسرش ولا 1 INT — قارن دايماً فرق M.ATT السلاح vs الـ INT اللي هتضحي بيه!"
        : `لو لسه في أول اللعبة ومعاكش Horntail/Naricain، احسب الـ Base LUK على اللبس اللي في إيدك دلوقتي ومتنساش تسيبلك هامش للـ Over-LUK لو هتجيب Pendants بعدين (كل 1 LUK زيادة = -1 M.ATT!).`;

    const out = document.getElementById("lukCalcResult");
    if (out) {
      out.innerHTML = `
        <div><strong>الـ Base LUK الصافي المطلوب حطّه بيدك:</strong> <span class="mono" style="color:var(--gold);font-size:1.15rem;font-weight:900;">${baseLuk} Base LUK</span> (بونص لبس + MW: ${totalGearPlusMw - baseLuk})</div>
        <div style="margin-top:4px;"><strong>تضحية الـ INT مقابل السلاح:</strong> <span class="mono" style="color:var(--ice);">-${extraOver4} INT</span> (لازم السلاح + الدروع الجديدة يزودوك أكتر من +${extraOver4} M.ATT عشان الصفقة تكسب vs Yellow Umbrella!)</div>
        <div style="margin-top:6px;font-size:0.83rem;color:var(--text-muted);">${overLukWarn}</div>
      `;
    }
  }

  function updateMagicAccCalcOutput() {
    const totInt = Math.max(4, parseInt(document.getElementById("accTotalInt")?.value || "500", 10) || 4);
    const totLuk = Math.max(4, parseInt(document.getElementById("accTotalLuk")?.value || "80", 10) || 4);
    const magicAcc = (Math.floor(totInt / 10) + Math.floor(totLuk / 10)) * 5;
    const targets = TOOLS_DATA.accuracyTargets || [];

    const rows = targets
      .map((t) => {
        const diff = magicAcc - t.reqAcc;
        const ok = diff >= 0;
        return `<div style="margin-top:4px;color:${ok ? "#6ee7b7" : "#fca5a5"};">
          ${ok ? "✅ 100% HIT" : "❌ لسه في MISS"} — <strong>${bidiText(t.map)}</strong> (مطلوب ${t.reqAcc} · عندك ${magicAcc} · الفرق: ${diff >= 0 ? "+" + diff : diff})
        </div>`;
      })
      .join("");

    const out = document.getElementById("accCalcResult");
    if (out) {
      out.innerHTML = `
        <div><strong>الـ Magic Accuracy الحالية بتاعتك:</strong> <span class="mono" style="color:var(--ice);font-size:1.15rem;font-weight:900;">${magicAcc}</span> <span style="font-size:0.8rem;color:var(--text-muted);">(= (floor(${totInt}/10) + floor(${totLuk}/10)) × 5)</span></div>
        ${rows}
      `;
    }
  }

  function updateEfficiencyCalcOutput() {
    const mins = parseInt(document.getElementById("effMinutes")?.value || "5", 10) || 5;
    const gained = Math.max(0, parseFloat(document.getElementById("effExpGained")?.value || "350000") || 0);
    const waitMins = Math.max(0, Math.min(55, parseFloat(document.getElementById("effWaitMins")?.value || "6") || 0));
    const curLv = Math.max(1, Math.min(199, parseInt(document.getElementById("effCurLv")?.value || "85", 10) || 85));

    const expTable = TOOLS_DATA.expTable1to200 || [];
    const expHrRaw = gained * (60 / mins);
    const netHr = expHrRaw * ((60 - waitMins) / 60);
    const breakevenNeeded = 1 / (1 - waitMins / 60);
    const lvPct = ((netHr / (expTable[curLv] || 1)) * 100).toFixed(1);

    const out = document.getElementById("effCalcResult");
    if (out) {
      out.innerHTML = `
        <div><strong>سرعة الخريطة بدون انتظار:</strong> <span class="mono" style="color:var(--ice);">${formatNum(expHrRaw)} EXP / ساعة</span></div>
        <div style="margin-top:4px;"><strong>الصافي الحقيقي بعد خصم انتظار ${waitMins} دقيقة:</strong> <span class="mono" style="color:var(--gold);font-weight:800;">${formatNum(netHr)} EXP / ساعة</span> (${lvPct}% من Lv.${curLv})</div>
        <div style="margin-top:4px;font-size:0.84rem;color:var(--text-muted);">قاعدة مقالة 670: عشان البارتي يكسب انتظار ${waitMins} دقيقة، لازم يديك على الأقل <strong>+${((breakevenNeeded - 1) * 100).toFixed(1)}%</strong> EXP زيادة عن السولو الجاهز!</div>
      `;
    }
  }

  function renderQuizListHtml() {
    const items = TOOLS_DATA.quiz60 || [];
    const qq = state.quizQuery.trim().toLowerCase();
    const filtered = items.filter((it) => {
      if (state.quizCategory !== "all" && it.category !== state.quizCategory) return false;
      if (!qq) return true;
      return `${it.no} ${it.category} ${it.questionKr} ${it.answerKr} ${it.noteKr} ${it.arHint}`.toLowerCase().includes(qq);
    });

    const el = document.getElementById("quizListContainer");
    if (!el) return;
    el.innerHTML = filtered.length
      ? filtered
          .map(
            (q) => `
          <div class="callout callout-info" style="margin:0 0 10px;">
            <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px;margin-bottom:4px;">
              <strong>#${esc(q.no)} — ${esc(q.questionKr)}</strong>
              <span class="q-tag q-opt">${esc(q.category)}</span>
            </div>
            <div style="color:var(--gold);font-weight:800;font-size:0.95rem;">✅ الإجابة الصحيحة: <span class="kr-tag" style="color:#070b14;background:var(--gold);font-weight:900;">${esc(q.answerKr)}</span></div>
            <div style="margin-top:4px;font-size:0.86rem;">💡 ${rich(q.arHint)} <span style="color:var(--text-dim);">(${esc(q.noteKr)})</span></div>
          </div>
        `
          )
          .join("")
      : '<div class="callout callout-warn">مفيش سؤال مطابق! جرب تكتب كلمة كورية من السؤال أو بالعربي (مثلاً: 도적, 하인즈, 13, 이슬, 멜러디).</div>';
  }

  function renderToolsView() {
    const el = document.getElementById("view-tools");
    if (!el) return;

    const categories = Array.from(new Set((TOOLS_DATA.quiz60 || []).map((q) => q.category)));
    const catOptions = categories
      .map((c) => `<option value="${esc(c)}" ${state.quizCategory === c ? "selected" : ""}>${esc(c)}</option>`)
      .join("");

    const weaponOptions = (TOOLS_DATA.weaponLukTargets || [])
      .map((w) => `<option value="${w.luk}" ${w.luk === 98 ? "selected" : ""}>${esc(w.label)} (${esc(w.matt)} M.ATT)</option>`)
      .join("");

    el.innerHTML = `
      <div class="calc-grid">
        <!-- CALC 1: EXP 1-200 & PERMANENT SPOT BENCHMARKS -->
        <div class="panel-box" style="margin:0;">
          <h3>🧮 حاسبة الـ EXP الكاملة (Lv.1 → Lv.200)</h3>
          <div class="grid-2" style="gap:10px;">
            <div class="calc-field">
              <label for="calcCurLv">لفلك الحالي (1–199)</label>
              <input id="calcCurLv" type="number" min="1" max="199" value="70" />
            </div>
            <div class="calc-field">
              <label for="calcCurPct">النسبة الحالية (%)</label>
              <input id="calcCurPct" type="number" min="0" max="99.99" step="0.1" value="0" />
            </div>
            <div class="calc-field">
              <label for="calcTargetLv">اللفل المستهدف (2–200)</label>
              <input id="calcTargetLv" type="number" min="2" max="200" value="120" />
            </div>
            <div class="calc-field">
              <label for="calcExpHr">سرعتك بالمليون/ساعة (M/hr)</label>
              <input id="calcExpHr" type="number" min="0.01" step="0.5" value="4.5" />
            </div>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px;">
            <button type="button" class="subtab-btn exp-preset" data-rate="2">Red-Nose 2 (~2M)</button>
            <button type="button" class="subtab-btn exp-preset" data-rate="4.5">Sky Nest 2 (~4.5M)</button>
            <button type="button" class="subtab-btn exp-preset" data-rate="12">Regrets 3 (~12M)</button>
            <button type="button" class="subtab-btn exp-preset" data-rate="30">Deep Sea Gorge 2 BB20 (~30M)</button>
            <button type="button" class="subtab-btn exp-preset" data-rate="45">Oblivion 4 (~45M)</button>
          </div>
          <div id="expCalcResult" class="calc-result"></div>
        </div>

        <!-- CALC 2: ALL-INT -> NORMAL-INT LUK OPTIMIZER -->
        <div class="panel-box" style="margin:0;">
          <h3>🪄 حاسبة LUK للتحول من All-INT لـ Normal-INT</h3>
          <div class="calc-field">
            <label for="lukTargetWeapon">اختار السلاح المستهدف</label>
            <select id="lukTargetWeapon">${weaponOptions}</select>
          </div>
          <div class="grid-2" style="gap:10px;">
            <div class="calc-field">
              <label for="lukHelmSelect">الخوذة</label>
              <select id="lukHelmSelect">
                <option value="0">بدون خوذة LUK (0)</option>
                <option value="3">Brown Bamboo (+3)</option>
                <option value="15" selected>Zakum Helmet (+15)</option>
                <option value="19">Targa / Scarlion Hat (~+19)</option>
                <option value="21">Chaos Zakum (+21)</option>
              </select>
            </div>
            <div class="calc-field">
              <label for="lukPendantSelect">الـ Pendants (باتش 2 Slots!)</label>
              <select id="lukPendantSelect">
                <option value="0">بدون (0)</option>
                <option value="22">Horntail Necklace (+22)</option>
                <option value="27" selected>Horntail (+22) + Naricain (+5) = +27</option>
              </select>
            </div>
            <div class="calc-field">
              <label for="lukGearExtra">إضافي اللبس + الشوز + Shield LUK</label>
              <input id="lukGearExtra" type="number" min="0" value="15" />
            </div>
            <div class="calc-field" style="justify-content:flex-end;">
              <label style="display:flex;align-items:center;gap:8px;cursor:pointer;color:var(--text-main);">
                <input id="lukMwCheck" type="checkbox" checked style="width:18px;height:18px;accent-color:var(--ice);" />
                <span>معاك Maple Warrior 19 (+10%)</span>
              </label>
            </div>
          </div>
          <div id="lukCalcResult" class="calc-result"></div>
        </div>

        <!-- CALC 3: MAGIC ACCURACY FORMULA -->
        <div class="panel-box" style="margin:0;">
          <h3>🎯 حاسبة دقة السحر (Magic Accuracy 2.0)</h3>
          <p style="margin:0 0 8px;color:var(--text-muted);font-size:0.84rem;">${rich("الصيغة: `{ floor(Total INT / 10) + floor(Total LUK / 10) } × 5` (لازم 143 عند **Regrets 3** و 172 عند **Oblivion 4**!)")}</p>
          <div class="grid-2" style="gap:10px;">
            <div class="calc-field">
              <label for="accTotalInt">إجمالي INT (Total INT باللبس والـ MW)</label>
              <input id="accTotalInt" type="number" min="4" value="250" />
            </div>
            <div class="calc-field">
              <label for="accTotalLuk">إجمالي LUK (Total LUK باللبس والـ MW)</label>
              <input id="accTotalLuk" type="number" min="4" value="80" />
            </div>
          </div>
          <div id="accCalcResult" class="calc-result"></div>
        </div>

        <!-- CALC 4: 5-MIN FIELD TEST + WAIT TIME BREAK-EVEN -->
        <div class="panel-box" style="margin:0;">
          <h3>⏱️ حاسبة اختبار الـ 5 دقائق و وقت الانتظار (مقالة 670)</h3>
          <div class="grid-2" style="gap:10px;">
            <div class="calc-field">
              <label for="effMinutes">مدة القياس</label>
              <select id="effMinutes">
                <option value="5" selected>5 دقائق (× 12)</option>
                <option value="10">10 دقائق (× 6)</option>
              </select>
            </div>
            <div class="calc-field">
              <label for="effCurLv">لفلك الحالي</label>
              <input id="effCurLv" type="number" min="1" max="199" value="85" />
            </div>
            <div class="calc-field">
              <label for="effExpGained">الـ EXP اللي خدته في الفترة</label>
              <input id="effExpGained" type="number" min="0" step="10000" value="350000" />
            </div>
            <div class="calc-field">
              <label for="effWaitMins">وقت الانتظار / تجميع البارتي (دقيقة)</label>
              <input id="effWaitMins" type="number" min="0" max="55" value="12" />
            </div>
          </div>
          <div id="effCalcResult" class="calc-result"></div>
        </div>
      </div>

      <!-- PARTY BONUS & LEECH TABLES -->
      <div class="grid-2" style="margin-top:16px;gap:16px;">
        <div class="panel-box" style="margin:0;">
          <h3>👥 جدول Party EXP Break-Even (مقالة 559)</h3>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>الأفراد</th>
                  <th>البونص</th>
                  <th>محتاجين قتل أد إيه؟</th>
                  <th>إمتى يكسب؟</th>
                </tr>
              </thead>
              <tbody>
                ${(TOOLS_DATA.partyBonuses || [])
                  .map(
                    (p) => `
                  <tr>
                    <td class="mono">${p.members}</td>
                    <td class="mono" style="color:var(--gold);">${Math.round((p.bonus - 1) * 100)}%</td>
                    <td class="mono">${esc(p.breakEven)}</td>
                    <td>${esc(p.note)}</td>
                  </tr>
                `
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </div>

        <div class="panel-box" style="margin:0;">
          <h3>💸 مقارنة الـ Leech (التدريب المدفوع) مقابل السولو للساحر</h3>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>اللفل</th>
                  <th>الخريطة</th>
                  <th>التكلفة/ساعة</th>
                  <th>الـ EXP/ساعة</th>
                </tr>
              </thead>
              <tbody>
                ${(TOOLS_DATA.leechBenchmarks || [])
                  .map(
                    (l) => `
                  <tr>
                    <td class="mono">${esc(l.level)}</td>
                    <td><strong>${bidiText(l.spot)}</strong><div style="font-size:0.78rem;color:var(--text-muted);">${bidiText(l.note)}</div></td>
                    <td>${esc(l.costHr)}</td>
                    <td style="color:var(--ice);font-weight:700;">${bidiText(l.expHr)}</td>
                  </tr>
                `
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- TOP 7 TRAPS & 60 QUESTION HOLY STONE QUIZ -->
      <div class="panel-box" style="margin-top:16px;">
        <h3>🧠 بنك الـ 60 سؤال لامتحان التحول التالت (Holy Stone in Sharp Cliff 2) — حل فوري أثناء اللعب!</h3>
        <div class="callout callout-warn">
          <strong>⚠️ أشهر 7 أفخاخ بتضيع Dark Crystal الناس في الامتحان:</strong>
          <div class="table-wrap" style="margin-top:8px;">
            <table>
              <thead>
                <tr>
                  <th>المركز</th>
                  <th>فخ السؤال</th>
                  <th>الاختيار الفخ ❌</th>
                  <th>الإجابة الصحيحة ✅</th>
                </tr>
              </thead>
              <tbody>
                ${(TOOLS_DATA.top7Traps || [])
                  .map(
                    (t) => `
                  <tr>
                    <td class="mono" style="color:var(--gold);font-weight:800;">${esc(t.rank)}</td>
                    <td>${esc(t.arKeyword)}</td>
                    <td style="color:#fca5a5;">${esc(t.arTrap)}</td>
                    <td style="color:#6ee7b7;font-weight:700;">${esc(t.arAnswer)}</td>
                  </tr>
                `
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </div>

        <div class="filter-bar">
          <input type="search" id="quizSearchInput" placeholder="اكتب أول كلمتين من السؤال الكوري أو كلمة بالعربي (مثلاً: 도둑, 13개, 파란색, 멜러디, 이슬, 560)..." value="${esc(state.quizQuery)}" />
          <select id="quizCategorySelect">
            <option value="all" ${state.quizCategory === "all" ? "selected" : ""}>كل الأقسام الـ 6 (60 سؤال)</option>
            ${catOptions}
          </select>
        </div>
        <div id="quizListContainer"></div>
      </div>
      ${renderAiPromptWidget(
        "tools_advisor",
        "برومبت AI لمساعدة الحسابات + امتحان الـ 3rd Job + فحص الجير",
        `أنا بلعب MapleLand 2.0 بساحر Ice/Lightning Mage، اشرحلي باللهجة المصرية بالتفصيل الممل: (1) إزاي أحسب إجمالي الـ LUK المطلوب لأي سلاح مع Zakum Helmet و Maple Warrior 19 و Horntail/Naricain بدون ما أضيع نقطة Base INT واحدة؟ (2) إزاي أحسب Magic Accuracy المطلوبة (143 لـ Regrets 3 و 172 لـ Oblivion 4) بالمعادلة الدقيقة؟ (3) إيه فخوخ امتحان التحول التالت Holy Stone الـ 5 أسئلة عشان مأخسرش Dark Crystal؟`
      )}
    `;

    updateExpCalcOutput();
    updateLukCalcOutput();
    updateMagicAccCalcOutput();
    updateEfficiencyCalcOutput();
    renderQuizListHtml();
  }

  // =========================================================================
  // NAVIGATION, LIGHTBOX & GLOBAL EVENTS
  // =========================================================================
  function switchView(viewName) {
    state.view = viewName;
    saveUiState();

    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === viewName);
    });
    document.querySelectorAll(".view-section").forEach((sec) => {
      sec.classList.toggle("active", sec.id === `view-${viewName}`);
    });

    if (viewName === "stages") {
      renderStageStepper();
      renderActiveStage();
    } else if (viewName === "travel") {
      renderTravelView();
    } else if (viewName === "gear") {
      renderGearView();
    } else if (viewName === "quests") {
      renderQuestsView();
    } else if (viewName === "tools") {
      renderToolsView();
    }
  }

  function jumpToLevel(raw) {
    const val = parseInt(raw, 10);
    if (!Number.isFinite(val)) return;
    const lv = Math.max(0, Math.min(200, val));
    let targetIdx = STAGES.findIndex((s) => lv >= s.minLevel && lv < s.maxLevel);
    if (targetIdx === -1) {
      targetIdx = lv >= 140 ? STAGES.length - 1 : 0;
    }
    state.stageIdx = targetIdx;
    switchView("stages");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openLightbox(src, title, caption) {
    const modal = document.getElementById("lightboxModal");
    const host = document.getElementById("lightboxVisualHost");
    const titleEl = document.getElementById("lightboxTitle");
    const capEl = document.getElementById("lightboxCaption");
    if (!modal || !host) return;
    host.innerHTML = `<img class="lightbox-plain-img" src="${esc(src)}" alt="${esc(caption || title || "")}" />`;
    if (titleEl) titleEl.textContent = title || "معاينة الصورة";
    if (capEl) capEl.textContent = caption || "";
    modal.hidden = false;
  }

  function openAnnotatedMapLightbox(canvasWrapEl) {
    const modal = document.getElementById("lightboxModal");
    const host = document.getElementById("lightboxVisualHost");
    const titleEl = document.getElementById("lightboxTitle");
    const capEl = document.getElementById("lightboxCaption");
    if (!modal || !host) return;

    const cloneWrap = canvasWrapEl.cloneNode(true);
    const zoomHint = cloneWrap.querySelector(".wm-zoom-hint");
    if (zoomHint) zoomHint.remove();

    host.innerHTML = "";
    host.appendChild(cloneWrap);

    const card = canvasWrapEl.closest(".wm-annotated-card");
    const legend = card?.querySelector(".wm-legend-grid");
    if (legend) {
      host.appendChild(legend.cloneNode(true));
    }

    if (titleEl) titleEl.textContent = canvasWrapEl.dataset.wmTitle || "خريطة العالم والطريق";
    if (capEl) capEl.textContent = canvasWrapEl.dataset.wmSub || "";
    modal.hidden = false;
  }

  function closeLightbox() {
    const modal = document.getElementById("lightboxModal");
    const host = document.getElementById("lightboxVisualHost");
    if (host) host.innerHTML = "";
    if (modal) modal.hidden = true;
  }

  function bindEvents() {
    document.querySelectorAll(".nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.view));
    });

    const jumpBtn = document.getElementById("levelJumpBtn");
    const jumpInput = document.getElementById("levelJumpInput");
    if (jumpBtn && jumpInput) {
      jumpBtn.addEventListener("click", () => jumpToLevel(jumpInput.value));
      jumpInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") jumpToLevel(jumpInput.value);
      });
    }

    document.getElementById("lightboxBackdrop")?.addEventListener("click", closeLightbox);
    document.getElementById("lightboxClose")?.addEventListener("click", closeLightbox);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeLightbox();
    });

    // Global delegated clicks
    document.body.addEventListener("click", (e) => {
      const wmCanvas = e.target.closest(".wm-canvas-wrap");
      if (wmCanvas && !wmCanvas.closest("#lightboxVisualHost")) {
        openAnnotatedMapLightbox(wmCanvas);
        return;
      }

      const miniThumb = e.target.closest(".mini-map-thumb");
      if (miniThumb) {
        const src = miniThumb.dataset.src || miniThumb.querySelector("img")?.getAttribute("src");
        if (src) openLightbox(src, miniThumb.dataset.title, miniThumb.dataset.caption);
        return;
      }

      const fig = e.target.closest(".zoomable-figure");
      if (fig) {
        openLightbox(fig.dataset.src, fig.dataset.title, fig.dataset.caption);
        return;
      }

      const roadmapBtn = e.target.closest(".roadmap-pill-btn");
      if (roadmapBtn) {
        const targetId = roadmapBtn.dataset.targetId;
        const cardEl = targetId ? document.getElementById(targetId) : null;
        if (cardEl) {
          cardEl.scrollIntoView({ behavior: "smooth", block: "start" });
          cardEl.classList.remove("step-pulse");
          void cardEl.offsetWidth;
          cardEl.classList.add("step-pulse");
        }
        return;
      }

      const aiCopyBtn = e.target.closest(".btn-ai-copy");
      if (aiCopyBtn) {
        copyAiPrompt(aiCopyBtn.dataset.aiKey, aiCopyBtn);
        return;
      }

      const openQuestsBtn = e.target.closest(".btn-open-stage-quests");
      if (openQuestsBtn) {
        state.subtab = "quests";
        saveUiState();
        renderActiveStage();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      const stepBtn = e.target.closest(".stage-step-btn");
      if (stepBtn) {
        state.stageIdx = parseInt(stepBtn.dataset.stageIdx, 10) || 0;
        saveUiState();
        renderStageStepper();
        renderActiveStage();
        return;
      }

      const subtabBtn = e.target.closest(".subtab-btn[data-subtab]");
      if (subtabBtn) {
        state.subtab = subtabBtn.dataset.subtab;
        saveUiState();
        renderActiveStage();
        return;
      }

      const gearTabBtn = e.target.closest(".subtab-btn[data-gear-tab]");
      if (gearTabBtn) {
        state.gearDropTab = gearTabBtn.dataset.gearTab;
        saveUiState();
        renderGearView();
        return;
      }

      const presetBtn = e.target.closest(".exp-preset");
      if (presetBtn) {
        const inp = document.getElementById("calcExpHr");
        if (inp) {
          inp.value = presetBtn.dataset.rate;
          updateExpCalcOutput();
        }
        return;
      }

      if (e.target.id === "prevStageBtn" && state.stageIdx > 0) {
        state.stageIdx -= 1;
        saveUiState();
        renderStageStepper();
        renderActiveStage();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      if (e.target.id === "nextStageBtn" && state.stageIdx < STAGES.length - 1) {
        state.stageIdx += 1;
        saveUiState();
        renderStageStepper();
        renderActiveStage();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      if (e.target.id === "travelClearBtn") {
        state.travelQuery = "";
        renderTravelView();
        return;
      }

      if (e.target.id === "questResetBtn") {
        state.completedQuests = {};
        saveQuestState();
        updateQuestProgressPill();
        renderQuestsView();
        return;
      }
    });

    // Global delegated change & input
    document.body.addEventListener("change", (e) => {
      if (e.target.classList.contains("quest-toggle")) {
        const qid = e.target.dataset.qid;
        if (e.target.checked) state.completedQuests[qid] = true;
        else delete state.completedQuests[qid];
        saveQuestState();
        updateQuestProgressPill();
        const card = e.target.closest(".quest-card");
        if (card) card.classList.toggle("completed", e.target.checked);
        return;
      }

      if (e.target.id === "questStageSelect") {
        state.questStageFilter = e.target.value;
        renderQuestsView();
        return;
      }
      if (e.target.id === "questStatusSelect") {
        state.questStatusFilter = e.target.value;
        renderQuestsView();
        return;
      }
      if (e.target.id === "quizCategorySelect") {
        state.quizCategory = e.target.value;
        renderQuizListHtml();
        return;
      }
      if (["lukTargetWeapon", "lukHelmSelect", "lukPendantSelect", "lukMwCheck"].includes(e.target.id)) {
        updateLukCalcOutput();
        return;
      }
      if (e.target.id === "effMinutes") {
        updateEfficiencyCalcOutput();
      }
    });

    document.body.addEventListener("input", (e) => {
      if (e.target.id === "travelSearchInput") {
        state.travelQuery = e.target.value;
        const pos = e.target.selectionStart;
        renderTravelView();
        const fresh = document.getElementById("travelSearchInput");
        if (fresh) {
          fresh.focus();
          fresh.setSelectionRange(pos, pos);
        }
        return;
      }
      if (e.target.id === "gearDropSearchInput") {
        state.gearDropQuery = e.target.value;
        const pos = e.target.selectionStart;
        renderGearView();
        const fresh = document.getElementById("gearDropSearchInput");
        if (fresh) {
          fresh.focus();
          fresh.setSelectionRange(pos, pos);
        }
        return;
      }
      if (e.target.id === "questSearchInput") {
        state.questQuery = e.target.value;
        const pos = e.target.selectionStart;
        renderQuestsView();
        const fresh = document.getElementById("questSearchInput");
        if (fresh) {
          fresh.focus();
          fresh.setSelectionRange(pos, pos);
        }
        return;
      }
      if (e.target.id === "charlieSearchInput") {
        state.charlieQuery = e.target.value;
        const pos = e.target.selectionStart;
        renderQuestsView();
        const fresh = document.getElementById("charlieSearchInput");
        if (fresh) {
          fresh.focus();
          fresh.setSelectionRange(pos, pos);
        }
        return;
      }
      if (e.target.id === "quizSearchInput") {
        state.quizQuery = e.target.value;
        renderQuizListHtml();
        return;
      }
      if (["calcCurLv", "calcCurPct", "calcTargetLv", "calcExpHr"].includes(e.target.id)) {
        updateExpCalcOutput();
        return;
      }
      if (["lukGearExtra"].includes(e.target.id)) {
        updateLukCalcOutput();
        return;
      }
      if (["accTotalInt", "accTotalLuk"].includes(e.target.id)) {
        updateMagicAccCalcOutput();
        return;
      }
      if (["effCurLv", "effExpGained", "effWaitMins"].includes(e.target.id)) {
        updateEfficiencyCalcOutput();
      }
    });
  }

  function init() {
    loadStorage();
    renderPatch20Banner();
    updateQuestProgressPill();
    bindEvents();
    switchView(state.view);
  }

  init();
})();
