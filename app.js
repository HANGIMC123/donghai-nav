/* ==========================================================================
   镇魔司 · 东海署（0717 绝密专班）红头宣纸卷宗档案站主控脚本
   特性：纯红头宣纸公文风｜无弹窗行内直阅正卷｜轻重武装与空军序列分类清册｜
         内环 16+1 实测拓扑与 Dijkstra 推演｜外环 16 处古水闸真方位角声纳图｜
         9 份机要口令残档检索台（仅留两项入门示例提示）｜全端手机触控适配
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.ZMS_DATA;
  if (!DATA) {
    console.error("ZMS_DATA 未加载，请检查 data.js 路径。");
    return;
  }

  /* ---------------- 全局状态 ---------------- */
  const state = {
    activeTab: "overview",
    activeRing: "inner",
    seriesFilter: "ALL",
    gradeFilter: "ALL",
    searchText: "",
    openDossierId: null,     // 行内展开的正卷 ID（null 为目录簿）
    personnelDiv: "ALL",
    personnelSearch: "",
    openPersonId: null,      // 行内展开的人员履历 ID（null 为花名册）
    arsenalCat: "ALL",
    driftMode: false,
    selectedCampusId: null,  // null 代表明月湖 / 第十七号坐标系
    activePath: null,
    selectedSluiceNum: "07",
    unlockedCodes: loadUnlockedVault(),
    sonarAngle: 0
  };

  function $(id) {
    return document.getElementById(id);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function pad2(n) {
    return String(n).padStart(2, "0");
  }

  function loadUnlockedVault() {
    try {
      const raw = localStorage.getItem("zms_unlocked_v1");
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (_) {
      return [];
    }
  }

  function saveUnlockedVault() {
    try {
      localStorage.setItem("zms_unlocked_v1", JSON.stringify(state.unlockedCodes));
    } catch (_) {
      /* ignore */
    }
  }

  /* ---------------- 1. 实时时钟与 06:30 校验倒计时 ---------------- */
  function updateClocks() {
    const now = new Date();
    const liveEl = $("liveClock");
    const cdEl = $("countdown0630");
    if (liveEl) {
      liveEl.textContent = `${pad2(now.getHours())}:${pad2(now.getMinutes())}:${pad2(now.getSeconds())}`;
    }
    if (cdEl) {
      const target = new Date(now);
      target.setHours(6, 30, 0, 0);
      if (target <= now) target.setDate(target.getDate() + 1);
      const diffSec = Math.max(0, Math.floor((target - now) / 1000));
      const dh = Math.floor(diffSec / 3600);
      const dm = Math.floor((diffSec % 3600) / 60);
      const ds = diffSec % 60;
      cdEl.textContent = `${pad2(dh)}:${pad2(dm)}:${pad2(ds)}`;
    }
  }

  /* ---------------- 2. 顶部卷宗导航与路由 ---------------- */
  function switchTab(tabName, updateHash = true) {
    const valid = ["overview", "timeline", "dossiers", "topology", "evidence", "arsenal", "personnel", "protocol", "terminal"];
    if (!valid.includes(tabName)) tabName = "overview";
    state.activeTab = tabName;

    document.querySelectorAll(".nav-tab").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tab === tabName);
    });
    document.querySelectorAll(".tab-panel").forEach((panel) => {
      panel.classList.toggle("active", panel.id === `tab-${tabName}`);
    });

    if (updateHash && window.location.hash !== `#${tabName}`) {
      try {
        history.replaceState(null, "", `#${tabName}`);
      } catch (_) {
        /* ignore */
      }
    }

    if (tabName === "topology") {
      drawInnerMap();
      drawOuterSonar();
      if (state.activeRing === "mirror99" && window.ZMS_MIRROR99 && window.ZMS_MIRROR99.redraw) {
        window.ZMS_MIRROR99.redraw();
      }
    }
  }

  function switchRing(ringName) {
    const validRings = ["inner", "outer", "mirror99"];
    state.activeRing = validRings.includes(ringName) ? ringName : "inner";
    document.querySelectorAll("#tab-topology .ring-tab[data-ring]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.ring === state.activeRing);
    });
    const innerEl = $("ring-inner");
    const outerEl = $("ring-outer");
    const m99El = $("ring-mirror99");
    if (innerEl) innerEl.classList.toggle("active", state.activeRing === "inner");
    if (outerEl) outerEl.classList.toggle("active", state.activeRing === "outer");
    if (m99El) m99El.classList.toggle("active", state.activeRing === "mirror99");
    if (state.activeRing === "inner") {
      drawInnerMap();
    } else if (state.activeRing === "outer") {
      drawOuterSonar();
    } else if (state.activeRing === "mirror99" && window.ZMS_MIRROR99) {
      if (window.ZMS_MIRROR99.init) window.ZMS_MIRROR99.init();
      if (window.ZMS_MIRROR99.redraw) window.ZMS_MIRROR99.redraw();
    }
  }

  function initNavigation() {
    document.querySelectorAll(".nav-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.dataset.tab === "dossiers" && state.activeTab === "dossiers" && state.openDossierId) {
          closeDossierDetail();
        }
        if (btn.dataset.tab === "personnel" && state.activeTab === "personnel" && state.openPersonId) {
          closePersonDetail();
        }
        switchTab(btn.dataset.tab);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    document.querySelectorAll("[data-goto]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.dataset.goto === "dossiers") closeDossierDetail();
        if (btn.dataset.goto === "personnel") closePersonDetail();
        if (btn.dataset.goto === "evidence" && btn.dataset.evsub && window.ZMS_EXT_API) {
          window.ZMS_EXT_API.openEvidenceSub(btn.dataset.evsub);
        } else {
          switchTab(btn.dataset.goto);
          if (btn.dataset.goto === "topology" && btn.dataset.ring) {
            switchRing(btn.dataset.ring);
          }
        }
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    document.querySelectorAll("#tab-topology .ring-tab[data-ring]").forEach((btn) => {
      btn.addEventListener("click", () => switchRing(btn.dataset.ring));
    });

    const hash = (window.location.hash || "").replace(/^#/, "");
    if (hash) switchTab(hash, false);

    window.addEventListener("hashchange", () => {
      const h = (window.location.hash || "").replace(/^#/, "");
      if (h) switchTab(h, false);
    });
  }

  /* ---------------- 3. 壹：署务总览（编制清单 + 三线对照表） ---------------- */
  function renderOverview() {
    const roster = $("orgRoster");
    if (roster) {
      roster.innerHTML = DATA.orgs
        .map(
          (o) => `
        <div class="roster-row">
          <div class="roster-name">
            <h4>${escapeHtml(o.name)}</h4>
            <span class="roster-code">${escapeHtml(o.code)}</span>
          </div>
          <div class="roster-desc">
            <p>${escapeHtml(o.desc)}</p>
            <div class="roster-meta">${escapeHtml(o.meta)}</div>
          </div>
        </div>`
        )
        .join("");
    }

    const tbody = $("coverStoryTableBody");
    if (tbody) {
      tbody.innerHTML = DATA.coverStories
        .map(
          (row) => `
        <tr>
          <td data-label="涉案时间" class="mono-num" style="white-space:nowrap;">${escapeHtml(row.date)}</td>
          <td data-label="表层公开机构与文号"><span class="doc-num-mono">${escapeHtml(row.publicDoc)}</span></td>
          <td data-label="对外公开解释口径">${escapeHtml(row.publicText)}</td>
          <td data-label="0717 绝密卷宗与真相">
            <button type="button" class="text-link-btn" style="padding-left:0;margin-bottom:4px;" data-open-dossier="${escapeHtml(row.dossierId)}">
              ${escapeHtml(row.secretRef)}（查阅正卷 →）
            </button>
            <div>${escapeHtml(row.secretText)}</div>
          </td>
        </tr>`
        )
        .join("");

      tbody.querySelectorAll("[data-open-dossier]").forEach((btn) => {
        btn.addEventListener("click", () => openDossierInline(btn.dataset.openDossier));
      });
    }
  }

  /* ---------------- 4. 贰：卷宗目录簿 ↔ 行内红头正卷直阅（无浮窗遮挡） ---------------- */
  function renderDossierList() {
    const listEl = $("dossierList");
    const countNote = $("dossierCountNote");
    const totalBadge = $("dossierTotalBadge");
    if (totalBadge) totalBadge.textContent = String(DATA.dossiers.length);
    if (!listEl) return;

    const q = state.searchText.trim().toLowerCase();
    const list = DATA.dossiers.filter((d) => {
      if (state.seriesFilter !== "ALL" && d.series !== state.seriesFilter) return false;
      if (state.gradeFilter !== "ALL" && d.grade !== state.gradeFilter) return false;
      if (!q) return true;
      const hay = [
        d.code,
        d.title,
        d.docNum,
        d.era,
        d.summary,
        d.publicCover.agency,
        d.publicCover.text,
        d.secretTruth,
        d.fingerprints.map((f) => `${f.k} ${f.v}`).join(" "),
        d.timeline.join(" ")
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });

    if (countNote) {
      countNote.textContent = `当前目录簿共收录 ${list.length} / ${DATA.dossiers.length} 宗镇魔司东海署已知异常卷宗`;
    }

    if (list.length === 0) {
      const normQ = normalizeCode(state.searchText);
      const secMatch = normQ
        ? (DATA.secrets || []).find((s) =>
            (s.aliases || []).some((al) => normalizeCode(al) === normQ)
          )
        : null;
      if (secMatch) {
        listEl.innerHTML = `
          <div style="padding:22px 20px;border:1px solid rgba(154,28,28,0.35);background:rgba(154,28,28,0.04);border-radius:4px;text-align:left;">
            <div class="mono-num" style="color:var(--crimson,#9a1c1c);font-weight:700;font-size:13px;margin-bottom:6px;">
              【命中 0717 机要口令索引 · 已入库】
            </div>
            <div style="font-size:15px;font-weight:700;color:var(--ink,#1f1c18);margin-bottom:8px;">
              ${escapeHtml(secMatch.title)}
            </div>
            <p style="margin:0 0 14px;color:var(--ink-muted,#5a5248);font-size:13.5px;line-height:1.7;">
              常规异常卷宗总目未列该条目；系统已于「玖 · 口令检索」机要库核验到对应加密回执，点击下方按钮立即显影原文并归入本地台账。
            </p>
            <button type="button" class="ink-btn primary" id="btnJumpSecretFromDossier">
              直达「玖 · 口令检索」显影原件 →
            </button>
          </div>`;
        const jumpSecBtn = $("btnJumpSecretFromDossier");
        if (jumpSecBtn) {
          jumpSecBtn.addEventListener("click", () => {
            switchTab("terminal");
            const codeInp = $("codeInput");
            if (codeInp) codeInp.value = state.searchText.trim();
            handleDecrypt();
            window.scrollTo({ top: 0, behavior: "smooth" });
          });
        }
        return;
      }
      listEl.innerHTML = `
        <div style="padding:28px 8px;color:var(--ink-muted);text-align:center;">
          未检索到匹配卷宗，请清空搜索词或重置序列与控态筛选。
        </div>`;
      return;
    }

    listEl.innerHTML = list
      .map(
        (d) => `
      <div class="dossier-entry" data-dossier-id="${escapeHtml(d.id)}" tabindex="0" role="button" aria-label="展开正卷 ${escapeHtml(d.title)}">
        <div class="de-left">
          <span class="de-code">${escapeHtml(d.code)}</span>
          <span class="seal-badge ${escapeHtml(d.gradeClass)}">${escapeHtml(d.grade)}</span>
        </div>
        <div class="de-main">
          <h4>${escapeHtml(d.title)}</h4>
          <p class="de-summary">${escapeHtml(d.summary)}</p>
          <div class="de-meta-line">
            <span class="mono-num">编年：${escapeHtml(d.era)}</span>
            ${d.fingerprints
              .slice(0, 2)
              .map((fp) => `<span>${escapeHtml(fp.k)}：<strong>${escapeHtml(fp.v)}</strong></span>`)
              .join("")}
          </div>
        </div>
        <div class="de-action">展开正卷 →</div>
      </div>`
      )
      .join("");

    listEl.querySelectorAll(".dossier-entry").forEach((row) => {
      const open = () => openDossierInline(row.dataset.dossierId);
      row.addEventListener("click", open);
      row.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  function openDossierInline(dossierId) {
    const idx = DATA.dossiers.findIndex((item) => item.id === dossierId);
    if (idx === -1) return;
    const d = DATA.dossiers[idx];
    state.openDossierId = d.id;

    if (state.activeTab !== "dossiers") {
      switchTab("dossiers");
    }

    const listView = $("dossierListView");
    const detailView = $("dossierDetailView");
    const content = $("dossierDocContent");
    const prevBtn = $("btnPrevDossier");
    const nextBtn = $("btnNextDossier");

    if (prevBtn) {
      prevBtn.disabled = idx === 0;
      prevBtn.onclick = idx > 0 ? () => openDossierInline(DATA.dossiers[idx - 1].id) : null;
    }
    if (nextBtn) {
      nextBtn.disabled = idx === DATA.dossiers.length - 1;
      nextBtn.onclick = idx < DATA.dossiers.length - 1 ? () => openDossierInline(DATA.dossiers[idx + 1].id) : null;
    }

    const ringJumpHtml = d.relatedRing
      ? `<div style="margin-top:20px;display:flex;justify-content:flex-end;">
           <button type="button" class="ink-btn primary" id="docJumpRingBtn">
             在${d.relatedRing === "inner" ? "内环 16+1 测绘坐标系" : "外环 16 处古水闸声纳网"}中查看位置 →
           </button>
         </div>`
      : "";

    content.innerHTML = `
      <div class="full-doc-header">
        <div class="fdh-agency">镇 魔 司 · 东 海 署</div>
        <div class="fdh-meta">
          <span class="mono-num">${escapeHtml(d.code)}</span>
          <span>｜</span>
          <span class="seal-badge ${escapeHtml(d.gradeClass)}">${escapeHtml(d.grade)}</span>
          <span>｜</span>
          <span class="mono-num">${escapeHtml(d.docNum)}</span>
        </div>
        <h2 class="fdh-title">${escapeHtml(d.title)}</h2>
      </div>

      <div class="spec-grid-table">
        ${d.fingerprints
          .map(
            (fp) => `
          <div class="spec-cell">
            <span>${escapeHtml(fp.k)}</span>
            <strong>${escapeHtml(fp.v)}</strong>
          </div>`
          )
          .join("")}
      </div>

      <div class="dual-columns">
        <div class="dual-col">
          <h4>表层对外公开口径（${escapeHtml(d.publicCover.agency)}）</h4>
          <p>${escapeHtml(d.publicCover.text)}</p>
        </div>
        <div class="dual-col secret">
          <h4>里层 0717 绝密实勘真相</h4>
          <p>${escapeHtml(d.secretTruth)}</p>
        </div>
      </div>

      <h4 class="doc-sub-h">关键编年与现场处置脉络</h4>
      <ul class="doc-timeline">
        ${d.timeline.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
      </ul>

      <div class="redacted-slip">
        <div class="redacted-slip-head">
          <span>${escapeHtml(d.redacted.label)}</span>
          <button type="button" class="reveal-btn" id="docRevealBtn">核验权限 · 显影涂黑批注</button>
        </div>
        <div class="redacted-text" id="docRedactedText">${escapeHtml(d.redacted.text)}</div>
      </div>
      ${ringJumpHtml}
    `;

    const revealBtn = $("docRevealBtn");
    const redText = $("docRedactedText");
    if (revealBtn && redText) {
      revealBtn.addEventListener("click", () => {
        const opened = redText.classList.toggle("revealed");
        revealBtn.textContent = opened ? "重新涂黑封存" : "核验权限 · 显影涂黑批注";
      });
    }

    const jumpBtn = $("docJumpRingBtn");
    if (jumpBtn) {
      jumpBtn.addEventListener("click", () => {
        switchTab("topology");
        switchRing(d.relatedRing);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    listView.hidden = true;
    detailView.hidden = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function closeDossierDetail() {
    state.openDossierId = null;
    const listView = $("dossierListView");
    const detailView = $("dossierDetailView");
    if (listView) listView.hidden = false;
    if (detailView) detailView.hidden = true;
  }

  function initDossierControls() {
    const searchInput = $("dossierSearch");
    const clearBtn = $("clearSearchBtn");
    const backBtn = $("btnBackToList");

    if (backBtn) {
      backBtn.addEventListener("click", () => {
        closeDossierDetail();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && state.activeTab === "dossiers" && state.openDossierId) {
        closeDossierDetail();
      }
    });

    if (searchInput) {
      searchInput.addEventListener("input", () => {
        state.searchText = searchInput.value;
        if (clearBtn) clearBtn.hidden = !state.searchText;
        renderDossierList();
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        state.searchText = "";
        if (searchInput) searchInput.value = "";
        clearBtn.hidden = true;
        renderDossierList();
      });
    }

    document.querySelectorAll("#seriesFilterGroup .f-tab").forEach((chip) => {
      chip.addEventListener("click", () => {
        state.seriesFilter = chip.dataset.series;
        document
          .querySelectorAll("#seriesFilterGroup .f-tab")
          .forEach((c) => c.classList.toggle("active", c === chip));
        renderDossierList();
      });
    });

    document.querySelectorAll("#gradeFilterGroup .f-tab").forEach((chip) => {
      chip.addEventListener("click", () => {
        state.gradeFilter = chip.dataset.grade;
        document
          .querySelectorAll("#gradeFilterGroup .f-tab")
          .forEach((c) => c.classList.toggle("active", c === chip));
        renderDossierList();
      });
    });
  }

  /* ---------------- 5. 叁：内环 16+1 测绘拓扑 + 真实 Dijkstra + 02:14 漂移 ---------------- */
  function getNodeMap() {
    const map = new Map();
    DATA.campusNodes.forEach((n) => map.set(n.id, n));
    if (state.driftMode) map.set(DATA.anomalyNode17.id, DATA.anomalyNode17);
    return map;
  }

  function runDijkstra(startId, endId, mode) {
    const adj = new Map();
    DATA.campusNodes.forEach((n) => adj.set(n.id, []));
    if (state.driftMode) adj.set(DATA.anomalyNode17.id, []);

    DATA.campusRoads.forEach((r) => {
      if (mode === "bike" && !r.bike) return;
      if (state.driftMode && r.driftBlock) return;
      adj.get(r.from).push({ to: r.to, dist: r.dist, road: r });
      adj.get(r.to).push({ to: r.from, dist: r.dist, road: r });
    });

    if (state.driftMode) {
      const ext1 = { from: "中心广场", to: "岳泳馆", dist: 135, name: "湖心木栈道（水下延伸段）", bike: false };
      const ext2 = { from: "图书馆", to: "岳泳馆", dist: 146, name: "湖心木栈道（北延伸段）", bike: false };
      adj.get("中心广场").push({ to: "岳泳馆", dist: 135, road: ext1 });
      adj.get("岳泳馆").push({ to: "中心广场", dist: 135, road: ext1 });
      adj.get("图书馆").push({ to: "岳泳馆", dist: 146, road: ext2 });
      adj.get("岳泳馆").push({ to: "图书馆", dist: 146, road: ext2 });
    }

    const targetId = state.driftMode ? "岳泳馆" : endId;

    if (state.driftMode && startId === "南大门") {
      return {
        nodes: ["南大门", "中心广场", "岳泳馆"],
        dist: 275,
        hijacked: true,
        intendedEnd: endId
      };
    }

    const dist = new Map();
    const prev = new Map();
    const visited = new Set();

    adj.forEach((_, k) => dist.set(k, Infinity));
    dist.set(startId, 0);

    while (visited.size < adj.size) {
      let u = null;
      let best = Infinity;
      dist.forEach((d, k) => {
        if (!visited.has(k) && d < best) {
          best = d;
          u = k;
        }
      });
      if (u === null || best === Infinity) break;
      visited.add(u);
      if (u === targetId) break;

      for (const e of adj.get(u) || []) {
        if (visited.has(e.to)) continue;
        const alt = best + e.dist;
        if (alt < dist.get(e.to)) {
          dist.set(e.to, alt);
          prev.set(e.to, u);
        }
      }
    }

    if (!Number.isFinite(dist.get(targetId))) return null;

    const path = [];
    let cur = targetId;
    while (cur) {
      path.unshift(cur);
      cur = prev.get(cur);
    }
    return {
      nodes: path,
      dist: dist.get(targetId),
      hijacked: state.driftMode,
      intendedEnd: endId
    };
  }

  function updateInnerInspector(nodeObj) {
    const titleEl = $("inspTitle");
    const metaEl = $("inspMeta");
    const bodyEl = $("inspBody");
    if (!titleEl || !metaEl || !bodyEl) return;

    const target = nodeObj || DATA.anomalyNode17;
    const isAnom = target.id === "岳泳馆";
    titleEl.textContent = isAnom ? "明月湖 / 第十七号坐标系【岳泳馆】" : target.id;
    metaEl.textContent = isAnom
      ? `逻辑坐标 (${target.x}, ${target.y}) · 深度 -12.0m · 特征冷核 4.1℃`
      : `逻辑坐标 (${target.x}, ${target.y}) · 开放时间：${target.hours}`;

    bodyEl.innerHTML = `
      <div class="side-note-block">
        <strong>校园常规登记信息（map.txt 备案）</strong>
        <div>${escapeHtml(target.surface)}</div>
      </div>
      <div class="side-anom-note">
        <strong style="display:block;margin-bottom:3px;color:var(--seal-red);">0717 异常监测实勘记录</strong>
        ${escapeHtml(target.anomaly)}
      </div>
      ${
        target.dossierId
          ? `<div><button type="button" class="ink-btn primary" id="inspOpenDossierBtn" style="width:100%;">展开关联红头正卷 →</button></div>`
          : ""
      }
    `;

    const btn = $("inspOpenDossierBtn");
    if (btn && target.dossierId) {
      btn.addEventListener("click", () => openDossierInline(target.dossierId));
    }

    document.querySelectorAll("#campusQuickList .qp-btn").forEach((b) => {
      const targetId = isAnom ? "岳泳馆" : target.id;
      b.classList.toggle("active", b.dataset.campusId === targetId);
    });
  }

  function applyDriftUI() {
    const crestImg = $("campusCrestImg");
    const crestTitle = $("campusCrestTitle");
    const crestSub = $("campusCrestSub");
    const toggleBtn = $("btnToggleDrift");
    const cap = $("globalRingStatus");
    const countEl = $("headerNodeCount");

    if (state.driftMode) {
      // 仅东海理工校徽翻红；镇魔司东海署署徽永久蓝态锁定！
      if (crestImg) crestImg.src = "./assets/logo_dhit_red.png";
      if (crestTitle) crestTitle.textContent = "东海理工学院 · map.txt 异常漂移（02:14 低潮期）";
      if (crestSub) crestSub.textContent = "登记节点：17（警告：检测到未登记节点【岳泳馆】）｜ 4.1℃ / -12.0m";
      if (toggleBtn) {
        toggleBtn.classList.add("on");
        toggleBtn.textContent = "02:14 低潮漂移中（点击解除）";
      }
      if (cap) cap.classList.add("alert");
      if (countEl) countEl.textContent = "17 / 16 异常";
    } else {
      if (crestImg) crestImg.src = "./assets/logo_dhit_blue.png";
      if (crestTitle) crestTitle.textContent = "东海理工学院 · map.txt 实测拓扑校验";
      if (crestSub) crestSub.textContent = "登记节点：16（正常）｜ 基准坐标 DATUM (558,456)";
      if (toggleBtn) {
        toggleBtn.classList.remove("on");
        toggleBtn.textContent = "模拟 02:14 低潮漂移期";
      }
      if (cap) cap.classList.remove("alert");
      if (countEl) countEl.textContent = "16 / 16";
    }
  }

  function calculateAndShowRoute(customResetMsg) {
    const startSel = $("routeStart");
    const endSel = $("routeEnd");
    const modeSel = $("routeMode");
    const resEl = $("routeResult");
    if (!startSel || !endSel || !modeSel || !resEl) return;

    const startId = startSel.value;
    const endId = endSel.value;
    const mode = modeSel.value;

    if (!state.driftMode && startId === endId) {
      state.activePath = null;
      resEl.classList.remove("anom");
      resEl.textContent = customResetMsg || "起点与终点相同，请选择不同建筑运行 Dijkstra 推演。";
      drawInnerMap();
      return;
    }

    const res = runDijkstra(startId, endId, mode);
    state.activePath = res;

    if (!res) {
      resEl.classList.remove("anom");
      resEl.textContent = "当前策略下无可达路径（请切换步行模式或检查封路状态）。";
    } else if (res.hijacked) {
      resEl.classList.add("anom");
      resEl.innerHTML =
        `<strong>【02:14 算法劫持告警】</strong>原定终点「${escapeHtml(res.intendedEnd)}」外围生路已遭置为【施工封路】；系统重算<strong>唯一可用最短路径</strong>（${res.dist} 米）：` +
        `<span class="mono-num">${res.nodes.map(escapeHtml).join(" → ")} (-12.0m)</span>`;
    } else {
      resEl.classList.remove("anom");
      const prefix = customResetMsg ? `${escapeHtml(customResetMsg)} ｜ ` : "";
      resEl.innerHTML =
        `${prefix}<strong>Dijkstra 最短路径</strong>（总长 <span class="mono-num">${res.dist}m</span> · ${mode === "bike" ? "骑行避开薄弱缝隙" : "步行模式"}）：` +
        `<span>${res.nodes.map(escapeHtml).join(" → ")}</span>`;
    }

    drawInnerMap();
  }

  function drawInnerMap() {
    const canvas = $("innerMapCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const W = canvas.width;
    const H = canvas.height;
    const nowT = performance.now() * 0.001;

    // 军用晒图深靛蓝底（02:14 漂移期转暗赤测绘警示底）
    ctx.fillStyle = state.driftMode ? "#160a0d" : "#0b1a2e";
    ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = state.driftMode ? "rgba(235, 80, 80, 0.09)" : "rgba(180, 215, 245, 0.08)";
    ctx.lineWidth = 1;
    for (let x = 0; x <= W; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
      ctx.stroke();
    }
    for (let y = 0; y <= H; y += 40) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }

    ctx.fillStyle = state.driftMode ? "rgba(252, 165, 165, 0.5)" : "rgba(186, 222, 250, 0.45)";
    ctx.font = "11px Consolas, monospace";
    for (let x = 80; x < W; x += 160) ctx.fillText(`X:${x}`, x + 3, 14);
    for (let y = 80; y < H; y += 160) ctx.fillText(`Y:${y}`, 6, y - 4);

    // 明月湖水域轮廓
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(432, 442);
    ctx.bezierCurveTo(440, 382, 515, 368, 578, 376);
    ctx.bezierCurveTo(648, 386, 684, 424, 672, 478);
    ctx.bezierCurveTo(660, 526, 598, 542, 528, 536);
    ctx.bezierCurveTo(458, 530, 426, 492, 432, 442);
    ctx.closePath();

    const lakeGrad = ctx.createRadialGradient(558, 456, 12, 558, 456, 140);
    if (state.driftMode) {
      lakeGrad.addColorStop(0, "rgba(178, 30, 30, 0.60)");
      lakeGrad.addColorStop(0.65, "rgba(42, 18, 28, 0.72)");
      lakeGrad.addColorStop(1, "rgba(22, 14, 24, 0.52)");
    } else {
      lakeGrad.addColorStop(0, "rgba(24, 92, 148, 0.65)");
      lakeGrad.addColorStop(0.7, "rgba(16, 56, 98, 0.62)");
      lakeGrad.addColorStop(1, "rgba(12, 36, 66, 0.48)");
    }
    ctx.fillStyle = lakeGrad;
    ctx.fill();
    ctx.strokeStyle = state.driftMode ? "rgba(248, 113, 113, 0.72)" : "rgba(147, 206, 250, 0.55)";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.setLineDash([4, 5]);
    ctx.strokeStyle = state.driftMode ? "rgba(248, 113, 113, 0.35)" : "rgba(147, 206, 250, 0.25)";
    ctx.beginPath();
    ctx.ellipse(558, 456, 76, 46, -0.08, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(558, 456, 36, 22, -0.08, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = state.driftMode ? "rgba(254, 202, 202, 0.88)" : "rgba(191, 226, 252, 0.82)";
    ctx.font = "bold 13px 'Microsoft YaHei', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(state.driftMode ? "明月湖 · 低温冷核 4.1℃" : "明月湖（DATUM 558,456）", 558, 398);
    ctx.restore();

    const nodeMap = getNodeMap();
    const activeEdges = new Set();
    if (state.activePath && state.activePath.nodes.length > 1) {
      for (let i = 0; i < state.activePath.nodes.length - 1; i++) {
        const a = state.activePath.nodes[i];
        const b = state.activePath.nodes[i + 1];
        activeEdges.add(`${a}|${b}`);
        activeEdges.add(`${b}|${a}`);
      }
    }

    // 31 条实测校园道路
    DATA.campusRoads.forEach((r) => {
      const a = nodeMap.get(r.from);
      const b = nodeMap.get(r.to);
      if (!a || !b) return;

      const isBlocked = state.driftMode && r.driftBlock;
      const isFootOnly = !r.bike;
      const isActive = activeEdges.has(`${r.from}|${r.to}`);

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);

      if (isBlocked) {
        ctx.strokeStyle = "rgba(239, 68, 68, 0.88)";
        ctx.lineWidth = 3;
        ctx.setLineDash([8, 6]);
      } else if (isActive) {
        ctx.strokeStyle = state.driftMode ? "#f87171" : "#60c5ff";
        ctx.lineWidth = 4.5;
        ctx.shadowColor = state.driftMode ? "#ef4444" : "#38bdf8";
        ctx.shadowBlur = 10;
      } else if (isFootOnly) {
        ctx.strokeStyle = "rgba(245, 194, 52, 0.78)";
        ctx.lineWidth = 2.4;
        ctx.setLineDash([6, 5]);
      } else {
        ctx.strokeStyle = "rgba(162, 198, 232, 0.36)";
        ctx.lineWidth = 2.2;
      }
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.shadowBlur = 0;

      const mx = (a.x + b.x) / 2;
      const my = (a.y + b.y) / 2;
      if (isBlocked) {
        ctx.fillStyle = "#991b1b";
        ctx.fillRect(mx - 30, my - 9, 60, 18);
        ctx.strokeStyle = "#fca5a5";
        ctx.lineWidth = 1;
        ctx.strokeRect(mx - 30, my - 9, 60, 18);
        ctx.fillStyle = "#fff";
        ctx.font = "bold 10.5px 'Microsoft YaHei', sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("施工封路", mx, my);
      } else if (isFootOnly) {
        const isBoardwalk = r.name === "湖心木栈道";
        const lx = isBoardwalk ? mx + 54 : mx;
        const ly = isBoardwalk ? my - 2 : my - 7;
        ctx.font = "10.5px 'Microsoft YaHei', sans-serif";
        const tw = ctx.measureText(r.name).width + 8;
        ctx.fillStyle = "rgba(11, 26, 46, 0.84)";
        ctx.fillRect(lx - tw / 2, ly - 8, tw, 15);
        ctx.fillStyle = "rgba(250, 204, 21, 0.95)";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(r.name, lx, ly);
      }
      ctx.restore();
    });

    // 漂移期高亮水下延伸段
    if (state.driftMode && state.activePath && state.activePath.nodes.includes("岳泳馆")) {
      const idx = state.activePath.nodes.indexOf("岳泳馆");
      if (idx > 0) {
        const prevNode = nodeMap.get(state.activePath.nodes[idx - 1]);
        if (prevNode) {
          ctx.save();
          ctx.beginPath();
          ctx.moveTo(prevNode.x, prevNode.y);
          ctx.lineTo(558, 456);
          ctx.strokeStyle = "#ef4444";
          ctx.lineWidth = 4.5;
          ctx.shadowColor = "#ef4444";
          ctx.shadowBlur = 14;
          ctx.stroke();
          ctx.restore();
        }
      }
    }

    // 16 栋建筑节点
    DATA.campusNodes.forEach((n, idx) => {
      const isSelected = state.selectedCampusId === n.id;
      const isInPath = state.activePath && state.activePath.nodes.includes(n.id);

      ctx.save();
      if (isSelected) {
        ctx.beginPath();
        ctx.arc(n.x, n.y, 18, 0, Math.PI * 2);
        ctx.strokeStyle = "#fbbf24";
        ctx.lineWidth = 2.2;
        ctx.stroke();
      }

      ctx.beginPath();
      ctx.arc(n.x, n.y, isInPath ? 10.5 : 8.5, 0, Math.PI * 2);
      ctx.fillStyle = isInPath ? (state.driftMode ? "#dc2626" : "#38bdf8") : "#1e5ca0";
      ctx.fill();
      ctx.strokeStyle = isSelected ? "#fde68a" : "#e0f2fe";
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 9.5px Consolas, monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(pad2(idx + 1), n.x, n.y + 0.5);

      ctx.font = "bold 12.5px 'Microsoft YaHei', sans-serif";
      const labelW = ctx.measureText(n.id).width + 12;
      const ly = n.y + 22;
      ctx.fillStyle = "rgba(8, 19, 34, 0.88)";
      ctx.fillRect(n.x - labelW / 2, ly - 9, labelW, 18);
      ctx.strokeStyle = isSelected ? "rgba(251, 191, 36, 0.9)" : "rgba(147, 206, 250, 0.35)";
      ctx.lineWidth = 1;
      ctx.strokeRect(n.x - labelW / 2, ly - 9, labelW, 18);
      ctx.fillStyle = isSelected ? "#fde68a" : "#eef6ff";
      ctx.fillText(n.id, n.x, ly);
      ctx.restore();
    });

    // 02:14 浮现第 17 节点【岳泳馆】
    if (state.driftMode) {
      const pulse = (Math.sin(nowT * 4) + 1) * 0.5;
      ctx.save();
      ctx.beginPath();
      ctx.arc(558, 456, 18 + pulse * 18, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(239, 68, 68, ${0.75 - pulse * 0.55})`;
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(558, 456, 11, 0, Math.PI * 2);
      ctx.fillStyle = "#dc2626";
      ctx.fill();
      ctx.strokeStyle = "#fecaca";
      ctx.lineWidth = 2.5;
      ctx.stroke();

      ctx.fillStyle = "#fff";
      ctx.font = "bold 10px Consolas, monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("17", 558, 456.5);

      ctx.fillStyle = "rgba(127, 29, 29, 0.94)";
      ctx.fillRect(558 - 72, 474, 144, 24);
      ctx.strokeStyle = "#f87171";
      ctx.lineWidth = 1.4;
      ctx.strokeRect(558 - 72, 474, 144, 24);
      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 12px 'Microsoft YaHei', sans-serif";
      ctx.fillText("【岳泳馆 · -12.0m】", 558, 486);
      ctx.restore();
    } else {
      ctx.save();
      ctx.strokeStyle = "rgba(147, 206, 250, 0.72)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(550, 456);
      ctx.lineTo(566, 456);
      ctx.moveTo(558, 448);
      ctx.lineTo(558, 464);
      ctx.stroke();
      ctx.restore();
    }

    ctx.save();
    ctx.fillStyle = "rgba(8, 19, 34, 0.84)";
    ctx.fillRect(14, H - 36, 430, 24);
    ctx.fillStyle = state.driftMode ? "#fca5a5" : "#bae6fd";
    ctx.font = "11.5px Consolas, 'Microsoft YaHei', monospace";
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(
      state.driftMode
        ? "ALERT // 02:14 DRIFT ACTIVE | NODES: 17 | LOCKED: 5 ROADS | TEMP: 4.1℃"
        : "BLUEPRINT // DATUM (558,456) | NODES: 16/16 | ROADS: 31 | STATUS: NOMINAL",
      22,
      H - 24
    );
    ctx.restore();
  }

  function initInnerRing() {
    const startSel = $("routeStart");
    const endSel = $("routeEnd");
    if (startSel && endSel) {
      const opts = DATA.campusNodes
        .map((n) => `<option value="${escapeHtml(n.id)}">${escapeHtml(n.id)}</option>`)
        .join("");
      startSel.innerHTML = opts;
      endSel.innerHTML = opts;
      startSel.value = "南大门";
      endSel.value = "图书馆";
    }

    // 手机与桌面通用的 16+1 建筑速查按钮
    const qp = $("campusQuickList");
    if (qp) {
      qp.innerHTML =
        `<button type="button" class="qp-btn anom-pick active" data-campus-id="岳泳馆">17 · 明月湖/岳泳馆</button>` +
        DATA.campusNodes
          .map(
            (n, i) =>
              `<button type="button" class="qp-btn" data-campus-id="${escapeHtml(n.id)}">${pad2(i + 1)} · ${escapeHtml(n.id)}</button>`
          )
          .join("");

      qp.querySelectorAll(".qp-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const cid = btn.dataset.campusId;
          if (cid === "岳泳馆") {
            state.selectedCampusId = null;
            updateInnerInspector(DATA.anomalyNode17);
          } else {
            const node = DATA.campusNodes.find((x) => x.id === cid);
            if (node) {
              state.selectedCampusId = node.id;
              updateInnerInspector(node);
            }
          }
          drawInnerMap();
        });
      });
    }

    const calcBtn = $("btnCalcRoute");
    if (calcBtn) calcBtn.addEventListener("click", () => calculateAndShowRoute());

    const driftBtn = $("btnToggleDrift");
    if (driftBtn) {
      driftBtn.addEventListener("click", () => {
        state.driftMode = !state.driftMode;
        applyDriftUI();
        if (state.driftMode) {
          state.selectedCampusId = null;
          updateInnerInspector(DATA.anomalyNode17);
        }
        calculateAndShowRoute();
      });
    }

    const resetBtn = $("btnReset0630");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        state.driftMode = false;
        applyDriftUI();
        calculateAndShowRoute("06:30:00 强制校验已执行，异常缓存已清除");
      });
    }

    const canvas = $("innerMapCanvas");
    if (canvas) {
      canvas.addEventListener("click", (e) => {
        const rect = canvas.getBoundingClientRect();
        const lx = ((e.clientX - rect.left) / rect.width) * canvas.width;
        const ly = ((e.clientY - rect.top) / rect.height) * canvas.height;

        if (Math.hypot(lx - 558, ly - 456) <= 30) {
          state.selectedCampusId = null;
          updateInnerInspector(DATA.anomalyNode17);
          drawInnerMap();
          return;
        }

        let bestNode = null;
        let bestDist = 28;
        DATA.campusNodes.forEach((n) => {
          const d = Math.hypot(lx - n.x, ly - n.y);
          if (d < bestDist) {
            bestDist = d;
            bestNode = n;
          }
        });

        if (bestNode) {
          state.selectedCampusId = bestNode.id;
          updateInnerInspector(bestNode);
          drawInnerMap();
        }
      });
    }

    applyDriftUI();
    updateInnerInspector(DATA.anomalyNode17);
    calculateAndShowRoute();
  }

  /* ---------------- 6. 叁：外环 16 处古水闸真方位角声纳网 ---------------- */
  function getSluiceCoords(s, cx, cy, maxR) {
    const rad = ((s.angleDeg - 90) * Math.PI) / 180;
    const r = maxR * s.radiusFrac;
    return {
      x: cx + Math.cos(rad) * r,
      y: cy + Math.sin(rad) * r
    };
  }

  function statusColor(status) {
    if (status === "warn") return "#f59e0b";
    if (status === "sealed") return "#22c55e";
    if (status === "cleared") return "#ef4444";
    return "#5cb4ec";
  }

  function selectSluice(num) {
    const s = DATA.sluices.find((item) => item.num === num) || DATA.sluices[0];
    state.selectedSluiceNum = s.num;

    const titleEl = $("sluiceTitle");
    const metaEl = $("sluiceMeta");
    const bodyEl = $("sluiceBody");

    if (titleEl) titleEl.textContent = s.name;
    if (metaEl) metaEl.textContent = `1978 古水闸序列 #${s.num} ｜ 状态：${s.statusLabel}`;
    if (bodyEl) {
      bodyEl.innerHTML = `
        <div class="side-note-block">
          <strong>地理方位与市政职能</strong>
          <div>${escapeHtml(s.location)}</div>
        </div>
        <div class="side-anom-note" style="border-left-color:${statusColor(s.status)};background:var(--paper-warm);">
          <strong style="display:block;margin-bottom:3px;color:var(--ink);">0717 声纳监测与历史处置纪要</strong>
          ${escapeHtml(s.detail)}
        </div>
        ${
          s.dossierId
            ? `<div><button type="button" class="ink-btn primary" id="sluiceOpenDossierBtn" style="width:100%;">展开关联红头正卷 →</button></div>`
            : ""
        }
      `;
      const btn = $("sluiceOpenDossierBtn");
      if (btn && s.dossierId) {
        btn.addEventListener("click", () => openDossierInline(s.dossierId));
      }
    }

    document.querySelectorAll("#sluiceQuickList .qp-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.sluice === s.num);
    });
  }

  function drawOuterSonar() {
    const canvas = $("outerSonarCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const W = canvas.width;
    const H = canvas.height;
    const cx = W / 2;
    const cy = H / 2;
    const maxR = 290;
    const nowT = performance.now() * 0.001;

    ctx.fillStyle = "#081424";
    ctx.fillRect(0, 0, W, H);

    [0.28, 0.55, 0.80, 1.0].forEach((f, i) => {
      ctx.beginPath();
      ctx.arc(cx, cy, maxR * f, 0, Math.PI * 2);
      ctx.strokeStyle = i === 3 ? "rgba(147, 206, 250, 0.36)" : "rgba(147, 206, 250, 0.14)";
      ctx.lineWidth = i === 3 ? 1.6 : 1;
      ctx.stroke();
    });

    ctx.strokeStyle = "rgba(147, 206, 250, 0.12)";
    ctx.beginPath();
    ctx.moveTo(cx - maxR - 40, cy);
    ctx.lineTo(cx + maxR + 40, cy);
    ctx.moveTo(cx, cy - maxR - 40);
    ctx.lineTo(cx, cy + maxR + 40);
    ctx.stroke();

    // 声纳旋转扫描扇面
    ctx.save();
    const sweep = state.sonarAngle;
    const grad = ctx.createRadialGradient(cx, cy, 10, cx, cy, maxR + 10);
    grad.addColorStop(0, "rgba(59, 130, 196, 0.02)");
    grad.addColorStop(1, "rgba(124, 196, 250, 0.22)");
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, maxR + 8, sweep - 0.38, sweep);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(sweep) * (maxR + 8), cy + Math.sin(sweep) * (maxR + 8));
    ctx.strokeStyle = "rgba(147, 206, 250, 0.75)";
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.restore();

    DATA.sluices.forEach((s) => {
      const pos = getSluiceCoords(s, cx, cy, maxR);
      const col = statusColor(s.status);
      const isSelected = state.selectedSluiceNum === s.num;

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(pos.x, pos.y);
      ctx.strokeStyle =
        s.status === "warn"
          ? "rgba(245, 158, 11, 0.44)"
          : s.status === "cleared"
            ? "rgba(239, 68, 68, 0.34)"
            : "rgba(147, 206, 250, 0.16)";
      ctx.lineWidth = s.status === "warn" || isSelected ? 2 : 1.1;
      if (s.status === "sealed" || s.status === "cleared") ctx.setLineDash([5, 5]);
      ctx.stroke();
      ctx.setLineDash([]);

      if (s.status === "warn") {
        const p = (nowT * 1.4 + Number(s.num) * 0.2) % 1;
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, 11 + p * 18, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(245, 158, 11, ${(1 - p) * 0.78})`;
        ctx.lineWidth = 1.8;
        ctx.stroke();
      }

      if (isSelected) {
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, 19, 0, Math.PI * 2);
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      ctx.beginPath();
      ctx.arc(pos.x, pos.y, 11, 0, Math.PI * 2);
      ctx.fillStyle = "#081424";
      ctx.fill();
      ctx.strokeStyle = col;
      ctx.lineWidth = 2.6;
      ctx.stroke();

      ctx.fillStyle = col;
      ctx.font = "bold 10.5px Consolas, monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(s.num, pos.x, pos.y + 0.5);

      const rad = ((s.angleDeg - 90) * Math.PI) / 180;
      const lx = pos.x + Math.cos(rad) * 28;
      const ly = pos.y + Math.sin(rad) * 22;
      const shortName = s.name.replace(/^\d+\s*号/, "").replace(/（.*）/, "");

      ctx.font = isSelected ? "bold 12.5px 'Microsoft YaHei', sans-serif" : "11.5px 'Microsoft YaHei', sans-serif";
      ctx.fillStyle = isSelected ? "#ffffff" : "#dcecfb";
      ctx.textAlign = Math.cos(rad) > 0.25 ? "left" : Math.cos(rad) < -0.25 ? "right" : "center";
      ctx.fillText(shortName, lx, ly);
      ctx.restore();
    });

    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, 42, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(18, 49, 86, 0.94)";
    ctx.fill();
    ctx.strokeStyle = "#7cc4fa";
    ctx.lineWidth = 2.2;
    ctx.stroke();

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 12.5px 'Microsoft YaHei', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("明月湖总阀", cx, cy - 5);
    ctx.fillStyle = "#bae6fd";
    ctx.font = "10.5px Consolas, monospace";
    ctx.fillText("(558,456)", cx, cy + 12);
    ctx.restore();

    ctx.fillStyle = "rgba(186, 226, 252, 0.65)";
    ctx.font = "bold 12px Consolas, 'Microsoft YaHei', monospace";
    ctx.textAlign = "center";
    ctx.fillText("N · 北环", cx, 24);
    ctx.fillText("S · 南郊", cx, H - 14);
    ctx.textAlign = "left";
    ctx.fillText("W · 西郊古库区", 16, cy - 10);
    ctx.textAlign = "right";
    ctx.fillText("E · 东郊 / 滨海", W - 16, cy - 10);
  }

  function initOuterRing() {
    const quickList = $("sluiceQuickList");
    if (quickList) {
      quickList.innerHTML = DATA.sluices
        .map(
          (s) => `
        <button type="button" class="qp-btn" data-sluice="${escapeHtml(s.num)}">
          <i class="s-dot ${escapeHtml(s.status)}"></i>${escapeHtml(s.name)}
        </button>`
        )
        .join("");

      quickList.querySelectorAll(".qp-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          selectSluice(btn.dataset.sluice);
          drawOuterSonar();
        });
      });
    }

    const canvas = $("outerSonarCanvas");
    if (canvas) {
      canvas.addEventListener("click", (e) => {
        const rect = canvas.getBoundingClientRect();
        const lx = ((e.clientX - rect.left) / rect.width) * canvas.width;
        const ly = ((e.clientY - rect.top) / rect.height) * canvas.height;
        const cx = canvas.width / 2;
        const cy = canvas.height / 2;
        const maxR = 290;

        let best = null;
        let bestDist = 28;
        DATA.sluices.forEach((s) => {
          const p = getSluiceCoords(s, cx, cy, maxR);
          const d = Math.hypot(lx - p.x, ly - p.y);
          if (d < bestDist) {
            bestDist = d;
            best = s;
          }
        });
        if (best) {
          selectSluice(best.num);
          drawOuterSonar();
        }
      });
    }

    selectSluice("07");
  }

  function startAnimationLoop() {
    function tick() {
      if (state.activeTab === "topology") {
        if (state.activeRing === "outer") {
          state.sonarAngle = (state.sonarAngle + 0.015) % (Math.PI * 2);
          drawOuterSonar();
        } else if (state.driftMode) {
          drawInnerMap();
        }
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* ---------------- 7. 肆：军工、空军序列与特种镇煞装备清册 ---------------- */
  function renderArsenal() {
    const container = $("arsenalDocument");
    if (!container || !DATA.arsenalChapters) return;

    const chapters =
      state.arsenalCat === "ALL"
        ? DATA.arsenalChapters
        : DATA.arsenalChapters.filter((ch) => ch.cat === state.arsenalCat);

    container.innerHTML = chapters
      .map(
        (ch) => `
      <section class="ordnance-chapter">
        <h4 class="chapter-heading">
          <span>${escapeHtml(ch.heading)}</span>
          <span class="mono-sub">共 ${ch.items.length} 项编目</span>
        </h4>
        <p class="chapter-sub">${escapeHtml(ch.sub)}</p>
        <div class="ordnance-list">
          ${ch.items
            .map(
              (item) => `
            <div class="ordnance-item">
              <div class="ord-title-col">
                <h5>${escapeHtml(item.name)}</h5>
                <div class="ord-tags">
                  <span class="ord-tag blue">${escapeHtml(item.era)}</span>
                  <span class="ord-tag">${escapeHtml(item.role)}</span>
                </div>
              </div>
              <div class="ord-detail-col">
                <div class="ord-ammo-line">配装与工艺：<span>${escapeHtml(item.ammo)}</span></div>
                <p class="ord-desc">${escapeHtml(item.desc)}</p>
                <div class="ord-foot-row">
                  <span class="ord-rating">■ 实勘定型：${escapeHtml(item.rating)}</span>
                  <span class="ord-redline">▲ 红线：${escapeHtml(item.redline)}</span>
                </div>
              </div>
            </div>`
            )
            .join("")}
        </div>
      </section>`
      )
      .join("");
  }

  function initArsenalTabs() {
    document.querySelectorAll("#arsenalCatTabs .f-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.arsenalCat = btn.dataset.acat;
        document
          .querySelectorAll("#arsenalCatTabs .f-tab")
          .forEach((b) => b.classList.toggle("active", b === btn));
        renderArsenal();
      });
    });
  }

  /* ---------------- 8. 陆：宣纸机要口令检索台（永久置末） ---------------- */
  function normalizeCode(raw) {
    return String(raw || "")
      .trim()
      .toUpperCase()
      .replace(/[\s,，()（）:：]/g, "");
  }

  function showSecretRecord(sec) {
    const out = $("terminalOutput");
    if (!out) return;
    out.innerHTML = `
      <div class="decrypted-head">
        <div class="decrypted-title">${escapeHtml(sec.title)}</div>
        <div class="decrypted-code">核验口令：${escapeHtml(sec.code)} ｜ ${escapeHtml(sec.source)}</div>
      </div>
      <pre>${escapeHtml(sec.body)}</pre>
    `;
  }

  function renderTerminalVault() {
    const total = DATA.secrets.length;
    const count = state.unlockedCodes.length;
    const prog = $("termProgressText");
    const badge = $("unlockedBadge");
    if (prog) prog.textContent = `已解封残档：${count} / ${total}`;
    if (badge) badge.textContent = `${count}/${total}`;

    const listEl = $("unlockedList");
    if (listEl) {
      if (count === 0) {
        listEl.innerHTML = `<div style="padding:12px 4px;color:var(--ink-muted);font-size:13.5px;">尚未解封任何残档。可尝试在上方输入 <code>990417</code>、<code>558456</code> 等口令核验调档。</div>`;
      } else {
        listEl.innerHTML = state.unlockedCodes
          .map((code) => DATA.secrets.find((s) => s.code === code))
          .filter(Boolean)
          .map(
            (s) => `
          <div class="vault-row" data-replay-code="${escapeHtml(s.code)}" role="button" tabindex="0">
            <strong>${escapeHtml(s.title)}</strong>
            <span>${escapeHtml(s.code)} · ${escapeHtml(s.source)}</span>
          </div>`
          )
          .join("");

        listEl.querySelectorAll(".vault-row").forEach((row) => {
          const replay = () => {
            const target = DATA.secrets.find((s) => s.code === row.dataset.replayCode);
            if (target) {
              showSecretRecord(target);
              $("terminalOutput").scrollIntoView({ behavior: "smooth", block: "nearest" });
            }
          };
          row.addEventListener("click", replay);
          row.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              replay();
            }
          });
        });
      }
    }
  }

  function handleDecrypt() {
    const inp = $("codeInput");
    const out = $("terminalOutput");
    if (!inp || !out) return;
    const raw = inp.value.trim();
    if (!raw) return;

    const norm = normalizeCode(raw);
    const match = DATA.secrets.find((s) =>
      s.aliases.some((al) => normalizeCode(al) === norm)
    );

    if (match) {
      if (!state.unlockedCodes.includes(match.code)) {
        state.unlockedCodes.push(match.code);
        saveUnlockedVault();
      }
      renderTerminalVault();
      showSecretRecord(match);
    } else {
      out.innerHTML = `
        <div class="query-denied">
          <strong>【核验未通过】</strong>0717 机要索引库未命中口令「${escapeHtml(raw)}」。<br/>
          请核对本署归档卷宗与留存影像记录中之工号（如 <code>990417</code>）、基准坐标（如 <code>558456</code>）等索引码后重试。
        </div>`;
    }
  }

  function initTerminal() {
    const btn = $("btnDecrypt");
    const inp = $("codeInput");
    const clearBtn = $("btnClearVault");

    if (btn) btn.addEventListener("click", handleDecrypt);
    if (inp) {
      inp.addEventListener("keydown", (e) => {
        if (e.key === "Enter") handleDecrypt();
      });
    }

    document.querySelectorAll(".clue-link[data-fill-code]").forEach((btnEl) => {
      btnEl.addEventListener("click", () => {
        if (inp) inp.value = btnEl.dataset.fillCode;
        handleDecrypt();
      });
    });

    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        state.unlockedCodes = [];
        saveUnlockedVault();
        renderTerminalVault();
        const out = $("terminalOutput");
        if (out) {
          out.innerHTML = `
            <div class="empty-folio-note">
              <div class="mono-num">【本地台账已清空 · 屏蔽层蓝态正常】</div>
              <p>请在上方输入检索口令（如 990417、558456 等）重新核验并调取脱密残档。</p>
            </div>`;
        }
      });
    }

    renderTerminalVault();
  }

  /* ---------------- 9. 伍：镇魔司东海署人员编制与履历花名册 ---------------- */
  function renderPersonnelList() {
    const listEl = $("personnelList");
    const countNote = $("personnelCountNote");
    const totalBadge = $("personnelTotalBadge");
    const all = DATA.personnel || [];
    if (totalBadge) totalBadge.textContent = String(all.length);
    if (!listEl) return;

    const q = state.personnelSearch.trim().toLowerCase();
    const list = all.filter((p) => {
      if (state.personnelDiv !== "ALL" && p.division !== state.personnelDiv) return false;
      if (!q) return true;
      const hay = [
        p.name,
        p.code,
        p.divisionLabel,
        p.unit,
        p.role,
        p.status,
        p.birthAndJoin,
        p.origin,
        p.coverId,
        p.summary,
        p.specialty,
        (p.career || []).join(" ")
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });

    if (countNote) {
      countNote.textContent = `当前花名册共显示 ${list.length} / ${all.length} 名东海署核心署员及涉密关联人员`;
    }

    if (list.length === 0) {
      listEl.innerHTML = `
        <div style="padding:28px 8px;color:var(--ink-muted);text-align:center;">
          未检索到匹配署员，请清空搜索词或重置序列筛选。
        </div>`;
      return;
    }

    const dossierLookup = new Map(DATA.dossiers.map((d) => [d.id, d]));

    listEl.innerHTML = list
      .map((p) => {
        const caseTags = (p.dossiers || [])
          .map((did) => dossierLookup.get(did))
          .filter(Boolean)
          .slice(0, 3)
          .map((d) => `<span class="person-case-pill mono-num">${escapeHtml(d.code.replace(/\s+/g, ""))}</span>`)
          .join("");

        return `
      <div class="dossier-entry personnel-entry" data-person-id="${escapeHtml(p.id)}" tabindex="0" role="button" aria-label="调阅履历表 ${escapeHtml(p.name)}">
        <div class="de-left">
          <span class="de-code mono-num">${escapeHtml(p.code)}</span>
          <span class="seal-badge ${escapeHtml(p.statusClass)}">${escapeHtml(p.status)}</span>
        </div>
        <div class="de-main">
          <div class="person-head-line">
            <h4 class="person-name">${escapeHtml(p.name)}</h4>
            <span class="person-role">${escapeHtml(p.role)}</span>
          </div>
          <p class="de-summary">${escapeHtml(p.summary)}</p>
          <div class="de-meta-line">
            <span>所属：<strong>${escapeHtml(p.unit)}</strong></span>
            <span>掩护身份：${escapeHtml(p.coverId)}</span>
          </div>
          ${caseTags ? `<div class="person-cases-inline"><span class="pc-lbl">经手卷宗：</span>${caseTags}</div>` : ""}
        </div>
        <div class="de-action">调阅履历表 →</div>
      </div>`;
      })
      .join("");

    listEl.querySelectorAll(".personnel-entry").forEach((row) => {
      const open = () => openPersonInline(row.dataset.personId);
      row.addEventListener("click", open);
      row.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  function openPersonInline(personId) {
    const all = DATA.personnel || [];
    const idx = all.findIndex((item) => item.id === personId);
    if (idx === -1) return;
    const p = all[idx];
    state.openPersonId = p.id;

    if (state.activeTab !== "personnel") {
      switchTab("personnel");
    }

    const listView = $("personnelListView");
    const detailView = $("personnelDetailView");
    const content = $("personnelDocContent");
    const prevBtn = $("btnPrevPerson");
    const nextBtn = $("btnNextPerson");

    if (prevBtn) {
      prevBtn.disabled = idx === 0;
      prevBtn.onclick = idx > 0 ? () => openPersonInline(all[idx - 1].id) : null;
    }
    if (nextBtn) {
      nextBtn.disabled = idx === all.length - 1;
      nextBtn.onclick = idx < all.length - 1 ? () => openPersonInline(all[idx + 1].id) : null;
    }

    const dossierLookup = new Map(DATA.dossiers.map((d) => [d.id, d]));
    const relatedDossiers = (p.dossiers || [])
      .map((did) => dossierLookup.get(did))
      .filter(Boolean);

    const relatedHtml = relatedDossiers.length
      ? `<h4 class="doc-sub-h">经手与关联绝密卷宗（点击直阅正卷）</h4>
         <div class="person-dossier-links">
           ${relatedDossiers
             .map(
               (d) => `
             <button type="button" class="person-dossier-btn" data-jump-dossier="${escapeHtml(d.id)}">
               <span class="pdb-code">${escapeHtml(d.code)}</span>
               <span class="pdb-title">${escapeHtml(d.title)}</span>
               <span class="pdb-go">展开正卷 →</span>
             </button>`
             )
             .join("")}
         </div>`
      : "";

    content.innerHTML = `
      <div class="full-doc-header">
        <div class="fdh-agency">镇 魔 司 · 东 海 署</div>
        <div class="fdh-meta">
          <span class="mono-num">保密编号：${escapeHtml(p.code)}</span>
          <span>｜</span>
          <span class="seal-badge ${escapeHtml(p.statusClass)}">${escapeHtml(p.status)}</span>
          <span>｜</span>
          <span>序列：${escapeHtml(p.divisionLabel)}</span>
        </div>
        <h2 class="fdh-title">${escapeHtml(p.name)} — ${escapeHtml(p.role)}</h2>
      </div>

      <div class="spec-grid-table">
        <div class="spec-cell">
          <span>姓名 / 内部代号</span>
          <strong>${escapeHtml(p.name)}（${escapeHtml(p.code)}）</strong>
        </div>
        <div class="spec-cell">
          <span>所属部门序列</span>
          <strong>${escapeHtml(p.unit)}</strong>
        </div>
        <div class="spec-cell">
          <span>出生与入署节点</span>
          <strong>${escapeHtml(p.birthAndJoin)}</strong>
        </div>
        <div class="spec-cell">
          <span>原籍 / 调入来源</span>
          <strong>${escapeHtml(p.origin)}</strong>
        </div>
        <div class="spec-cell">
          <span>对外掩护身份</span>
          <strong>${escapeHtml(p.coverId)}</strong>
        </div>
        <div class="spec-cell">
          <span>专长与核定方向</span>
          <strong>${escapeHtml(p.specialty)}</strong>
        </div>
      </div>

      <div class="person-bio-block">
        <h4>任职综述</h4>
        <p>${escapeHtml(p.summary)}</p>
      </div>

      <h4 class="doc-sub-h">主要履历与代表勤务经历</h4>
      <ul class="doc-timeline">
        ${(p.career || []).map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
      </ul>

      ${relatedHtml}

      ${
        p.evalNote
          ? `<div class="redacted-slip">
               <div class="redacted-slip-head">
                 <span>${escapeHtml(p.evalNote.label)}</span>
                 <button type="button" class="reveal-btn" id="personRevealBtn">核验权限 · 显影政审批注</button>
               </div>
               <div class="redacted-text" id="personRedactedText">${escapeHtml(p.evalNote.text)}</div>
             </div>`
          : ""
      }
    `;

    const revealBtn = $("personRevealBtn");
    const redText = $("personRedactedText");
    if (revealBtn && redText) {
      revealBtn.addEventListener("click", () => {
        const opened = redText.classList.toggle("revealed");
        revealBtn.textContent = opened ? "重新涂黑封存" : "核验权限 · 显影政审批注";
      });
    }

    content.querySelectorAll("[data-jump-dossier]").forEach((btn) => {
      btn.addEventListener("click", () => openDossierInline(btn.dataset.jumpDossier));
    });

    listView.hidden = true;
    detailView.hidden = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function closePersonDetail() {
    state.openPersonId = null;
    const listView = $("personnelListView");
    const detailView = $("personnelDetailView");
    if (listView) listView.hidden = false;
    if (detailView) detailView.hidden = true;
  }

  function initPersonnelControls() {
    const searchInput = $("personnelSearch");
    const clearBtn = $("clearPersonnelSearchBtn");
    const backBtn = $("btnBackToPersonnel");

    if (backBtn) {
      backBtn.addEventListener("click", () => {
        closePersonDetail();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && state.activeTab === "personnel" && state.openPersonId) {
        closePersonDetail();
      }
    });

    if (searchInput) {
      searchInput.addEventListener("input", () => {
        state.personnelSearch = searchInput.value;
        if (clearBtn) clearBtn.hidden = !state.personnelSearch;
        renderPersonnelList();
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        state.personnelSearch = "";
        if (searchInput) searchInput.value = "";
        clearBtn.hidden = true;
        renderPersonnelList();
      });
    }

    document.querySelectorAll("#personnelDivGroup .f-tab").forEach((chip) => {
      chip.addEventListener("click", () => {
        state.personnelDiv = chip.dataset.pdiv;
        document
          .querySelectorAll("#personnelDivGroup .f-tab")
          .forEach((c) => c.classList.toggle("active", c === chip));
        renderPersonnelList();
      });
    });
  }

  /* ---------------- 启动入口 ---------------- */
  window.ZMS_NAV = {
    switchTab,
    switchRing,
    openDossier: openDossierInline,
    openPerson: openPersonInline
  };

  document.addEventListener("DOMContentLoaded", () => {
    updateClocks();
    setInterval(updateClocks, 1000);
    initNavigation();
    renderOverview();
    initDossierControls();
    renderDossierList();
    initInnerRing();
    initOuterRing();
    initArsenalTabs();
    renderArsenal();
    initTerminal();
    initPersonnelControls();
    renderPersonnelList();
    startAnimationLoop();
  });
})();
