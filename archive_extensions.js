/* ==========================================================================
   镇魔司 · 东海署（0717 绝密专班）扩展功能模块
   包含：
     1. 1978–2026 表里双轨编年总卷（chronicle · 23 处关键节点）
     2. 0717 封存纸质物证高写实扫描件图录（8 件纯前端 Canvas 实景仿真渲染）
     3. 声谱与无线电证物鉴真台（4 组信道 · Web Audio 安全响度合成 + 实时示波/瀑布声谱仪）
     4. 东海夜间异常自查与《06:30 守夜处置指引》动态生成台
     5. 现实凌晨 02:00–04:00 低潮期静默监测彩蛋（含日间校验演练开关）
   纯静态零外部依赖 · 严守红头宣纸美学、零跳脸与镇魔司常驻蓝徽铁律
   ========================================================================== */

(function () {
  "use strict";

  /* ========================================================================
     一、结构化档案数据（严格对齐 ZMS_DATA，零出戏措辞）
     ======================================================================== */
  window.ZMS_EXT = {
    chronicle: [
      {
        year: "1978",
        date: "1978 年",
        era: "origin",
        pivot: "双环筑基",
        pivotClass: "g-jia",
        surfaceAgency: "东海市政建委 · 高教基建办",
        surfaceTitle: "东海理工学院新校区回填动工，全市十六处市政排涝闸同步落成",
        surfaceDesc: "对外宣称填平旧「岳溪村」废弃水库洼地兴建高校校园，并在盆地外围修建 16 处常规防汛排涝水闸，完善主城排水体系。",
        secretTitle: "古岳溪盆地「内外双环」水文镇煞体系秘密奠基",
        secretDesc: "经旧制治水专班密勘，16 处外环古水闸基础混凝土层普遍掺入微克级天然辰砂骨料，以盆地水网压制地底古水脉。",
        dossiers: ["ZMS-YUAN-001"],
        people: ["PER-CMD-01", "PER-TEC-02"]
      },
      {
        year: "1989",
        date: "1989-11-18",
        era: "origin",
        pivot: "首次挖穿",
        pivotClass: "g-jue",
        surfaceAgency: "东海理工基建科 · 市防汛办",
        surfaceTitle: "明月湖景观清淤突发塌方停工，旧岳溪桥涵洞封填整修",
        surfaceDesc: "校内公告称明月湖清淤工程因地质软土塌陷暂停；同期市防汛办封闭环城旧岳溪桥下方废旧涵洞。",
        secretTitle: "89·11 测绘事故：挖穿深水空洞、5 名测绘员失踪与 0717 专班常驻",
        secretDesc: "清淤作业挖穿 -12.0m 低温空洞与古水脉；陆振海奉调筹建 0717 常驻专班，指导校方按 16 建筑闭环重构校园，周明德纳入驻校联络；实验楼负一层秘密录得盒带 TAPE-LAB-07。",
        dossiers: ["ZMS-YUAN-001", "ZMS-XUN-008"],
        people: ["PER-CMD-01", "PER-LIA-01"],
        evidence: "EV-1999-01"
      },
      {
        year: "1999",
        date: "1999-11-19 ~ 21",
        era: "origin",
        pivot: "算法显形",
        pivotClass: "g-jue",
        surfaceAgency: "东海理工学院校园信息中心",
        surfaceTitle: "《智慧校园导航系统 v1.0》正式发布，随后以“错别字缓存故障”维护",
        surfaceDesc: "教学楼 3 报告厅发布会中途因大屏显示故障临时切断投影；次日信息中心称主创林致远意外失联，302 机房 14 号老旧 CRT 贴条停用。",
        secretTitle: "第 17 节点【岳泳馆 (558,456)】寄生 map.txt，林致远写死 06:30 校验后失踪",
        secretDesc: "发布会第 14 分 08 秒算法首现未编写「施工封路」；林致远于 11-20 凌晨携终端踏上湖心木栈道失踪；次日 02:30 物理断电的 302 机房 14 号机以工号 990417 自主拖动节点，周明德封存终端并保留每日 06:30 强清底线。",
        dossiers: ["ZMS-YUAN-001", "ZMS-XUN-002"],
        people: ["PER-LIA-99", "PER-LIA-01"],
        evidence: "EV-1999-01"
      },
      {
        year: "1999",
        date: "1999-12-03 ~ 10",
        era: "origin",
        pivot: "镜像与病症",
        pivotClass: "g-yi",
        surfaceAgency: "东海理工校医院 · 体育场馆中心",
        surfaceTitle: "冬季三名学生突发受寒住院，游泳馆改制 21:00 提前清场检修",
        surfaceDesc: "校医院封存冬季夜班观察记录并将值班医师陈明调离；游泳馆以恒温循环水泵消毒为由实行 21:00 强制锁馆。",
        secretTitle: "校医院 #112 首批「干燥溺水」病例与游泳馆第 9 泳道（岳-09）实证",
        secretDesc: "陈明冒死用 Hi8-DV 录下 34.2℃ 低温、衣发全干却双肺满水与心电畸变铁证；闭馆巡检证实东区游泳馆第 9 泳道系明月湖 (558,456) 之现实水文镜像出口。",
        dossiers: ["ZMS-ZHENG-003", "ZMS-MAI-004"],
        people: ["PER-LIA-02", "PER-TEC-03", "PER-LIA-01"]
      },
      {
        year: "2005",
        date: "2005-11-18",
        era: "spill",
        pivot: "破墙决口",
        pivotClass: "g-yi",
        surfaceAgency: "东海理工保卫处 · 后勤集团",
        surfaceTitle: "东区寝室连廊拆除旧声控灯改常明灯，东区排污管并入市政总管",
        surfaceDesc: "后勤以声控开关受潮误触发为由改造连廊照明；同期学校东区生活排污管道并入老城区市政排涝总网。",
        secretTitle: "030417 无主刷卡、09 号快递柜空盒与第一食堂 -0.00 元流水",
        secretDesc: "四路红外监控拍下 135m 仅步行寝室连廊无人亮灯与湿脚印、宿舍 1 连续入内无外出记录及 0.00kg / 4.1℃ 低温空盒；异常借东区排污暗渠正式冲出校园围墙。",
        dossiers: ["ZMS-MAI-005"],
        people: ["PER-LIA-01"],
        evidence: "EV-2005-02"
      },
      {
        year: "2006",
        date: "2006-07-19",
        era: "spill",
        pivot: "主城首战",
        pivotClass: "g-yi",
        surfaceAgency: "东海市公安局（东公通〔2006〕0719）",
        surfaceTitle: "暴雨夜老城区 3 号排涝泵站管网反水机电短路，已连夜抢修封堵",
        surfaceDesc: "市局通报强降雨致地下排涝管网反水，值班人员安全转移，未影响周边居民生活。",
        secretTitle: "0717 外勤一队居民区 18m 红线内低噪实弹清剿并 42m³ C30 封渠",
        secretDesc: "韩骁率一队携热成像突入断电 B2 泵房，以 DCZ-05S / DBZ-95C 精准击散 3 处 4.1℃ 逆重力冷源，赵铁军浇筑 42m³ C30 速凝混凝土永久封死 03 号支渠；声纳首次告警其余古闸松动。",
        dossiers: ["ZMS-MAI-006"],
        people: ["PER-FLD-A1", "PER-TEC-02", "PER-CMD-04"]
      },
      {
        year: "2008",
        date: "2008-11-20",
        era: "spill",
        pivot: "常规弹失效",
        pivotClass: "g-bing",
        surfaceAgency: "轨道交通公安（东公轨通〔2008〕1120）",
        surfaceTitle: "地铁 1 号线夜间空载联调因信号故障紧急制动，已复位恢复",
        surfaceDesc: "官方辟谣称 0104 次联调列车仅发生信号联锁保护停车，无人员伤亡。",
        secretTitle: "幽灵「岳溪站」实勘受挫与《东镇密字〔2008〕001 号》军工升级立项",
        secretDesc: "祁卫东率七组实证 DBP87 钢芯弹效能为 0%、DBZ-95C 衰减至 31%，被迫远程触发 302 机房校验强清关门撤离；陆振海签发 001 号密令立项钨朱砂穿甲弹（DBZ-191C）并备案空军 ZG-17 打击机制。",
        dossiers: ["ZMS-MAI-007"],
        people: ["PER-FLD-G1", "PER-CMD-01", "PER-LIA-01"]
      },
      {
        year: "2009",
        date: "2009-12-03",
        era: "spill",
        pivot: "市民医学扩散",
        pivotClass: "g-yi",
        surfaceAgency: "市卫生局 · 市公安局（东卫公通〔2009〕1203）",
        surfaceTitle: "强寒潮致零星夜间通勤人员突发非典型急性肺水肿，排除传染病",
        surfaceDesc: "卫健与公安联合安抚公众，称市一院三例急诊系低温冷空气诱发，患者均在院救治。",
        secretTitle: "非高校市民 #09-411~413 群体干燥溺水与陈明 304 室 MiniDV 铁证",
        secretDesc: "距 1999 校医院首案整整十年，普通市民于旧岳溪桥及夜班公交发病；陈明留证后卷宗密移 0717，秦婉清主持秘密医学收容并确立《替身鉴别三原则》。",
        dossiers: ["ZMS-ZHENG-003"],
        people: ["PER-LIA-02", "PER-TEC-03"],
        evidence: "EV-2009-04"
      },
      {
        year: "2010",
        date: "2010-11-20",
        era: "spill",
        pivot: "确认总阀门",
        pivotClass: "g-jia",
        surfaceAgency: "东海理工保卫处 · 实验设备处",
        surfaceTitle: "实验楼负一层废旧配线间防潮砌墙封闭，淘汰磁带与旧电话线清理",
        surfaceDesc: "校方按老旧配线间潮湿积水隐患实施常规封闭改造。",
        secretTitle: "TAPE-LAB-07 声谱证实明月湖遥控 16 古闸，断电 302 铜缆突发 990417 回拨",
        secretDesc: "沈砚秋与周明德解译 1989 声呐母带，确认 00:14:08 显影 558,456 -12m 且同步唤醒全市 16 古闸；0.00V 断电铜缆竟传来 990417 失真警告“把门关上，别让它连上外环”，周明德当夜砌墙断缆。",
        dossiers: ["ZMS-XUN-008"],
        people: ["PER-TEC-01", "PER-LIA-01"]
      },
      {
        year: "2012",
        date: "2012-08-14",
        era: "spill",
        pivot: "供水线保卫战",
        pivotClass: "g-bing",
        surfaceAgency: "东海市水务集团（东水应通〔2012〕0814）",
        surfaceTitle: "台风暴雨致原水浊度超标，滨海旧水厂凌晨临时停水反冲洗",
        surfaceDesc: "水务集团公告因台风影响对沉淀滤池紧急清洗，06:30 起全城恢复正常供水。",
        secretTitle: "二队首秀 QBS-09 朱砂盐霰弹破雾，1200L HgS 封池守住 1/3 全城供水",
        secretDesc: "顾长风率二队顶台风强攻 4# 沉淀滤池，首次实战启用 DJP-06Z 破开 4.1℃ 低温黑雾并点杀池底双冷核，赵铁军注剂封死 02 号滨海东闸；寒脉自此转向西郊 08 号古水库与 14 号港口西闸蓄能。",
        dossiers: ["ZMS-MAI-009"],
        people: ["PER-FLD-B1", "PER-TEC-02"]
      },
      {
        year: "2014",
        date: "2014-11-20",
        era: "city",
        pivot: "全城导航劫持",
        pivotClass: "g-yi",
        surfaceAgency: "东海交警支队（东公交明〔2014〕1120）",
        surfaceTitle: "强辐射团雾致部分手机及车载导航漂移误报施工，请以实地标牌为准",
        surfaceDesc: "交警呼吁夜间雾天驾驶切勿盲从地图软件，已协调地图厂商修复定位异常。",
        secretTitle: "环城高架 6 处匝道算法锁红逼入「岳溪立交 (-12m)」，挂倒档成唯一生路",
        secretDesc: "沈砚秋抓包还原私家车苏E·7492K 高程跌至 -12.0m 失联与网约车东A·D8312 挂 R 档双闪硬退生还铁证；事后回溯证实 990417 外环编辑篡改轨迹亦始于 2014 年。",
        dossiers: ["ZMS-XUN-010"],
        people: ["PER-TEC-01", "PER-CMD-04"]
      },
      {
        year: "2016",
        date: "2016-11-18",
        era: "city",
        pivot: "首次空军打击",
        pivotClass: "g-bing",
        surfaceAgency: "市公安局 · 防汛指挥部（东公联通〔2016〕1118）",
        surfaceTitle: "西郊山区开展夜间防汛及航空实弹联合演训，外围 5 公里临时禁行",
        surfaceDesc: "公安与防汛部门按程序发布夜间联合演训交通管制通告，提前清场无人山谷。",
        secretTitle: "东联密令〔2016〕08 号：OP-01 激光照射引导「长空一号」双弹 ZG-17 汽化清除",
        secretDesc: "08 号西郊古水库溃封涌出 14.2m 极寒聚合体；驻军 5km 净空，程砺（洞幺）1.8km 高地锁死 PRF 1688 激光编码，空军防区外双发 ZG-17 复合朱砂温压弹精准命中使冷核归零。",
        dossiers: ["ZMS-MAI-011"],
        people: ["PER-CMD-01", "PER-FLD-OP1", "PER-CMD-04"],
        evidence: "EV-2016-05"
      },
      {
        year: "2017",
        date: "2017-10-29",
        era: "city",
        pivot: "广电载波劫持",
        pivotClass: "g-bing",
        surfaceAgency: "东海广播电视总台（06:30 早间致歉公告）",
        surfaceTitle: "发射塔夜间并网切换及大雾致东海一套、FM 95.6 出现短暂测试误播",
        surfaceDesc: "02:11 新闻称全市十六闸一切正常；06:30 总台平淡致歉称凌晨 02:14–02:17 仅系并网测试画面。",
        secretTitle: "异常首次寄生有线前端与 FM 95.6，撕毁真警报撤回并暴露 990417 外环篡改",
        secretDesc: "02:14 直播句中骤断并点名 04/05/06/07/09/10/14 七闸开启（02/03/08 保持封控），暴力撕断值班员暗红警示覆写黑屏撤回；沈砚秋在 2.2–6.8 kHz 频谱还原『OP: 990417 -> OUTER RING』，即发 1978 测绘库协查令并转 14 号油库区零火花防爆预案。",
        dossiers: ["ZMS-XUN-012"],
        people: ["PER-TEC-01", "PER-CMD-01", "PER-CMD-04", "PER-LIA-01"],
        evidence: "EV-2017-06"
      },
      {
        year: "2018",
        date: "2018-09-15",
        era: "city",
        pivot: "原图交接",
        pivotClass: "g-jia",
        surfaceAgency: "东海理工图书馆 · 保卫处",
        surfaceTitle: "图书馆负一层旧建校基建图纸整理入库，原保卫科长办理退休交接",
        surfaceDesc: "校方例行清理老旧基建蓝图库，对渗水潮湿的负一层书库增设抽湿设备。",
        secretTitle: "周明德退前密交 1978 普鲁士蓝原图，实测 14 号港口西闸偏移 Δ+14.8m",
        secretDesc: "周明德于退休前夜携 0717 沈砚秋重返图书馆负一层，交出 1978 原始双环测绘总图；比对证实自 2014 年起 990417 持续向明月湖拖偏外环节点，14 号港口西闸偏位 Δ+14.8m 逼近油库红线，交接现场骤冷至 4.1℃ / RH 99%。",
        dossiers: ["ZMS-XUN-014"],
        people: ["PER-LIA-01", "PER-TEC-01"],
        evidence: "EV-2018-07"
      },
      {
        year: "2020",
        date: "2020-03-11",
        era: "city",
        pivot: "油库冷焊",
        pivotClass: "g-bing",
        surfaceAgency: "东海港务局 · 市应急局（东港封通〔2020〕0311）",
        surfaceTitle: "东海港西区危化储罐外围老旧管网隐患排查，凌晨临时封港停航",
        surfaceDesc: "港务与应急部门联合公告对西区废弃船坞及防汛闸口实施无明火封堵检修，确保油库安全。",
        secretTitle: "14 号港口西闸干船坞零火花防爆攻坚：双人 0.5s 破壳穿核与冷焊永封",
        secretDesc: "因距 12 万 m³ 原油储罐不足 95m 且 LEL 油气超标，严禁空军温压打击与明火电弧。防爆 UGV-02 以 2.0–8.0℃ 窄温窗热像锁定硬化盐壳内双核；韩骁与祁卫东换装低焰消音 QBZ-191 实施 0.5s 破壳—穿核协同，G-02 耳机进水险情由 QLG-10A 朱砂烟幕抢出 10 秒撤离窗，赵铁军随后以铜铍无火花锁具与液态 HgS 泡沫冷焊永封 14 号西闸。",
        dossiers: ["ZMS-MAI-015"],
        people: ["PER-FLD-A1", "PER-FLD-G1", "PER-TEC-02", "PER-CMD-04"]
      },
      {
        year: "2021",
        date: "2021-11-20",
        era: "city",
        pivot: "白昼停摆",
        pivotClass: "g-jue",
        surfaceAgency: "市通信管理局 · 公安交警（东通安明〔2021〕1120）",
        surfaceTitle: "市政通信骨干网早间割接异常致中心大屏、地铁 PIDS 与导航短暂误显",
        surfaceDesc: "官方声明早高峰 06:30–06:47 市政公共信息屏短暂错乱系时钟同步故障，已于 06:47 全面恢复。",
        secretTitle: "连续 8,036 日的 06:30 校验首次停摆 17 分钟，熔断前 0.3s 异常快照外泄",
        secretDesc: "1999 失踪案 22 周年清晨 06:30 校验首次挂死，白昼中心广场 LED、地铁 1 号线与早高峰导航全城锁红显形【岳泳馆】且气温骤跌 4.1℃；0717 物理熔断 302 保留监测铜缆硬压至 06:47 恢复，断缆前 0.3 秒一份核心异常拓扑快照外泄，全城自此筹备夜间导航降频管制。",
        dossiers: ["ZMS-XUN-016"],
        people: ["PER-CMD-01", "PER-TEC-01", "PER-CMD-04"]
      },
      {
        year: "2025",
        date: "2025-11-19",
        era: "modern",
        pivot: "哈希穿透",
        pivotClass: "g-yi",
        surfaceAgency: "市自然资源和规划局 · 通管局（东规导通〔2025〕1119）",
        surfaceTitle: "全市试行每日 02:00–06:30 夜间导航低精度（±300m）电磁防干扰管制",
        surfaceDesc: "对外宣称出于海港导航安全与夜间低空测绘演练需求，临时降低民用定位精度。",
        secretTitle: "计算机系学生苏念拼出外环，1999 软盘与 2021 停摆快照 SHA-256 100% 吻合",
        secretDesc: "苏念从开源数据反推出全市 16 处古闸闭合环，并自 1999 旧软盘提取出与 2021 停摆 0.3s 泄露快照 100% 吻合之哈希值；凌晨 02:14 其手机穿透全城 ±300m 模糊圈精准锁死宿舍床位 0.4m，并弹出 1999 风格警告“天亮前请勿编译此源码”。",
        dossiers: ["ZMS-XUN-017"],
        people: ["PER-LIA-03", "PER-TEC-01", "PER-CMD-04"]
      },
      {
        year: "2025–2026",
        date: "2025–2026 凌晨",
        era: "modern",
        pivot: "民用微观渗溢",
        pivotClass: "g-yi",
        surfaceAgency: "各民用平台客服 · 市政通管窗口",
        surfaceTitle: "零星市民报障夜间定位漂移、智能家居固件及地库充电桩偶发误报",
        surfaceDesc: "均按常规民用通信多径效应、旧小区水压回流或车机软件缓存异常分散安抚处理。",
        secretTitle: "民档 01–15 号汇总：全城日常消费电子与网联汽车呈现低潮微观穿透",
        secretDesc: "涵盖校园 9 宗与市区 6 宗实录（热水器 4.1℃ 倒灌、地铁 1 号线锁死 K12+558、干床手表 -12m、空客厅红外监控显示卧室门内第 2 台观看端、地库空新能源车后排 68kg 自扣安全带并同步次晨 07:30 导航），0717 持续死守 06:30 全局校验底线。",
        dossiers: ["ZMS-MIN-013"],
        people: ["PER-TEC-03", "PER-CMD-04"]
      },
      {
        year: "2026",
        date: "2026-03-14",
        era: "modern",
        pivot: "镜像觉醒",
        pivotClass: "g-jue",
        surfaceAgency: "东海理工后勤与信息中心",
        surfaceTitle: "学生公寓凌晨局部空开跳闸断电检修，涉事学生配合安全核查",
        surfaceDesc: "校方称寝室配电箱漏保误动作并例行排查违规电器，天亮前恢复供电。",
        secretTitle: "离线重编译触发跨 27 年双向回写，定性「990417 电子镜像体」唤醒外环",
        secretDesc: "苏念于飞行模式离线重编译 CampusNav.java 触发双向回写 302-14 号机并拦截 Ctrl+C；常量池解包出真林致远遗留回声，证实 27 年间改图者实为湖底拓印之「990417 电子镜像体」。镜像体借现代 JVM 唤醒外环诸闸（02/03/08/14 严守既封），0717 强断宿舍总闸保护问询苏念并提请一级响应。",
        dossiers: ["ZMS-XUN-018"],
        people: ["PER-LIA-03", "PER-TEC-01", "PER-CMD-01"]
      },
      {
        year: "2026",
        date: "2026-06-18",
        era: "modern",
        pivot: "多域联防",
        pivotClass: "g-bing",
        surfaceAgency: "防汛指挥部 · 海事局（东汛联演〔2026〕0618）",
        surfaceTitle: "东海近海及防汛外环开展海陆空实弹联合演训，外围 5 公里净空净海",
        surfaceDesc: "民航改道与海事 VTS 净海通告同步发布，对外通报凌晨演训圆满完成、无次生影响。",
        secretTitle: "三阶段海陆空体系化联防斩断 01/15/16 闸与海底暗河，防汛光缆突发倒灌",
        secretDesc: "完成 NOTAM/FSCL/VTS 净海后转入三阶段作战：EW 白噪压制 14s 遭 853Hz 借物理水脉刺穿；PHL-191 50km 外三仰角 MRSI 齐射 BRE-17Z 配合翼龙-2 4500m 俯拍同秒截断 01/15/16 闸；海军被动声呐浮标阵 LOFAR 谱锁定 -24m 暗河以朱砂深弹震塌。BDA 回稳 19.6℃ 瞬间，物理超压反将残余脉冲顺军地防汛光缆倒灌主城环网，第 16 号市区节点离线。",
        dossiers: ["ZMS-MAI-019"],
        people: ["PER-CMD-01", "PER-FLD-OP1", "PER-FLD-B1", "PER-TEC-01", "PER-CMD-04"]
      },
      {
        year: "2026",
        date: "2026-08-19",
        era: "modern",
        pivot: "湖底显碑",
        pivotClass: "g-jue",
        surfaceAgency: "东海市政务大数据中心（东数通〔2026〕0819）",
        surfaceTitle: "市政核心光缆迁移及高温蓄水调度，明月湖景观区临时围挡清淤",
        surfaceDesc: "对外宣称市政地理底座升级导致短时地图漂移，明月湖因汛后清淤放水暂时封闭环湖步道。",
        secretTitle: "990417 启动全城地图编辑模式：余 12 闸离线、全城偏移 +47.4m、湖面暴跌 -11.6m",
        secretDesc: "电子镜像体倒灌政务网后启动全城地图编辑模式，外环剩余 12 闸全部离线（02/03/08/14 既封孤岛岿然不动），全城路网向湖心收缩 +47.4m，明月湖水位暴跌 -11.6m 露出 1978 旧岳溪村青石桥墩与 -11.8m 基准碑。退而不休的周明德亮出 1999 原封条，0717 批复于 27 周年夜启封 302-14 号机。",
        dossiers: ["ZMS-MAI-020"],
        people: ["PER-LIA-01", "PER-CMD-01", "PER-FLD-A1", "PER-TEC-02", "PER-CMD-04"]
      },
      {
        year: "2026",
        date: "2026-11-19 深夜",
        era: "modern",
        pivot: "启封 302 机房",
        pivotClass: "g-jue",
        surfaceAgency: "东海理工教学楼 2 · 夜间断电封控",
        surfaceTitle: "教学楼 2 三层老旧机房夜间线路改造，楼宇实行临时门禁管控",
        surfaceDesc: "校内仅发布教学楼 2 深夜例行配电检修通知，未向师生开放三层通道。",
        secretTitle: "27 周年夜启封 302-14 号机 0.00V 重燃，执行 ANCHOR_17_STATIC_LOCK 静态锚定",
        secretDesc: "周明德亲手撕开 1999 原封条，0.00V 断电的 14 号 CRT 自行绿屏并与 990417 镜像体同屏争夺光标；02:14 苏念精准切入底层扇区 0x990417 解锁林致远 1999 补丁与遗留语音，顶着 4.1℃ 结霜按下回车执行静态锚定，CRT 收束熄屏，室温回升 16.4℃。",
        dossiers: ["ZMS-XUN-021"],
        people: ["PER-LIA-01", "PER-LIA-03", "PER-LIA-99", "PER-TEC-01"]
      },
      {
        year: "2026",
        date: "2026-11-20 06:30",
        era: "modern",
        pivot: "归档静默",
        pivotClass: "g-jia",
        surfaceAgency: "东海交通广播 FM 98.6 · 0717 归档结案",
        surfaceTitle: "06:30 早间广播全面解除全城夜间导航降频管制，东海早高峰恢复如常",
        surfaceDesc: "FM 98.6 播报夜间电磁防干扰试行期结束，全市导航定位、地铁 1 号线与明月湖生态水位全面恢复常态。",
        secretTitle: "《东镇结字〔2026〕0717 号》永久静默归档，基准终端定格“主节点总数：17（正常）”",
        secretDesc: "27 周年黎明 06:30 核验：全市 16 处古水闸全绿 18.8℃ / 路网偏移 0.00m / 50Hz 与 853Hz 归零，东海理工 CampusNav v2.4 蓝徽稳固；陆振海签发《东镇结字〔2026〕0717 号》解除一级战备转入永久静默观察。东海市基础地理基准终端平静写出：东海市主节点总数：17（状态：正常） / 欢迎来到东海市。",
        dossiers: ["ZMS-YUAN-022"],
        people: ["PER-CMD-01", "PER-CMD-04", "PER-LIA-01", "PER-LIA-03"],
        evidence: "EV-2026-08"
      }
    ],

    /* 8 件物理封存物证元数据（视觉原件由高写实 Canvas 引擎逐像素生成） */
    artifacts: [
      {
        id: "EV-1999-01",
        code: "证物编号：0717-EV-1999-01",
        title: "1999-11-19 林致远母带盒背面圆珠笔手写便签（影印原件）",
        source: "东海理工教学楼 3 报告厅遗留磁带盒 · 1999-11-20 移交",
        medium: "泛黄横格便签纸 · 蓝黑圆珠笔手书 · 240dpi 彩色平板扫描",
        dossierId: "ZMS-YUAN-001",
        clueHint: "便签左下角清晰留存工号索引 990417 及 302 机房 14 号机坐标线索。",
        forensics: [
          "纸张鉴定：1999 年校内印刷厂制 16 开横格便签撕页，顶部锯齿撕口与折痕经光学透扫完全吻合。",
          "字迹与墨水：国产 0.7mm 蓝色油性圆珠笔急书，第 2 行“游泳馆”遭重笔划改写为“岳泳馆”，书写压力显示极度紧张。",
          "异常附着：左下角纸缘检出微量 4.1℃ 冷凝水晕痕，干燥后纸纤维呈轻微起皱。"
        ],
        width: 780,
        height: 540
      },
      {
        id: "EV-2005-02",
        code: "证物编号：0717-EV-2005-02",
        title: "东海理工第一食堂凌晨 POS 热敏消费流水单（-0.00 元原件）",
        source: "第一食堂 2 号窗口凌晨收银机纸卷 · 2005-11-18 保卫处封存",
        medium: "58mm 窄幅热敏票据纸 · 锯齿撕口 · 冷凝水晕染残片",
        dossierId: "ZMS-MAI-005",
        clueHint: "卡号 030417 与同夜宿舍 1 门禁连续刷卡入内记录完全一致。",
        forensics: [
          "终端核验：第一食堂后厨与窗口于 20:30 已物理断电清场，但 POS-0104 在 03:09:41 自行吐出完整热敏单。",
          "交易异象：金额栏出现系统逻辑绝无可能生成的负零值“-0.00 元”，卡号 030417 在校内一卡通总库显示“挂起未登记”。",
          "物理特征：票据右侧存在典型热敏打印头细白断针线，底部条码旁留有极淡的冷凝水渍。"
        ],
        width: 520,
        height: 760
      },
      {
        id: "EV-2005-03",
        code: "证物编号：0717-EV-2005-03",
        title: "宿舍 1 楼下 09 号快递柜热敏电子面单（0.00kg / 4.1℃ 原件）",
        source: "东区公寓宿舍 1 楼下 09 号格口 · 空盒剥离面单",
        medium: "100×150mm 热敏不干胶三联面单 · 透明封箱胶带残痕",
        dossierId: "ZMS-MAI-005",
        clueHint: "取件码 55-84-56 暗合明月湖核心基准坐标，寄件日期跨越至 1999-11-20。",
        forensics: [
          "称重与温控：格口压力传感器与开箱复秤均证实内盒空无一物（0.00 kg），纸盒内壁却凝结 4.1℃ 冷露。",
          "物流时序：热敏面单打印之揽收时间为 1999-11-20 02:14，与林致远踏上湖心木栈道时间分秒不差。",
          "封存记录：经保卫处移交 0717 证物库加盖红条封存戳，严禁二次扫描条码接入联网终端。"
        ],
        width: 600,
        height: 780
      },
      {
        id: "EV-2009-04",
        code: "证物编号：0717-EV-2009-04",
        title: "东海市第一人民医院 304 室《住院体温与生命体征三测单》（#09-412）",
        source: "东海市第一人民医院急诊隔离观察室 · 陈明医师移交原件",
        medium: "医院制式红蓝方格三测单 · 蓝红绘图笔标点 · 湖底细泥指痕",
        dossierId: "ZMS-ZHENG-003",
        clueHint: "卷宗密移编号 DH-091203 盖于表单右下角，记录 34.2℃ 贴底直线与 38bpm 脉搏。",
        forensics: [
          "体征矛盾：三测单蓝叉体温线在 02:00 后直线跌穿 35℃ 刻度并死锁 34.2℃，而患者送诊时全身衣发 100% 干燥。",
          "物证残迹：纸单右下角边缘沾有细微黑灰色粉质泥痕，经显微成分比对与明月湖深水淤泥及旧岳溪桥涵洞底泥同源。",
          "脱敏处理：该单已由 0717 医学收容科从市一院病案库物理抽离并替换为冬季肺水肿常规病历。"
        ],
        width: 820,
        height: 580
      },
      {
        id: "EV-2016-05",
        code: "证物编号：0717-EV-2016-05",
        title: "《东海联合指挥部绝密行动批复单》（东联密令〔2016〕08 号红头影印件）",
        source: "0717 指挥总控机要档案室 · 份号 0003 存档影印",
        medium: "A4 机要红头公文复印件 · 双孔装订痕 · 署长钢笔签批与朱红公章",
        dossierId: "ZMS-MAI-011",
        clueHint: "正文载明激光编码 PRF 1688、长空一号与卷宗号 DH-161118，明确划定主城与油库禁爆红线。",
        forensics: [
          "签批核验：落款蓝黑钢笔手签“同意按一级响应执行。陆振海 2016.11.18 01:20”，经笔迹比对属署长亲批。",
          "印章特征：东海联合指挥部圆形印章左缘因急盖呈轻微缺墨虚边，符合深夜战时现场用印特征。",
          "红线备忘：第 4 条以加粗文字明令严禁将 ZG-17 温压构型用于主城居民区及 14 号东海港油库区。"
        ],
        width: 720,
        height: 920
      },
      {
        id: "EV-2017-06",
        code: "证物编号：0717-EV-2017-06",
        title: "东海广播电视总台《2017-10-29 播控室夜间值班异常日志手写原页》",
        source: "东海广电总台主发射塔播控中心 · 0717 电子取证室查扣原件",
        medium: "广电蓝格硬皮值班登记簿撕页 · 蓝黑钢笔记录 · 后段笔迹急促抖动",
        dossierId: "ZMS-XUN-012",
        clueHint: "日志末栏载明 2.2–6.8 kHz 异常载波移交记录与卷宗编号 DH-171029。",
        forensics: [
          "笔迹变化：02:11 例行记录工整平稳；02:15:58“暗红警示遭强行撕断黑屏覆写撤回”起笔迹显著急促颤抖，可见值班员当时极度惊恐。",
          "硬件佐证：日志证实物理拉下备机切换推子后 FM 95.6 与有线前端仍被异质载波死锁至 02:16:58。",
          "后续处置：06:30 许明澜副署长审定致歉口径播发后，当班日志原页即由沈砚秋带回 0717 声纳室与载波母带同档封存。"
        ],
        width: 800,
        height: 580
      },
      {
        id: "EV-2018-07",
        code: "证物编号：0717-EV-2018-07",
        title: "《1978 古岳溪盆地内外双环水文测绘总图（图书馆负一层红笔批注扫描件）》",
        source: "东海理工图书馆负一层旧基建档案室 · 2018-09-15 周明德移交 0717 原图",
        medium: "1978 氨熏普鲁士蓝晒图 · 2018 朱红油性笔偏位实测标注 · 冷凝潮痕",
        dossierId: "ZMS-XUN-014",
        clueHint: "图幅右翼红圈标注 14 号港口西闸实测偏位 Δ+14.8m，距原油储罐不足 95m 并注明“严禁温压”。",
        forensics: [
          "蓝图溯源：1978 年建校同步晒制之 A1 幅面普鲁士蓝双环工程总图，详标明月湖中心 (558,456) 与外环 16 处古水闸原始方位坐标。",
          "偏位实勘：2018-09-15 交接当夜由周明德与沈砚秋现场叠加 2014–2018 声纳漂移线，实证 14 号港口西闸偏位达 Δ+14.8m，直接促成 2020 干船坞零火花冷焊封闸（DH-200311）。",
          "环境残迹：图纸右下角留存交接当夜地下室骤冷 4.1℃ / RH 99% 产生之东墙渗水波纹印痕。"
        ],
        width: 820,
        height: 580
      },
      {
        id: "EV-2026-08",
        code: "证物编号：0717-EV-2026-08",
        title: "《镇魔司东海署静态锚定结案归档批复》（东镇结字〔2026〕0717 号原件影印）",
        source: "0717 指挥总控机要档案室 · 份号 0001 永久归档原件",
        medium: "A4 机要红头宣纸公文 · 双孔装订 · 陆振海亲笔签批与镇魔司结案朱印",
        dossierId: "ZMS-YUAN-022",
        clueHint: "正文载明静态锚定指令 ANCHOR_17_STATIC_LOCK 及基准终端回执“东海市主节点总数：17（状态：正常）”。",
        forensics: [
          "归档核验：2026-11-20 06:35 由陆振海署长在确认 FM 98.6 解除管制、全市 16 闸全绿 18.8℃ 与 0.00m 偏移归零后亲笔签发，标志东海署解除一级战备转入永久静默观察。",
          "底层记录：文末完整抄录东海市基础地理基准终端 06:35:00 回执原文——未强删第 17 节点，而是以只读锁将其永久静默钉死。",
          "印章特征：镇魔司东海署圆形朱印饱满清晰，无 2016 深夜急盖缺墨现象，系二十七年来首份平静落印之总卷结案文书。"
        ],
        width: 720,
        height: 920
      }
    ],

    /* 4 组双踪示波器调频锁相 × 真实国际摩斯密码解调样本（解出即「玖 · 口令检索」真口令） */
    audioSamples: [
      {
        id: "AUD-171029",
        code: "信道 B · 2017 广电截获载波",
        title: "2017-10-29 东海一套 / FM 95.6 凌晨截获异质载波切片",
        meta: "截获时间：2017-10-29 02:16 ｜ 来源：主发射塔监测端（2.2–6.8 kHz 异常频段）｜ 关联卷宗：东镇档·讯-012",
        brief: "屏幕琥珀虚线为截获的原始参考波形（CH-1）。请调节下方【载波频率】【信号振幅】【相位偏移】使绿色跟踪波形（CH-2）与示例波形基本重合（≥ 88%）或完全锁定（≥ 96%），即可解调隐藏在载波里的真实摩斯电码。",
        targetFreq: 5.4,
        targetAmp: 0.78,
        targetPhase: 2.35,
        harmonicRatio: 0.32,
        harmonicMult: 2.0,
        initFreq: 2.6,
        initAmp: 0.42,
        initPhase: 0.50,
        morsePlain: "DH171029",
        dossierId: "ZMS-XUN-012"
      },
      {
        id: "AUD-LAB07",
        code: "信道 A · 1989 水下声呐母带",
        title: "1989 明月湖实验楼地下室盒式声呐母带（00:14:08 切片）",
        meta: "录制年代：1989-11 ｜ 来源：实验楼负一层旧卡座（50Hz / 853Hz 锁相脉冲）｜ 关联卷宗：东镇档·讯-008",
        brief: "请通过下方三个调谐旋钮逐步逼近 1989 母带第 14 分 08 秒处截获的复合参考波形（CH-1）；吻合度达到 88% 以上时，示波器下方将输出隐藏在低频谐波中的原始摩斯电码，破译后系本母带之绝密索引口令。",
        targetFreq: 3.8,
        targetAmp: 0.68,
        targetPhase: 4.20,
        harmonicRatio: 0.38,
        harmonicMult: 2.5,
        initFreq: 6.4,
        initAmp: 0.35,
        initPhase: 1.15,
        morsePlain: "TAPELAB07",
        dossierId: "ZMS-XUN-008"
      },
      {
        id: "AUD-MED50",
        code: "信道 C · 2009 隔离病房底噪",
        title: "2009 市一院 304 室 MiniDV 听诊器 50Hz 异常回波切片",
        meta: "录制时间：2009-12-03 03:18 ｜ 来源：陈明医师移交磁带（34.2℃ 低温共振段）｜ 关联卷宗：东镇档·症-003",
        brief: "该段音频埋藏于 50Hz 电流基底之下。调节频率、振幅与相位使绿色跟踪波逐步贴合示例波形（CH-1），锁相后将析出一串完整国际摩斯电码，译文可直接用于「玖 · 口令检索」调阅跨库医学密档。",
        targetFreq: 4.6,
        targetAmp: 0.84,
        targetPhase: 1.25,
        harmonicRatio: 0.26,
        harmonicMult: 3.0,
        initFreq: 2.1,
        initAmp: 0.50,
        initPhase: 4.80,
        morsePlain: "DH091203",
        dossierId: "ZMS-ZHENG-003"
      },
      {
        id: "AUD-261119",
        code: "信道 D · 2026 302机房底层回波",
        title: "2026-11-19 教学楼 2 · 302-14 号机 0x990417 隐藏扇区静态锚定回波切片",
        meta: "采集时间：2026-11-20 02:49 ｜ 来源：302 机房 14 号机 0.00V 自启读取磁道 ｜ 关联卷宗：东镇档·讯-021",
        brief: "该段信号采自 27 周年夜启封 14 号 CRT 后触发 0x990417 底层扇区瞬间。调谐下方【载波频率】【信号振幅】【相位偏移】锁合琥珀参考波（≥ 88%），即可解调出真林致远 1999 补丁之静态锚定核心口令。",
        targetFreq: 6.1,
        targetAmp: 0.72,
        targetPhase: 3.55,
        harmonicRatio: 0.28,
        harmonicMult: 2.0,
        initFreq: 3.1,
        initAmp: 0.44,
        initPhase: 1.05,
        morsePlain: "ANCHOR17",
        dossierId: "ZMS-XUN-021"
      }
    ],

    /* 夜间自查表单配置 */
    protocolGroups: [
      {
        id: "env",
        title: "一、当前所处时段与空间环境",
        items: [
          { id: "t_0204", label: "当前时间处于凌晨 02:00 – 04:00 低潮窗口（尤其接近 02:14）", weight: 2 },
          { id: "e_lake", label: "身处明月湖沿岸、校园仅步行小径（木栈道/连廊/味香小道）或古水闸附近", weight: 2 },
          { id: "e_viaduct", label: "正在环城高架、雾夜快速路或地下车库/下穿隧道内行车或泊车", weight: 2 },
          { id: "e_subway", label: "身处东海地铁 1 号线末班列车、地下盾构区间或低层排水泵房附近", weight: 2 },
          { id: "e_home", label: "独居室内、宿舍楼或密闭卫生间（存在地漏、临湖窗或反锁房门）", weight: 1 }
        ]
      },
      {
        id: "phys",
        title: "二、物理温湿与人体生理体征",
        items: [
          { id: "p_41c", label: "空调强力制热、热水器或周边实测温度异常跌落并锁死在 4.1℃ 左右", weight: 3 },
          { id: "p_342c", label: "自身或同行者衣发完全干燥，却体温偏低（约 34.2℃）、胸闷呛水或血氧骤降", weight: 4 },
          { id: "p_50hz", label: "无电器运转环境下耳际持续响起 50Hz 低频嗡鸣、水滴声或空处湿脚步声", weight: 2 },
          { id: "p_silt", label: "紧闭门窗内侧无故低温结霜，或干爽地面/床底/地漏渗出黑灰细淤泥与冷水", weight: 3 }
        ]
      },
      {
        id: "term",
        title: "三、电子终端、导航与广电通信异象",
        items: [
          { id: "d_nav", label: "手机/车载导航反复将正常出口标红「施工封路」，强导至未登记地名或负高程（-12m）", weight: 3 },
          { id: "d_ev", label: "车辆全锁停放地库却报 50Hz 充电反送电、空后排承重占位或安全带自行扣紧", weight: 3 },
          { id: "d_broadcast", label: "电视或调频 FM 95.6 直播骤断，插播外环水闸开启或黑屏提示“不要关闭电视机”", weight: 4 },
          { id: "d_access", label: "门禁/轨交/消费记录出现「连续入内无外出」、-0.00 元账单或无法取消的订单/派单", weight: 3 },
          { id: "d_watch", label: "家用监控显示空屋有人形追踪、卧室门内存在第 2 台观看端，或飞行模式仍收备忘录", weight: 3 },
          { id: "d_stall", label: "白昼早高峰公共大屏/地铁吊屏突现未登记地标，或离线编译旧源码遭跨网回写", weight: 4 }
        ]
      }
    ]
  };

  /* ========================================================================
     二、高写实纸质物证 Canvas 扫描件渲染引擎（纸纹/纤维/折痕/水渍/印泥/微倾）
     ======================================================================== */
  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  /* 创建带有真实平板扫描黑底、纸张氧化渐变、纤维颗粒、折痕与微倾的纸张画布 */
  function createAgedPaperSheet(w, h, opts) {
    const rng = mulberry32(opts.seed || 717);
    const off = document.createElement("canvas");
    off.width = w;
    off.height = h;
    const ctx = off.getContext("2d");

    // 纸基色与轻微四角发黄氧化渐变
    const base = opts.baseColor || "#efe6cf";
    const edge = opts.edgeColor || "#dfd2b2";
    const g = ctx.createRadialGradient(w * 0.5, h * 0.48, Math.min(w, h) * 0.18, w * 0.5, h * 0.5, Math.max(w, h) * 0.72);
    g.addColorStop(0, base);
    g.addColorStop(1, edge);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    // 细腻纸张纤维颗粒与微小杂质斑点
    const grainCount = Math.floor((w * h) / 42);
    for (let i = 0; i < grainCount; i++) {
      const gx = rng() * w;
      const gy = rng() * h;
      const dark = rng() > 0.48;
      ctx.fillStyle = dark
        ? `rgba(74, 58, 34, ${(0.015 + rng() * 0.032).toFixed(3)})`
        : `rgba(255, 252, 244, ${(0.02 + rng() * 0.04).toFixed(3)})`;
      ctx.fillRect(gx, gy, 1 + rng() * 1.4, 1 + rng() * 1.2);
    }

    // 真实棉麻微短纤维丝
    const fiberCount = opts.fibers || 140;
    ctx.lineWidth = 0.7;
    for (let i = 0; i < fiberCount; i++) {
      const fx = rng() * w;
      const fy = rng() * h;
      const len = 3 + rng() * 9;
      const ang = rng() * Math.PI * 2;
      ctx.strokeStyle = `rgba(115, 92, 62, ${(0.03 + rng() * 0.055).toFixed(3)})`;
      ctx.beginPath();
      ctx.moveTo(fx, fy);
      ctx.lineTo(fx + Math.cos(ang) * len, fy + Math.sin(ang) * len);
      ctx.stroke();
    }

    return { canvas: off, ctx, rng };
  }

  /* 折痕效果 */
  function drawPaperCrease(ctx, x1, y1, x2, y2, alpha) {
    ctx.save();
    ctx.strokeStyle = `rgba(55, 42, 26, ${alpha || 0.14})`;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.strokeStyle = `rgba(255, 252, 245, ${(alpha || 0.14) * 1.15})`;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(x1, y1 + 1.6);
    ctx.lineTo(x2, y2 + 1.6);
    ctx.stroke();
    ctx.restore();
  }

  /* 真实冷凝水渍/潮湿晕染 */
  function drawWaterStain(ctx, cx, cy, rx, ry, rng, tint) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.beginPath();
    const steps = 40;
    for (let i = 0; i <= steps; i++) {
      const a = (i / steps) * Math.PI * 2;
      const wob = 0.88 + 0.22 * Math.sin(a * 3 + 1.1) + (rng() - 0.5) * 0.09;
      const px = Math.cos(a) * rx * wob;
      const py = Math.sin(a) * ry * wob;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    const g = ctx.createRadialGradient(0, 0, Math.min(rx, ry) * 0.15, 0, 0, Math.max(rx, ry) * 1.08);
    g.addColorStop(0, tint || "rgba(130, 114, 88, 0.04)");
    g.addColorStop(0.82, tint || "rgba(116, 98, 72, 0.09)");
    g.addColorStop(1, "rgba(92, 76, 54, 0.20)");
    ctx.fillStyle = g;
    ctx.fill();
    ctx.strokeStyle = "rgba(86, 70, 50, 0.16)";
    ctx.lineWidth = 1.1;
    ctx.stroke();
    ctx.restore();
  }

  /* 真实红印泥公章（微缺墨噪点、带五角星与弧排机构字） */
  function drawOfficialRedStamp(ctx, cx, cy, r, topChars, botText, rng, rotRad) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rotRad || -0.16);
    ctx.globalAlpha = 0.84;

    const red = "#b82020";
    ctx.strokeStyle = red;
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.stroke();

    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.arc(0, 0, r - 4.5, 0, Math.PI * 2);
    ctx.stroke();

    // 中心五角星
    ctx.fillStyle = red;
    ctx.beginPath();
    const sr = r * 0.28;
    for (let i = 0; i < 10; i++) {
      const ang = -Math.PI / 2 + (i * Math.PI) / 5;
      const rad = i % 2 === 0 ? sr : sr * 0.42;
      const sx = Math.cos(ang) * rad;
      const sy = Math.sin(ang) * rad;
      if (i === 0) ctx.moveTo(sx, sy);
      else ctx.lineTo(sx, sy);
    }
    ctx.closePath();
    ctx.fill();

    // 上半弧形机构字
    const chars = topChars.split("");
    const span = Math.PI * 1.24;
    const startA = -Math.PI / 2 - span / 2;
    ctx.font = `bold ${Math.round(r * 0.24)}px "SimSun", "Songti SC", serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    chars.forEach((ch, idx) => {
      const a = startA + (span * idx) / Math.max(1, chars.length - 1);
      ctx.save();
      ctx.rotate(a + Math.PI / 2);
      ctx.fillText(ch, 0, -(r - r * 0.24));
      ctx.restore();
    });

    // 下方平排副标题
    if (botText) {
      ctx.font = `bold ${Math.round(r * 0.17)}px "SimSun", "Songti SC", serif`;
      ctx.fillText(botText, 0, r * 0.56);
    }

    // 模拟印油不均的纸面微小白点缺墨
    ctx.globalCompositeOperation = "destination-out";
    for (let i = 0; i < 95; i++) {
      const a = rng() * Math.PI * 2;
      const d = rng() * (r + 2);
      ctx.fillStyle = `rgba(0,0,0,${(0.18 + rng() * 0.35).toFixed(2)})`;
      ctx.fillRect(Math.cos(a) * d, Math.sin(a) * d, 1 + rng() * 2.2, 1 + rng() * 1.6);
    }
    ctx.restore();
  }

  /* 模拟真实长方形红框物证封存戳 */
  function drawRectEvidenceStamp(ctx, x, y, w, h, line1, line2, rng, rotRad) {
    ctx.save();
    ctx.translate(x + w / 2, y + h / 2);
    ctx.rotate(rotRad || -0.09);
    ctx.globalAlpha = 0.82;
    ctx.strokeStyle = "#b21e1e";
    ctx.lineWidth = 2.2;
    ctx.strokeRect(-w / 2, -h / 2, w, h);
    ctx.lineWidth = 0.9;
    ctx.strokeRect(-w / 2 + 3, -h / 2 + 3, w - 6, h - 6);
    ctx.fillStyle = "#b21e1e";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = 'bold 13px "SimSun", "Songti SC", serif';
    ctx.fillText(line1, 0, -7);
    ctx.font = 'bold 10.5px "Consolas", monospace';
    ctx.fillText(line2, 0, 9);
    // 轻微缺墨噪点
    for (let i = 0; i < 45; i++) {
      ctx.fillStyle = "rgba(244, 236, 218, 0.38)";
      ctx.fillRect(-w / 2 + rng() * w, -h / 2 + rng() * h, 1.8, 1.5);
    }
    ctx.restore();
  }

  /* 绘制真实条形码 */
  function drawBarcode(ctx, x, y, w, h, seed, color) {
    const rng = mulberry32(seed);
    ctx.save();
    ctx.fillStyle = color || "#1e1f22";
    let cx = x;
    while (cx < x + w - 2) {
      const bw = rng() > 0.68 ? 3 : rng() > 0.35 ? 2 : 1;
      if (rng() > 0.32) ctx.fillRect(cx, y, bw, h);
      cx += bw + (rng() > 0.6 ? 2 : 1);
    }
    ctx.restore();
  }

  /* 将纸张微倾贴入真实扫描仪深灰压板背景并加投影 */
  function compositeOnScannerBed(targetCanvas, sheetCanvas, tiltDeg, serratedTopBot) {
    const W = targetCanvas.width;
    const H = targetCanvas.height;
    const ctx = targetCanvas.getContext("2d");

    // 真实扫描仪背板：深暖灰微噪点压板
    ctx.fillStyle = "#2b2926";
    ctx.fillRect(0, 0, W, H);
    const rng = mulberry32(W * 31 + H);
    for (let i = 0; i < 1600; i++) {
      ctx.fillStyle = rng() > 0.5 ? "rgba(255,255,255,0.025)" : "rgba(0,0,0,0.06)";
      ctx.fillRect(rng() * W, rng() * H, 2, 2);
    }

    // 标尺刻度底边（模拟 0717 物证翻拍台边缘）
    ctx.fillStyle = "rgba(218, 210, 194, 0.36)";
    ctx.font = "10px Consolas, monospace";
    ctx.textAlign = "left";
    ctx.fillText("0717-FORENSIC SCANNER // 240 DPI ARCHIVAL RAW", 14, H - 10);

    const pad = 22;
    const scale = Math.min((W - pad * 2) / sheetCanvas.width, (H - pad * 2 - 10) / sheetCanvas.height);
    const dw = sheetCanvas.width * scale;
    const dh = sheetCanvas.height * scale;

    ctx.save();
    ctx.translate(W / 2, H / 2 - 3);
    ctx.rotate((tiltDeg * Math.PI) / 180);
    ctx.shadowColor = "rgba(0, 0, 0, 0.52)";
    ctx.shadowBlur = 16;
    ctx.shadowOffsetX = 3;
    ctx.shadowOffsetY = 5;

    if (serratedTopBot) {
      // 模拟热敏小票锯齿撕口裁切
      ctx.beginPath();
      const x0 = -dw / 2, y0 = -dh / 2, x1 = dw / 2, y1 = dh / 2;
      const teeth = 28;
      const step = dw / teeth;
      ctx.moveTo(x0, y0);
      for (let i = 0; i < teeth; i++) {
        ctx.lineTo(x0 + (i + 0.5) * step, y0 + 4.5);
        ctx.lineTo(x0 + (i + 1) * step, y0);
      }
      ctx.lineTo(x1, y1);
      for (let i = teeth; i > 0; i--) {
        ctx.lineTo(x0 + (i - 0.5) * step, y1 - 4.5);
        ctx.lineTo(x0 + (i - 1) * step, y1);
      }
      ctx.closePath();
      ctx.fillStyle = "#efeae0";
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.clip();
      ctx.drawImage(sheetCanvas, x0, y0, dw, dh);
    } else {
      ctx.drawImage(sheetCanvas, -dw / 2, -dh / 2, dw, dh);
    }
    ctx.restore();
  }

  /* 真实硬笔/钢笔逐字物理手写绘制器（模拟基线自然起伏、单字微倾、字距疏密、墨迹轻重与惊恐颤抖） */
  function drawHandwrittenLine(ctx, text, x, y, opts, rng) {
    const family = opts.family === "sign"
      ? '"ZMS-Sign", "STXingkai", "FZShuTi", "KaiTi", serif'
      : '"ZMS-Pen", "STXingkai", "FZShuTi", "KaiTi", serif';
    const baseSize = opts.size || 24;
    const ink = opts.color || "#1a3b73";
    const panic = opts.panic || 0;
    const tight = opts.tight !== undefined ? opts.tight : 0.91;
    const waveSeed = rng() * Math.PI * 2;
    const chars = Array.from(text);

    const strikeIdx = opts.strike ? text.indexOf(opts.strike) : -1;
    const strikeEnd = strikeIdx >= 0 ? strikeIdx + Array.from(opts.strike).length : -1;
    const underIdx = opts.underline ? text.indexOf(opts.underline) : -1;
    const underEnd = underIdx >= 0 ? underIdx + Array.from(opts.underline).length : -1;

    let cx = x;
    let sStartX = null, sEndX = null;
    let uStartX = null, uEndX = null;

    ctx.save();
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";

    chars.forEach((ch, idx) => {
      const sz = baseSize * (0.95 + rng() * (0.10 + panic * 0.08));
      ctx.font = `${sz.toFixed(1)}px ${family}`;
      const m = ctx.measureText(ch);
      const cw = m.width;

      if (idx === strikeIdx) sStartX = cx - 2;
      if (idx === underIdx) uStartX = cx;

      // 模拟手写自然行波浪与急促偏移
      const dy = Math.sin(idx * 0.38 + waveSeed) * (1.2 + panic * 2.1) + (rng() - 0.5) * (1.5 + panic * 3.0);
      const rot = ((-1.2 - panic * 2.4) + (rng() - 0.5) * (3.8 + panic * 7.2)) * Math.PI / 180;
      const alpha = Math.min(0.95, Math.max(0.70, (0.80 + panic * 0.06) + (rng() - 0.5) * 0.16));

      ctx.save();
      ctx.translate(cx, y + dy);
      ctx.rotate(rot);
      ctx.fillStyle = ink;
      // 真实墨水微微渗透双遍笔压
      ctx.globalAlpha = alpha;
      ctx.fillText(ch, 0, 0);
      ctx.globalAlpha = alpha * 0.28;
      ctx.fillText(ch, 0.45, 0.35);
      ctx.restore();

      const isAscii = ch.charCodeAt(0) < 128;
      const step = cw * (isAscii ? 0.96 : tight) + (rng() - 0.5) * (0.9 + panic * 1.4);
      cx += step;

      if (idx + 1 === strikeEnd) sEndX = cx + 2;
      if (idx + 1 === underEnd) uEndX = cx;
    });

    // 真实急促圆珠笔双道涂改划痕
    if (sStartX !== null && sEndX !== null) {
      ctx.strokeStyle = ink;
      ctx.globalAlpha = 0.90;
      ctx.lineWidth = 2.1;
      ctx.beginPath();
      ctx.moveTo(sStartX, y - baseSize * 0.34);
      ctx.quadraticCurveTo((sStartX + sEndX) / 2, y - baseSize * 0.46, sEndX, y - baseSize * 0.28);
      ctx.moveTo(sStartX + 1, y - baseSize * 0.16);
      ctx.quadraticCurveTo((sStartX + sEndX) / 2, y - baseSize * 0.24, sEndX - 1, y - baseSize * 0.14);
      ctx.stroke();
    }

    // 真实微斜手绘急促底线
    if (uStartX !== null && uEndX !== null) {
      ctx.strokeStyle = ink;
      ctx.globalAlpha = 0.85;
      ctx.lineWidth = 1.7;
      ctx.beginPath();
      ctx.moveTo(uStartX, y + 5.5);
      ctx.quadraticCurveTo((uStartX + uEndX) / 2, y + 3.2, uEndX, y + 4.8);
      ctx.stroke();
    }

    ctx.restore();
    return cx;
  }

  /* 真实手写自动折行绘制器（用于窄表格如广电值班日志，保证永不越线） */
  function drawHandwrittenWrapped(ctx, text, x, yStart, maxW, lineH, opts, rng) {
    const family = opts.family === "sign"
      ? '"ZMS-Sign", "STXingkai", "FZShuTi", "KaiTi", serif'
      : '"ZMS-Pen", "STXingkai", "FZShuTi", "KaiTi", serif';
    const baseSize = opts.size || 19;
    const tight = opts.tight !== undefined ? opts.tight : 0.90;
    ctx.save();
    ctx.font = `${baseSize}px ${family}`;

    let line = "";
    let lineW = 0;
    let cy = yStart;
    for (const ch of Array.from(text)) {
      const cw = ctx.measureText(ch).width * (ch.charCodeAt(0) < 128 ? 0.96 : tight);
      if (lineW + cw > maxW && line) {
        drawHandwrittenLine(ctx, line, x, cy, opts, rng);
        line = ch;
        lineW = cw;
        cy += lineH;
      } else {
        line += ch;
        lineW += cw;
      }
    }
    if (line) {
      drawHandwrittenLine(ctx, line, x, cy, opts, rng);
    }
    ctx.restore();
  }

  /* 6 件真实物证分项绘制函数 */
  function renderArtifactCanvas(canvas, artifactId) {
    if (!canvas) return;
    if (artifactId === "EV-1999-01") {
      // 1) 1999 林致远母带盒背面泛黄横格手写便签
      const { canvas: sh, ctx, rng } = createAgedPaperSheet(740, 500, {
        seed: 19991119, baseColor: "#efe4c7", edgeColor: "#d9c69b", fibers: 220
      });

      // 顶部不规则撕页暗影
      ctx.fillStyle = "rgba(110, 88, 52, 0.16)";
      for (let x = 0; x < 740; x += 12) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x + 6, 4 + rng() * 3);
        ctx.lineTo(x + 12, 0);
        ctx.fill();
      }
      // 经典高校横格线（褪色蓝绿格线 + 左侧红色边栏线）
      ctx.strokeStyle = "rgba(86, 134, 152, 0.30)";
      ctx.lineWidth = 1;
      for (let y = 74; y <= 462; y += 34) {
        ctx.beginPath();
        ctx.moveTo(26, y);
        ctx.lineTo(714, y);
        ctx.stroke();
      }
      ctx.strokeStyle = "rgba(182, 76, 76, 0.34)";
      ctx.beginPath();
      ctx.moveTo(74, 26);
      ctx.lineTo(74, 480);
      ctx.stroke();

      // 订书钉生锈双孔
      ctx.fillStyle = "rgba(92, 54, 28, 0.42)";
      ctx.fillRect(36, 36, 18, 3);
      ctx.fillStyle = "rgba(148, 86, 36, 0.25)";
      ctx.beginPath();
      ctx.arc(45, 38, 12, 0, Math.PI * 2);
      ctx.fill();

      // 左下角 4.1℃ 冷凝水渍
      drawWaterStain(ctx, 135, 420, 96, 62, rng, "rgba(104, 96, 82, 0.08)");
      // 中部横向折痕
      drawPaperCrease(ctx, 10, 248, 730, 252, 0.17);

      // 圆珠笔手写字（真实 Long Cang 硬笔手写体 + 逐字墨压起伏与精准涂改）
      const ink = "#1b3d74";
      const lines = [
        { y: 66, x: 88, txt: "1999年11月19日 23:55（写于报告厅散场后）", sz: 22.5, family: "pen", panic: 0.15 },
        { y: 102, x: 88, txt: "我查了旧档案室 1989 年的明月湖测绘蓝图，", sz: 25, family: "pen", panic: 0.18 },
        { y: 136, x: 88, txt: "16 栋楼的分布从来不是巧合。", sz: 25, family: "pen", panic: 0.18 },
        { y: 170, x: 88, txt: "它不是程序里的 bug，它一直在湖底学着怎么用地图叫人下去。", sz: 23.5, family: "pen", panic: 0.25 },
        { y: 204, x: 88, txt: "今晚发布会第 14 分 08 秒大屏自己封路，指向  游泳馆  岳泳馆！", sz: 23.5, family: "pen", panic: 0.38, strike: "游泳馆" },
        { y: 238, x: 88, txt: "它已经写进 map.txt 了。坐标 (558, 456) 根本没有楼。", sz: 24, family: "pen", panic: 0.28 },
        { y: 272, x: 88, txt: "我把每日 06:30 自动强清校验写死在底层，源码和备份留在", sz: 24, family: "pen", panic: 0.22 },
        { y: 306, x: 88, txt: "教学楼 2 · 302 机房 14 号机。", sz: 25, family: "pen", panic: 0.20 },
        { y: 340, x: 88, txt: "如果明早我没回来，记住两条：", sz: 25, family: "pen", panic: 0.28 },
        { y: 374, x: 106, txt: "一、千万不要开启“地图编辑模式”；", sz: 25, family: "pen", panic: 0.35, underline: "千万不要开启" },
        { y: 408, x: 106, txt: "二、别让它通过任何线路连上外环。", sz: 25, family: "pen", panic: 0.32 },
        { y: 454, x: 428, txt: "林致远（工号 990417）", sz: 27, family: "sign", panic: 0.20 }
      ];

      lines.forEach((ln) => {
        drawHandwrittenLine(ctx, ln.txt, ln.x, ln.y, {
          family: ln.family,
          size: ln.sz,
          color: ink,
          panic: ln.panic,
          strike: ln.strike,
          underline: ln.underline,
          tight: ln.family === "sign" ? 0.94 : 0.90
        }, rng);
      });

      // 铅笔证物附注与收件印（右上角空白处无遮挡）
      ctx.save();
      ctx.fillStyle = "rgba(62, 66, 74, 0.72)";
      ctx.font = '12.5px "SimSun", serif';
      ctx.fillText("附注：拆自 LAUNCH-1999-1119 母带盒背内衬 / 周明德 11.21 移交", 86, 484);
      ctx.restore();
      drawRectEvidenceStamp(ctx, 560, 16, 154, 42, "东海署 0717 封存", "EV-1999-01", rng, 0.05);

      compositeOnScannerBed(canvas, sh, -0.9, false);
      return;
    }

    if (artifactId === "EV-2005-02") {
      // 2) 第一食堂凌晨 58mm 热敏 POS 小票（-0.00 元，严格对齐中文定宽列）
      const { canvas: sh, ctx, rng } = createAgedPaperSheet(420, 680, {
        seed: 20051118, baseColor: "#f2efe7", edgeColor: "#e3ddd0", fibers: 90
      });

      drawPaperCrease(ctx, 0, 224, 420, 214, 0.13);
      drawPaperCrease(ctx, 0, 468, 420, 476, 0.12);
      drawWaterStain(ctx, 326, 558, 70, 52, rng, "rgba(110, 118, 124, 0.11)");

      const thermalInk = "rgba(36, 38, 42, 0.86)";
      ctx.fillStyle = thermalInk;
      ctx.textAlign = "center";
      ctx.font = 'bold 21px "SimHei", "Microsoft YaHei", sans-serif';
      ctx.fillText("东海理工学院后勤饮食中心", 210, 56);
      ctx.font = '14.5px "SimSun", serif';
      ctx.fillText("第一食堂 · 2号风味窗口（存根联）", 210, 82);

      const drawRule = (y, ch) => {
        ctx.textAlign = "center";
        ctx.font = "13.5px Consolas, monospace";
        ctx.fillStyle = "rgba(50,52,56,0.72)";
        ctx.fillText(ch.repeat(44), 210, y);
      };

      drawRule(106, "=");
      const metaRows = [
        ["终端编号", "DHIT-POS-0104"],
        ["交易流水", "2005111803094102"],
        ["交易时间", "2005-11-18  03:09:41"],
        ["刷卡卡号", "030417  [未登记/挂起]"],
        ["操作员号", "SYS-NIGHT (离线自出单)"]
      ];
      let ry = 132;
      metaRows.forEach(([k, v]) => {
        ctx.font = '14px "SimSun", serif';
        ctx.fillStyle = `rgba(42,44,48,${(0.78 + rng() * 0.1).toFixed(2)})`;
        ctx.textAlign = "left";
        ctx.fillText(`${k}：`, 26, ry);
        ctx.font = '14px "Consolas", "SimSun", monospace';
        ctx.fillText(v, 108, ry);
        ry += 25;
      });

      drawRule(ry + 2, "-");
      ry += 26;
      // 真实 POS 四列对齐（品名 | 单价 | 数量 | 金额）
      ctx.font = 'bold 14px "SimSun", serif';
      ctx.fillStyle = "rgba(32,34,38,0.88)";
      ctx.textAlign = "left";
      ctx.fillText("品名", 26, ry);
      ctx.textAlign = "right";
      ctx.fillText("单价", 252, ry);
      ctx.fillText("数量", 312, ry);
      ctx.fillText("金额", 394, ry);

      ry += 26;
      ctx.font = '14px "SimSun", serif';
      ctx.textAlign = "left";
      ctx.fillText("紫菜蛋花热汤（特烫）", 26, ry);
      ctx.font = '14px "Consolas", monospace';
      ctx.textAlign = "right";
      ctx.fillText("0.00", 252, ry);
      ctx.fillText("1", 312, ry);
      ctx.font = 'bold 14.5px "Consolas", monospace';
      ctx.fillText("-0.00", 394, ry);

      ry += 24;
      ctx.textAlign = "left";
      ctx.font = '13.5px "SimSun", serif';
      ctx.fillStyle = "rgba(62,64,68,0.82)";
      ctx.fillText("备注：越烫越好，水里太冷", 26, ry);

      drawRule(ry + 22, "-");
      ry += 46;
      const totRows = [
        ["消费合计：", "-0.00 元", true],
        ["实扣金额：", "-0.00 元", true],
        ["卡内余额：", "--.-- 元", false]
      ];
      totRows.forEach(([k, v, bold]) => {
        ctx.font = bold ? 'bold 15px "SimSun", serif' : '14px "SimSun", serif';
        ctx.fillStyle = bold ? "rgba(22,24,28,0.94)" : "rgba(48,50,54,0.82)";
        ctx.textAlign = "left";
        ctx.fillText(k, 26, ry);
        ctx.font = bold ? 'bold 15px "Consolas", "SimSun", monospace' : '14px "Consolas", "SimSun", monospace';
        ctx.textAlign = "right";
        ctx.fillText(v, 394, ry);
        ry += 26;
      });

      drawRule(ry, "=");
      ry += 24;
      ctx.textAlign = "left";
      ctx.font = '13.5px "SimSun", serif';
      ctx.fillStyle = "rgba(48,50,54,0.84)";
      ctx.fillText("测温告警：读卡器环境温度 4.1℃", 26, ry);
      ctx.font = '13px "Consolas", monospace';
      ctx.fillText("校验附码：DATUM (558,456) // BLK-03", 26, ry + 23);
      ctx.textAlign = "center";
      ctx.font = 'bold 13px "SimSun", serif';
      ctx.fillText("*** 食堂夜间已断电 异常自出单 ***", 210, ry + 48);

      // 底部条形码与编号
      drawBarcode(ctx, 56, 562, 308, 44, 20050309, "rgba(38,40,44,0.8)");
      ctx.textAlign = "center";
      ctx.font = "12px Consolas, monospace";
      ctx.fillStyle = "rgba(50,52,56,0.78)";
      ctx.fillText("030417-20051118-030941-558456", 210, 622);

      // 模拟热敏打印头微弱断针白竖线
      ctx.fillStyle = "rgba(242, 239, 231, 0.70)";
      ctx.fillRect(168, 30, 1.4, 608);
      ctx.fillRect(294, 30, 1.2, 608);

      drawRectEvidenceStamp(ctx, 242, 628, 152, 38, "0717 证物封存", "EV-2005-02", rng, -0.05);

      compositeOnScannerBed(canvas, sh, 1.2, true);
      return;
    }

    if (artifactId === "EV-2005-03") {
      // 3) 宿舍 1 楼下 09 号快递柜热敏电子面单（100×150mm 真实中国快递面单）
      const { canvas: sh, ctx, rng } = createAgedPaperSheet(520, 720, {
        seed: 20050909, baseColor: "#f3f1ea", edgeColor: "#e4dfd2", fibers: 100
      });

      ctx.strokeStyle = "#222428";
      ctx.lineWidth = 2.4;
      ctx.strokeRect(20, 20, 480, 680);

      [88, 174, 290, 434, 540, 610].forEach((y) => {
        ctx.beginPath();
        ctx.moveTo(20, y);
        ctx.lineTo(500, y);
        ctx.stroke();
      });
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(68, 290);
      ctx.lineTo(68, 540);
      ctx.stroke();

      // 顶部抬头（无印章遮挡）
      ctx.fillStyle = "#1d1f23";
      ctx.textAlign = "left";
      ctx.font = 'bold 23px "SimHei", sans-serif';
      ctx.fillText("东海校园速递 · 驿站面单", 34, 62);
      ctx.textAlign = "right";
      ctx.font = 'bold 13.5px "SimHei", sans-serif';
      ctx.fillText("标准件 / 异常滞留件", 484, 60);
      ctx.textAlign = "left";

      // 粗体大头笔分拣三段码
      ctx.font = '900 44px "Consolas", "Arial Black", sans-serif';
      ctx.textAlign = "center";
      ctx.fillText("DH-01  09-402", 260, 146);
      ctx.textAlign = "left";

      // 主运单条形码
      drawBarcode(ctx, 44, 188, 432, 64, 19991120, "#1c1e22");
      ctx.font = 'bold 15px "Consolas", monospace';
      ctx.textAlign = "center";
      ctx.fillText("运单号：DH 1999 1120 0214 09", 260, 274);
      ctx.textAlign = "left";

      // 收件栏
      ctx.font = 'bold 22px "SimHei", sans-serif';
      ctx.fillText("收", 33, 370);
      ctx.font = 'bold 18.5px "SimHei", sans-serif';
      ctx.fillText("宿舍 1 · 4 号楼 402 室（本人签收）", 82, 326);
      ctx.font = '14.5px "SimSun", serif';
      ctx.fillText("投递格口：宿舍 1 楼下 09 号快递柜", 82, 358);
      ctx.fillText("系统取件码：55 - 84 - 56  （入柜：2005-11-18 03:13）", 82, 388);
      ctx.fillText("状态备注：已超常规保管期，系统锁定不可拒收", 82, 416);

      // 寄件栏
      ctx.font = 'bold 22px "SimHei", sans-serif';
      ctx.fillText("寄", 33, 495);
      ctx.font = 'bold 17px "SimHei", sans-serif';
      ctx.fillText("岳泳馆前台（明月湖东岸 -12.0m）", 82, 466);
      ctx.font = '14px "SimSun", serif';
      ctx.fillText("揽收：1999-11-20 02:14 ｜ 经手：林致远 (990417)", 82, 496);
      ctx.fillText("轨迹：1999 明月湖栈道 → 2005 寝室连廊 → 09 号柜", 82, 524);

      // 实测称重与温控异常栏
      ctx.font = 'bold 15px "Consolas", "SimHei", monospace';
      ctx.fillText("实测毛重：0.00 kg（空盒）", 34, 570);
      ctx.fillText("格口温控：4.1℃ [低温冷凝]", 264, 570);
      ctx.font = '13px "SimSun", serif';
      ctx.fillText("检验说明：开箱无实物体积，内壁检出明月湖同源低温冷凝水珠。", 34, 598);

      // 底部小条码 + 真实二维码分拣块 + 证物章（互不重叠）
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      ctx.moveTo(20, 610);
      ctx.lineTo(500, 610);
      ctx.stroke();
      ctx.setLineDash([]);
      drawBarcode(ctx, 34, 624, 196, 40, 558456, "#222428");
      ctx.font = '11.5px "Consolas", monospace';
      ctx.fillText("GATE-09 // 030417 // 4.1C", 34, 682);

      // 拟真二维分拣码矩阵（x=244..304, y=624..684）
      const qrRng = mulberry32(558456);
      ctx.fillStyle = "#1f2125";
      for (let r = 0; r < 12; r++) {
        for (let c = 0; c < 12; c++) {
          const corner = (r < 3 && c < 3) || (r < 3 && c > 8) || (r > 8 && c < 3);
          if (corner || qrRng() > 0.46) ctx.fillRect(244 + c * 5, 624 + r * 5, 4.2, 4.2);
        }
      }

      // 透明封箱胶带反光压痕、冷凝水渍与右下角封存章
      ctx.save();
      ctx.fillStyle = "rgba(232, 224, 198, 0.32)";
      ctx.translate(260, 120);
      ctx.rotate(-0.18);
      ctx.fillRect(-290, -24, 580, 48);
      ctx.restore();
      drawWaterStain(ctx, 412, 412, 68, 54, rng, "rgba(96, 110, 120, 0.10)");
      drawPaperCrease(ctx, 20, 396, 500, 408, 0.14);
      drawRectEvidenceStamp(ctx, 322, 632, 162, 46, "东海署证物封存", "EV-2005-03 禁拆", rng, -0.06);

      compositeOnScannerBed(canvas, sh, -0.7, false);
      return;
    }

    if (artifactId === "EV-2009-04") {
      // 4) 市一院 304 室《住院体温与生命体征三测单》（#09-412）
      const { canvas: sh, ctx, rng } = createAgedPaperSheet(780, 540, {
        seed: 20091203, baseColor: "#f7f3e8", edgeColor: "#e6dec8", fibers: 140
      });

      ctx.fillStyle = "#1b3358";
      ctx.textAlign = "center";
      ctx.font = 'bold 23px "SimSun", "Songti SC", serif';
      ctx.fillText("东 海 市 第 一 人 民 医 院   体 温 单", 390, 42);

      // 患者信息横栏（5 字段等距防溢出）
      ctx.textAlign = "left";
      ctx.font = '13px "SimSun", serif';
      ctx.fillStyle = "#222831";
      ctx.fillText("姓名：[脱敏封存]", 34, 70);
      ctx.fillText("科别：急诊隔离（304室）", 174, 70);
      ctx.fillText("住院号：#09-412", 360, 70);
      ctx.fillText("日期：2009-12-03", 494, 70);
      ctx.fillText("主治医师：陈明", 636, 70);

      const gx0 = 104, gy0 = 86, gw = 640, gh = 312;
      ctx.strokeStyle = "#3c5882";
      ctx.lineWidth = 1.8;
      ctx.strokeRect(34, gy0, gw + 70, gh + 104);

      // 左轴拆分「脉搏｜体温」双栏
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(69, gy0);
      ctx.lineTo(69, gy0 + gh);
      ctx.stroke();

      const cols = 10;
      const cw = gw / cols;
      const times = ["01:30", "01:45", "02:00", "02:15", "02:30", "02:45", "03:00", "03:15", "03:30", "03:45"];
      ctx.font = "11.5px Consolas, monospace";
      ctx.textAlign = "center";
      for (let i = 0; i <= cols; i++) {
        const x = gx0 + i * cw;
        ctx.strokeStyle = i % 2 === 0 ? "rgba(60, 88, 130, 0.48)" : "rgba(60, 88, 130, 0.22)";
        ctx.lineWidth = i === 0 ? 1.5 : 1;
        ctx.beginPath();
        ctx.moveTo(x, gy0);
        ctx.lineTo(x, gy0 + gh);
        ctx.stroke();
        if (i < cols) {
          ctx.fillStyle = "#22344f";
          ctx.fillText(times[i], x + cw / 2, gy0 + 18);
        }
      }

      const chartTop = gy0 + 26;
      const chartH = gh - 26;
      const rows = 6;
      const rh = chartH / rows;
      for (let r = 0; r <= rows; r++) {
        const y = chartTop + r * rh;
        const temp = 40 - r;
        const is37 = temp === 37;
        ctx.strokeStyle = is37 ? "rgba(196, 36, 36, 0.72)" : "rgba(60, 88, 130, 0.42)";
        ctx.lineWidth = is37 ? 1.8 : 1;
        ctx.beginPath();
        ctx.moveTo(34, y);
        ctx.lineTo(gx0 + gw, y);
        ctx.stroke();

        if (r < rows) {
          for (let sub = 1; sub < 5; sub++) {
            const sy = y + (rh * sub) / 5;
            ctx.strokeStyle = "rgba(60, 88, 130, 0.13)";
            ctx.lineWidth = 0.7;
            ctx.beginPath();
            ctx.moveTo(gx0, sy);
            ctx.lineTo(gx0 + gw, sy);
            ctx.stroke();
          }
          ctx.fillStyle = "#a33333";
          ctx.font = "bold 11px Consolas, monospace";
          ctx.textAlign = "center";
          ctx.fillText(`${150 - r * 20}`, 51, y + 4);
          ctx.fillStyle = is37 ? "#b21e1e" : "#22406e";
          ctx.fillText(`${temp}℃`, 86, y + 4);
        }
      }

      ctx.font = 'bold 11px "SimSun", serif';
      ctx.textAlign = "center";
      ctx.fillStyle = "#a33333";
      ctx.fillText("脉搏", 51, gy0 + 18);
      ctx.fillStyle = "#22406e";
      ctx.fillText("体温", 86, gy0 + 18);

      const temps = [36.5, 36.1, 35.2, 34.4, 34.2, 34.2, 34.2, 34.2, 34.2, 34.2];
      const hrs = [76, 68, 58, 48, 46, 42, 39, 38, 38, 38];
      const tempY = (t) => chartTop + ((40 - t) / 6) * chartH;
      const hrY = (h) => chartTop + ((150 - h) / 120) * chartH;

      ctx.strokeStyle = "#184996";
      ctx.lineWidth = 2.1;
      ctx.beginPath();
      temps.forEach((tv, i) => {
        const px = gx0 + (i + 0.5) * cw;
        const py = tempY(tv);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();
      temps.forEach((tv, i) => {
        const px = gx0 + (i + 0.5) * cw;
        const py = tempY(tv);
        ctx.beginPath();
        ctx.moveTo(px - 4.5, py - 4.5);
        ctx.lineTo(px + 4.5, py + 4.5);
        ctx.moveTo(px + 4.5, py - 4.5);
        ctx.lineTo(px - 4.5, py + 4.5);
        ctx.stroke();
      });

      ctx.strokeStyle = "#c02626";
      ctx.fillStyle = "#c02626";
      ctx.lineWidth = 1.9;
      ctx.beginPath();
      hrs.forEach((hv, i) => {
        const px = gx0 + (i + 0.5) * cw;
        const py = hrY(hv);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();
      hrs.forEach((hv, i) => {
        const px = gx0 + (i + 0.5) * cw;
        const py = hrY(hv);
        ctx.beginPath();
        ctx.arc(px, py, 3.8, 0, Math.PI * 2);
        ctx.fill();
      });

      drawHandwrittenLine(ctx, "↓ 34.2℃ 贴底线锁死（衣发100%干燥！）", gx0 + 3.1 * cw, tempY(34.2) - 12, {
        family: "pen", size: 19.5, color: "#183c78", panic: 0.25, tight: 0.90
      }, rng);

      // 底部护理栏
      const footY = gy0 + gh;
      ctx.strokeStyle = "#3c5882";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(gx0, footY);
      ctx.lineTo(gx0, footY + 104);
      ctx.stroke();
      [footY, footY + 34, footY + 68].forEach((y) => {
        ctx.beginPath();
        ctx.moveTo(34, y);
        ctx.lineTo(gx0 + gw, y);
        ctx.stroke();
      });
      ctx.fillStyle = "#22344f";
      ctx.font = 'bold 12px "SimSun", serif';
      ctx.textAlign = "center";
      ctx.fillText("血氧 SpO2", 69, footY + 22);
      ctx.fillText("肺部体征", 69, footY + 56);
      ctx.fillText("异常记录", 69, footY + 90);

      drawHandwrittenLine(ctx, "96% → 92% → 89% → 85% → 82%（高流量吸氧无明显回升）", gx0 + 10, footY + 23, {
        family: "pen", size: 18.5, color: "#1b3664", panic: 0.12, tight: 0.91
      }, rng);
      drawHandwrittenLine(ctx, "双肺底广泛湿性啰音，胸片渗出影与 1999 #112 号病例（明月湖轮廓）高度一致", gx0 + 10, footY + 57, {
        family: "pen", size: 18, color: "#1b3664", panic: 0.14, tight: 0.89
      }, rng);
      drawHandwrittenLine(ctx, "发病地：旧岳溪桥夜行 ｜ 干爽病床下方渗出黑色湖底细泥 ｜ 昏迷低喃“558,456”", gx0 + 10, footY + 91, {
        family: "pen", size: 18, color: "#1b3664", panic: 0.18, tight: 0.89
      }, rng);

      drawWaterStain(ctx, 696, 488, 42, 34, rng, "rgba(42, 46, 44, 0.14)");
      drawPaperCrease(ctx, 390, 12, 388, 530, 0.12);
      drawOfficialRedStamp(ctx, 646, 434, 50, "镇魔司东海署医学收容科", "DH-091203 封存", rng, -0.2);

      compositeOnScannerBed(canvas, sh, 0.6, false);
      return;
    }

    if (artifactId === "EV-2016-05") {
      // 5) 《东海联合指挥部绝密行动批复单》（东联密令〔2016〕08 号红头影印件，含经典中式版记）
      const { canvas: sh, ctx, rng } = createAgedPaperSheet(660, 860, {
        seed: 20161118, baseColor: "#f6f2e7", edgeColor: "#e8e0cd", fibers: 160
      });

      [250, 570].forEach((py) => {
        ctx.fillStyle = "#2b2926";
        ctx.beginPath();
        ctx.arc(28, py, 9, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "rgba(110, 96, 74, 0.45)";
        ctx.lineWidth = 1.4;
        ctx.stroke();
      });

      ctx.fillStyle = "#1c1e22";
      ctx.font = 'bold 14px "FangSong", "SimSun", serif';
      ctx.textAlign = "left";
      ctx.fillText("份  号：0003", 66, 54);
      ctx.fillStyle = "#b81d1d";
      ctx.fillText("密  级：绝密 ★ 长期", 66, 76);
      ctx.fillText("缓  急：特急", 66, 98);

      ctx.fillStyle = "#bd1e1e";
      ctx.textAlign = "center";
      ctx.font = '900 34px "SimSun", "Songti SC", serif';
      ctx.fillText("东 海 联 合 指 挥 部 文 件", 346, 148);

      ctx.fillStyle = "#202226";
      ctx.font = '15px "FangSong", "SimSun", serif';
      ctx.fillText("东联密令〔2016〕08 号", 346, 184);

      ctx.strokeStyle = "#bd1e1e";
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(66, 202);
      ctx.lineTo(328, 202);
      ctx.moveTo(364, 202);
      ctx.lineTo(612, 202);
      ctx.stroke();
      ctx.fillStyle = "#bd1e1e";
      ctx.font = "18px serif";
      ctx.fillText("★", 346, 208);

      ctx.fillStyle = "#15171a";
      ctx.font = 'bold 19.5px "SimSun", "Songti SC", serif';
      ctx.fillText("关于西郊 08 号古水库溃封启动《东海特情一级响应》", 346, 250);
      ctx.fillText("及防区外精确清除行动之绝密批复", 346, 278);

      ctx.textAlign = "left";
      ctx.fillStyle = "#222428";
      const paras = [
        "镇魔司东海署（0717 专班）、东海驻军步兵旅、空军协同分队：",
        "    接 0717 声纳与先遣急报，西郊无人山谷 08 号废弃古水库大闸",
        "已出现溃封前兆，实测低温聚合体高度突破 14.0m、核心温度 4.1℃，",
        "远超市内轻火力班组处置上限。经联指紧急会商，现批复如下：",
        "    一、对外掩护：由东海市公安局、防汛指挥部联合发布《东公联",
        "通〔2016〕第 1118 号》夜间联演禁行通告，确保普通市民零知情。",
        "    二、外围净空：驻军摩步旅于 02:00 前完成库区半径 5.0 公里",
        "全向道路封控与民用净空核验。",
        "    三、照射打击：0717 先遣组 OP-01（洞幺）占领 1.8km 高地输",
        "出激光编码 PRF 1688；空军「长空一号」于 6200m 防区外投放",
        "ZG-17 复合朱砂温压制导炸弹 2 枚，完成后实施 BDA 战损复核。",
        "    四、绝对红线：主城居民区、地铁干线及毗邻大型油库之 14 号",
        "东海港西闸严禁动用温压打击！本令归档编号：DH-161118。"
      ];
      let py = 318;
      paras.forEach((ln, i) => {
        ctx.font = i >= 11 ? 'bold 15.5px "SimSun", serif' : '15.5px "FangSong", "SimSun", serif';
        ctx.fillText(ln, 66, py);
        py += i === 0 || i === 3 || i === 5 || i === 7 || i === 10 ? 30 : 24;
      });

      // 署长钢笔行书签批（志莽行书 ZMS-Sign + 自然笔势微倾）
      drawHandwrittenLine(ctx, "同意按一级响应执行。", 86, 704, {
        family: "sign", size: 28, color: "#173566", panic: 0.14, tight: 0.92
      }, rng);
      drawHandwrittenLine(ctx, "陆振海 2016.11.18 01:20", 112, 738, {
        family: "sign", size: 26, color: "#173566", panic: 0.12, tight: 0.94
      }, rng);

      ctx.fillStyle = "#222428";
      ctx.textAlign = "right";
      ctx.font = '15.5px "FangSong", "SimSun", serif';
      ctx.fillText("东海联合指挥部（镇魔司东海署代章）", 602, 706);
      ctx.fillText("二〇一六年十一月十八日", 580, 734);

      drawOfficialRedStamp(ctx, 502, 700, 60, "镇魔司东海署联合作战印", "0717 机要", rng, -0.14);

      // 经典中式公文底部双横线版记（抄送与印发日期）
      ctx.strokeStyle = "#222428";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(66, 782);
      ctx.lineTo(612, 782);
      ctx.moveTo(66, 832);
      ctx.lineTo(612, 832);
      ctx.stroke();
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(66, 807);
      ctx.lineTo(612, 807);
      ctx.stroke();

      ctx.fillStyle = "#33363c";
      ctx.font = '12.5px "FangSong", "SimSun", serif';
      ctx.textAlign = "left";
      ctx.fillText("抄送：战区联合指挥中心、0717 电子取证室、0717 先遣观察照射组。", 70, 799);
      ctx.fillText("东海联合指挥部机要室", 70, 824);
      ctx.textAlign = "right";
      ctx.fillText("2016年11月18日印发（共印 5 份）", 608, 824);

      ctx.fillStyle = "rgba(40, 38, 34, 0.035)";
      ctx.fillRect(584, 0, 14, 860);
      drawPaperCrease(ctx, 10, 430, 650, 428, 0.13);

      compositeOnScannerBed(canvas, sh, -0.5, false);
      return;
    }

    if (artifactId === "EV-2017-06") {
      // 6) 2017-10-29 广电播控室夜间值班异常日志手写原页（内置自动折行防越线）
      const { canvas: sh, ctx, rng } = createAgedPaperSheet(760, 540, {
        seed: 20171029, baseColor: "#f4efe1", edgeColor: "#e2d7be", fibers: 170
      });

      for (let y = 56; y <= 496; y += 44) {
        ctx.fillStyle = "#2b2926";
        ctx.beginPath();
        ctx.arc(20, y, 6.5, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = "#1c3f6e";
      ctx.textAlign = "center";
      ctx.font = 'bold 21px "SimHei", sans-serif';
      ctx.fillText("东海广播电视总台 · 主发射塔播控中心夜间值班日志", 396, 42);
      ctx.font = '13px "SimSun", serif';
      ctx.fillText("日期：2017 年 10 月 29 日    班次：零点夜班（00:00–08:00）    频道：东海一套 / FM 95.6    天气：强平流雾", 396, 66);

      const tx0 = 44, ty0 = 82, tw = 688, th = 398;
      const col1X = tx0 + 98;   // 142
      const col2X = tx0 + 586;  // 630 (中栏宽 488px，留足边距)
      ctx.strokeStyle = "rgba(38, 86, 142, 0.65)";
      ctx.lineWidth = 1.6;
      ctx.strokeRect(tx0, ty0, tw, th);
      ctx.beginPath();
      ctx.moveTo(col1X, ty0);
      ctx.lineTo(col1X, ty0 + th);
      ctx.moveTo(col2X, ty0);
      ctx.lineTo(col2X, ty0 + th);
      ctx.stroke();

      const rowBounds = [110, 168, 240, 336, 408, 480];
      rowBounds.forEach((y) => {
        ctx.strokeStyle = "rgba(38, 86, 142, 0.42)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(tx0, y);
        ctx.lineTo(tx0 + tw, y);
        ctx.stroke();
      });

      ctx.fillStyle = "#1c3f6e";
      ctx.font = 'bold 13.5px "SimSun", serif';
      ctx.textAlign = "center";
      ctx.fillText("时间节点", tx0 + 49, 100);
      ctx.fillText("播控监测与异常处置手写记录", (col1X + col2X) / 2, 100);
      ctx.fillText("值班签核", (col2X + tx0 + tw) / 2, 100);

      const entries = [
        { yTop: 110, yBot: 168, tm: "02:11:00", txt: "东海一套夜间新闻快讯正常播出，主发射机功率 10.0kW 正常，气象大雾黄色预警字幕挂载无误。", sign: "值班员甲", shaky: false },
        { yTop: 168, yBot: 240, tm: "02:14:00", txt: "《东海夜航》FM 95.6 直播句中突然断音切蓝屏，2.6 秒后遭未知信号强插水文校验通告，逐一点名 04/05/06/07/09/10/14 七处古闸开启。", sign: "上报告警", shaky: false },
        { yTop: 240, yBot: 336, tm: "02:15:58", txt: "手动切入本地暗红警示画面提醒市民关窗远离排水口——切入仅 6 秒总控推子全部失灵！屏幕撕裂切纯黑并冷冰冰播报“上述警示已撤回”！拉闸切备机均无反应，要求“不要关闭电视机”。", sign: "推子失灵！", shaky: true },
        { yTop: 336, yBot: 408, tm: "02:16:58", txt: "异常载波自行断开。频谱监听端录得 2.2–6.8 kHz 刺耳高频杂波，已完整封存录波母带移交 0717 沈主任查验（归档 DH-171029）。", sign: "0717接管", shaky: false },
        { yTop: 408, yBot: 480, tm: "06:30:00", txt: "按许副署长审定口径，播发“发射塔夜间并网切换短暂测试误播”早间致歉公告。本值班页原件即刻抽离绝密封存，严禁外传。", sign: "许明澜核", shaky: false }
      ];

      entries.forEach((en) => {
        ctx.save();
        ctx.fillStyle = en.shaky ? "#142646" : "#1d3d6e";
        ctx.font = 'bold 13.5px "Consolas", monospace';
        ctx.textAlign = "center";
        ctx.fillText(en.tm, tx0 + 49, (en.yTop + en.yBot) / 2 + 4);
        drawHandwrittenWrapped(ctx, en.txt, col1X + 10, en.yTop + 23, col2X - col1X - 22, 22, {
          family: "pen",
          size: en.shaky ? 19.5 : 18.8,
          color: en.shaky ? "#122442" : "#1c3b6b",
          panic: en.shaky ? 0.72 : 0.15,
          tight: 0.89
        }, rng);
        drawHandwrittenLine(ctx, en.sign, col2X + 10, (en.yTop + en.yBot) / 2 + 6, {
          family: "sign",
          size: 19,
          color: en.shaky ? "#9f1c1c" : "#1c3b6b",
          panic: en.shaky ? 0.65 : 0.14,
          tight: 0.90
        }, rng);
        ctx.restore();
      });

      ctx.fillStyle = "#b21e1e";
      ctx.font = 'bold 12.5px "SimSun", serif';
      ctx.textAlign = "left";
      ctx.fillText("【0717 电子取证室签注】2.2–6.8 kHz 频谱还原已锁定 990417 外环轨迹，转交 1978 测绘库协查。", 46, 512);
      drawRectEvidenceStamp(ctx, 578, 488, 152, 40, "0717 查扣原件", "DH-171029", rng, -0.05);
      drawPaperCrease(ctx, 40, 294, 740, 298, 0.14);

      compositeOnScannerBed(canvas, sh, 0.7, false);
      return;
    }

    if (artifactId === "EV-2018-07") {
      // 7) 《1978 古岳溪盆地内外双环水文测绘总图（图书馆负一层红笔批注扫描件）》—— 普鲁士蓝晒图
      const { canvas: sh, ctx, rng } = createAgedPaperSheet(780, 540, {
        seed: 20180915, baseColor: "#173c66", edgeColor: "#0e2644", fibers: 180
      });

      // 蓝图外框与晒图白线网格
      ctx.strokeStyle = "rgba(218, 238, 255, 0.75)";
      ctx.lineWidth = 2.0;
      ctx.strokeRect(18, 18, 744, 504);
      ctx.lineWidth = 0.8;
      ctx.strokeRect(24, 24, 732, 492);

      ctx.strokeStyle = "rgba(186, 222, 252, 0.14)";
      ctx.lineWidth = 0.8;
      for (let x = 60; x < 756; x += 36) {
        ctx.beginPath();
        ctx.moveTo(x, 24);
        ctx.lineTo(x, 516);
        ctx.stroke();
      }
      for (let y = 60; y < 516; y += 36) {
        ctx.beginPath();
        ctx.moveTo(24, y);
        ctx.lineTo(756, y);
        ctx.stroke();
      }

      // 标题图眉
      ctx.fillStyle = "rgba(235, 246, 255, 0.92)";
      ctx.font = 'bold 18px "SimSun", serif';
      ctx.textAlign = "left";
      ctx.fillText("东海市古岳溪盆地「内外双环」水文测绘总图（1978 建校基建归档原晒）", 38, 52);
      ctx.font = '11.5px "Consolas", monospace';
      ctx.fillStyle = "rgba(202, 228, 252, 0.82)";
      ctx.fillText("SCALE 1:25000  |  DATUM: MINGYUE LAKE (558,456)  |  REF: DH-1978-ARCH-B1", 38, 72);

      // 双环水文拓扑蓝图主体（偏左中，右侧留图签与红笔批注）
      const cx = 316, cy = 286;
      [54, 118, 178].forEach((r, idx) => {
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.strokeStyle = idx === 2 ? "rgba(225, 242, 255, 0.72)" : "rgba(195, 226, 252, 0.38)";
        ctx.lineWidth = idx === 2 ? 1.6 : 1.0;
        if (idx === 1) ctx.setLineDash([5, 5]);
        ctx.stroke();
        ctx.restore();
      });

      // 十字方位轴
      ctx.strokeStyle = "rgba(205, 232, 255, 0.35)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cx - 204, cy);
      ctx.lineTo(cx + 204, cy);
      ctx.moveTo(cx, cy - 196);
      ctx.lineTo(cx, cy + 196);
      ctx.stroke();

      // 明月湖中心与 16 处外环古水闸坐标点
      ctx.fillStyle = "rgba(180, 220, 255, 0.20)";
      ctx.beginPath();
      ctx.ellipse(cx, cy, 44, 28, -0.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "rgba(235, 246, 255, 0.85)";
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.fillStyle = "#eaf5ff";
      ctx.font = 'bold 11.5px "SimSun", serif';
      ctx.textAlign = "center";
      ctx.fillText("明月湖总阀", cx, cy - 3);
      ctx.font = '10px "Consolas", monospace';
      ctx.fillText("(558,456)", cx, cy + 11);

      const sealedSet = new Set([2, 3, 8]);
      for (let i = 1; i <= 16; i++) {
        const deg = (i - 1) * 22.5;
        const rad = ((deg - 90) * Math.PI) / 180;
        const px = cx + Math.cos(rad) * 178;
        const py = cy + Math.sin(rad) * 178;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(rad) * 54, cy + Math.sin(rad) * 54);
        ctx.lineTo(px, py);
        ctx.strokeStyle = "rgba(190, 224, 252, 0.24)";
        ctx.lineWidth = 0.9;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(px, py, 7.5, 0, Math.PI * 2);
        ctx.fillStyle = "#123257";
        ctx.fill();
        ctx.strokeStyle = i === 14 ? "#ff6b6b" : "rgba(230, 244, 255, 0.88)";
        ctx.lineWidth = i === 14 ? 2.2 : 1.3;
        ctx.stroke();

        ctx.fillStyle = i === 14 ? "#ffd0d0" : "#eaf5ff";
        ctx.font = 'bold 9px "Consolas", monospace';
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(String(i).padStart(2, "0"), px, py + 0.5);

        if (sealedSet.has(i)) {
          ctx.strokeStyle = "rgba(255, 198, 120, 0.85)";
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(px - 9, py - 9);
          ctx.lineTo(px + 9, py + 9);
          ctx.stroke();
        }
      }
      ctx.textBaseline = "alphabetic";

      // 2018 朱红油性笔批注：重点圈出 14 号港口西闸（deg = 13*22.5 = 292.5° -> 西北偏西）并标 Δ+14.8m 偏移矢量
      const rad14 = ((13 * 22.5 - 90) * Math.PI) / 180;
      const p14x = cx + Math.cos(rad14) * 178;
      const p14y = cy + Math.sin(rad14) * 178;
      ctx.save();
      ctx.strokeStyle = "#e03838";
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.ellipse(p14x, p14y, 20, 17, 0.25, 0, Math.PI * 2);
      ctx.stroke();
      // 向心偏移箭头
      ctx.beginPath();
      ctx.moveTo(p14x + 12, p14y + 5);
      ctx.lineTo(p14x + 58, p14y + 24);
      ctx.stroke();
      ctx.fillStyle = "#ff7676";
      ctx.font = 'bold 12px "Consolas", monospace';
      ctx.textAlign = "left";
      ctx.fillText("Δ+14.8m → 湖心", p14x - 74, p14y - 24);
      ctx.restore();

      // 右侧晒图工程图签与 2018-09-15 红笔手写核勘栏
      ctx.strokeStyle = "rgba(220, 238, 255, 0.72)";
      ctx.lineWidth = 1.4;
      ctx.strokeRect(528, 92, 214, 398);
      ctx.beginPath();
      ctx.moveTo(528, 126);
      ctx.lineTo(742, 126);
      ctx.moveTo(528, 356);
      ctx.lineTo(742, 356);
      ctx.stroke();

      ctx.fillStyle = "#eaf5ff";
      ctx.font = 'bold 14px "SimSun", serif';
      ctx.textAlign = "center";
      ctx.fillText("2018-09-15 实勘叠加批注", 635, 114);

      drawHandwrittenWrapped(ctx,
        "1. 核对 1978 原桩位：自 2014 年起 990417 持续拖偏外环各闸，14 号港口西闸已向明月湖内收 Δ+14.8m！\n2. 14 号干船坞紧邻 12 万方原油储罐（<95m），严禁动用温压与明火！须转零火花防爆冷焊！\n3. 负一层东墙 4.1℃ 渗水，原图移交 0717 沈砚秋。",
        538, 150, 194, 22,
        { family: "pen", size: 17.5, color: "#ff9b8a", panic: 0.24, tight: 0.89 },
        rng
      );

      // 底部工程制式图签
      ctx.fillStyle = "rgba(218, 238, 255, 0.88)";
      ctx.font = '12px "SimSun", serif';
      ctx.textAlign = "left";
      ctx.fillText("移交人：周明德（退休前夜）", 540, 382);
      ctx.fillText("接管人：沈砚秋（0717-TEC-01）", 540, 404);
      ctx.fillText("日期：2018.09.15 23:40", 540, 426);
      drawHandwrittenLine(ctx, "周明德 2018.9.15", 548, 468, {
        family: "sign", size: 22, color: "#ffe1c4", panic: 0.14, tight: 0.92
      }, rng);

      drawWaterStain(ctx, 680, 488, 62, 42, rng, "rgba(180, 225, 255, 0.14)");
      drawPaperCrease(ctx, 390, 18, 388, 522, 0.18);
      drawPaperCrease(ctx, 18, 270, 762, 272, 0.16);
      drawRectEvidenceStamp(ctx, 36, 456, 162, 42, "0717 绝密移交", "DH-180915", rng, -0.04);

      compositeOnScannerBed(canvas, sh, -0.5, false);
      return;
    }

    if (artifactId === "EV-2026-08") {
      // 8) 《镇魔司东海署静态锚定结案归档文件》（东镇结字〔2026〕0717 号原件影印）
      const { canvas: sh, ctx, rng } = createAgedPaperSheet(660, 860, {
        seed: 20261120, baseColor: "#f7f3e8", edgeColor: "#e9e2d0", fibers: 150
      });

      [250, 570].forEach((py) => {
        ctx.fillStyle = "#2b2926";
        ctx.beginPath();
        ctx.arc(28, py, 9, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "rgba(110, 96, 74, 0.45)";
        ctx.lineWidth = 1.4;
        ctx.stroke();
      });

      ctx.fillStyle = "#1c1e22";
      ctx.font = 'bold 14px "FangSong", "SimSun", serif';
      ctx.textAlign = "left";
      ctx.fillText("份  号：0001", 66, 54);
      ctx.fillStyle = "#b81d1d";
      ctx.fillText("密  级：绝密 ★ 永久归档", 66, 76);
      ctx.fillStyle = "#1e3a5f";
      ctx.fillText("状  态：静态锚定 · 蓝态静默", 66, 98);

      ctx.fillStyle = "#bd1e1e";
      ctx.textAlign = "center";
      ctx.font = '900 34px "SimSun", "Songti SC", serif';
      ctx.fillText("镇 魔 司 · 东 海 署 文 件", 346, 148);

      ctx.fillStyle = "#202226";
      ctx.font = '15px "FangSong", "SimSun", serif';
      ctx.fillText("东镇结字〔2026〕0717 号", 346, 184);

      ctx.strokeStyle = "#bd1e1e";
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(66, 202);
      ctx.lineTo(328, 202);
      ctx.moveTo(364, 202);
      ctx.lineTo(612, 202);
      ctx.stroke();
      ctx.fillStyle = "#bd1e1e";
      ctx.font = "18px serif";
      ctx.fillText("★", 346, 208);

      ctx.fillStyle = "#15171a";
      ctx.font = 'bold 19px "SimSun", "Songti SC", serif';
      ctx.fillText("关于古岳溪盆地完成「ANCHOR_17」静态锚定", 346, 248);
      ctx.fillText("及东海署转入永久静默观察之结案归档批复", 346, 276);

      ctx.textAlign = "left";
      ctx.fillStyle = "#222428";
      const paras = [
        "本署指挥总控、外勤各队、电子取证与工程医学序列：",
        "    2026 年 11 月 19 日深夜，经批准启封东海理工 302 机房 14 号",
        "终端，成功解封林致远 1999 底层扇区 0x990417 补丁并执行静态锚",
        "定（ANCHOR_17_STATIC_LOCK）。11 月 20 日 06:30 核验结果如下：",
        "    一、全城水文与路网归稳：外环 16 处古水闸水温全绿 18.8℃、",
        "路网偏移归零（0.00m）、50Hz/853Hz 谐波静默；02/03/14 永封闸",
        "与 01/08/15/16 清除段阻断完好，明月湖生态水位回稳。",
        "    二、市民口径平复：FM 98.6 已于 06:30 全面解除夜间导航降频",
        "管制，东海理工 CampusNav v2.4 校徽稳固蓝态，市民零惊扰。",
        "    三、署务降级静默：即日起解除《东海特情一级响应》战备，",
        "保留十六闸声纳与屏蔽值守编制，全署转入永久静默观察序列。"
      ];
      let py = 314;
      paras.forEach((ln, i) => {
        ctx.font = '15.2px "FangSong", "SimSun", serif';
        ctx.fillText(ln, 66, py);
        py += i === 0 || i === 3 || i === 6 || i === 8 ? 28 : 23;
      });

      // 东海市基础地理基准终端回执框
      ctx.fillStyle = "rgba(22, 42, 68, 0.06)";
      ctx.fillRect(68, 594, 542, 72);
      ctx.strokeStyle = "#1e3a5f";
      ctx.lineWidth = 1.2;
      ctx.strokeRect(68, 594, 542, 72);
      ctx.fillStyle = "#1b365d";
      ctx.font = 'bold 12.5px "Consolas", monospace';
      ctx.fillText("[DONGHAI MUNICIPAL DATUM TERMINAL // 2026-11-20 06:35:00]", 82, 616);
      ctx.fillStyle = "#182436";
      ctx.font = 'bold 14.5px "SimSun", serif';
      ctx.fillText("东海市主节点总数：17（状态：正常）  ｜  欢迎来到东海市。", 82, 646);

      // 陆振海钢笔签批
      drawHandwrittenLine(ctx, "核准归档，保留静默值守。", 82, 706, {
        family: "sign", size: 26, color: "#173566", panic: 0.08, tight: 0.93
      }, rng);
      drawHandwrittenLine(ctx, "陆振海 2026.11.20 06:35", 108, 740, {
        family: "sign", size: 25, color: "#173566", panic: 0.08, tight: 0.94
      }, rng);

      ctx.fillStyle = "#222428";
      ctx.textAlign = "right";
      ctx.font = '15.5px "FangSong", "SimSun", serif';
      ctx.fillText("镇魔司 · 东海署（0717 绝密专班）", 602, 706);
      ctx.fillText("二〇二六年十一月二十日", 580, 734);

      drawOfficialRedStamp(ctx, 502, 700, 60, "镇魔司东海署印", "0717 结案", rng, -0.06);

      // 经典中式公文底部双横线版记
      ctx.strokeStyle = "#222428";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(66, 782);
      ctx.lineTo(612, 782);
      ctx.moveTo(66, 832);
      ctx.lineTo(612, 832);
      ctx.stroke();
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(66, 807);
      ctx.lineTo(612, 807);
      ctx.stroke();

      ctx.fillStyle = "#33363c";
      ctx.font = '12.5px "FangSong", "SimSun", serif';
      ctx.textAlign = "left";
      ctx.fillText("归档密号：ANCHOR_17_STATIC_LOCK ｜ 见证留档：周明德、沈砚秋、苏念。", 70, 799);
      ctx.fillText("镇魔司东海署机要档案室", 70, 824);
      ctx.textAlign = "right";
      ctx.fillText("2026年11月20日印发（永久封存）", 608, 824);

      drawPaperCrease(ctx, 10, 430, 650, 430, 0.11);
      compositeOnScannerBed(canvas, sh, 0.35, false);
    }
  }

  /* ========================================================================
     三、1978–2026 表里双轨编年总卷渲染（Tab 贰）
     ======================================================================== */
  const extState = {
    eraFilter: "ALL",
    evidenceSub: "artifacts", // "artifacts" | "audio"
    expandedArtifactId: null,
    activeAudioId: "AUD-171029",
    tuneFreq: 2.6,
    tuneAmp: 0.42,
    tunePhase: 0.50,
    audioPlaying: false,
    morsePlaying: false,
    morseActiveIdx: -1,
    morseLampOn: false,
    lowTideDrill: false
  };

  function $(id) {
    return document.getElementById(id);
  }

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderChronicle() {
    const wrap = $("chronicleList");
    const note = $("chronicleCountNote");
    if (!wrap || !window.ZMS_EXT || !window.ZMS_DATA) return;

    const all = window.ZMS_EXT.chronicle;
    const list = extState.eraFilter === "ALL" ? all : all.filter((item) => item.era === extState.eraFilter);

    if (note) {
      note.textContent = `当前长卷共收录 ${list.length} / ${all.length} 处关键历史节点（左侧为市民表层口径，右侧为 0717 实勘真相）`;
    }

    const dMap = new Map(window.ZMS_DATA.dossiers.map((d) => [d.id, d]));
    const pMap = new Map((window.ZMS_DATA.personnel || []).map((p) => [p.id, p]));

    wrap.innerHTML = list
      .map((ev) => {
        const dBtns = (ev.dossiers || [])
          .map((id) => dMap.get(id))
          .filter(Boolean)
          .map((d) => `<button type="button" class="chron-link" data-chr-dossier="${esc(d.id)}">查阅 ${esc(d.code.replace(/\s+/g, ""))} →</button>`)
          .join("");
        const pBtns = (ev.people || [])
          .map((id) => pMap.get(id))
          .filter(Boolean)
          .map((p) => `<button type="button" class="chron-link person" data-chr-person="${esc(p.id)}">经手：${esc(p.name)}</button>`)
          .join("");
        const evBtn = ev.evidence
          ? `<button type="button" class="chron-link ev" data-chr-evidence="${esc(ev.evidence)}">检视封存物证 →</button>`
          : "";

        return `
      <article class="chron-item">
        <div class="chron-head">
          <span class="chron-date mono-num">${esc(ev.date)}</span>
          <span class="seal-badge ${esc(ev.pivotClass)}">${esc(ev.pivot)}</span>
          <span class="chron-agency">${esc(ev.surfaceAgency)}</span>
        </div>
        <div class="chron-grid">
          <div class="chron-col surface">
            <div class="chron-col-lbl">表世界 · 市民公开所见</div>
            <h4>${esc(ev.surfaceTitle)}</h4>
            <p>${esc(ev.surfaceDesc)}</p>
          </div>
          <div class="chron-col secret">
            <div class="chron-col-lbl">里世界 · 0717 绝密实录与处置</div>
            <h4>${esc(ev.secretTitle)}</h4>
            <p>${esc(ev.secretDesc)}</p>
          </div>
        </div>
        <div class="chron-links">${dBtns}${pBtns}${evBtn}</div>
      </article>`;
      })
      .join("");

    wrap.querySelectorAll("[data-chr-dossier]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (window.ZMS_NAV && window.ZMS_NAV.openDossier) window.ZMS_NAV.openDossier(btn.dataset.chrDossier);
      });
    });
    wrap.querySelectorAll("[data-chr-person]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (window.ZMS_NAV && window.ZMS_NAV.openPerson) window.ZMS_NAV.openPerson(btn.dataset.chrPerson);
      });
    });
    wrap.querySelectorAll("[data-chr-evidence]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openEvidenceArtifact(btn.dataset.chrEvidence);
      });
    });
  }

  /* ========================================================================
     四、0717 封存纸质物证图录渲染（Tab 伍 · 子页一）
     ======================================================================== */
  function openEvidenceArtifact(artifactId) {
    if (window.ZMS_NAV && window.ZMS_NAV.switchTab) window.ZMS_NAV.switchTab("evidence");
    switchEvidenceSub("artifacts");
    extState.expandedArtifactId = artifactId || null;
    renderArtifactsGallery();
    if (artifactId) {
      const target = document.getElementById(`art-card-${artifactId}`);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function renderArtifactsGallery() {
    const wrap = $("artifactsGallery");
    if (!wrap || !window.ZMS_EXT) return;

    const items = window.ZMS_EXT.artifacts;
    const dMap = new Map((window.ZMS_DATA ? window.ZMS_DATA.dossiers : []).map((d) => [d.id, d]));

    wrap.innerHTML = items
      .map((a) => {
        const expanded = extState.expandedArtifactId === a.id;
        const dossier = dMap.get(a.dossierId);
        return `
      <article class="artifact-folio ${expanded ? "expanded" : ""}" id="art-card-${esc(a.id)}">
        <div class="artifact-head">
          <div>
            <span class="artifact-code mono-num">${esc(a.code)}</span>
            <h4>${esc(a.title)}</h4>
            <div class="artifact-meta">${esc(a.source)} ｜ 介质：${esc(a.medium)}</div>
          </div>
          <div class="artifact-actions">
            <button type="button" class="ink-btn ${expanded ? "primary" : ""}" data-art-toggle="${esc(a.id)}">
              ${expanded ? "收起细勘视图" : "放大细勘原件"}
            </button>
          </div>
        </div>

        <div class="artifact-stage">
          <div class="artifact-canvas-wrap">
            <canvas class="artifact-scan-canvas" data-artifact-id="${esc(a.id)}" width="${a.width}" height="${a.height}"></canvas>
          </div>
          <div class="artifact-notes">
            <div class="artifact-note-kicker">0717 物证室实物鉴真纪要</div>
            <ul>
              ${a.forensics.map((f) => `<li>${esc(f)}</li>`).join("")}
            </ul>
            <div class="artifact-clue-box">
              <strong>索引关联提示：</strong>${esc(a.clueHint)}
            </div>
            <div class="artifact-jump-row">
              ${
                dossier
                  ? `<button type="button" class="ink-btn primary" data-art-dossier="${esc(dossier.id)}">查阅关联正卷（${esc(dossier.code.replace(/\s+/g, ""))}）→</button>`
                  : ""
              }
              <button type="button" class="ink-btn" data-art-goto-term="1">前往「玖 · 口令检索」核验 →</button>
            </div>
          </div>
        </div>
      </article>`;
      })
      .join("");

    // 逐一执行高写实 Canvas 物理扫描渲染
    wrap.querySelectorAll(".artifact-scan-canvas").forEach((cv) => {
      renderArtifactCanvas(cv, cv.dataset.artifactId);
    });

    wrap.querySelectorAll("[data-art-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.artToggle;
        extState.expandedArtifactId = extState.expandedArtifactId === id ? null : id;
        renderArtifactsGallery();
      });
    });

    wrap.querySelectorAll("[data-art-dossier]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (window.ZMS_NAV && window.ZMS_NAV.openDossier) window.ZMS_NAV.openDossier(btn.dataset.artDossier);
      });
    });

    wrap.querySelectorAll("[data-art-goto-term]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (window.ZMS_NAV && window.ZMS_NAV.switchTab) window.ZMS_NAV.switchTab("terminal");
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });
  }

  /* ========================================================================
     五、双踪示波器调频锁相 × 真实国际摩斯密码解调台（ITU-R 标准）
     ======================================================================== */
  const ITU_MORSE = {
    A: ".-", B: "-...", C: "-.-.", D: "-..", E: ".", F: "..-.", G: "--.", H: "....",
    I: "..", J: ".---", K: "-.-", L: ".-..", M: "--", N: "-.", O: "---", P: ".--.",
    Q: "--.-", R: ".-.", S: "...", T: "-", U: "..-", V: "...-", W: ".--", X: "-..-",
    Y: "-.--", Z: "--..",
    0: "-----", 1: ".----", 2: "..---", 3: "...--", 4: "....-",
    5: ".....", 6: "-....", 7: "--...", 8: "---..", 9: "----."
  };

  function encodeToMorseGroups(plain) {
    return Array.from(String(plain || "").toUpperCase())
      .map((ch) => ({ ch, code: ITU_MORSE[ch] || "" }))
      .filter((x) => x.code);
  }

  let audioCtx = null;
  let audioNodes = null;
  let morseTimers = [];
  let benchRaf = null;
  let benchPhase = 0;
  let lastLockTier = -1; // -1 none, 0 unlocked, 1 approx (>=88%), 2 full (>=96%)

  function getActiveSample() {
    return (window.ZMS_EXT.audioSamples || []).find((s) => s.id === extState.activeAudioId) || window.ZMS_EXT.audioSamples[0];
  }

  /* 真实中心触发双踪波形函数（以屏幕中心 u=0.5 为相位锚点，频率与相位解耦，手感如真实示波器） */
  function evalCompositeWave(u, freq, amp, phase, sample) {
    const x = u - 0.5;
    const base = Math.sin(x * Math.PI * 2 * freq + phase);
    const harm = sample.harmonicRatio * Math.sin(x * Math.PI * 2 * freq * sample.harmonicMult + phase * 1.5);
    return (amp / (1 + sample.harmonicRatio)) * (base + harm);
  }

  /* 真实逐点均方误差（RMSE）计算两条波形的数学吻合度（0..100%） */
  function computeWaveformMatch(sample, f, a, p) {
    const N = 220;
    let sumSqErr = 0;
    let sumSqRef = 0;
    for (let i = 0; i < N; i++) {
      const u = i / (N - 1);
      const yRef = evalCompositeWave(u, sample.targetFreq, sample.targetAmp, sample.targetPhase, sample);
      const yUsr = evalCompositeWave(u, f, a, p, sample);
      const d = yUsr - yRef;
      sumSqErr += d * d;
      sumSqRef += yRef * yRef;
    }
    const rmse = Math.sqrt(sumSqErr / Math.max(1e-6, sumSqRef));
    // rmse=0 -> 100%, rmse=1.0 -> ~30%, rmse>=1.6 -> 0%
    const pct = Math.max(0, Math.min(100, (1 - rmse * 0.72) * 100));
    const tier = pct >= 96 ? 2 : pct >= 88 ? 1 : 0;
    return { pct, tier };
  }

  function ensureAudioCtx() {
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return null;
    if (!audioCtx) audioCtx = new AudioCtor();
    if (audioCtx.state === "suspended") audioCtx.resume();
    return audioCtx;
  }

  function stopMorsePlayback() {
    morseTimers.forEach((t) => clearTimeout(t));
    morseTimers = [];
    extState.morsePlaying = false;
    extState.morseActiveIdx = -1;
    extState.morseLampOn = false;
    const btn = $("btnPlayMorseCW");
    if (btn) {
      btn.textContent = "▶ 监听解调摩斯电码";
      btn.classList.remove("danger", "on");
      btn.classList.add("primary");
    }
    const lamp = $("morseCarrierLamp");
    if (lamp) lamp.classList.remove("lit");
    document.querySelectorAll(".morse-chip.sounding").forEach((el) => el.classList.remove("sounding"));
  }

  function playMorseCodeCW() {
    if (extState.morsePlaying) {
      stopMorsePlayback();
      return;
    }
    const sample = getActiveSample();
    const { tier } = computeWaveformMatch(sample, extState.tuneFreq, extState.tuneAmp, extState.tunePhase);
    if (tier === 0) return;

    const ctx = ensureAudioCtx();
    if (!ctx) return;

    stopForensicAudio();
    stopMorsePlayback();

    const groups = encodeToMorseGroups(sample.morsePlain);
    const unitMs = 95; // 标准清晰易辩拍发速率（~12.6 WPM）
    const freqHz = 740; // 温和清晰无刺耳感的经典无线电 CW 电报音
    extState.morsePlaying = true;

    const btn = $("btnPlayMorseCW");
    if (btn) {
      btn.textContent = "■ 停止拍发监听";
      btn.classList.remove("primary");
      btn.classList.add("danger", "on");
    }

    let cursorMs = 120;
    const scheduleBeep = (startMs, durMs, groupIdx) => {
      const tOn = setTimeout(() => {
        if (!extState.morsePlaying) return;
        extState.morseActiveIdx = groupIdx;
        extState.morseLampOn = true;
        const lamp = $("morseCarrierLamp");
        if (lamp) lamp.classList.add("lit");
        document.querySelectorAll(".morse-chip").forEach((el, idx) => {
          el.classList.toggle("sounding", idx === groupIdx);
        });

        // 无爆音 8ms 软起落包络 CW 蜂鸣（严格耳机安全增益 <= 0.075）
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = freqHz;
        const t0 = ctx.currentTime;
        const dSec = durMs / 1000;
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.linearRampToValueAtTime(0.072, t0 + 0.008);
        g.gain.setValueAtTime(0.072, t0 + Math.max(0.012, dSec - 0.010));
        g.gain.linearRampToValueAtTime(0.0001, t0 + dSec);
        osc.connect(g);
        g.connect(ctx.destination);
        osc.start(t0);
        osc.stop(t0 + dSec + 0.015);
      }, startMs);

      const tOff = setTimeout(() => {
        extState.morseLampOn = false;
        const lamp = $("morseCarrierLamp");
        if (lamp) lamp.classList.remove("lit");
      }, startMs + durMs);

      morseTimers.push(tOn, tOff);
    };

    groups.forEach((grp, gIdx) => {
      Array.from(grp.code).forEach((sym) => {
        const dur = sym === "-" ? unitMs * 3 : unitMs;
        scheduleBeep(cursorMs, dur, gIdx);
        cursorMs += dur + unitMs; // 符号间隔 1 unit
      });
      cursorMs += unitMs * 3; // 字符间隔（共 4 unit，清晰易手抄）
    });

    const tEnd = setTimeout(() => {
      stopMorsePlayback();
    }, cursorMs + 180);
    morseTimers.push(tEnd);
  }

  function stopForensicAudio() {
    if (audioNodes) {
      try {
        audioNodes.master.gain.setTargetAtTime(0.0001, audioCtx.currentTime, 0.04);
        setTimeout(() => {
          if (audioNodes) {
            audioNodes.sources.forEach((s) => {
              try { s.stop(); } catch (_) {}
            });
            audioNodes = null;
          }
        }, 120);
      } catch (_) {
        audioNodes = null;
      }
    }
    extState.audioPlaying = false;
    const btn = $("btnPlayForensicAudio");
    if (btn) {
      btn.textContent = "▶ 开启实时调谐监听";
      btn.classList.remove("danger", "on");
      btn.classList.add("primary");
    }
  }

  function startForensicAudio() {
    const ctx = ensureAudioCtx();
    if (!ctx) return;

    stopMorsePlayback();
    stopForensicAudio();

    const master = ctx.createGain();
    master.gain.value = 0.0001;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -18;
    comp.ratio.value = 8;
    master.connect(comp);
    comp.connect(ctx.destination);
    master.gain.setTargetAtTime(0.075, ctx.currentTime, 0.08);

    const sources = [];

    // 温和射频沙沙底噪（越接近锁相，杂音越低！）
    const bufLen = ctx.sampleRate * 2;
    const noiseBuf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
    const ch = noiseBuf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < bufLen; i++) {
      const w = Math.random() * 2 - 1;
      last = (last + 0.07 * w) / 1.07;
      ch[i] = last * 1.3;
    }
    const noiseSrc = ctx.createBufferSource();
    noiseSrc.buffer = noiseBuf;
    noiseSrc.loop = true;
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = 1100;
    bp.Q.value = 1.4;
    const nGain = ctx.createGain();
    nGain.gain.value = 0.22;
    noiseSrc.connect(bp);
    bp.connect(nGain);
    nGain.connect(master);
    noiseSrc.start();
    sources.push(noiseSrc);

    // 参考截获载波音 + 本地调谐拍频音（频率接近时会产生真实的无线电零拍“呜——嗡”拍频效应！）
    const oscRef = ctx.createOscillator();
    oscRef.type = "sine";
    const gRef = ctx.createGain();
    gRef.gain.value = 0.12;
    oscRef.connect(gRef);
    gRef.connect(master);
    oscRef.start();
    sources.push(oscRef);

    const oscTune = ctx.createOscillator();
    oscTune.type = "sine";
    const gTune = ctx.createGain();
    gTune.gain.value = 0.12;
    oscTune.connect(gTune);
    gTune.connect(master);
    oscTune.start();
    sources.push(oscTune);

    audioNodes = { master, nGain, oscRef, oscTune, gTune, sources };
    extState.audioPlaying = true;
    updateAudioSynthParams();

    const btn = $("btnPlayForensicAudio");
    if (btn) {
      btn.textContent = "■ 关闭调谐监听";
      btn.classList.remove("primary");
      btn.classList.add("danger", "on");
    }
  }

  function updateAudioSynthParams() {
    if (!audioNodes || !audioCtx) return;
    const sample = getActiveSample();
    const { pct } = computeWaveformMatch(sample, extState.tuneFreq, extState.tuneAmp, extState.tunePhase);
    const now = audioCtx.currentTime;
    const refHz = 180 + sample.targetFreq * 62;
    const tuneHz = 180 + extState.tuneFreq * 62;
    audioNodes.oscRef.frequency.setTargetAtTime(refHz, now, 0.04);
    audioNodes.oscTune.frequency.setTargetAtTime(tuneHz, now, 0.04);
    audioNodes.gTune.gain.setTargetAtTime(0.04 + extState.tuneAmp * 0.12, now, 0.05);
    // 越吻合杂波越小，锁相瞬间信号变得极其纯净
    audioNodes.nGain.gain.setTargetAtTime(Math.max(0.025, 0.28 * (1 - pct / 115)), now, 0.06);
  }

  function syncMorseDecodePanel(sample, pct, tier) {
    const meterFill = $("matchMeterFill");
    const meterPct = $("matchMeterPct");
    const meterState = $("matchMeterState");
    if (meterFill) {
      meterFill.style.width = `${pct.toFixed(1)}%`;
      meterFill.className = `match-meter-fill ${tier === 2 ? "full" : tier === 1 ? "approx" : ""}`;
    }
    if (meterPct) meterPct.textContent = `${pct.toFixed(1)}%`;
    if (meterState) {
      meterState.textContent = tier === 2
        ? "完全锁定（晶体级清晰解调）"
        : tier === 1
          ? "基本符合（已析出有效摩斯载波）"
          : "未锁定（继续调节频率 / 振幅 / 相位贴合琥珀参考波）";
      meterState.className = `match-state-tag ${tier === 2 ? "full" : tier === 1 ? "approx" : ""}`;
    }

    if (tier === lastLockTier) return;
    lastLockTier = tier;

    const box = $("morseOutputBox");
    if (!box) return;

    if (tier === 0) {
      stopMorsePlayback();
      box.className = "morse-output-box";
      box.innerHTML = `
        <div class="morse-locked-placeholder">
          <div class="mono-num">【等待载波锁相 · 解调门限 ≥ 88.0%】</div>
          <p>当前绿色跟踪波（CH-2）与琥珀示例波（CH-1）尚未对齐。请微调上方频率、振幅与相位旋钮，使两条曲线基本重合或完全贴合，隐藏在载波中的真实摩斯电码将自动析出。</p>
        </div>`;
      return;
    }

    const groups = encodeToMorseGroups(sample.morsePlain);
    const rawStr = groups.map((g) => g.code).join(" / ");
    const badgeTxt = tier === 2 ? "完全锁相 · 强信号析出" : "基本符合 · 载波已解调";

    box.className = `morse-output-box unlocked ${tier === 2 ? "full" : "approx"}`;
    box.innerHTML = `
      <div class="morse-head-row">
        <div class="morse-lamp-wrap">
          <i id="morseCarrierLamp" class="morse-lamp"></i>
          <strong>${esc(badgeTxt)}</strong>
          <span class="mono-num">（国际摩斯电码 · ${groups.length} 位密文）</span>
        </div>
        <div class="morse-ctrl-btns">
          <button id="btnPlayMorseCW" type="button" class="ink-btn primary">▶ 监听解调摩斯电码</button>
          <button id="btnCopyMorse" type="button" class="ink-btn">复制电码</button>
        </div>
      </div>

      <div class="morse-strip" aria-label="解调输出的国际摩斯电码">
        ${groups
          .map(
            (g, i) => `
          <span class="morse-chip mono-num" data-midx="${i}" title="第 ${i + 1} 位字符">
            <span class="mc-idx">${String(i + 1).padStart(2, "0")}</span>
            <span class="mc-dots">${esc(g.code.replace(/\./g, "·").replace(/-/g, "—"))}</span>
          </span>`
          )
          .join("")}
      </div>

      <div class="morse-raw-line mono-num">原始拍发串：<code>${esc(rawStr)}</code></div>
      <p class="morse-hint-note">
        <strong>0717 译电指引：</strong>将上方 ${groups.length} 组国际摩斯电码逐位破译为大写字母与数字，所得字符串即为本信道对应绝密残档之真实口令——请前往最后一栏「玖 · 口令检索」输入核验（如需辅助可展开下方《摩斯电码对照表》手动查译）。
      </p>
    `;

    const playBtn = $("btnPlayMorseCW");
    if (playBtn) playBtn.addEventListener("click", playMorseCodeCW);
    const copyBtn = $("btnCopyMorse");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(rawStr).then(() => {
            copyBtn.textContent = "已复制";
            setTimeout(() => { copyBtn.textContent = "复制电码"; }, 1400);
          }).catch(() => {});
        }
      });
    }
  }

  function drawAudioBenchCanvas() {
    const cv = $("audioSpectrogramCanvas");
    if (!cv) return;
    const ctx = cv.getContext("2d");
    const W = cv.width;
    const H = cv.height;
    const sample = getActiveSample();
    const { pct, tier } = computeWaveformMatch(sample, extState.tuneFreq, extState.tuneAmp, extState.tunePhase);

    // 真实老式军用双踪示波器 CRT 暗橄榄绿玻璃屏
    ctx.fillStyle = "#07120d";
    ctx.fillRect(0, 0, W, H);

    const scopeTop = 34;
    const scopeBot = H - 64;
    const scopeH = scopeBot - scopeTop;
    const midY = scopeTop + scopeH / 2;
    const ampPx = scopeH * 0.44;
    const padL = 24;
    const padR = 24;
    const plotW = W - padL - padR;

    // 10×8 蚀刻刻度格栅 + 中心十字细分刻度
    ctx.strokeStyle = "rgba(112, 186, 148, 0.16)";
    ctx.lineWidth = 1;
    for (let i = 0; i <= 10; i++) {
      const gx = padL + (plotW * i) / 10;
      ctx.beginPath();
      ctx.moveTo(gx, scopeTop);
      ctx.lineTo(gx, scopeBot);
      ctx.stroke();
    }
    for (let j = 0; j <= 8; j++) {
      const gy = scopeTop + (scopeH * j) / 8;
      ctx.beginPath();
      ctx.moveTo(padL, gy);
      ctx.lineTo(W - padR, gy);
      ctx.stroke();
    }
    // 中心轴
    ctx.strokeStyle = "rgba(142, 214, 176, 0.34)";
    ctx.beginPath();
    ctx.moveTo(padL, midY);
    ctx.lineTo(W - padR, midY);
    ctx.moveTo(W / 2, scopeTop);
    ctx.lineTo(W / 2, scopeBot);
    ctx.stroke();

    // 微弱实时漂移噪声（未锁相时存在射频毛刺，越接近锁相越平滑稳定）
    const noiseScale = tier === 2 ? 0.008 : tier === 1 ? 0.025 : 0.055;
    const tDrift = benchPhase * 0.9;

    // 1. 误差填充带（直观显示两条曲线之间的贴合差距）
    ctx.save();
    ctx.beginPath();
    const steps = 240;
    for (let i = 0; i <= steps; i++) {
      const u = i / steps;
      const x = padL + u * plotW;
      const yRef = midY - evalCompositeWave(u, sample.targetFreq, sample.targetAmp, sample.targetPhase, sample) * ampPx;
      if (i === 0) ctx.moveTo(x, yRef);
      else ctx.lineTo(x, yRef);
    }
    for (let i = steps; i >= 0; i--) {
      const u = i / steps;
      const x = padL + u * plotW;
      const yUsr = midY - evalCompositeWave(u, extState.tuneFreq, extState.tuneAmp, extState.tunePhase, sample) * ampPx;
      ctx.lineTo(x, yUsr);
    }
    ctx.closePath();
    ctx.fillStyle = tier === 2
      ? "rgba(74, 222, 128, 0.14)"
      : tier === 1
        ? "rgba(250, 204, 21, 0.12)"
        : "rgba(239, 68, 68, 0.10)";
    ctx.fill();
    ctx.restore();

    // 2. CH-1 基准截获示例波形（清晰琥珀色虚线 + 微弱余辉）
    ctx.save();
    ctx.setLineDash([9, 5]);
    ctx.strokeStyle = "rgba(251, 191, 36, 0.88)";
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    for (let i = 0; i <= steps; i++) {
      const u = i / steps;
      const x = padL + u * plotW;
      const y = midY - evalCompositeWave(u, sample.targetFreq, sample.targetAmp, sample.targetPhase, sample) * ampPx;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    // 3. CH-2 本地调谐跟踪波形（磷绿实线 + 真实物理噪抖）
    ctx.save();
    ctx.strokeStyle = tier === 2 ? "#7ef5b4" : tier === 1 ? "#8ce8b6" : "#4ec88a";
    ctx.lineWidth = tier === 2 ? 2.8 : 2.3;
    ctx.shadowColor = tier >= 1 ? "rgba(110, 240, 172, 0.65)" : "rgba(78, 200, 138, 0.35)";
    ctx.shadowBlur = tier === 2 ? 9 : 4;
    ctx.beginPath();
    for (let i = 0; i <= steps; i++) {
      const u = i / steps;
      const x = padL + u * plotW;
      const jitter = Math.sin(u * 97 + tDrift * 4.3) * Math.cos(u * 41 - tDrift * 2.7) * noiseScale * ampPx;
      const y = midY - evalCompositeWave(u, extState.tuneFreq, extState.tuneAmp, extState.tunePhase, sample) * ampPx + jitter;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.restore();

    // 底部狭长 CW 解调脉冲副通道（锁相后亮起方波电键脉冲！）
    const cwTop = scopeBot + 14;
    const cwH = 34;
    ctx.fillStyle = "rgba(4, 10, 7, 0.9)";
    ctx.fillRect(padL, cwTop, plotW, cwH);
    ctx.strokeStyle = "rgba(116, 186, 148, 0.32)";
    ctx.strokeRect(padL, cwTop, plotW, cwH);

    ctx.save();
    ctx.beginPath();
    const cwMid = cwTop + cwH * 0.72;
    const cwHigh = cwTop + cwH * 0.24;
    if (tier >= 1) {
      // 将真实摩斯电码转为等比例电键方波图形直接画在示波器副通道！
      const groups = encodeToMorseGroups(sample.morsePlain);
      const seq = [];
      groups.forEach((g) => {
        Array.from(g.code).forEach((s) => {
          const len = s === "-" ? 3 : 1;
          for (let k = 0; k < len; k++) seq.push(1);
          seq.push(0);
        });
        seq.push(0, 0);
      });
      const stepW = plotW / Math.max(1, seq.length);
      let prev = 0;
      ctx.moveTo(padL, cwMid);
      seq.forEach((bit, bi) => {
        const bx = padL + bi * stepW;
        if (bit !== prev) {
          ctx.lineTo(bx, prev ? cwHigh : cwMid);
          ctx.lineTo(bx, bit ? cwHigh : cwMid);
        }
        ctx.lineTo(bx + stepW, bit ? cwHigh : cwMid);
        prev = bit;
      });
      ctx.strokeStyle = extState.morseLampOn ? "#bef264" : "#6ee7b7";
      ctx.lineWidth = 1.9;
    } else {
      for (let i = 0; i <= 160; i++) {
        const bx = padL + (i / 160) * plotW;
        const by = cwMid - 6 + Math.sin(i * 1.9 + benchPhase * 5) * 4.5 + Math.cos(i * 4.1 - benchPhase * 3) * 3;
        if (i === 0) ctx.moveTo(bx, by);
        else ctx.lineTo(bx, by);
      }
      ctx.strokeStyle = "rgba(120, 175, 146, 0.45)";
      ctx.lineWidth = 1.2;
    }
    ctx.stroke();
    ctx.restore();

    // 顶部示波器 HUD 标注
    ctx.font = "11.5px Consolas, monospace";
    ctx.textAlign = "left";
    ctx.fillStyle = "rgba(251, 191, 36, 0.92)";
    ctx.fillText("━━ CH-1 截获参考波形（示例）", padL, 21);
    ctx.fillStyle = "#7ef5b4";
    ctx.fillText("━━ CH-2 本地调谐波形", padL + 216, 21);

    ctx.textAlign = "right";
    ctx.fillStyle = tier === 2 ? "#86efac" : tier === 1 ? "#fde047" : "#fca5a5";
    ctx.fillText(`PHASE MATCH: ${pct.toFixed(1)}%  |  ${tier === 2 ? "FULL LOCK" : tier === 1 ? "CW LOCKED" : "UNSYNC"}`, W - padR, 21);

    ctx.textAlign = "left";
    ctx.fillStyle = "rgba(156, 208, 180, 0.72)";
    ctx.font = "10.5px Consolas, monospace";
    ctx.fillText(tier >= 1 ? "CW KEYING DEMODULATOR // SIGNAL ACTIVE" : "CW KEYING DEMODULATOR // NO CARRIER LOCK", padL + 6, cwTop + 11);

    syncMorseDecodePanel(sample, pct, tier);
  }

  function renderMorseChartTable() {
    const grid = $("morseRefGrid");
    if (!grid || grid.childElementCount > 0) return;
    const keys = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789".split("");
    grid.innerHTML = keys
      .map(
        (k) => `
      <div class="mref-cell mono-num">
        <strong>${k}</strong>
        <span>${ITU_MORSE[k].replace(/\./g, "·").replace(/-/g, "—")}</span>
      </div>`
      )
      .join("");
  }

  function renderAudioBenchUI() {
    const sample = getActiveSample();
    lastLockTier = -1; // 强制刷新解调面板
    const tabs = $("audioSampleTabs");
    if (tabs) {
      tabs.innerHTML = window.ZMS_EXT.audioSamples
        .map(
          (s) =>
            `<button type="button" class="f-tab ${s.id === sample.id ? "active" : ""}" data-aud-id="${esc(s.id)}">${esc(s.code)}</button>`
        )
        .join("");
      tabs.querySelectorAll("[data-aud-id]").forEach((btn) => {
        btn.addEventListener("click", () => {
          stopForensicAudio();
          stopMorsePlayback();
          extState.activeAudioId = btn.dataset.audId;
          const next = getActiveSample();
          extState.tuneFreq = next.initFreq;
          extState.tuneAmp = next.initAmp;
          extState.tunePhase = next.initPhase;
          renderAudioBenchUI();
        });
      });
    }

    const head = $("audioSampleHead");
    if (head) {
      head.innerHTML = `
        <h4>${esc(sample.title)}</h4>
        <div class="audio-meta mono-num">${esc(sample.meta)}</div>
        <p class="audio-brief">${esc(sample.brief)}</p>
      `;
    }

    const ctrl = $("audioControlsGrid");
    if (ctrl) {
      ctrl.innerHTML = `
        <div class="slider-box">
          <div class="slider-head">
            <label for="tuneFreqSlider">一、载波频率（FREQ）</label>
            <strong id="tuneFreqVal" class="mono-num">${extState.tuneFreq.toFixed(2)} kHz</strong>
          </div>
          <input id="tuneFreqSlider" type="range" min="1.50" max="8.00" step="0.05" value="${extState.tuneFreq}" />
        </div>
        <div class="slider-box">
          <div class="slider-head">
            <label for="tuneAmpSlider">二、信号振幅（AMP）</label>
            <strong id="tuneAmpVal" class="mono-num">${Math.round(extState.tuneAmp * 100)}%</strong>
          </div>
          <input id="tuneAmpSlider" type="range" min="0.20" max="1.00" step="0.02" value="${extState.tuneAmp}" />
        </div>
        <div class="slider-box">
          <div class="slider-head">
            <label for="tunePhaseSlider">三、相位偏移（PHASE）</label>
            <strong id="tunePhaseVal" class="mono-num">${Math.round((extState.tunePhase * 180) / Math.PI)}°</strong>
          </div>
          <input id="tunePhaseSlider" type="range" min="0" max="6.28" step="0.05" value="${extState.tunePhase}" />
        </div>
      `;

      const sf = $("tuneFreqSlider");
      const sa = $("tuneAmpSlider");
      const sp = $("tunePhaseSlider");
      if (sf) {
        sf.addEventListener("input", () => {
          extState.tuneFreq = parseFloat(sf.value);
          $("tuneFreqVal").textContent = `${extState.tuneFreq.toFixed(2)} kHz`;
          updateAudioSynthParams();
          drawAudioBenchCanvas();
        });
      }
      if (sa) {
        sa.addEventListener("input", () => {
          extState.tuneAmp = parseFloat(sa.value);
          $("tuneAmpVal").textContent = `${Math.round(extState.tuneAmp * 100)}%`;
          updateAudioSynthParams();
          drawAudioBenchCanvas();
        });
      }
      if (sp) {
        sp.addEventListener("input", () => {
          extState.tunePhase = parseFloat(sp.value);
          $("tunePhaseVal").textContent = `${Math.round((extState.tunePhase * 180) / Math.PI)}°`;
          updateAudioSynthParams();
          drawAudioBenchCanvas();
        });
      }
    }

    const jumpBtn = $("btnAudioJumpDossier");
    if (jumpBtn) {
      jumpBtn.onclick = () => {
        stopForensicAudio();
        stopMorsePlayback();
        if (window.ZMS_NAV && window.ZMS_NAV.openDossier) window.ZMS_NAV.openDossier(sample.dossierId);
      };
    }

    renderMorseChartTable();
    drawAudioBenchCanvas();
  }

  function switchEvidenceSub(sub) {
    extState.evidenceSub = sub === "audio" ? "audio" : "artifacts";
    document.querySelectorAll(".ev-sub-tab").forEach((b) => {
      b.classList.toggle("active", b.dataset.evsub === extState.evidenceSub);
    });
    const artView = $("ev-sub-artifacts");
    const audView = $("ev-sub-audio");
    if (artView) artView.classList.toggle("active", extState.evidenceSub === "artifacts");
    if (audView) audView.classList.toggle("active", extState.evidenceSub === "audio");

    if (extState.evidenceSub === "audio") {
      renderAudioBenchUI();
    } else {
      stopForensicAudio();
      stopMorsePlayback();
    }
  }

  /* ========================================================================
     六、东海夜间异常自查与《06:30 守夜处置指引》（Tab 捌）
     ======================================================================== */
  function renderProtocolForm() {
    const wrap = $("protocolGroupsWrap");
    if (!wrap || !window.ZMS_EXT) return;

    wrap.innerHTML = window.ZMS_EXT.protocolGroups
      .map(
        (g) => `
      <fieldset class="proto-group">
        <legend>${esc(g.title)}</legend>
        <div class="proto-check-list">
          ${g.items
            .map(
              (it) => `
            <label class="proto-check-row">
              <input type="checkbox" name="protoItem" value="${esc(it.id)}" data-weight="${it.weight}" />
              <span>${esc(it.label)}</span>
            </label>`
            )
            .join("")}
        </div>
      </fieldset>`
      )
      .join("");
  }

  function evaluateProtocol() {
    const checked = Array.from(document.querySelectorAll('input[name="protoItem"]:checked'));
    const out = $("protocolOutput");
    if (!out) return;

    if (checked.length === 0) {
      out.innerHTML = `
        <div class="empty-folio-note">
          <div class="mono-num">【未勾选任何异象条目】</div>
          <p>当前未触发异常接触特征。日常请维持正常作息，夜间经过明月湖与老城低洼排水口时留意实地路牌即可。</p>
        </div>`;
      return;
    }

    const ids = new Set(checked.map((c) => c.value));
    const score = checked.reduce((acc, c) => acc + Number(c.dataset.weight || 1), 0);

    let grade = "蛰伏 · 甲（低风险预警）";
    let gradeCls = "g-jia";
    if (score >= 12 || ids.has("p_342c") || ids.has("d_broadcast") || ids.has("d_stall")) {
      grade = "溃压 · 丙（高危接触 · 即刻避险）";
      gradeCls = "g-bing";
    } else if (score >= 6) {
      grade = "渗溢 · 乙（明确渗溢 · 严守守夜规程）";
      gradeCls = "g-yi";
    }
    if (score >= 16 && ids.has("t_0204") && (ids.has("d_nav") || ids.has("d_broadcast") || ids.has("d_stall"))) {
      grade = "失锚 · 绝（极高危算法锁定 · 绝对静默）";
      gradeCls = "g-jue";
    }

    const directives = [];
    const refs = new Set();

    if (ids.has("d_stall")) {
      directives.push("【白昼屏显停摆与旧源码回写处置】若早高峰公共大屏/地铁吊屏突现【岳泳馆】，立即远离大屏与低洼地铁口，切勿跟屏换乘；若于个人电脑离线编译涉密旧源码遭跨网回写或拦截中断，切忌尝试删行覆盖，须直接物理断电并上报校内信息安全值班通道。");
      refs.add("ZMS-XUN-016");
      refs.add("ZMS-XUN-018");
    }

    if (ids.has("d_nav") || ids.has("e_viaduct")) {
      directives.push("【行车与导航处置】彻底无视手机及车机红框语音与“施工封路”指引，严禁点击“重新规划路线”；立刻开启双闪灯、挂物理倒档（R 档）稳速倒退脱离浓雾与负高程路段。");
      refs.add("ZMS-XUN-010");
    }
    if (ids.has("d_ev")) {
      directives.push("【地库与网联车辆处置】切勿在凌晨独自下楼核实空车后排占位或安全带异动，立即物理关闭手机控车 App 与自动除霜任务，清晨 06:30 后先取消次晨自动同步导航再由明亮地面出口驶离。");
      refs.add("ZMS-MIN-013");
    }
    if (ids.has("d_broadcast")) {
      directives.push("【广电与调频劫持处置】绝对不可听信纯黑屏撤回播报中“不要关闭电视机、留在地图范围内”指令！立刻物理拔除有线机顶盒及车载 FM 95.6 电源，紧闭临河门窗并远离地面排水口。");
      refs.add("ZMS-XUN-012");
    }
    if (ids.has("e_subway")) {
      directives.push("【轨交区间处置】若列车在熟悉区间异常滞留、报站出现未建「岳溪站」或车门开启面对漆黑未竣工月台，紧抓扶手绝对不要踏出车厢，关闭蜂窝数据静待 06:30 强清或列车恢复正常进站。");
      refs.add("ZMS-MAI-007");
    }
    if (ids.has("p_342c") || ids.has("d_access") || ids.has("p_50hz")) {
      directives.push("【替身鉴别与医学自救】立即对照《替身鉴别三原则》核查门禁/闸机是否存在连续入内无外出记录、体表全干却骤冷 34.2℃ 或尾音夹杂 50Hz 嗡鸣；严禁开门核实门外自称刚归来者，如感呛水窒息立即远离水源并呼叫正规急救。");
      refs.add("ZMS-ZHENG-003");
    }
    if (ids.has("p_41c") || ids.has("p_silt") || ids.has("e_home") || ids.has("d_watch")) {
      directives.push("【室内守夜处置】切勿反复刷新家用监控、智能手表或开启排风抽水；立即物理关屏扣放手机、远离卫生间地漏及临湖玻璃窗，保持房门反锁状态，安静等待清晨 06:30:00 校验完成。");
      refs.add("ZMS-MIN-013");
    }
    if (ids.has("e_lake")) {
      directives.push("【校园薄弱缝隙避险】凌晨 02:00–04:00 绝对避开湖心木栈道、寝室连廊、味香小道与科创小径四条仅步行薄弱缝隙，严禁在明月湖东岸或闭馆后滞留游泳馆深水区。");
      refs.add("ZMS-MAI-005");
    }
    directives.push("【通用守夜底线】自 1999 年起，每日清晨 06:30:00 底层校验将强制清空异常缓存。切忌好奇拍录、切忌复读未知坐标，活到 06:30 即脱离高危低潮窗口。");

    const now = new Date();
    const serial = `东镇避险〔${now.getFullYear()}〕${String(now.getHours()).padStart(2, "0")}${String(now.getMinutes()).padStart(2, "0")}-${String(score).padStart(2, "0")} 号`;
    const dMap = new Map((window.ZMS_DATA ? window.ZMS_DATA.dossiers : []).map((d) => [d.id, d]));
    const refBtns = Array.from(refs)
      .map((id) => dMap.get(id))
      .filter(Boolean)
      .map((d) => `<button type="button" class="chron-link" data-proto-dossier="${esc(d.id)}">参照先例卷宗：${esc(d.code.replace(/\s+/g, ""))} →</button>`)
      .join("");

    out.innerHTML = `
      <div class="proto-receipt">
        <div class="proto-receipt-head">
          <div>
            <div class="mono-num proto-serial">${esc(serial)}</div>
            <h4>0717 现场脱险处置单（脱敏内参回执）</h4>
          </div>
          <span class="seal-badge ${esc(gradeCls)}">${esc(grade)}</span>
        </div>
        <ol class="proto-steps">
          ${directives.map((d) => `<li>${esc(d)}</li>`).join("")}
        </ol>
        ${refBtns ? `<div class="chron-links" style="margin-top:14px;">${refBtns}</div>` : ""}
      </div>
    `;

    out.querySelectorAll("[data-proto-dossier]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (window.ZMS_NAV && window.ZMS_NAV.openDossier) window.ZMS_NAV.openDossier(btn.dataset.protoDossier);
      });
    });
    out.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  /* ========================================================================
     七、现实凌晨 02:00–04:00 低潮期静默彩蛋（严守红头宣纸 + 镇魔司常驻蓝徽）
     ======================================================================== */
  function updateLowTideWindowState() {
    const now = new Date();
    const h = now.getHours();
    const isRealLowTide = h >= 2 && h < 4;
    const active = isRealLowTide || extState.lowTideDrill;

    document.body.classList.toggle("lowtide-active", active);

    const shieldEl = $("shieldStatusText");
    if (shieldEl) {
      shieldEl.textContent = active
        ? (isRealLowTide
            ? "02:00–04:00 低潮高负载 · 屏蔽有效 · 署徽蓝态锁定"
            : "低潮校验演练中（02:14 态势）· 屏蔽有效 · 署徽蓝态锁定")
        : "屏蔽常驻有效 · 署徽蓝态锁定";
    }

    const banner = $("lowTideNoticeBar");
    if (banner) {
      banner.hidden = !active;
    }

    const drillBtn = $("btnLowTideDrill");
    if (drillBtn) {
      drillBtn.classList.toggle("on", extState.lowTideDrill);
      drillBtn.textContent = extState.lowTideDrill ? "结束 02:14 演练" : "02:14 低潮演练";
    }
  }

  /* ========================================================================
     八、初始化与动画循环
     ======================================================================== */
  function startBenchLoop() {
    function loop() {
      const evPanel = $("tab-evidence");
      if (evPanel && evPanel.classList.contains("active") && extState.evidenceSub === "audio") {
        benchPhase += 0.032;
        drawAudioBenchCanvas();
      }
      benchRaf = requestAnimationFrame(loop);
    }
    if (!benchRaf) benchRaf = requestAnimationFrame(loop);
  }

  function initExtensions() {
    // 1. 编年总卷筛选
    document.querySelectorAll("#chronicleEraGroup .f-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        extState.eraFilter = btn.dataset.cera;
        document.querySelectorAll("#chronicleEraGroup .f-tab").forEach((b) => b.classList.toggle("active", b === btn));
        renderChronicle();
      });
    });
    renderChronicle();

    // 2. 物证与声谱双子页切换（主动预加载内嵌手写字体后再重绘，确保首次渲染绝不回退印刷体）
    document.querySelectorAll(".ev-sub-tab").forEach((btn) => {
      btn.addEventListener("click", () => switchEvidenceSub(btn.dataset.evsub));
    });
    renderArtifactsGallery();
    if (document.fonts && document.fonts.load) {
      Promise.all([
        document.fonts.load('24px "ZMS-Pen"', "我查了明月湖"),
        document.fonts.load('28px "ZMS-Sign"', "陆振海林致远"),
        document.fonts.ready
      ]).then(() => {
        renderArtifactsGallery();
      }).catch(() => {});
    }

    // 3. 双踪示波器调频与摩斯解调台按钮
    const playBtn = $("btnPlayForensicAudio");
    if (playBtn) {
      playBtn.addEventListener("click", () => {
        if (extState.audioPlaying) stopForensicAudio();
        else startForensicAudio();
      });
    }
    const resetTuneBtn = $("btnResetTuneKnobs");
    if (resetTuneBtn) {
      resetTuneBtn.addEventListener("click", () => {
        stopMorsePlayback();
        const sample = getActiveSample();
        extState.tuneFreq = sample.initFreq;
        extState.tuneAmp = sample.initAmp;
        extState.tunePhase = sample.initPhase;
        renderAudioBenchUI();
        updateAudioSynthParams();
      });
    }
    const toggleRefBtn = $("btnToggleMorseRef");
    const refBox = $("morseRefBox");
    if (toggleRefBtn && refBox) {
      toggleRefBtn.addEventListener("click", () => {
        const opening = refBox.hidden;
        refBox.hidden = !opening;
        toggleRefBtn.textContent = opening ? "收起《0717 国际摩斯电码对照表》" : "展开《0717 国际摩斯电码对照表》";
      });
    }
    const gotoTermBtn = $("btnAudioGotoTerminal");
    if (gotoTermBtn) {
      gotoTermBtn.addEventListener("click", () => {
        stopForensicAudio();
        stopMorsePlayback();
        if (window.ZMS_NAV && window.ZMS_NAV.switchTab) window.ZMS_NAV.switchTab("terminal");
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    // 离开物证页时自动静音与停止摩斯拍发
    document.querySelectorAll(".nav-tab, [data-goto]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const t = btn.dataset.tab || btn.dataset.goto;
        if (t !== "evidence") {
          stopForensicAudio();
          stopMorsePlayback();
        }
      });
    });

    // 4. 守夜自查表单
    renderProtocolForm();
    const evalBtn = $("btnEvaluateProtocol");
    if (evalBtn) evalBtn.addEventListener("click", evaluateProtocol);
    const resetProtoBtn = $("btnResetProtocol");
    if (resetProtoBtn) {
      resetProtoBtn.addEventListener("click", () => {
        document.querySelectorAll('input[name="protoItem"]:checked').forEach((c) => { c.checked = false; });
        const out = $("protocolOutput");
        if (out) {
          out.innerHTML = `
            <div class="empty-folio-note">
              <div class="mono-num">【自检表单已重置】</div>
              <p>请按现场真实所见勾选上方异象条目，点击「生成 0717 现场脱险处置单」获取针对性规程。</p>
            </div>`;
        }
      });
    }

    // 5. 低潮期静默彩蛋 + 日间演练开关
    const drillBtn = $("btnLowTideDrill");
    if (drillBtn) {
      drillBtn.addEventListener("click", () => {
        extState.lowTideDrill = !extState.lowTideDrill;
        updateLowTideWindowState();
      });
    }
    updateLowTideWindowState();
    setInterval(updateLowTideWindowState, 15000);

    // 暴露快速跳子页接口
    window.ZMS_EXT_API = {
      openEvidenceSub: (sub) => {
        if (window.ZMS_NAV && window.ZMS_NAV.switchTab) window.ZMS_NAV.switchTab("evidence");
        switchEvidenceSub(sub);
      },
      openEvidenceArtifact
    };

    startBenchLoop();
  }

  document.addEventListener("DOMContentLoaded", initExtensions);
})();
