import type { CaseStudyContent } from "./types";

export const academicAdminContent: CaseStudyContent = {
  slug: "academic-admin",
  heroLayout: "single-image",
  heroImageSize: { width: 1600, height: 1000 },
  introFacts: [
    { label: "项目性质", value: "存量教务 ERP 现代化重构" },
    { label: "改造前", value: "ThinkPHP 3.2 老系统" },
    { label: "改造后", value: "Java 17 + Spring Boot 3 + Vue 3" },
    { label: "附加交付", value: "微信小程序教务端" },
  ],
  factsStrip: [
    { label: "切换方式", value: "共用 1 个库", note: "PHP 老系统与 Java 新系统共用同一 MySQL，按模块逐块替换" },
    { label: "业务模块域", value: "7+ 核心域", note: "学员、合同订金、班课、一对一排课、课时统计、工作台、系统权限" },
    { label: "质量门禁", value: "4 道硬检查", note: "JUnit 5 + ArchUnit 架构守护 + Checkstyle + JaCoCo 覆盖率统计" },
  ],
  problems: [
    {
      title: "ThinkPHP 3.2 老系统维护不动，但学校每天还在正常上课收费",
      body: "教务合同、排课、课时扣减是老系统里的活业务，不可能停机几周做“推倒重写”；必须一边营业一边换引擎。",
    },
    {
      title: "教务老师白天不在电脑前，考勤和排课要靠手机处理",
      body: "原有 Web 后台不适合老师在校区现场查课表、点名和看学员剩余课时，需要配套移动端微信小程序。",
    },
    {
      title: "大规模重构最容易“越改越乱”",
      body: "几十张表、复杂课时计算逻辑，如果没有明确的模块边界和架构守护测试，新系统很快会长成另一个难维护的老系统。",
    },
  ],
  decisions: [
    {
      title: "新老系统共用同一个 MySQL，按模块灰度替换",
      problem: "如何在不中断教务业务的前提下把 PHP 系统换成 Java？",
      options: "方案 A：停机一次性迁移切换；方案 B：双库双向同步后切换；方案 C：两套代码连同一个 MySQL，按菜单模块逐步把流量切到 Java 接口。",
      choice: "选方案 C。未迁移模块继续由 PHP 处理，已迁移模块由 Spring Boot 读写同一套数据表，用户无感知；一旦某模块出问题，切回老入口即可快速回退。",
      tradeoff: "数据库表结构变更必须同时兼容新老两套代码，DDL 只能做兼容性扩展，字段重命名和语义调整需要放在切换完成后收尾。",
    },
    {
      title: "认证采用 JWT 配合 Redis 会话白名单",
      problem: "纯无状态 JWT 签发后无法主动失效，员工离职或调岗权限回收不及时；纯 Session 又在多实例部署下共享麻烦。",
      options: "纯 JWT 长有效期；或每次请求查库校验用户；或 JWT + Redis 白名单校验。",
      choice: "采用 Spring Security + JWT + Redis 会话白名单：Redis 记录有效会话键，支持管理员主动踢下线、角色权限变更即时生效，并用 MyBatis-Plus 做高效数据访问。",
      tradeoff: "每次鉴权比纯 JWT 多一次 Redis 读取，但换取了企业教务系统必需的安全管控力，Redis 读写开销在毫秒级。",
    },
    {
      title: "用 ArchUnit 把模块边界写成自动化测试",
      problem: "AI 辅助编码和多人迭代时，很容易出现 controller 直接调 mapper、跨模块随意引用内部类导致的架构腐化。",
      options: "只靠 Code Review 口头约束；或引入 ArchUnit 单元测试在 CI / mvn verify 阶段强制拦截。",
      choice: "把模块分层与依赖方向写成 ArchUnit 规则，配合 JUnit 5 + H2 单元测试、Checkstyle 代码风格与 JaCoCo 覆盖率统计，一次 `mvn clean verify` 全部跑完。",
      tradeoff: "前期划分 shared / system / student / contract 等包边界和编写架构测试多花了时间，但后续每加一个功能都有护栏，回归成本显著下降。",
    },
  ],
  archLayers: [
    {
      title: "多端接入层",
      items: [
        { name: "教务 Web 管理端", tech: "Vben Admin 5 · Vue 3", detail: "基于 Vben monorepo 的 apps/web-ele，采用 Element Plus 与 Tailwind，覆盖学员、合同、班课、排课与系统管理。uni-app 小程序共用后端接口。" },
        { name: "教务微信小程序", tech: "uni-app (Vue 3)", detail: "清爽浅蓝视觉风格，提供移动教务工作台、日课表查看、学员档案与剩余课时查询、移动考勤与审批入口。" },
        { name: "ThinkPHP 旧后台", tech: "过渡期并存", detail: "未完成重构的历史模块继续运行，与新后台通过菜单切换或路由分发对用户透明。" },
      ],
    },
    {
      title: "安全与网关层",
      items: [
        { name: "JWT 认证过滤器", tech: "Spring Security", detail: "校验请求携带的 JWT 签名与有效期，解析用户身份与角色权限上下文注入 SecurityContext。" },
        { name: "Redis 会话白名单", tech: "Redis", detail: "校验会话是否在有效白名单中，支持强制下线、多端登录控制与账号状态变更即时拦截。" },
      ],
    },
    {
      title: "教务领域层",
      items: [
        { name: "学员与合同模块", tech: "student / contract", detail: "学员档案、试听与正式报名、合同签订、订金与收款记录，保证新 PHP/Java 系统对合同金额口径一致。" },
        { name: "排课与课时模块", tech: "timetable / classinfo", detail: "班课与一对一排课、排课冲突约束、课消与课时账户变动，为后续 AI 排课提供标准 Java 校验接口。" },
        { name: "工作台与权限", tech: "workbench / system", detail: "教务今日课次与待办聚合、RBAC 菜单与按钮权限、数据字典与校区配置。" },
      ],
    },
    {
      title: "数据与质量层",
      items: [
        { name: "共用 MySQL 8", tech: "MyBatis-Plus", detail: "沿用原有数据库表结构逐步演进，通过兼容字段扩展支撑新老系统同时在线读写。" },
        { name: "自动化质量基座", tech: "JUnit5 · ArchUnit · JaCoCo", detail: "本地 H2 内存库跑单元测试无需真实 MySQL，ArchUnit 强制包依赖方向，脚本一键发布测试环境。" },
      ],
    },
  ],
  archNote: "项目同时沉淀了《教务管理模块操作使用手册》（Word/PDF/Markdown）、PRD 文档库与测试环境发布脚本 `scripts/deploy_edu_test.sh`，交付物可直接交接给学校教务与后续技术团队。",
  gallery: [
    {
      src: "/projects/academic-admin/images/web-admin-clean.webp",
      alt: "教务管理系统新版学员管理后台",
      caption: "新版 Web 管理端学员工作台（基于真实后台脱敏截图，企业名称、人员与运营数据均已替换为演示内容）。",
      width: 1600,
      height: 1000,
      wide: true,
      tag: "脱敏界面演示",
    },
    {
      src: "/projects/academic-admin/images/miniprogram-board.webp",
      alt: "教务管理系统微信小程序四联屏",
      caption: "微信小程序清爽浅蓝设计方向：工作台、课表、学员档案、我的四个核心页面（脱敏重绘界面，人员与数据均为演示内容）。",
      width: 1680,
      height: 1140,
      wide: true,
      tag: "小程序视觉与结构演示",
    },
  ],
  deliverables: [
    { title: "可独立部署的 Java 后端", detail: "`edu_server` Maven 工程，含 shared/system/student/contract/classinfo/timetable/workbench 模块与本地 H2 测试配置。" },
    { title: "Web 与小程序前端工程", detail: "`edu_web` pnpm/turbo monorepo（web-ele 应用）与 `edu_wxmp` 微信小程序工程。" },
    { title: "教务操作手册 PDF / Word", detail: "按真实页面编写的《教务管理模块操作使用手册》，带截图步骤说明，教务老师拿来就能学。" },
    { title: "发布脚本与测试用例库", detail: "一键测试环境发布脚本、测试用例文档与生产发布检查清单。" },
  ],
};
