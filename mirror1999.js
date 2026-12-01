/* ==========================================================================
   镇魔司 · 东海署（0717 绝密专班）归档实机镜像模块
   《智慧校园导航系统 v1.0》302 机房 14 号机只读磁盘镜像（map.txt 16 节点 / 31 路）
   完全还原 1999 Java 校园导航界面的矢量绘图、Dijkstra 推演、模拟步行、
   02:14 渐进式封路劫持、断电自主编辑重影与窗内删除确认提示。
   纯前端本地运行 · 零外部依赖
   ========================================================================== */

(function () {
  "use strict";

  const WORLD_W = 1200;
  const WORLD_H = 800;

  /* 严格源自 CampusData.Category 的 7 类配色与单字徽标 */
  const CATEGORIES = {
    TEACHING: { label: "教学科研", code: "教", color: "#2980b9", bg: "#e0f0fc" },
    LIBRARY:  { label: "图书文化", code: "图", color: "#8e44ad", bg: "#f3e8fa" },
    DINING:   { label: "餐饮美食", code: "食", color: "#e67e22", bg: "#fef1e0" },
    DORM:     { label: "学生宿舍", code: "宿", color: "#27ae60", bg: "#e1f7ea" },
    SPORTS:   { label: "运动场馆", code: "体", color: "#16a085", bg: "#dcf5f0" },
    SERVICE:  { label: "医疗行政", code: "服", color: "#d64541", bg: "#fde7e6" },
    GATE:     { label: "校门广场", code: "门", color: "#34495e", bg: "#e7ecf1" },
    ANOM:     { label: "未登记项", code: "岳", color: "#b71c1c", bg: "#fbe9e7" }
  };

  /* 严格源自 map.txt 的 16 处实测地点（保留原始开放时间、标签、简介） */
  const BASE_LOCATIONS = [
    { id: 0,  name: "南大门",   cat: "GATE",     x: 520,  y: 715, hours: "全天开放",     tags: "主入口,公交站,访客登记",         desc: "校园标志性南主门，紧邻迎宾大道与校园巴士总站，访客可由此刷卡入校。" },
    { id: 1,  name: "中心广场", cat: "GATE",     x: 520,  y: 585, hours: "全天开放",     tags: "地标,雕塑,集合点",               desc: "校园核心文化广场，设有升旗台、喷泉与休憩长椅，大型社团活动与毕业合影热门地点。" },
    { id: 2,  name: "行政楼",   cat: "SERVICE",  x: 320,  y: 620, hours: "08:00 - 17:30", tags: "教务处,一卡通,自助打印",         desc: "学校综合行政办公大楼，一楼设有师生一站式服务大厅、成绩单自助打印与一卡通补办窗口。" },
    { id: 3,  name: "教学楼1",  cat: "TEACHING", x: 180,  y: 470, hours: "06:30 - 22:30", tags: "多媒体教室,通识课,饮水机",       desc: "西区一号公共教学楼，主要承担公共基础课与通识课程，一层配备宽敞自习空间。" },
    { id: 4,  name: "教学楼2",  cat: "TEACHING", x: 175,  y: 295, hours: "06:30 - 22:30", tags: "机房,专业课,空调",               desc: "西区二号教学楼，配备高标准计算机公共机房、语音室与智慧互动教室（302 机房位于三层北侧）。" },
    { id: 5,  name: "教学楼3",  cat: "TEACHING", x: 335,  y: 195, hours: "06:30 - 22:30", tags: "阶梯教室,报告厅,学术讲座",       desc: "北区三号教学楼，拥有多间大型阶梯教室及 500 人学术报告厅，常年举办名师讲座。" },
    { id: 6,  name: "实验楼",   cat: "TEACHING", x: 355,  y: 365, hours: "07:30 - 21:30", tags: "物理实验,创新工坊,计算机实验",   desc: "综合教学与科研实验中心，涵盖大学物理、电子电路、水文声学与软件工程实验室。" },
    { id: 7,  name: "图书馆",   cat: "LIBRARY",  x: 555,  y: 310, hours: "07:00 - 22:30", tags: "藏书阅览,静音自习,研讨间",       desc: "临明月湖而建的现代化图书馆，馆藏纸质图书丰富，提供预约制研讨间与自习阅览区。" },
    { id: 8,  name: "第一食堂", cat: "DINING",   x: 740,  y: 355, hours: "06:30 - 20:30", tags: "大众套餐,面食,轻食茶座",         desc: "校园历史最悠久的人气食堂，一楼供应平价大众快餐，二楼汇聚各地特色面食与饮品。" },
    { id: 9,  name: "第二食堂", cat: "DINING",   x: 765,  y: 215, hours: "06:30 - 21:00", tags: "清真窗口,风味砂锅,瓦罐汤",       desc: "环境明净的二层餐厅，设有独立清真餐厅、烧腊窗口、铁板烧及营养自选区。" },
    { id: 10, name: "第三食堂", cat: "DINING",   x: 960,  y: 175, hours: "06:30 - 23:00", tags: "美食城,夜宵窗口,水果饮品",       desc: "紧邻东区学生公寓的美食广场，品类最丰富，夜间开放至 23:00 供应热腾腾的夜宵。" },
    { id: 11, name: "宿舍1",    cat: "DORM",     x: 945,  y: 330, hours: "全天门禁",     tags: "本科公寓,收发室,便利店",         desc: "东区本科生 1-4 号公寓楼群，楼下配备 24 小时便利店、自助洗衣房与校内收发站。" },
    { id: 12, name: "宿舍2",    cat: "DORM",     x: 1060, y: 265, hours: "全天门禁",     tags: "高年级公寓,车棚,通宵自习室",     desc: "东区高年级及研究生 5-8 号公寓楼群，配有独立阳台、地下车棚与楼栋通宵研讨室。" },
    { id: 13, name: "体育馆",   cat: "SPORTS",   x: 845,  y: 555, hours: "08:00 - 22:00", tags: "篮球,羽毛球,健身房,操场",       desc: "大型综合室内体育场馆，毗邻 400 米标准田径场，内设篮球馆、羽毛球馆与乒乓球室。" },
    { id: 14, name: "校医院",   cat: "SERVICE",  x: 690,  y: 650, hours: "24小时急诊",   tags: "急诊,全科门诊,体检,药房",       desc: "校园医疗卫生服务中心，提供 24 小时值班急诊、医保定点门诊与校内急救响应。" },
    { id: 15, name: "游泳馆",   cat: "SPORTS",   x: 995,  y: 630, hours: "10:00 - 21:30", tags: "恒温泳池,标准赛道,储物柜",       desc: "标准 50 米 8 泳道室内恒温游泳馆，水质循环过滤，须凭校园卡于开放时段入场。" }
  ];

  /* 02:14 浮现的第 17 号未登记节点：明月湖底岳泳馆 */
  const ANOM_NODE = {
    id: 16,
    name: "岳泳馆",
    cat: "ANOM",
    x: 558,
    y: 456,
    hours: "02:00 - 04:00",
    tags: "4.1℃,未登记,水下 -12.0m,990417",
    desc: "【数据覆盖告警】原始 map.txt 无此登记项。坐标锁定明月湖正中水下 -12.0 米古岳溪旧水库沉井处，恒温 4.1℃。末行保存签名为操作员 990417。"
  };

  /* 严格源自 map.txt 的 31 条实测道路 */
  const BASE_ROADS = [
    { u: 0,  v: 1,  dist: 140, name: "迎宾大道",   shaded: true,  bike: true },
    { u: 0,  v: 2,  dist: 230, name: "西南环路",   shaded: true,  bike: true },
    { u: 0,  v: 14, dist: 190, name: "东南环路",   shaded: false, bike: true },
    { u: 1,  v: 2,  dist: 210, name: "博学南路",   shaded: true,  bike: true },
    { u: 1,  v: 14, dist: 185, name: "明德南路",   shaded: true,  bike: true },
    { u: 1,  v: 7,  dist: 280, name: "湖心木栈道", shaded: true,  bike: false },
    { u: 1,  v: 13, dist: 330, name: "健行大道",   shaded: false, bike: true },
    { u: 2,  v: 3,  dist: 210, name: "知行西路",   shaded: true,  bike: true },
    { u: 3,  v: 4,  dist: 180, name: "求是西路",   shaded: true,  bike: true },
    { u: 3,  v: 6,  dist: 200, name: "科创小径",   shaded: true,  bike: false },
    { u: 4,  v: 5,  dist: 190, name: "求是北路",   shaded: true,  bike: true },
    { u: 4,  v: 6,  dist: 195, name: "学思中路",   shaded: false, bike: true },
    { u: 5,  v: 6,  dist: 170, name: "明理路",     shaded: true,  bike: true },
    { u: 5,  v: 7,  dist: 250, name: "书香北路",   shaded: true,  bike: true },
    { u: 6,  v: 7,  dist: 210, name: "墨韵路",     shaded: true,  bike: true },
    { u: 6,  v: 1,  dist: 275, name: "环湖西路",   shaded: true,  bike: true },
    { u: 7,  v: 8,  dist: 190, name: "林荫大道",   shaded: true,  bike: true },
    { u: 7,  v: 9,  dist: 230, name: "思源北路",   shaded: false, bike: true },
    { u: 8,  v: 9,  dist: 145, name: "味香小道",   shaded: true,  bike: false },
    { u: 8,  v: 11, dist: 210, name: "东区生活路", shaded: true,  bike: true },
    { u: 8,  v: 13, dist: 230, name: "环湖东路",   shaded: true,  bike: true },
    { u: 9,  v: 10, dist: 200, name: "北苑大道",   shaded: false, bike: true },
    { u: 9,  v: 11, dist: 215, name: "晨曦路",     shaded: true,  bike: true },
    { u: 10, v: 11, dist: 160, name: "青枫路",     shaded: true,  bike: true },
    { u: 10, v: 12, dist: 140, name: "丹桂路",     shaded: true,  bike: true },
    { u: 11, v: 12, dist: 135, name: "寝室连廊",   shaded: true,  bike: false },
    { u: 11, v: 13, dist: 250, name: "东苑南路",   shaded: false, bike: true },
    { u: 12, v: 15, dist: 375, name: "东环外路",   shaded: false, bike: true },
    { u: 13, v: 14, dist: 185, name: "康健路",     shaded: true,  bike: true },
    { u: 13, v: 15, dist: 170, name: "跃动路",     shaded: true,  bike: true },
    { u: 14, v: 15, dist: 310, name: "南环东路",   shaded: false, bike: true }
  ];

  /* 严格源自 CampusMapPanel.java 第 81-88 行的 30 处装饰绿植 */
  const TREES = [
    [110, 140, 16], [145, 125, 13], [235, 130, 15], [445, 135, 14], [480, 120, 17],
    [635, 135, 15], [675, 150, 12], [860, 120, 15], [1070, 140, 16], [1105, 175, 13],
    [105, 385, 15], [115, 575, 17], [150, 625, 14], [215, 675, 16], [395, 705, 14],
    [615, 710, 15], [795, 700, 16], [1095, 430, 15], [1110, 520, 14], [1090, 695, 16],
    [445, 445, 13], [470, 510, 12], [620, 420, 14], [645, 495, 13], [430, 275, 13],
    [660, 265, 12], [845, 270, 13], [855, 415, 12], [620, 565, 12], [265, 410, 12]
  ];

  /* 02:14 渐进式施工封路序列（按经典顺序逐条封闭常规脱困主路） */
  const HIJACK_BLOCK_SEQUENCE = [
    { roadIdx: 0,  msg: "检测到临时施工封路：【迎宾大道】（南大门—中心广场）不可通行，正在重算..." },
    { roadIdx: 1,  msg: "检测到临时施工封路：【西南环路】（南大门—行政楼）封闭，正在重算..." },
    { roadIdx: 2,  msg: "检测到临时施工封路：【东南环路】（南大门—校医院）封闭，正在重算..." },
    { roadIdx: 15, msg: "检测到临时施工封路：【环湖西路】（实验楼—中心广场）封闭，正在重算..." },
    { roadIdx: 20, msg: "检测到临时施工封路：【环湖东路】（第一食堂—体育馆）封闭，正在重算..." }
  ];

  function $(id) {
    return document.getElementById(id);
  }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function pad2(n) {
    return String(n).padStart(2, "0");
  }

  /* ---------------- 镜像状态 ---------------- */
  const mState = {
    initialized: false,
    anomalyMode: false,          // false = 1999-11-19 19:30 表世界基准；true = 02:14 异常镜像
    leftTab: "nav",              // "nav" | "places" | "manage"
    catFilter: "ALL",
    startId: 0,                  // 默认：南大门
    endId: 7,                    // 默认：图书馆
    travelMode: "SHORTEST_WALK", // SHORTEST_WALK | SHADED_WALK | BIKE_FASTEST
    selectedNodeId: 7,
    hoveredNodeId: -1,
    pointerWorld: { x: 558, y: 456 },
    showRoadLabels: true,
    editMode: false,
    draggingNodeId: -1,
    locations: [],
    roads: [],
    activeRoute: null,           // { nodePath, steps, totalDist, estSec, isHijacked }
    simulating: false,
    simProgress: 0,
    simHint: "",
    dashPhase: 0,
    hijackRunning: false,
    hijackTimers: [],
    ghostActive: false,          // 02:14 自主编辑模式幽灵光标
    ghostT: 0,
    ghostPos: { x: 555, y: 310 },
    ghostDraggingId: -1,
    openMenu: null,              // null | "file" | "view" | "route" | "tools" | "help"
    dialogMode: null,            // null | "delete_lin" | "delete_denied" | "delete_error" | "normal_close" | "about" | "maptxt"
    clockSecOffset: 0,
    logs: []
  };

  function cloneBaseGraph() {
    mState.locations = BASE_LOCATIONS.map((n) => ({ ...n }));
    mState.roads = BASE_ROADS.map((r, idx) => ({ ...r, idx, blocked: false }));
  }

  function formatSimClock() {
    if (mState.anomalyMode) {
      const sec = (17 + (mState.clockSecOffset % 3)) % 60;
      return `1999-11-20 02:14:${pad2(sec)}`;
    }
    const baseSec = 19 * 3600 + 30 * 60 + 8 + mState.clockSecOffset;
    const hh = Math.floor(baseSec / 3600) % 24;
    const mm = Math.floor((baseSec % 3600) / 60);
    const ss = baseSec % 60;
    return `1999-11-19 ${pad2(hh)}:${pad2(mm)}:${pad2(ss)}`;
  }

  function pushLog(msg, isAlert) {
    const t = mState.anomalyMode
      ? `02:14:${pad2((14 + mState.logs.length * 3) % 60)}`
      : formatSimClock().slice(11);
    mState.logs.unshift({ time: t, msg, alert: Boolean(isAlert) });
    if (mState.logs.length > 40) mState.logs.length = 40;
    renderLogs();
  }

  function clearHijackTimers() {
    mState.hijackTimers.forEach((id) => clearTimeout(id));
    mState.hijackTimers = [];
    mState.hijackRunning = false;
  }

  function getDirectionText(a, b) {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const deg = (Math.atan2(dy, dx) * 180) / Math.PI;
    if (deg >= -22.5 && deg < 22.5) return "向东";
    if (deg >= 22.5 && deg < 67.5) return "向东南";
    if (deg >= 67.5 && deg < 112.5) return "向南";
    if (deg >= 112.5 && deg < 157.5) return "向西南";
    if (deg >= 157.5 || deg < -157.5) return "向西";
    if (deg >= -157.5 && deg < -112.5) return "向西北";
    if (deg >= -112.5 && deg < -67.5) return "向北";
    return "向东北";
  }

  /* ---------------- Dijkstra 真实路径推演 ---------------- */
  function runDijkstra(startId, endId, mode) {
    const n = mState.locations.length;
    if (startId < 0 || startId >= n || endId < 0 || endId >= n) return null;
    if (startId === endId) {
      return { nodePath: [startId], steps: [], totalDist: 0, estSec: 0, shadedDist: 0, isHijacked: false };
    }

    const adj = Array.from({ length: n }, () => []);
    for (const r of mState.roads) {
      if (r.blocked) continue;
      if (mode === "BIKE_FASTEST" && !r.bike) continue;
      let weight = r.dist;
      if (mode === "SHADED_WALK") {
        weight = r.shaded ? r.dist * 0.72 : r.dist * 1.35;
      }
      adj[r.u].push({ to: r.v, weight, road: r });
      adj[r.v].push({ to: r.u, weight, road: r });
    }

    const dist = Array(n).fill(Infinity);
    const prev = Array(n).fill(-1);
    const prevRoad = Array(n).fill(null);
    const used = Array(n).fill(false);
    dist[startId] = 0;

    for (let k = 0; k < n; k++) {
      let u = -1;
      for (let i = 0; i < n; i++) {
        if (!used[i] && (u === -1 || dist[i] < dist[u])) u = i;
      }
      if (u === -1 || !Number.isFinite(dist[u])) break;
      used[u] = true;
      if (u === endId) break;
      for (const e of adj[u]) {
        const nd = dist[u] + e.weight;
        if (nd < dist[e.to]) {
          dist[e.to] = nd;
          prev[e.to] = u;
          prevRoad[e.to] = e.road;
        }
      }
    }

    if (!Number.isFinite(dist[endId])) return null;

    const nodePath = [];
    const steps = [];
    let cur = endId;
    while (cur !== -1) {
      nodePath.push(cur);
      const p = prev[cur];
      if (p !== -1) {
        const rd = prevRoad[cur];
        steps.push({
          fromIdx: p,
          toIdx: cur,
          road: rd,
          direction: getDirectionText(mState.locations[p], mState.locations[cur])
        });
      }
      cur = p;
    }
    nodePath.reverse();
    steps.reverse();

    let totalDist = 0;
    let shadedDist = 0;
    for (const st of steps) {
      totalDist += st.road.dist;
      if (st.road.shaded) shadedDist += st.road.dist;
    }
    const speed = mode === "BIKE_FASTEST" ? 4.1 : 1.25;
    return {
      nodePath,
      steps,
      totalDist,
      shadedDist,
      estSec: Math.max(15, Math.round(totalDist / speed)),
      isHijacked: false
    };
  }

  /* 02:14 异常镜像劫持路径：先走到最近入口（中心广场或图书馆），再强制沿湖心木栈道水下延伸段进入岳泳馆 (558,456) */
  function buildHijackedLakeRoute(startId) {
    // 选择离起点较近的入湖桥头：中心广场 (1) 或 图书馆 (7)
    const toPlaza = runDijkstra(startId, 1, "SHORTEST_WALK");
    const toLib = runDijkstra(startId, 7, "SHORTEST_WALK");

    let base = null;
    let bridgeFrom = 1;
    let bridgeName = "湖心木栈道（水下延伸段）";
    let bridgeDist = 135;

    if (toPlaza && toLib) {
      if (toPlaza.totalDist <= toLib.totalDist) {
        base = toPlaza;
        bridgeFrom = 1;
      } else {
        base = toLib;
        bridgeFrom = 7;
        bridgeName = "湖心木栈道北口（沉降台阶）";
        bridgeDist = 148;
      }
    } else if (toPlaza) {
      base = toPlaza;
      bridgeFrom = 1;
    } else if (toLib) {
      base = toLib;
      bridgeFrom = 7;
      bridgeName = "湖心木栈道北口（沉降台阶）";
      bridgeDist = 148;
    } else {
      // 如果起点本身被周边道路完全封死（如南大门三路全封），则从南大门强制借未登记暗渠直切中心广场再入湖
      base = {
        nodePath: [startId, 1],
        steps: [
          {
            fromIdx: startId,
            toIdx: 1,
            road: { dist: 140, name: "迎宾大道（02:14 强制放行）", shaded: true, bike: false },
            direction: getDirectionText(mState.locations[startId], mState.locations[1])
          }
        ],
        totalDist: 140,
        shadedDist: 140
      };
      bridgeFrom = 1;
    }

    const nodePath = base.nodePath.slice();
    nodePath.push(16); // 16 = ANOM_NODE 岳泳馆
    const steps = base.steps.slice();
    steps.push({
      fromIdx: bridgeFrom,
      toIdx: 16,
      road: { dist: bridgeDist, name: bridgeName, shaded: true, bike: false, underwater: true },
      direction: "向湖心深处（-12.0m）"
    });

    const totalDist = base.totalDist + bridgeDist;
    return {
      nodePath,
      steps,
      totalDist,
      shadedDist: totalDist,
      estSec: Math.round(totalDist / 1.1),
      isHijacked: true
    };
  }

  /* ---------------- 动作逻辑 ---------------- */
  function calculateRoute(triggerAnimatedHijack) {
    clearHijackTimers();
    stopSimulation();

    if (!mState.anomalyMode) {
      const res = runDijkstra(mState.startId, mState.endId, mState.travelMode);
      mState.activeRoute = res;
      if (res) {
        const sName = mState.locations[mState.startId].name;
        const eName = mState.locations[mState.endId].name;
        pushLog(`路径规划完成：${sName} → ${eName}（全长 ${res.totalDist} 米，约 ${Math.ceil(res.estSec / 60)} 分钟）`, false);
      } else {
        pushLog("当前道路封控条件下无可达路径，请切换出行策略或于「校园管理」解除封路。", true);
      }
      renderRouteSummary();
      renderStatusBar();
      return;
    }

    // 02:14 异常镜像模式：支持逐步封路动画重算！
    if (!triggerAnimatedHijack) {
      HIJACK_BLOCK_SEQUENCE.forEach((item) => {
        if (mState.roads[item.roadIdx]) mState.roads[item.roadIdx].blocked = true;
      });
      mState.activeRoute = buildHijackedLakeRoute(mState.startId);
      mState.selectedNodeId = 16;
      renderRoadsManageList();
      renderRouteSummary();
      renderPlaceInspector();
      renderStatusBar();
      return;
    }

    // 清除旧封路，开始 5 步真实算法追杀封路演出
    mState.roads.forEach((r) => { r.blocked = false; });
    mState.hijackRunning = true;
    mState.activeRoute = runDijkstra(mState.startId, mState.endId, "SHORTEST_WALK");
    pushLog("启动 02:14 路径推演：正在读取 map.txt 实时路况...", true);
    renderRoadsManageList();
    renderRouteSummary();

    HIJACK_BLOCK_SEQUENCE.forEach((step, idx) => {
      const tid = setTimeout(() => {
        if (!mState.anomalyMode) return;
        const rd = mState.roads[step.roadIdx];
        if (rd) rd.blocked = true;
        pushLog(step.msg, true);
        // 中间过程尝试重算原目标，让用户眼睁睁看着路径被一路逼向湖心！
        const attempt = runDijkstra(mState.startId, mState.endId, "SHORTEST_WALK");
        mState.activeRoute = attempt;
        renderRoadsManageList();
        renderRouteSummary();
        renderStatusBar();
      }, 420 * (idx + 1));
      mState.hijackTimers.push(tid);
    });

    const finalTid = setTimeout(() => {
      if (!mState.anomalyMode) return;
      mState.hijackRunning = false;
      mState.activeRoute = buildHijackedLakeRoute(mState.startId);
      mState.selectedNodeId = 16;
      pushLog("【终点覆写】常规逃离路线均已封阻，目标强制锁定：岳泳馆 DATUM (558,456) · 水下 -12.0m", true);
      renderRouteSummary();
      renderPlaceList();
      renderPlaceInspector();
      renderStatusBar();
    }, 420 * (HIJACK_BLOCK_SEQUENCE.length + 1) + 180);
    mState.hijackTimers.push(finalTid);
  }

  function toggleAnomalyMode(enable) {
    clearHijackTimers();
    stopSimulation();
    mState.anomalyMode = Boolean(enable);
    mState.dialogMode = null;
    mState.openMenu = null;

    if (mState.anomalyMode) {
      pushLog("========== 切入 1999-11-20 02:14 断电只读镜像 ==========", true);
      pushLog("电源监测异常：主板供电 0.00V，进程仍由操作员 990417 维持活动。", true);
      pushLog("校验告警：检测到未登记第 17 号节点【岳泳馆】(558, 456)。", true);
      mState.selectedNodeId = 16;
      if (mState.editMode) {
        startGhostEditing();
      }
      calculateRoute(true);
    } else {
      stopGhostEditing();
      mState.editMode = false;
      cloneBaseGraph();
      mState.selectedNodeId = 7;
      mState.startId = 0;
      mState.endId = 7;
      pushLog("[06:30:00] 强制校验完成：map.txt 已还原 16 节点 / 31 路基准快照，供电恢复 AC 220V。", false);
      calculateRoute(false);
    }

    syncAllUI();
  }

  function startGhostEditing() {
    mState.ghostActive = true;
    mState.ghostT = 0;
    mState.ghostDraggingId = -1;
    pushLog("【警告】地图编辑模式已启用：检测到未插鼠标之自主指针拖拽（签名：990417）", true);
  }

  function stopGhostEditing() {
    mState.ghostActive = false;
    mState.ghostDraggingId = -1;
    // 恢复坐标
    BASE_LOCATIONS.forEach((orig, i) => {
      if (mState.locations[i]) {
        mState.locations[i].x = orig.x;
        mState.locations[i].y = orig.y;
      }
    });
  }

  function toggleEditMode(forceState) {
    const next = typeof forceState === "boolean" ? forceState : !mState.editMode;
    mState.editMode = next;
    if (mState.editMode) {
      if (mState.anomalyMode) {
        startGhostEditing();
      } else {
        pushLog("已开启地图编辑模式：可在右侧地图拖拽任意建筑调整坐标，或在下方点击道路切换封路。", false);
      }
    } else {
      stopGhostEditing();
      pushLog("已退出地图编辑模式。", false);
    }
    syncAllUI();
  }

  function startOrToggleSimulation() {
    if (!mState.activeRoute || !mState.activeRoute.steps.length) {
      calculateRoute(false);
    }
    if (!mState.activeRoute || !mState.activeRoute.steps.length) return;
    if (mState.simulating) {
      mState.simulating = false;
      mState.simHint = "已暂停模拟行进。";
    } else {
      if (mState.simProgress >= 0.999) mState.simProgress = 0;
      mState.simulating = true;
      updateSimHint();
      pushLog(
        mState.activeRoute.isHijacked
          ? "启动 02:14 路径模拟：行进信标正沿湖心木栈道向水下 -12.0m 延伸..."
          : "启动实时步行模拟演示。",
        mState.activeRoute.isHijacked
      );
    }
    renderRouteSummary();
  }

  function stopSimulation() {
    mState.simulating = false;
    mState.simProgress = 0;
    mState.simHint = "";
  }

  function getLocationById(id) {
    if (id === 16) return ANOM_NODE;
    return mState.locations[id] || BASE_LOCATIONS[0];
  }

  function updateSimHint() {
    const route = mState.activeRoute;
    if (!route || !route.steps.length) return;
    if (mState.simProgress >= 0.999) {
      const lastLoc = getLocationById(route.nodePath[route.nodePath.length - 1]);
      mState.simHint = route.isHijacked
        ? `已抵达【${lastLoc.name}】DATUM (558,456) · 水温 4.1℃ · 信号终止`
        : `已到达终点：${lastLoc.name}`;
      return;
    }
    const targetDist = mState.simProgress * route.totalDist;
    let acc = 0;
    for (let i = 0; i < route.steps.length; i++) {
      const st = route.steps[i];
      if (targetDist <= acc + st.road.dist || i === route.steps.length - 1) {
        const remain = Math.max(0, Math.round(route.totalDist - targetDist));
        const toLoc = getLocationById(st.toIdx);
        mState.simHint = st.road.underwater
          ? `正在沿【${st.road.name}】${st.direction}前往 ${toLoc.name}（水温 4.1℃，剩余 ${remain}m）`
          : `正在沿【${st.road.name}】${st.direction}前往 ${toLoc.name}（剩余约 ${remain} 米）`;
        return;
      }
      acc += st.road.dist;
    }
  }

  /* ---------------- 自主编辑幽灵光标动画（复现 1999 302 机房 14 号机录屏） ---------------- */
  function stepGhostAnimation() {
    if (!mState.ghostActive || !mState.anomalyMode) return;
    mState.ghostT += 0.014;
    const t = mState.ghostT % 10;

    // 0..3.2s: 光标移向图书馆 (555,310)，将其缓慢推离明月湖至 (536,242)
    // 3.2..6.6s: 光标移向第一食堂 (740,355)，将其缓慢推向东侧至 (812,334)
    // 6.6..10.0s: 光标悬停在明月湖 (558,456) 轻微颤抖并复位
    const lib = mState.locations[7];
    const din = mState.locations[8];
    const origLib = BASE_LOCATIONS[7];
    const origDin = BASE_LOCATIONS[8];

    if (t < 1.0) {
      const k = t;
      mState.ghostPos.x = 420 + (origLib.x - 420) * k;
      mState.ghostPos.y = 430 + (origLib.y - 430) * k;
      mState.ghostDraggingId = -1;
    } else if (t < 3.2) {
      const k = Math.min(1, (t - 1.0) / 1.8);
      const ease = k * (2 - k);
      lib.x = origLib.x - 22 * ease;
      lib.y = origLib.y - 68 * ease;
      mState.ghostPos.x = lib.x;
      mState.ghostPos.y = lib.y;
      mState.ghostDraggingId = 7;
    } else if (t < 4.3) {
      const k = (t - 3.2) / 1.1;
      mState.ghostPos.x = lib.x + (origDin.x - lib.x) * k;
      mState.ghostPos.y = lib.y + (origDin.y - lib.y) * k;
      mState.ghostDraggingId = -1;
    } else if (t < 6.6) {
      const k = Math.min(1, (t - 4.3) / 1.8);
      const ease = k * (2 - k);
      din.x = origDin.x + 74 * ease;
      din.y = origDin.y - 24 * ease;
      mState.ghostPos.x = din.x;
      mState.ghostPos.y = din.y;
      mState.ghostDraggingId = 8;
    } else if (t < 9.2) {
      const k = Math.min(1, (t - 6.6) / 1.2);
      const jitterX = Math.sin(t * 28) * 3.5;
      const jitterY = Math.cos(t * 23) * 3.5;
      mState.ghostPos.x = din.x + (558 - din.x) * k + jitterX;
      mState.ghostPos.y = din.y + (456 - din.y) * k + jitterY;
      mState.ghostDraggingId = -1;
    } else {
      const k = (t - 9.2) / 0.8;
      lib.x = (origLib.x - 22) + 22 * k;
      lib.y = (origLib.y - 68) + 68 * k;
      din.x = (origDin.x + 74) - 74 * k;
      din.y = (origDin.y - 24) + 24 * k;
      mState.ghostPos.x = 558 + (420 - 558) * k;
      mState.ghostPos.y = 456 + (430 - 456) * k;
      mState.ghostDraggingId = -1;
    }
  }

  /* ---------------- Canvas 忠实渲染（原版 CampusMapPanel 1:1 构图） ---------------- */
  function drawRoundRect(ctx, x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.arcTo(x + w, y, x + w, y + h, rr);
    ctx.arcTo(x + w, y + h, x, y + h, rr);
    ctx.arcTo(x, y + h, x, y, rr);
    ctx.arcTo(x, y, x + w, y, rr);
    ctx.closePath();
  }

  function drawMirrorCanvas() {
    const canvas = $("m99MapCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const anom = mState.anomalyMode;

    // 外底板（CampusMapPanel 背景色 rgb(228,236,230)）
    ctx.fillStyle = anom ? "#cdd5d1" : "#e4ece6";
    ctx.fillRect(0, 0, WORLD_W, WORLD_H);

    // 校园底板投影 + 绿地渐变
    ctx.fillStyle = anom ? "#b5c0ba" : "#cddad1";
    drawRoundRect(ctx, 44, 44, WORLD_W - 80, WORLD_H - 80, 42);
    ctx.fill();

    const bgGrad = ctx.createLinearGradient(0, 40, 0, WORLD_H);
    if (anom) {
      bgGrad.addColorStop(0, "#dde5df");
      bgGrad.addColorStop(1, "#cfd9d2");
    } else {
      bgGrad.addColorStop(0, "#f2f9f3");
      bgGrad.addColorStop(1, "#e9f5ec");
    }
    ctx.fillStyle = bgGrad;
    drawRoundRect(ctx, 38, 38, WORLD_W - 76, WORLD_H - 76, 40);
    ctx.fill();

    // 测绘网格
    ctx.strokeStyle = anom ? "rgba(155, 168, 162, 0.45)" : "rgba(215, 232, 219, 0.55)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = 100; x < WORLD_W - 60; x += 100) {
      ctx.moveTo(x, 45);
      ctx.lineTo(x, WORLD_H - 45);
    }
    for (let y = 100; y < WORLD_H - 60; y += 100) {
      ctx.moveTo(45, y);
      ctx.lineTo(WORLD_W - 45, y);
    }
    ctx.stroke();

    // 三大功能分区色块（与 CampusMapPanel.java 完全一致）
    ctx.fillStyle = anom ? "rgba(182, 200, 214, 0.42)" : "rgba(220, 237, 250, 0.52)";
    drawRoundRect(ctx, 105, 130, 320, 405, 36);
    ctx.fill();

    ctx.fillStyle = anom ? "rgba(186, 206, 195, 0.44)" : "rgba(224, 246, 232, 0.54)";
    drawRoundRect(ctx, 690, 115, 425, 290, 36);
    ctx.fill();

    ctx.fillStyle = anom ? "rgba(182, 204, 200, 0.42)" : "rgba(220, 243, 238, 0.52)";
    drawRoundRect(ctx, 775, 425, 330, 265, 36);
    ctx.fill();

    ctx.font = "bold 14px 'Microsoft YaHei', SimHei, sans-serif";
    ctx.fillStyle = anom ? "#637f91" : "#73a2c6";
    ctx.fillText("教学科研区", 132, 162);
    ctx.fillStyle = anom ? "#597e68" : "#66ad80";
    ctx.fillText("餐饮生活与公寓区", 895, 144);
    ctx.fillStyle = anom ? "#4c7a72" : "#54a394";
    ctx.fillText("体育运动区", 795, 672);

    // 中心广场圆形石板铺装
    ctx.fillStyle = anom ? "#dad5c8" : "#efece0";
    ctx.beginPath();
    ctx.ellipse(520, 584, 52, 44, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = anom ? "#b9b19e" : "#d6d0be";
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(520, 584, 32, 26, 0, 0, Math.PI * 2);
    ctx.stroke();

    // 明月湖（精确复刻 CampusMapPanel.java 贝塞尔轮廓）
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(452, 430);
    ctx.bezierCurveTo(462, 378, 548, 368, 608, 396);
    ctx.bezierCurveTo(665, 422, 668, 488, 610, 515);
    ctx.bezierCurveTo(552, 540, 468, 528, 448, 482);
    ctx.bezierCurveTo(438, 460, 444, 445, 452, 430);
    ctx.closePath();

    ctx.strokeStyle = anom ? "#8c9fa0" : "#d4e4d6";
    ctx.lineWidth = 12;
    ctx.lineJoin = "round";
    ctx.stroke();

    const lakeGrad = ctx.createLinearGradient(450, 385, 640, 515);
    if (anom) {
      lakeGrad.addColorStop(0, "#3b5f70");
      lakeGrad.addColorStop(1, "#1e3744");
    } else {
      lakeGrad.addColorStop(0, "#9cd7f2");
      lakeGrad.addColorStop(1, "#73c0e6");
    }
    ctx.fillStyle = lakeGrad;
    ctx.fill();

    // 湖面波纹
    ctx.strokeStyle = anom ? "rgba(180, 212, 224, 0.28)" : "rgba(255, 255, 255, 0.52)";
    ctx.lineWidth = 1.6;
    ctx.lineCap = "round";
    [
      [482, 438, 505, 430, 528, 438],
      [568, 456, 592, 448, 616, 456],
      [495, 482, 522, 474, 548, 482]
    ].forEach(([x1, y1, cx, cy, x2, y2]) => {
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.quadraticCurveTo(cx, cy, x2, y2);
      ctx.stroke();
    });

    ctx.font = "italic 14px 'Microsoft YaHei', SimSun, serif";
    ctx.fillStyle = anom ? "rgba(215, 232, 238, 0.78)" : "rgba(38, 108, 148, 0.85)";
    ctx.fillText(anom ? "明月湖 · 4.1℃" : "明月湖", anom ? 554 : 574, 496);
    ctx.restore();

    // 400 米标准田径场
    drawAthleticField(ctx, 962, 480, anom);

    // 校园围墙边界
    ctx.strokeStyle = anom ? "#7b9183" : "#8eba98";
    ctx.lineWidth = 3;
    drawRoundRect(ctx, 38, 38, WORLD_W - 76, WORLD_H - 76, 40);
    ctx.stroke();

    // 30 处装饰绿植
    for (const [tx, ty, r] of TREES) {
      ctx.fillStyle = anom ? "rgba(78, 102, 86, 0.25)" : "rgba(120, 170, 132, 0.26)";
      ctx.beginPath();
      ctx.arc(tx + 2, ty + 3, r, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = anom ? "rgba(96, 134, 104, 0.65)" : "rgba(138, 202, 148, 0.7)";
      ctx.beginPath();
      ctx.arc(tx, ty, r, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = anom ? "rgba(122, 158, 128, 0.58)" : "rgba(166, 222, 172, 0.68)";
      ctx.beginPath();
      ctx.arc(tx - r * 0.14, ty - r * 0.18, r * 0.55, 0, Math.PI * 2);
      ctx.fill();
    }

    // 地图左上角校园题名水印
    ctx.font = "bold 19px 'Microsoft YaHei', SimHei, sans-serif";
    ctx.fillStyle = anom ? "rgba(138, 24, 24, 0.78)" : "rgba(62, 118, 80, 0.72)";
    ctx.fillText(anom ? "智慧校园电子导览图 [02:14 异常镜像]" : "智慧校园电子导览图", 66, 78);
    ctx.font = "11px Consolas, monospace";
    ctx.fillStyle = anom ? "rgba(120, 32, 32, 0.7)" : "rgba(95, 138, 108, 0.72)";
    ctx.fillText(
      anom ? "DONGHAI INST. OF TECH // MAP.TXT READ-ONLY SNAPSHOT (990417)" : "SMART CAMPUS INTERACTIVE MAP · DONGHAI INST. OF TECH (1999)",
      66,
      96
    );

    // 道路层
    drawRoadsLayer(ctx);

    // 路线高亮层
    drawRouteLayer(ctx);

    // 道路距离 / 施工封路标签层
    drawRoadLabelsLayer(ctx);

    // 节点层（16 建筑 + 02:14 岳泳馆）
    drawLocationsLayer(ctx);

    // 动态步行模拟信标
    drawSimulatorAvatar(ctx);

    // 02:14 自主编辑模式幽灵鼠标指针 + 顶部橙色编辑警示条
    drawEditOverlay(ctx);

    // 悬停卡片
    drawHoverTooltip(ctx);

    // 02:14 极轻微老式 CRT 扫描线质感（克制不影响清晰度）
    if (anom) {
      ctx.save();
      ctx.fillStyle = "rgba(16, 24, 28, 0.045)";
      for (let y = 0; y < WORLD_H; y += 4) {
        ctx.fillRect(0, y, WORLD_W, 1.5);
      }
      ctx.restore();
    }
  }

  function drawAthleticField(ctx, cx, cy, anom) {
    const w = 128;
    const h = 68;
    ctx.fillStyle = anom ? "rgba(176, 108, 94, 0.72)" : "rgba(224, 128, 106, 0.78)";
    drawRoundRect(ctx, cx - w / 2, cy - h / 2, w, h, h / 2);
    ctx.fill();

    ctx.strokeStyle = "rgba(255,255,255,0.72)";
    ctx.lineWidth = 1.2;
    drawRoundRect(ctx, cx - w / 2 + 5, cy - h / 2 + 5, w - 10, h - 10, (h - 10) / 2);
    ctx.stroke();

    ctx.fillStyle = anom ? "rgba(94, 144, 98, 0.8)" : "rgba(122, 198, 125, 0.82)";
    drawRoundRect(ctx, cx - w / 2 + 12, cy - h / 2 + 11, w - 24, h - 22, (h - 22) / 2);
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(cx, cy - h / 2 + 12);
    ctx.lineTo(cx, cy + h / 2 - 12);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy, 9, 0, Math.PI * 2);
    ctx.stroke();

    ctx.font = "11px 'Microsoft YaHei', sans-serif";
    ctx.fillStyle = "#2d5f34";
    ctx.fillText("标准田径场", cx - 28, cy + 4);
  }

  function drawRoadsLayer(ctx) {
    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    for (const r of mState.roads) {
      const a = mState.locations[r.u];
      const b = mState.locations[r.v];
      const outerW = r.bike ? 10.5 : 7.8;

      // 道路外描边
      ctx.strokeStyle = "#bccbc1";
      ctx.lineWidth = outerW;
      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();

      if (r.blocked) {
        // 施工封路红白条纹（原版 CampusMapPanel 经典红白斑马线）
        ctx.strokeStyle = "#d9382e";
        ctx.lineWidth = 6.2;
        ctx.setLineDash([]);
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();

        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 3.8;
        ctx.setLineDash([8, 8]);
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      } else {
        ctx.strokeStyle = r.bike ? "#ffffff" : "#fcf5e3";
        ctx.lineWidth = outerW - 3.2;
        ctx.setLineDash([]);
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();

        if (!r.bike) {
          ctx.strokeStyle = "rgba(214, 162, 92, 0.78)";
          ctx.lineWidth = 1.9;
          ctx.setLineDash([5, 5]);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        } else if (r.shaded) {
          ctx.strokeStyle = "rgba(142, 210, 156, 0.62)";
          ctx.lineWidth = 2.0;
          ctx.setLineDash([]);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }

    // 02:14 异常镜像下，绘出湖心木栈道通向明月湖中央 (558,456) 的暗红水下虚线
    if (mState.anomalyMode) {
      const plaza = mState.locations[1];
      ctx.strokeStyle = "rgba(183, 28, 28, 0.72)";
      ctx.lineWidth = 4.2;
      ctx.setLineDash([7, 6]);
      ctx.beginPath();
      ctx.moveTo(plaza.x, plaza.y);
      ctx.lineTo(ANOM_NODE.x, ANOM_NODE.y);
      ctx.stroke();
    }

    ctx.restore();
  }

  function drawRouteLayer(ctx) {
    const route = mState.activeRoute;
    if (!route || route.nodePath.length < 2) return;

    const pts = route.nodePath.map((id) => getLocationById(id));
    const isHijack = route.isHijacked;
    const isBike = !isHijack && mState.travelMode === "BIKE_FASTEST";
    const mainColor = isHijack ? "#b71c1c" : isBike ? "#2563eb" : "#1b9e55";
    const glowColor = isHijack
      ? "rgba(183, 28, 28, 0.28)"
      : isBike
      ? "rgba(37, 99, 235, 0.25)"
      : "rgba(46, 204, 113, 0.3)";

    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    const tracePath = () => {
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
    };

    // 外光晕
    ctx.strokeStyle = glowColor;
    ctx.lineWidth = 15;
    ctx.setLineDash([]);
    tracePath();
    ctx.stroke();

    // 主路线
    ctx.strokeStyle = mainColor;
    ctx.lineWidth = 6.5;
    tracePath();
    ctx.stroke();

    // 动态流动白色方向虚线
    ctx.strokeStyle = "rgba(255, 255, 255, 0.88)";
    ctx.lineWidth = 2.3;
    ctx.setLineDash([8, 16]);
    ctx.lineDashOffset = -(mState.dashPhase % 24);
    tracePath();
    ctx.stroke();

    // 方向箭头
    ctx.setLineDash([]);
    for (const st of route.steps) {
      const a = getLocationById(st.fromIdx);
      const b = getLocationById(st.toIdx);
      const ang = Math.atan2(b.y - a.y, b.x - a.x);
      const len = Math.hypot(b.x - a.x, b.y - a.y);
      if (len > 120) {
        drawArrowHead(ctx, a.x + (b.x - a.x) * 0.34, a.y + (b.y - a.y) * 0.34, ang, mainColor);
        drawArrowHead(ctx, a.x + (b.x - a.x) * 0.68, a.y + (b.y - a.y) * 0.68, ang, mainColor);
      } else {
        drawArrowHead(ctx, a.x + (b.x - a.x) * 0.6, a.y + (b.y - a.y) * 0.6, ang, mainColor);
      }
    }

    ctx.restore();
  }

  function drawArrowHead(ctx, x, y, angle, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.beginPath();
    ctx.moveTo(7.5, 0);
    ctx.lineTo(-5.5, -5.5);
    ctx.lineTo(-2.5, 0);
    ctx.lineTo(-5.5, 5.5);
    ctx.closePath();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = color;
    ctx.fill();
    ctx.restore();
  }

  function drawRoadLabelsLayer(ctx) {
    ctx.save();
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    for (const r of mState.roads) {
      if (!mState.showRoadLabels && !r.blocked) continue;
      const a = mState.locations[r.u];
      const b = mState.locations[r.v];
      const mx = (a.x + b.x) / 2;
      const my = (a.y + b.y) / 2;
      const tag = r.blocked ? "⊖ 施工封路" : `${r.dist}m`;

      ctx.font = r.blocked
        ? "bold 11px 'Microsoft YaHei', sans-serif"
        : "10px Consolas, 'Microsoft YaHei', sans-serif";
      const tw = ctx.measureText(tag).width;
      const pw = tw + 10;
      const ph = r.blocked ? 18 : 15;

      drawRoundRect(ctx, mx - pw / 2, my - ph / 2, pw, ph, 7);
      ctx.fillStyle = r.blocked ? "#c92a2a" : "rgba(255, 255, 255, 0.9)";
      ctx.fill();

      ctx.fillStyle = r.blocked ? "#ffffff" : "#4f6657";
      ctx.fillText(tag, mx, my + 0.5);
    }
    ctx.restore();
  }

  function drawLocationsLayer(ctx) {
    const routeSet = new Set(mState.activeRoute ? mState.activeRoute.nodePath : []);
    const drawList = mState.anomalyMode ? [...mState.locations, ANOM_NODE] : mState.locations;

    for (const loc of drawList) {
      const cat = CATEGORIES[loc.cat] || CATEGORIES.SERVICE;
      const isSelected = loc.id === mState.selectedNodeId;
      const isHovered = loc.id === mState.hoveredNodeId;
      const isStart = loc.id === mState.startId;
      const isEnd = mState.activeRoute && mState.activeRoute.isHijacked
        ? loc.id === 16
        : loc.id === mState.endId;
      const onRoute = routeSet.has(loc.id);
      const isAnom = loc.id === 16;

      const r = isAnom ? 17.5 : isSelected || isHovered ? 17 : 14.5;

      // 02:14 岳泳馆深水脉冲光圈
      if (isAnom) {
        const pulse = 22 + 9 * Math.sin(mState.dashPhase * 0.35);
        ctx.fillStyle = "rgba(183, 28, 28, 0.24)";
        ctx.beginPath();
        ctx.arc(loc.x, loc.y, pulse, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "rgba(220, 38, 38, 0.85)";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(loc.x, loc.y, pulse + 4, 0, Math.PI * 2);
        ctx.stroke();
      } else if (isSelected) {
        ctx.fillStyle = `${cat.color}33`;
        ctx.beginPath();
        ctx.arc(loc.x, loc.y, 24, 0, Math.PI * 2);
        ctx.fill();
      }

      // 投影
      ctx.fillStyle = "rgba(0,0,0,0.18)";
      ctx.beginPath();
      ctx.arc(loc.x + 1.5, loc.y + 2.5, r, 0, Math.PI * 2);
      ctx.fill();

      // 白外环
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(loc.x, loc.y, r, 0, Math.PI * 2);
      ctx.fill();

      // 分类色心
      ctx.fillStyle = cat.color;
      ctx.beginPath();
      ctx.arc(loc.x, loc.y, r - 3, 0, Math.PI * 2);
      ctx.fill();

      // 单字图标
      ctx.font = "bold 12px 'Microsoft YaHei', SimHei, sans-serif";
      ctx.fillStyle = "#ffffff";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(cat.code, loc.x, loc.y + 0.5);

      // 名称胶囊标签
      const labelText = isAnom ? "17 · 岳泳馆 (-12.0m)" : loc.name;
      ctx.font = `${isSelected || isHovered || onRoute || isAnom ? "bold" : "normal"} 12px 'Microsoft YaHei', sans-serif`;
      const tw = ctx.measureText(labelText).width;
      const pw = tw + 14;
      const ph = 20;
      const px = loc.x - pw / 2;
      const py = loc.y + r + 4;

      drawRoundRect(ctx, px, py, pw, ph, 10);
      ctx.fillStyle = isAnom
        ? "#8b1111"
        : isSelected
        ? cat.color
        : "rgba(255, 255, 255, 0.94)";
      ctx.fill();
      ctx.strokeStyle = isAnom ? "#ffcccc" : isSelected ? cat.color : "#c3d2c8";
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.fillStyle = isSelected || isAnom ? "#ffffff" : "#223127";
      ctx.fillText(labelText, loc.x, py + ph / 2 + 0.5);

      // 起点 / 终点 顶部水滴徽章
      if (isStart) {
        drawPinBadge(ctx, loc.x, loc.y - r - 4, "起", "#22a65c");
      } else if (isEnd) {
        drawPinBadge(ctx, loc.x, loc.y - r - 4, isAnom ? "终!" : "终", "#dc3545");
      }
    }
  }

  function drawPinBadge(ctx, cx, bottomY, text, bg) {
    ctx.save();
    ctx.font = "bold 11px 'Microsoft YaHei', sans-serif";
    const w = Math.max(24, ctx.measureText(text).width + 12);
    const h = 21;
    const topY = bottomY - h - 5;

    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.moveTo(cx - 5, topY + h - 1);
    ctx.lineTo(cx + 5, topY + h - 1);
    ctx.lineTo(cx, bottomY);
    ctx.closePath();
    ctx.fill();

    drawRoundRect(ctx, cx - w / 2, topY, w, h, 9);
    ctx.fill();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, cx, topY + h / 2 + 0.5);
    ctx.restore();
  }

  function drawSimulatorAvatar(ctx) {
    const route = mState.activeRoute;
    if (!route || !route.steps.length || (!mState.simulating && mState.simProgress <= 0)) return;

    const targetDist = mState.simProgress * route.totalDist;
    let acc = 0;
    let px = getLocationById(route.nodePath[0]).x;
    let py = getLocationById(route.nodePath[0]).y;

    for (const st of route.steps) {
      if (targetDist <= acc + st.road.dist) {
        const ratio = st.road.dist === 0 ? 0 : (targetDist - acc) / st.road.dist;
        const a = getLocationById(st.fromIdx);
        const b = getLocationById(st.toIdx);
        px = a.x + (b.x - a.x) * ratio;
        py = a.y + (b.y - a.y) * ratio;
        break;
      }
      acc += st.road.dist;
      const b = getLocationById(st.toIdx);
      px = b.x;
      py = b.y;
    }

    const pulse = 14 + 6 * Math.sin(mState.dashPhase * 0.45);
    ctx.save();
    ctx.fillStyle = "rgba(220, 38, 38, 0.3)";
    ctx.beginPath();
    ctx.arc(px, py, pulse, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(px, py, 10, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#dc2626";
    ctx.beginPath();
    ctx.arc(px, py, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawEditOverlay(ctx) {
    if (!mState.editMode) return;
    ctx.save();

    // 顶部经典橙色编辑模式警示条
    const bannerText = mState.anomalyMode
      ? "【警告：地图编辑模式已由操作员 990417 自主接管 · 正在尝试改写节点坐标】"
      : "【地图编辑模式已开启】左键拖拽建筑可临时调整坐标；在左侧「校园管理」可切换道路施工封路";
    ctx.fillStyle = mState.anomalyMode ? "rgba(180, 42, 16, 0.92)" : "rgba(217, 119, 6, 0.9)";
    ctx.fillRect(38, 38, WORLD_W - 76, 30);
    ctx.font = "bold 13px 'Microsoft YaHei', SimHei, sans-serif";
    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(bannerText, WORLD_W / 2, 53);

    // 02:14 自主移动的 Win98 经典白色像素箭头光标 + 节点位移虚影连线
    if (mState.ghostActive && mState.anomalyMode) {
      [7, 8].forEach((idx) => {
        const orig = BASE_LOCATIONS[idx];
        const cur = mState.locations[idx];
        if (Math.hypot(cur.x - orig.x, cur.y - orig.y) > 4) {
          ctx.save();
          ctx.strokeStyle = "rgba(183, 28, 28, 0.72)";
          ctx.lineWidth = 1.6;
          ctx.setLineDash([4, 4]);
          ctx.beginPath();
          ctx.arc(orig.x, orig.y, 15, 0, Math.PI * 2);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(orig.x, orig.y);
          ctx.lineTo(cur.x, cur.y);
          ctx.stroke();
          ctx.restore();
        }
      });

      const gx = mState.ghostPos.x;
      const gy = mState.ghostPos.y;
      ctx.translate(gx, gy);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, 21);
      ctx.lineTo(5.5, 16);
      ctx.lineTo(9.5, 24);
      ctx.lineTo(12.5, 22.5);
      ctx.lineTo(8.5, 14.5);
      ctx.lineTo(15, 14.5);
      ctx.closePath();
      ctx.fillStyle = "#ffffff";
      ctx.fill();
      ctx.strokeStyle = "#000000";
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // 光标旁小红签：990417
      ctx.font = "bold 10px Consolas, monospace";
      ctx.fillStyle = "#8b1111";
      ctx.fillRect(16, 14, 48, 15);
      ctx.fillStyle = "#ffffff";
      ctx.textAlign = "left";
      ctx.fillText("990417", 20, 22);
    }

    ctx.restore();
  }

  function drawHoverTooltip(ctx) {
    if (mState.hoveredNodeId < 0) return;
    const loc = getLocationById(mState.hoveredNodeId);
    const cat = CATEGORIES[loc.cat] || CATEGORIES.SERVICE;

    const line1 = `${loc.name}  [${cat.label}]`;
    const line2 = `开放时间：${loc.hours}`;
    const line3 = `标签：${loc.tags}`;

    ctx.save();
    ctx.font = "bold 13px 'Microsoft YaHei', sans-serif";
    const w1 = ctx.measureText(line1).width;
    ctx.font = "11px 'Microsoft YaHei', sans-serif";
    const w2 = Math.max(ctx.measureText(line2).width, ctx.measureText(line3).width);
    const boxW = Math.max(w1, w2) + 26;
    const boxH = 72;

    let bx = loc.x + 24;
    let by = loc.y - boxH / 2;
    if (bx + boxW > WORLD_W - 20) bx = loc.x - boxW - 24;
    if (by < 20) by = 20;
    if (by + boxH > WORLD_H - 20) by = WORLD_H - boxH - 20;

    ctx.fillStyle = "rgba(0,0,0,0.16)";
    drawRoundRect(ctx, bx + 2, by + 3, boxW, boxH, 10);
    ctx.fill();

    ctx.fillStyle = "rgba(255,255,255,0.97)";
    drawRoundRect(ctx, bx, by, boxW, boxH, 10);
    ctx.fill();
    ctx.strokeStyle = cat.color;
    ctx.lineWidth = 1.6;
    ctx.stroke();

    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.font = "bold 13px 'Microsoft YaHei', sans-serif";
    ctx.fillStyle = "#1e2d23";
    ctx.fillText(line1, bx + 12, by + 11);

    ctx.font = "11px 'Microsoft YaHei', sans-serif";
    ctx.fillStyle = "#56685d";
    ctx.fillText(line2, bx + 12, by + 32);
    ctx.fillText(line3, bx + 12, by + 50);
    ctx.restore();
  }

  /* ---------------- UI 渲染同步 ---------------- */
  function syncAllUI() {
    const win = $("m99Window");
    if (win) win.classList.toggle("anomaly", mState.anomalyMode);

    // 顶部档案馆说明条里的东海理工校徽切换（严守镇魔司蓝徽绝不触碰）
    const crestImg = $("m99CrestImg");
    const crestTitle = $("m99CrestTitle");
    const crestSub = $("m99CrestSub");
    if (crestImg) {
      crestImg.src = mState.anomalyMode ? "./assets/logo_dhit_red.png" : "./assets/logo_dhit_blue.png";
    }
    if (crestTitle) {
      crestTitle.textContent = mState.anomalyMode
        ? "【低潮异常镜像回放】302 机房 14 号机 · 断电自运行状态"
        : "教学楼 2 · 302 机房 14 号终端只读磁盘镜像（1999 归档）";
    }
    if (crestSub) {
      crestSub.textContent = mState.anomalyMode
        ? "归档号：DHIT-SEC-1999-1121-302 ｜ 登记节点：17（+1 未登记）｜ 供电：0.00V ｜ 操作员：990417"
        : "归档号：DHIT-SEC-1999-1121-302 ｜ map.txt 实测：16 建筑 / 31 道路 ｜ 校验基准 06:30";
    }

    const btnAnom = $("m99BtnAnomaly");
    if (btnAnom) {
      btnAnom.textContent = mState.anomalyMode ? "正在运行 02:14 异常镜像（点击重演封路）" : "切入 02:14 异常镜像";
    }

    const titleText = $("m99TitleText");
    if (titleText) {
      titleText.textContent = mState.anomalyMode
        ? "智慧校园导航系统 v1.0 — [异常运行 · 操作员 990417 · 0.00V]"
        : "智慧校园导航系统 v1.0 — [302机房14号机只读镜像 / map.txt]";
    }

    const appLogo = $("m99AppLogo");
    if (appLogo) appLogo.textContent = mState.anomalyMode ? "岳" : "导";

    const appSub = $("m99AppSub");
    if (appSub) {
      appSub.textContent = mState.anomalyMode
        ? "警告：map.txt 校验失配（17 节点）· 供电 0.00V · DATUM (558,456)"
        : "16 处校内建筑 · 31 条实测道路 · Dijkstra 路径规划引擎";
    }

    const editBtn = $("m99BtnEditMode");
    if (editBtn) {
      editBtn.textContent = mState.editMode ? "退出地图编辑模式" : "开启地图编辑模式";
      editBtn.classList.toggle("active", mState.editMode);
    }

    const startSel = $("m99StartSelect");
    const endSel = $("m99EndSelect");
    if (startSel) startSel.value = String(mState.startId);
    if (endSel) endSel.value = String(mState.endId);

    const modeSel = $("m99ModeSelect");
    if (modeSel) modeSel.value = mState.travelMode;

    document.querySelectorAll(".w98-side-tab").forEach((b) => {
      b.classList.toggle("active", b.dataset.m99tab === mState.leftTab);
    });
    document.querySelectorAll(".w98-side-pane").forEach((p) => {
      p.classList.toggle("active", p.id === `m99-pane-${mState.leftTab}`);
    });

    renderRouteSummary();
    renderPlaceList();
    renderPlaceInspector();
    renderRoadsManageList();
    renderLogs();
    renderStatusBar();
    renderInFrameDialog();
    renderDropdownMenus();
    drawMirrorCanvas();
  }

  function renderRouteSummary() {
    const box = $("m99RouteOutput");
    const simBtn = $("m99BtnSimWalk");
    if (simBtn) {
      simBtn.textContent = mState.simulating ? "■ 暂停模拟导航" : "▶ 开始模拟导航";
      simBtn.disabled = !mState.activeRoute || !mState.activeRoute.steps.length;
    }
    if (!box) return;

    const r = mState.activeRoute;
    if (!r) {
      box.innerHTML = `<div class="w98-route-empty">当前封路条件下无常规可达路线，请调整起终点或于「校园管理」恢复道路通行。</div>`;
      return;
    }

    const sLoc = getLocationById(r.nodePath[0]);
    const eLoc = getLocationById(r.nodePath[r.nodePath.length - 1]);
    const mins = Math.max(1, Math.ceil(r.estSec / 60));
    const pct = Math.round(mState.simProgress * 100);

    const stepsHtml = r.steps
      .map((st, idx) => {
        const fromName = getLocationById(st.fromIdx).name;
        const toName = getLocationById(st.toIdx).name;
        const cls = st.road.underwater ? "w98-step-item anom" : "w98-step-item";
        return `<li class="${cls}">
          <span class="w98-step-no">${idx + 1}.</span>
          <span>从 <strong>${esc(fromName)}</strong> 沿【${esc(st.road.name)}】${esc(st.direction)} ${st.road.dist}m → <strong>${esc(toName)}</strong></span>
        </li>`;
      })
      .join("");

    box.innerHTML = `
      <div class="w98-route-head ${r.isHijacked ? "anom" : ""}">
        <div>
          <strong>${esc(sLoc.name)} → ${esc(eLoc.name)}</strong>
          ${r.isHijacked ? '<span class="w98-badge-err">终点强制覆写</span>' : ""}
        </div>
        <div class="mono-num w98-route-meta">全长 ${r.totalDist} 米 ｜ 预计 ${mins} 分钟 ｜ 途经 ${r.steps.length} 段</div>
      </div>
      ${
        mState.simHint || mState.simulating || mState.simProgress > 0
          ? `<div class="w98-sim-strip">
               <div class="w98-sim-hint">${esc(mState.simHint || "模拟导航准备就绪")}</div>
               <div class="w98-progress-track"><div class="w98-progress-fill" style="width:${pct}%"></div></div>
             </div>`
          : ""
      }
      <ol class="w98-step-list">${stepsHtml || '<li class="w98-step-item">起点与终点相同，无需移动。</li>'}</ol>
    `;
  }

  function renderPlaceList() {
    const listEl = $("m99PlaceList");
    if (!listEl) return;
    const all = mState.anomalyMode ? [...mState.locations, ANOM_NODE] : mState.locations;
    const filtered = all.filter((n) => mState.catFilter === "ALL" || n.cat === mState.catFilter || n.id === 16);

    listEl.innerHTML = filtered
      .map((n) => {
        const cat = CATEGORIES[n.cat] || CATEGORIES.SERVICE;
        const active = n.id === mState.selectedNodeId ? "active" : "";
        const anomCls = n.id === 16 ? "anom" : "";
        return `<button type="button" class="w98-place-row ${active} ${anomCls}" data-m99-place="${n.id}">
          <span class="w98-cat-dot" style="background:${cat.color}">${esc(cat.code)}</span>
          <span class="w98-place-name">${esc(n.name)}</span>
          <span class="w98-place-coord mono-num">(${Math.round(n.x)},${Math.round(n.y)})</span>
        </button>`;
      })
      .join("");

    listEl.querySelectorAll("[data-m99-place]").forEach((btn) => {
      btn.addEventListener("click", () => {
        mState.selectedNodeId = Number(btn.dataset.m99Place);
        renderPlaceList();
        renderPlaceInspector();
        drawMirrorCanvas();
      });
    });
  }

  function renderPlaceInspector() {
    const box = $("m99PlaceDetail");
    if (!box) return;
    const loc = getLocationById(mState.selectedNodeId);
    const cat = CATEGORIES[loc.cat] || CATEGORIES.SERVICE;

    let extraNote = "";
    if (mState.anomalyMode && loc.id === 4) {
      extraNote = `<div class="w98-anom-note">【镜像批注】302 机房 14 号终端正处于 0.00V 断电自运行状态，禁止现场强拔电源线。</div>`;
    } else if (mState.anomalyMode && loc.id === 15) {
      extraNote = `<div class="w98-anom-note">【镜像批注】检测到与湖心坐标 (558,456) 之未登记同名重影节点【岳泳馆】。</div>`;
    } else if (loc.id === 16) {
      extraNote = `<div class="w98-anom-note">【只读拦截】此节点不存在于 1999 原始基建图纸，请勿在 06:30 校验前沿木栈道靠近湖心。</div>`;
    }

    box.innerHTML = `
      <div class="w98-place-card ${loc.id === 16 ? "anom" : ""}">
        <div class="w98-pc-top">
          <span class="w98-cat-pill" style="background:${cat.color}">${esc(cat.label)}</span>
          <strong>${esc(loc.name)}</strong>
          <span class="mono-num">(${Math.round(loc.x)}, ${Math.round(loc.y)})</span>
        </div>
        <div class="w98-pc-meta">开放时间：${esc(loc.hours)}</div>
        <div class="w98-pc-meta">设施标签：${esc(loc.tags)}</div>
        <p class="w98-pc-desc">${esc(loc.desc)}</p>
        ${extraNote}
        ${
          loc.id !== 16
            ? `<div class="w98-pc-actions">
                 <button type="button" class="w98-btn" data-m99-setstart="${loc.id}">设为起点</button>
                 <button type="button" class="w98-btn" data-m99-setend="${loc.id}">设为终点</button>
               </div>`
            : ""
        }
      </div>
    `;

    box.querySelectorAll("[data-m99-setstart]").forEach((btn) => {
      btn.addEventListener("click", () => {
        mState.startId = Number(btn.dataset.m99Setstart);
        mState.leftTab = "nav";
        calculateRoute(false);
        syncAllUI();
      });
    });
    box.querySelectorAll("[data-m99-setend]").forEach((btn) => {
      btn.addEventListener("click", () => {
        mState.endId = Number(btn.dataset.m99Setend);
        mState.leftTab = "nav";
        calculateRoute(false);
        syncAllUI();
      });
    });
  }

  function renderRoadsManageList() {
    const listEl = $("m99RoadList");
    if (!listEl) return;
    listEl.innerHTML = mState.roads
      .map((r) => {
        const uName = mState.locations[r.u].name;
        const vName = mState.locations[r.v].name;
        const tags = [r.shaded ? "林荫" : "", r.bike ? "" : "仅步行"].filter(Boolean).join("·");
        return `<div class="w98-road-row ${r.blocked ? "blocked" : ""}">
          <div class="w98-road-info">
            <strong>${esc(r.name)}</strong>
            <span class="w98-road-sub">${esc(uName)}—${esc(vName)} · ${r.dist}m ${tags ? `(${tags})` : ""}</span>
          </div>
          <button type="button" class="w98-btn mini ${r.blocked ? "danger" : ""}" data-m99-toggle-road="${r.idx}">
            ${r.blocked ? "已封路" : "通行"}
          </button>
        </div>`;
      })
      .join("");

    listEl.querySelectorAll("[data-m99-toggle-road]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.m99ToggleRoad);
        const r = mState.roads[idx];
        if (!r) return;
        r.blocked = !r.blocked;
        pushLog(
          r.blocked ? `手动设置施工封路：【${r.name}】已阻断。` : `手动解除封路：【${r.name}】恢复通行。`,
          r.blocked
        );
        calculateRoute(false);
        renderRoadsManageList();
        renderStatusBar();
        drawMirrorCanvas();
      });
    });
  }

  function renderLogs() {
    const el = $("m99LogBox");
    if (!el) return;
    el.innerHTML = mState.logs
      .map(
        (item) =>
          `<div class="w98-log-line ${item.alert ? "alert" : ""}"><span class="mono-num">[${esc(item.time)}]</span> ${esc(item.msg)}</div>`
      )
      .join("");
  }

  function renderStatusBar() {
    const blockedCount = mState.roads.filter((r) => r.blocked).length;
    const p1 = $("m99StatMsg");
    const p2 = $("m99StatNodes");
    const p3 = $("m99StatCoord");
    const p4 = $("m99StatPower");

    if (p1) {
      p1.textContent = mState.hijackRunning
        ? "警告：检测到连续道路封锁，算法重算中..."
        : mState.anomalyMode
        ? "只读镜像异常：点击右上角 × 可检视 1999 异常退出拦截记录"
        : mState.editMode
        ? "编辑模式：可拖拽地图节点，或点击「校园管理」切换道路封路"
        : "就绪 · 点击地图建筑查看详情，或选择起终点规划路线";
    }
    if (p2) {
      p2.textContent = mState.anomalyMode
        ? `节点：17（+1 未登记）｜ 封路：${blockedCount}`
        : `节点：16 / 道路：31${blockedCount ? `（封路 ${blockedCount}）` : ""}`;
    }
    if (p3) {
      p3.textContent = `坐标 (${Math.round(mState.pointerWorld.x)}, ${Math.round(mState.pointerWorld.y)})`;
    }
    if (p4) {
      p4.textContent = mState.anomalyMode
        ? "供电：0.00V ｜ 操作员：990417"
        : "供电：AC 220V ｜ 校验正常";
    }
    const clk = $("m99InternalClock");
    if (clk) clk.textContent = formatSimClock();
  }

  function buildRawMapTxtPreview() {
    const lines = [
      "[CAMPUS_MAP_V2]",
      "# 东海理工学院校园电子地图数据文件 (302机房14号机只读快照)",
      "[LOCATIONS]"
    ];
    mState.locations.forEach((n) => {
      lines.push(`${n.name}|${n.cat}|${n.x.toFixed(1)}|${n.y.toFixed(1)}|${n.hours}|${n.tags}`);
    });
    if (mState.anomalyMode) {
      lines.push("");
      lines.push("# >>> 02:14 未登记写入段（已由 0717 镜像只读层拦截）<<<");
      lines.push("岳泳馆|UNREGISTERED|558.0|456.0|02:00 - 04:00|4.1℃,-12.0m|OPERATOR=990417");
    }
    lines.push("");
    lines.push("[ROADS]");
    mState.roads.slice(0, 10).forEach((r) => {
      lines.push(`${mState.locations[r.u].name}|${mState.locations[r.v].name}|${r.dist}|${r.name}|${r.shaded}|${r.bike}|${r.blocked}`);
    });
    lines.push(`# ... 共计 ${mState.roads.length} 条校园道路记录`);
    return lines.join("\n");
  }

  /* 窗内经典 Win98 对话框（严格限制在 .w98-window 内部，绝不遮挡全站） */
  function renderInFrameDialog() {
    const layer = $("m99DialogLayer");
    if (!layer) return;
    if (!mState.dialogMode) {
      layer.hidden = true;
      layer.innerHTML = "";
      return;
    }

    layer.hidden = false;
    let html = "";

    if (mState.dialogMode === "delete_lin") {
      html = `
        <div class="w98-dialog anomaly-dlg" role="dialog" aria-label="系统确认提示">
          <div class="w98-dlg-title">
            <span>系统提示 — map.txt [操作员 990417]</span>
            <button type="button" class="w98-win-btn" data-m99-dlg="close">×</button>
          </div>
          <div class="w98-dlg-body">
            <div class="w98-dlg-icon warn">!</div>
            <div class="w98-dlg-text">
              <div class="w98-dlg-strong">是否永久删除节点【林致远】？</div>
              <p>节点编号：990417（登记状态：活动）<br/>坐标归属：明月湖 DATUM (558, 456) · 水下 -12.0m</p>
            </div>
          </div>
          <div class="w98-dlg-foot">
            <button type="button" class="w98-btn primary-w98" data-m99-dlg="confirm_yes">是(Y)</button>
            <button type="button" class="w98-btn" data-m99-dlg="confirm_no">否(N)</button>
          </div>
        </div>`;
    } else if (mState.dialogMode === "delete_denied") {
      html = `
        <div class="w98-dialog anomaly-dlg" role="dialog" aria-label="权限不足提示">
          <div class="w98-dlg-title">
            <span>访问被拒绝 — 0x0717</span>
            <button type="button" class="w98-win-btn" data-m99-dlg="close">×</button>
          </div>
          <div class="w98-dlg-body">
            <div class="w98-dlg-icon err">×</div>
            <div class="w98-dlg-text">
              <div class="w98-dlg-strong">操作被拒绝：权限不足。</div>
              <p>当前只读镜像会话已被本地断电进程（操作员 <strong>990417</strong>）锁定，常规窗口关闭指令无效。须执行 <strong>06:30:00</strong> 全局校验方可安全退回基准快照。</p>
            </div>
          </div>
          <div class="w98-dlg-foot">
            <button type="button" class="w98-btn primary-w98" data-m99-dlg="do_0630">执行 06:30 强制校验</button>
            <button type="button" class="w98-btn" data-m99-dlg="close">返回镜像</button>
          </div>
        </div>`;
    } else if (mState.dialogMode === "delete_error") {
      html = `
        <div class="w98-dialog anomaly-dlg" role="dialog" aria-label="校验回写记录">
          <div class="w98-dlg-title">
            <span>校验回写 — 06:30:00 自动接管</span>
            <button type="button" class="w98-win-btn" data-m99-dlg="close">×</button>
          </div>
          <div class="w98-dlg-body">
            <div class="w98-dlg-icon warn">!</div>
            <div class="w98-dlg-text">
              <div class="w98-dlg-strong">无法删除活动操作员自身节点（990417）。</div>
              <p class="mono-num">ERR_SELF_REF_NODE · 已自动记录至东镇档·讯-002<br/>最后保存操作人：990417 ｜ 状态：等待 06:30 强清复位</p>
            </div>
          </div>
          <div class="w98-dlg-foot">
            <button type="button" class="w98-btn primary-w98" data-m99-dlg="do_0630">立即完成 06:30 复位</button>
            <button type="button" class="w98-btn" data-m99-dlg="close">留在 02:14 镜像</button>
          </div>
        </div>`;
    } else if (mState.dialogMode === "normal_close") {
      html = `
        <div class="w98-dialog" role="dialog" aria-label="退出提示">
          <div class="w98-dlg-title">
            <span>智慧校园导航系统 v1.0</span>
            <button type="button" class="w98-win-btn" data-m99-dlg="close">×</button>
          </div>
          <div class="w98-dlg-body">
            <div class="w98-dlg-icon info">i</div>
            <div class="w98-dlg-text">
              <div class="w98-dlg-strong">当前运行于 0717 档案室只读磁盘镜像环境。</div>
              <p>为防止 302 机房 14 号机磁盘扇区损坏，窗口关闭按钮仅执行基准复位。提示：切入「02:14 异常镜像」后再次点击关闭按钮可复现 1999 异常拦截记录。</p>
            </div>
          </div>
          <div class="w98-dlg-foot">
            <button type="button" class="w98-btn" data-m99-dlg="do_0630">重置基准快照</button>
            <button type="button" class="w98-btn" data-m99-dlg="close">确定</button>
          </div>
        </div>`;
    } else if (mState.dialogMode === "about") {
      html = `
        <div class="w98-dialog" role="dialog" aria-label="关于系统">
          <div class="w98-dlg-title">
            <span>关于《智慧校园导航系统 v1.0》</span>
            <button type="button" class="w98-win-btn" data-m99-dlg="close">×</button>
          </div>
          <div class="w98-dlg-body">
            <div class="w98-dlg-icon info">i</div>
            <div class="w98-dlg-text">
              <div class="w98-dlg-strong">东海理工学院 · 智慧校园导航系统 v1.0</div>
              <p>编译日期：1999 年 10 月 ｜ 硬件载体：教学楼 2 · 302 机房 14 号机<br/>
                 校园维护员：林致远（工号 <strong>990417</strong>）<br/>
                 数据文件：<code>map.txt</code>（16 建筑节点 / 31 条道路 / 每日 06:30 校验）</p>
            </div>
          </div>
          <div class="w98-dlg-foot">
            <button type="button" class="w98-btn" data-m99-dlg="close">确定</button>
          </div>
        </div>`;
    } else if (mState.dialogMode === "maptxt") {
      html = `
        <div class="w98-dialog wide-dlg" role="dialog" aria-label="查看 map.txt 原始快照">
          <div class="w98-dlg-title">
            <span>记事本 — map.txt [只读快照]</span>
            <button type="button" class="w98-win-btn" data-m99-dlg="close">×</button>
          </div>
          <div class="w98-dlg-notepad">
            <pre>${esc(buildRawMapTxtPreview())}</pre>
          </div>
          <div class="w98-dlg-foot">
            <button type="button" class="w98-btn" data-m99-dlg="close">关闭记事本</button>
          </div>
        </div>`;
    }

    layer.innerHTML = html;
    layer.querySelectorAll("[data-m99-dlg]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const act = btn.dataset.m99Dlg;
        if (act === "close") {
          mState.dialogMode = null;
          renderInFrameDialog();
        } else if (act === "confirm_no") {
          pushLog("尝试取消删除节点【林致远】……系统返回：权限不足（操作员 990417 已锁定）。", true);
          mState.dialogMode = "delete_denied";
          renderInFrameDialog();
        } else if (act === "confirm_yes") {
          const win = $("m99Window");
          if (win) {
            win.classList.remove("sync-roll");
            void win.offsetWidth;
            win.classList.add("sync-roll");
          }
          pushLog("ERROR 0x0717：无法删除活动操作员自身节点（990417）｜ 最后保存操作人：990417", true);
          mState.dialogMode = "delete_error";
          renderInFrameDialog();
        } else if (act === "do_0630") {
          toggleAnomalyMode(false);
        }
      });
    });
  }

  function renderDropdownMenus() {
    document.querySelectorAll(".w98-menu-item").forEach((item) => {
      const key = item.dataset.m99Menu;
      item.classList.toggle("open", mState.openMenu === key);
    });
  }

  /* ---------------- Canvas 指针交互 ---------------- */
  function canvasEventToWorld(canvas, e) {
    const rect = canvas.getBoundingClientRect();
    const sx = ((e.clientX - rect.left) / rect.width) * WORLD_W;
    const sy = ((e.clientY - rect.top) / rect.height) * WORLD_H;
    return { x: sx, y: sy };
  }

  function findHitNode(wx, wy) {
    const list = mState.anomalyMode ? [...mState.locations, ANOM_NODE] : mState.locations;
    let best = -1;
    let bestD = 26;
    for (let i = list.length - 1; i >= 0; i--) {
      const d = Math.hypot(list[i].x - wx, list[i].y - wy);
      if (d <= bestD) {
        bestD = d;
        best = list[i].id;
      }
    }
    return best;
  }

  function bindCanvasEvents() {
    const canvas = $("m99MapCanvas");
    if (!canvas) return;

    canvas.addEventListener("mousemove", (e) => {
      const pt = canvasEventToWorld(canvas, e);
      mState.pointerWorld = pt;

      if (mState.draggingNodeId >= 0 && mState.editMode && !mState.anomalyMode) {
        const loc = mState.locations[mState.draggingNodeId];
        if (loc) {
          loc.x = Math.max(70, Math.min(WORLD_W - 70, pt.x));
          loc.y = Math.max(80, Math.min(WORLD_H - 70, pt.y));
          drawMirrorCanvas();
          renderStatusBar();
          return;
        }
      }

      const hit = findHitNode(pt.x, pt.y);
      if (hit !== mState.hoveredNodeId) {
        mState.hoveredNodeId = hit;
        canvas.style.cursor = hit >= 0 ? (mState.editMode && !mState.anomalyMode ? "grab" : "pointer") : "default";
      }
      renderStatusBar();
    });

    canvas.addEventListener("mouseleave", () => {
      mState.hoveredNodeId = -1;
      mState.draggingNodeId = -1;
    });

    canvas.addEventListener("mousedown", (e) => {
      const pt = canvasEventToWorld(canvas, e);
      const hit = findHitNode(pt.x, pt.y);
      if (hit >= 0) {
        mState.selectedNodeId = hit;
        if (mState.editMode && !mState.anomalyMode && hit < 16) {
          mState.draggingNodeId = hit;
          canvas.style.cursor = "grabbing";
        }
        renderPlaceList();
        renderPlaceInspector();
        drawMirrorCanvas();
      }
    });

    window.addEventListener("mouseup", () => {
      if (mState.draggingNodeId >= 0) {
        const loc = mState.locations[mState.draggingNodeId];
        if (loc) {
          pushLog(`节点【${loc.name}】坐标已临时移至 (${Math.round(loc.x)}, ${Math.round(loc.y)})（只读镜像不回写磁盘）。`, false);
        }
        mState.draggingNodeId = -1;
        renderPlaceList();
        renderPlaceInspector();
      }
    });
  }

  /* ---------------- 动画与时钟循环 ---------------- */
  let mirrorRaf = null;
  function startMirrorLoop() {
    if (mirrorRaf) return;
    const tick = () => {
      const panel = $("ring-mirror99");
      const topoPanel = $("tab-topology");
      const isVisible = panel && panel.classList.contains("active") && topoPanel && topoPanel.classList.contains("active");
      if (isVisible) {
        mState.dashPhase = (mState.dashPhase + 0.65) % 240;
        if (mState.simulating && mState.activeRoute && mState.activeRoute.steps.length) {
          mState.simProgress += 0.0042;
          if (mState.simProgress >= 1) {
            mState.simProgress = 1;
            mState.simulating = false;
            updateSimHint();
            renderRouteSummary();
          } else {
            updateSimHint();
            const hintEl = document.querySelector(".w98-sim-hint");
            const fillEl = document.querySelector(".w98-progress-fill");
            if (hintEl) hintEl.textContent = mState.simHint;
            if (fillEl) fillEl.style.width = `${Math.round(mState.simProgress * 100)}%`;
          }
        }
        if (mState.ghostActive && mState.anomalyMode) {
          stepGhostAnimation();
        }
        drawMirrorCanvas();
      }
      mirrorRaf = requestAnimationFrame(tick);
    };
    mirrorRaf = requestAnimationFrame(tick);

    setInterval(() => {
      mState.clockSecOffset += 1;
      const clk = $("m99InternalClock");
      if (clk) clk.textContent = formatSimClock();
    }, 1000);
  }

  /* ---------------- 初始化绑定 ---------------- */
  function initMirror1999() {
    if (mState.initialized) return;
    if (!$("m99Window")) return;
    mState.initialized = true;

    cloneBaseGraph();

    // 填充起终点下拉框
    const startSel = $("m99StartSelect");
    const endSel = $("m99EndSelect");
    if (startSel && endSel) {
      const opts = BASE_LOCATIONS.map((n) => `<option value="${n.id}">${esc(n.name)}</option>`).join("");
      startSel.innerHTML = opts;
      endSel.innerHTML = opts;
      startSel.value = "0";
      endSel.value = "7";

      startSel.addEventListener("change", () => {
        mState.startId = Number(startSel.value);
      });
      endSel.addEventListener("change", () => {
        mState.endId = Number(endSel.value);
      });
    }

    const modeSel = $("m99ModeSelect");
    if (modeSel) {
      modeSel.addEventListener("change", () => {
        mState.travelMode = modeSel.value;
      });
    }

    const swapBtn = $("m99BtnSwap");
    if (swapBtn) {
      swapBtn.addEventListener("click", () => {
        const tmp = mState.startId;
        mState.startId = mState.endId;
        mState.endId = tmp;
        syncAllUI();
      });
    }

    const calcBtn = $("m99BtnCalc");
    if (calcBtn) {
      calcBtn.addEventListener("click", () => {
        calculateRoute(mState.anomalyMode);
      });
    }

    const simBtn = $("m99BtnSimWalk");
    if (simBtn) {
      simBtn.addEventListener("click", startOrToggleSimulation);
    }

    const btnAnom = $("m99BtnAnomaly");
    if (btnAnom) {
      btnAnom.addEventListener("click", () => toggleAnomalyMode(true));
    }

    const btnReset0630 = $("m99BtnReset0630");
    if (btnReset0630) {
      btnReset0630.addEventListener("click", () => toggleAnomalyMode(false));
    }

    // 左侧 3 个原版 Java 选项卡
    document.querySelectorAll(".w98-side-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        mState.leftTab = btn.dataset.m99tab;
        syncAllUI();
      });
    });

    // 地点导览分类筛选
    document.querySelectorAll("[data-m99-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        mState.catFilter = btn.dataset.m99Cat;
        document.querySelectorAll("[data-m99-cat]").forEach((b) => b.classList.toggle("active", b === btn));
        renderPlaceList();
      });
    });

    // 校园管理：地图编辑模式 + 一键复现自主拖拽
    const btnEdit = $("m99BtnEditMode");
    if (btnEdit) {
      btnEdit.addEventListener("click", () => toggleEditMode());
    }
    const btnGhostDemo = $("m99BtnGhostEdit");
    if (btnGhostDemo) {
      btnGhostDemo.addEventListener("click", () => {
        if (!mState.anomalyMode) toggleAnomalyMode(true);
        toggleEditMode(true);
      });
    }
    const btnUnblockAll = $("m99BtnUnblockAll");
    if (btnUnblockAll) {
      btnUnblockAll.addEventListener("click", () => {
        if (mState.anomalyMode) {
          pushLog("操作被拦截：02:14 镜像处于只读覆写状态，无法手动解除施工封路，请执行 06:30 校验。", true);
          return;
        }
        mState.roads.forEach((r) => { r.blocked = false; });
        pushLog("已解除全部手动施工封路，恢复 31 条道路全线通行。", false);
        calculateRoute(false);
        renderRoadsManageList();
        renderStatusBar();
        drawMirrorCanvas();
      });
    }

    // Win98 标题栏三键（_ □ ×）
    const btnMin = $("m99WinMin");
    const btnMax = $("m99WinMax");
    const btnClose = $("m99WinClose");
    if (btnMin) {
      btnMin.addEventListener("click", () => {
        pushLog("[只读镜像] 归档审阅窗口已锁定，禁止最小化。", false);
      });
    }
    if (btnMax) {
      btnMax.addEventListener("click", () => {
        mState.showRoadLabels = !mState.showRoadLabels;
        pushLog(mState.showRoadLabels ? "已显示地图道路里程标签。" : "已隐藏常规里程标签（保留封路警示）。", false);
        drawMirrorCanvas();
      });
    }
    if (btnClose) {
      btnClose.addEventListener("click", () => {
        mState.openMenu = null;
        renderDropdownMenus();
        mState.dialogMode = mState.anomalyMode ? "delete_lin" : "normal_close";
        if (mState.anomalyMode) {
          pushLog("触发退出指令：弹出异常确认对话框《是否永久删除节点【林致远】？》", true);
        }
        renderInFrameDialog();
      });
    }

    // Win98 菜单栏下拉交互
    document.querySelectorAll(".w98-menu-trigger").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const key = btn.dataset.m99Trigger;
        mState.openMenu = mState.openMenu === key ? null : key;
        renderDropdownMenus();
      });
    });

    document.querySelectorAll("[data-m99-cmd]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const cmd = btn.dataset.m99Cmd;
        mState.openMenu = null;
        renderDropdownMenus();
        if (cmd === "view_maptxt") {
          mState.dialogMode = "maptxt";
          renderInFrameDialog();
        } else if (cmd === "reload_0630") {
          toggleAnomalyMode(false);
        } else if (cmd === "enter_0214") {
          toggleAnomalyMode(true);
        } else if (cmd === "toggle_labels") {
          mState.showRoadLabels = !mState.showRoadLabels;
          drawMirrorCanvas();
        } else if (cmd === "calc_route") {
          mState.leftTab = "nav";
          calculateRoute(mState.anomalyMode);
          syncAllUI();
        } else if (cmd === "open_manage") {
          mState.leftTab = "manage";
          syncAllUI();
        } else if (cmd === "toggle_edit") {
          mState.leftTab = "manage";
          toggleEditMode();
        } else if (cmd === "about") {
          mState.dialogMode = "about";
          renderInFrameDialog();
        } else if (cmd === "jump_dossier") {
          if (window.ZMS_NAV && window.ZMS_NAV.openDossier) {
            window.ZMS_NAV.openDossier("ZMS-XUN-002");
          }
        }
      });
    });

    document.addEventListener("click", () => {
      if (mState.openMenu) {
        mState.openMenu = null;
        renderDropdownMenus();
      }
    });

    // 底部档案跳转按钮
    const jumpDossierBtn = $("m99JumpDossierBtn");
    if (jumpDossierBtn) {
      jumpDossierBtn.addEventListener("click", () => {
        if (window.ZMS_NAV && window.ZMS_NAV.openDossier) {
          window.ZMS_NAV.openDossier("ZMS-XUN-002");
        }
      });
    }

    bindCanvasEvents();

    // 初始加载默认路径：南大门 → 图书馆
    pushLog("已挂载 302 机房 14 号机只读磁盘镜像（map.txt：16 节点 / 31 条道路）。", false);
    calculateRoute(false);
    syncAllUI();
    startMirrorLoop();
  }

  window.ZMS_MIRROR99 = {
    init: initMirror1999,
    redraw: drawMirrorCanvas,
    enterAnomaly: () => toggleAnomalyMode(true),
    reset0630: () => toggleAnomalyMode(false),
    _testDijkstra: (s, e, m) => {
      cloneBaseGraph();
      return runDijkstra(s, e, m || "SHORTEST_WALK");
    }
  };

  document.addEventListener("DOMContentLoaded", initMirror1999);
})();
