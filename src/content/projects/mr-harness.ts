import type { CaseStudyContent } from "./types";

export const mrHarnessContent: CaseStudyContent = {
  slug: "mr-harness",
  heroLayout: "single-image",
  heroImageSize: { width: 1600, height: 910 },
  introFacts: [
    { label: "项目定位", value: "教培场景 Agent Harness（FDE 交付）" },
    { label: "接入方式", value: "独立工作台 + Nginx 注入悬浮助手" },
    { label: "核心安全观", value: "只读优先 · 写回必审 · 权限下沉" },
    { label: "运行时", value: "原生 Node.js ESM · 零外部依赖服务" },
  ],
  factsStrip: [
    { label: "批量排课单次上限", value: "100 节", note: "支持日期范围、老师节数、每日上限与偏好约束解析" },
    { label: "草稿会话隔离", value: "30 分钟 TTL", note: "待确认草稿按登录会话 + 对话隔离，确认与按钮共用同一写回闸门" },
    { label: "LLM 日调用额度", value: "默认 1000 次/人", note: "超额自动回退本地摘要，token 用量按日持久化统计" },
  ],
  problems: [
    {
      title: "通用大模型聊天框接不进学校真实教务",
      body: "直接问通用 AI“帮学员排课”，它既查不到学员剩余课时和老师真实档期，也没有权限概念，更不敢让它直接写教务数据库。",
    },
    {
      title: "写操作一旦交给 AI 自主执行，错一次就是教学事故",
      body: "排课涉及老师、教室、学生、剩余课时四重冲突，AI 还可能理解错中文日期或节假日约束，必须设计严谨的权责边界。",
    },
    {
      title: "不想为了上一套 AI 助手把原教务系统改个底朝天",
      body: "客户原有的 Java/Vben 教务后台不想动源码，希望能以低成本外挂方式接入，同时能控制大模型调用成本、验证回答质量。",
    },
  ],
  decisions: [
    {
      title: "自研六概念轻量 Harness 运行时，不 fork 开源内核",
      problem: "开源 Agent Harness（如 deepseek-harness）有分层思想，但 fork 内核后要花大量精力跟进上游改动，且排课审批与教务权限模型很难塞进黑盒内核。",
      options: "直接 fork dsh 内核二次魔改；或对齐其分层概念，用纯 Node.js ESM 自研精简运行时。",
      choice: "自研 profile / preset / skill / tool / session / guard 六个核心概念的轻量 Runtime，业务侧按 Pack（顾问 Pack、教师 Pack、教务技能集）组织能力与工具契约。",
      tradeoff: "工具循环、技能路由和评测脚本需要自己写和维护，换来的是每一行鉴权、审批和流式逻辑都透明可控，且服务端零第三方 npm 依赖即可启动。",
    },
    {
      title: "排课落库坚持“草稿先行 + 三次校验 + 人审闸门”",
      problem: "AI 解析自然语言可能出错，即使解析正确，从生成方案到点击确认之间老师和教室也可能被别人占掉。",
      options: "AI 直接调用创建接口；或 AI 只生成预览卡，人工点击后由后端写库但不做复检；或 AI 草稿 + Java 整批 check + commit 前二次复检 + 人审确认。",
      choice: "第三种。先生成候选时段，调 Java `lessons/check` 整批校验通过才生成 rows 草稿（预览卡可改期）；用户点击「确认排课」或明确回复确认短句后，commit 前再次整批 `lessons/check` 复检，并校验操作人必须是该学员所属教务。",
      tradeoff: "保留了一次人工确认点击，不做“完全无人值守写库”的噱头，但把误排、抢课并发冲突和越权写库风险压到最低。",
    },
    {
      title: "用 Guard 权限注入、费用限额与评测集治理 AI",
      problem: "企业担心两件事：员工通过对话问出无权查看的学员数据，以及大模型 token 消耗失控、回答质量退化无法察觉。",
      options: "仅靠提示词叮嘱模型“不要越权”；或在工具执行层强制校验与参数注入，配合额度限制与自动化评测。",
      choice: "在 Connector 工具执行前走 RBAC 白名单与 `injectScopedArgs` 数据域参数注入，从机制上防越权；每个用户每日默认 1000 次 LLM 调用上限与 token 用量落盘统计；「没用」点踩反馈自动沉淀为评测候选集，配合意图回归脚本做回放测试。",
      tradeoff: "需要持续维护意图测试夹具（intent-cases）并定期评审候选集，但换来成本可预测、权限可审计、效果可度量。",
    },
  ],
  archLayers: [
    {
      title: "接入交互层",
      items: [
        { name: "独立 AI 工作台", tech: "原生 HTML/CSS/JS + SSE", detail: "类 chat-demo 可视化工作台，展示会话列表、可折叠思考过程时间线（理解问题→匹配技能→工具调用→冲突检测→草稿）、结构化卡片与质量数据面板。" },
        { name: "小睿悬浮挂件", tech: "xiaorui-widget.js", detail: "只需在明睿教务后台 Nginx 增加 sub_filter 注入 1 行 script 即可上线，原教务前端代码零修改；猫头鹰宠物球可拖拽、点击展开浮窗或宽屏抽屉。" },
        { name: "CLI 鉴权 POC", tech: "apps/cli", detail: "命令行形态验证后台 CLI 化与 RBAC / 数据域 / 审批闸门的可行性，复用同一套权限校验逻辑。" },
      ],
    },
    {
      title: "Harness 运行时层",
      items: [
        { name: "六概念运行时", tech: "packages/runtime", detail: "profile / preset / skill / tool / session / guard 分层加载技能提示词与工具白名单，按最小必要工具集暴露给当前角色。" },
        { name: "会话与草稿上下文", tech: "Session + Draft TTL", detail: "会话内学员焦点记忆（追问“他下周有空吗”自动指代当前学员）、待确认草稿按会话与对话隔离并设 30 分钟过期。" },
        { name: "LLM 网关与限额器", tech: "用量统计与降级", detail: "支持多模型切换，记录每次调用的 token 用量；超过每日额度自动回退本地摘要逻辑，保证基础教务功能可用。" },
      ],
    },
    {
      title: "Pack 与连接器层",
      items: [
        { name: "教务技能包", tech: "edu-schedule-* / guide", detail: "单节与批量排课技能、13 类教务操作指南知识库（排课/点名/改期/退费/课时对账等返回步骤卡）、课耗与营收趋势卡。" },
        { name: "Guard 连接器", tech: "connector-mrp", detail: "MRP 连接器提供 mock 与真实 API 双模式；Guard 工具白名单 + RBAC + 数据域参数注入拦截一切越权工具调用。" },
        { name: "企微草稿审批出口", tech: "dry-run 默认", detail: "巡检 Worker 发现未考勤或续费风险后生成企微跟进草稿，默认 dry-run，只有人工点击「审批并发送」才外发。" },
      ],
    },
    {
      title: "业务系统与评测层",
      items: [
        { name: "Java 教务接口", tech: "Spring Boot REST", detail: "学员专属 schedule-options 接口（普通教务无需全量教师权限）、lessons/check 冲突检测、create_draft 与 commit 写回接口。" },
        { name: "评测与反馈闭环", tech: "eval / intent-cases", detail: "意图回归测试夹具回放技能命中、卡片类型与排课草稿；赞踩反馈接口自动汇总候选样本导出评审 Markdown/JSON。" },
      ],
    },
  ],
  archNote: "本地 mock 模式可完整演示登录、角色权限、排课冲突检测与人审写回全链路，下面的截图与录屏均来自本地启动的真实 mr-harness 工作台（未连接客户生产库）。",
  videoDemo: {
    src: "/projects/mr-harness/video/schedule-demo.webm",
    poster: "/projects/mr-harness/images/workbench-real.webp",
    caption: "真实工作台录屏：登录本地演示账号 → 输入排课诉求 → 工具校验生成排课方案与预览卡 → 点击确认触发审批写回。",
  },
  gallery: [
    {
      src: "/projects/mr-harness/images/workbench-real.webp",
      alt: "小睿助手生成待确认排课卡片",
      caption: "真实本地工作台截图：排课请求经冲突检测通过后生成「一对一排课 · 待确认」卡片，明确标注“确认后经审批闸门写回 Java；未确认不落库”。",
      width: 1600,
      height: 910,
      wide: true,
      tag: "本地真实工作台截图",
    },
    {
      src: "/projects/mr-harness/images/widget-inject.webp",
      alt: "小睿悬浮挂件嵌入教务宿主页面",
      caption: "Nginx 零代码侵入注入演示：在模拟明睿教务后台页面右下角注入「小睿」猫头鹰挂件，展开后直接进入教务工作台与今日待办中枢。",
      width: 1600,
      height: 1000,
      wide: true,
      tag: "零侵入嵌入演示",
    },
  ],
  deliverables: [
    { title: "完整 Agent 工程源码", detail: "packages/runtime 运行时、packs 顾问/教师/教务技能包、packages/connector-mrp 连接器与 apps/web-server 工作台。" },
    { title: "M0–M2 验收与移交资产", detail: "验收标准文档、部署与运行手册、FDE 交付移交清单与 CHANGELOG 演进记录。" },
    { title: "权限与排课测试套件", detail: "`npm test` 覆盖排课解析、rows payload、批量 plan 与 commit mock 流程，另含意图回归 E2E 测试。" },
    { title: "Nginx 注入上线配置", detail: "`ops/nginx-xiaorui-inject.conf` 现成配置规则，可直接指导客户运维在现有后台安全嵌入。" },
  ],
};
