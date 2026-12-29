import type { CaseStudyContent } from "./types";

export const adPlatformContent: CaseStudyContent = {
  slug: "ad-platform",
  heroLayout: "single-image",
  heroImageSize: { width: 1600, height: 1000 },
  introFacts: [
    { label: "项目性质", value: "企业级协作产品（跨境广告技术）" },
    { label: "个人角色", value: "参与投放管理与跨媒体报表模块研发" },
    { label: "覆盖渠道", value: "Meta · Google · TikTok · Apple Search Ads" },
    { label: "管理对象", value: "账户 / Campaign / Ad Set / Ad / 素材 / Posts 等" },
  ],
  factsStrip: [
    { label: "海外媒体渠道", value: "4 大渠道", note: "Meta（Facebook/Instagram）、Google、TikTok、Apple Search Ads 统一入口管理" },
    { label: "可配置指标列", value: "20+ 指标维度", note: "曝光、点击、CTR、消耗 USD、CPC、转化、新客转化与授权周期等" },
    { label: "报表查询编译复刻", value: "个人复刻验证", note: "本地 refactor 项目独立实现 QueryCompiler 与宽表落库查询链路" },
  ],
  problems: [
    {
      title: "多渠道后台来回切，投放对象与指标口径各不相同",
      body: "优化师同时投 Meta、Google、TikTok 和 Apple Search Ads，每家后台层级命名、指标字段、币种都不一样，靠手工导出 Excel 拼表极易出错。",
    },
    {
      title: "宽指标表格列太多，一屏看不全、一加载就卡",
      body: "一个 Posts 页不仅有媒体 ID、授权周期、授权码，还有内容类型、语言、SKU 等业务标签和几十列效果指标，需要自定义列、固定列与横向流畅滚动。",
    },
    {
      title: "报表 SQL 靠几千行字符串拼接，改需求像排雷",
      body: "跨媒体报表常见 2000~4000 行的 SqlBuilder 巨型类拼接 SQL，既难维护又有注入隐患，统计口径改一处容易漏另一处。",
    },
  ],
  decisions: [
    {
      title: "多层级对象共用一套元数据驱动的表格框架",
      problem: "Accounts、Campaigns、Ad Sets、Ads、Creatives、Posts、Landing Page、Feed 等对象字段差异大，如果每个页面手写一套表格筛选，迭代效率极低。",
      options: "各页面独立开发维护；或抽象统一的筛选栏、表格列配置、Breakdown 维度拆分与批量操作骨架，用配置描述对象差异。",
      choice: "采用配置驱动的对象视图：统一封装日期区间选择、多条件 Filter、Data Dimension、自定义列 Columns、Export 与 Refresh 交互，渠道与层级差异收敛到列定义和接口参数配置中。",
      tradeoff: "表格框架的抽象层需要提前考虑虚拟滚动、固定列与横向滚动的兼容，前期设计复杂，但新增渠道或调整字段时无需重写整套页面。",
    },
    {
      title: "比率指标一律按汇总值重算，严格区分口径与币种",
      problem: "直接对各 Campaign 的 CTR 求平均会得出错误结果；不同账户结算币种不同时直接把金额相加也会导致决策误判。",
      options: "前端直接累加或平均接口返回的比率字段；或由后端按统一口径聚合返回，前端汇总行严格用总量重算。",
      choice: "所有 Summary 行与看板指标卡的 CTR、CVR、新客成本均按 SUM(clicks)/SUM(impressions) 等公式由汇总基础量重算；消耗与转化价值统一标注 USD 折算口径。",
      tradeoff: "前后端必须共同维护一份明确的指标口径字典，字段命名与计算规则变更需要同步回归测试，不能各写各的。",
    },
    {
      title: "用白名单 + 参数化查询编译替代巨型 SQL 拼接（个人复刻验证）",
      problem: "为验证如何安全支撑 5 渠道 × 10+ 层级 × 1000+ 指标的报表查询，避免 SqlBuilder 拼接注入风险，我在个人本地仓库 `refactor` 中做了最小可运行复刻。",
      options: "继续维护 2000 行 SqlBuilder 类按条件 if-else 拼字符串；或实现白名单字段校验 + 参数化条件编译的 QueryCompiler。",
      choice: "个人复刻方案将媒体拉数 → 宽表幂等 upsert → QueryCompiler 白名单参数化编译 → REST 查询 → ECharts 看板完整跑通，字段白名单外一律拒绝，所有用户输入走绑定参数。",
      tradeoff: "这是个人为吃透报表编译架构做的独立复刻演示（非企业平台源码）；非标复杂 SQL 需要扩展编译器算子，但编译产物可预测、易做 SQL 一致性回归对比。",
    },
  ],
  archLayers: [
    {
      title: "展示与交互层",
      items: [
        { name: "投放管理工作台", tech: "多层级对象视图", detail: "左侧渠道切换（Summary / Meta / Google / TikTok / Apple），顶部 Accounts 到 Feed 层级切换，共享筛选与批量操作入口。" },
        { name: "多维指标表格", tech: "自定义列 · 横向滚动", detail: "支持 Summary 汇总行、自定义展示列勾选、Breakdown 维度拆分、异步导出与数据维度切换。" },
        { name: "可视化分析看板", tech: "ECharts 报表组件", detail: "消耗趋势、渠道占比与层级对比图表（个人本地复刻项目中实现看板联动明细查询）。" },
      ],
    },
    {
      title: "接口与查询编译层",
      items: [
        { name: "统一查询参数协议", tech: "REST Query DTO", detail: "接收日期区间、渠道与层级、过滤条件、维度拆分、分页与排序参数，校验必填与枚举合法性。" },
        { name: "白名单查询编译器", tech: "QueryCompiler 设计", detail: "将指标与维度映射到受控字段白名单，自动生成带绑定参数的 SQL 片段，禁止拼接未白名单的列名或用户字符串。" },
        { name: "权限与账户范围", tech: "RBAC 数据域", detail: "按登录用户可见的广告账户集合过滤数据范围，限制跨团队预算与账户数据访问。" },
      ],
    },
    {
      title: "媒体接入与数据层",
      items: [
        { name: "跨媒体连接器", tech: "Media Connector", detail: "适配 Meta / Google / TikTok / Apple Search Ads 各媒体 OpenAPI 报表接口，处理分页游标与限流。" },
        { name: "指标与币种归一", tech: "口径映射层", detail: "将各媒体异构指标字段映射到标准曝光、点击、消耗、转化与新客字段，完成结算币种统一折算。" },
        { name: "事实宽表存储", tech: "宽表 + 幂等 upsert", detail: "按日 × 渠道 × 账户 × Campaign 等粒度落宽表，重复拉数通过唯一键幂等覆盖，保证报表口径不重复累计。" },
      ],
    },
  ],
  archNote: "说明：本案例展示企业级协作平台的真实产品复杂度与报表查询架构思路。首页与上方的架构骨架图为脱敏演示重绘，真实 Meta DPA 截图已完成敏感信息替换；QueryCompiler 为个人本地 `refactor` 仓库中的独立技术复刻。",
  metricsDemo: true,
  gallery: [
    {
      src: "/projects/ad-platform/images/facebook-dpa-masked.webp",
      alt: "广告投放平台 Meta DPA 商品投放页脱敏截图",
      caption: "真实后台 Meta → Product（DPA）页面脱敏截图：已保留原平台布局与表头结构，将平台品牌、账号信息、SKU / Ad ID、商品名称及指标全部替换为虚构演示值。",
      width: 1600,
      height: 1000,
      wide: true,
      tag: "真实后台脱敏截图",
    },
    {
      src: "/projects/ad-platform/images/ad-board-showcase.webp",
      alt: "跨媒体 Campaigns 报表界面骨架",
      caption: "Campaigns 层级界面骨架重绘：展示 Summary 汇总、状态标签与 20+ 指标列横向浏览的视觉效果（虚构演示数据，非真实客户消耗）。",
      width: 1600,
      height: 1000,
      wide: true,
      tag: "界面骨架演示",
    },
  ],
  deliverables: [
    { title: "跨媒体投放管理能力", detail: "从账户到广告、素材与达人授权帖子的多层级查询、筛选、批量操作与自定义列配置能力。" },
    { title: "报表口径与查询优化", detail: "参与跨媒体指标口径统一、参数化查询与 SQL 构建逻辑的梳理重构。" },
    { title: "个人复刻验证工程（本地）", detail: "`refactor` 目录内含后端拉数落库 + QueryCompiler + REST 与前端 Vue 3 + ECharts 看板的最小闭环，供技术交流演示。" },
  ],
};
