export type PipelineId = "schedule-agent" | "ad-report" | "mall-crm";
export type BusStatus = "idle" | "running" | "awaiting-confirmation" | "committed" | "done";

export interface PipelineNode {
  id: string;
  title: string;
  subtitle: string;
  toolName?: string;
  summary: string;
  payloadLabel: string;
  payload: string;
  badge?: string;
}

export interface PipelineDefinition {
  id: PipelineId;
  tabLabel: string;
  contextLabel: string;
  inputPreview: string;
  nodes: PipelineNode[];
  approvalPrompt?: string;
  confirmLabel?: string;
  committedLabel?: string;
  committedPayload?: string;
}

export interface BusState {
  pipelineId: PipelineId;
  stepIndex: number;
  status: BusStatus;
  committedCount: number;
}

export const PIPELINES: PipelineDefinition[] = [
  {
    id: "schedule-agent",
    tabLabel: "AI 排课 Agent",
    contextLabel: "mr-harness 小睿助手 · 真实排课流程模拟",
    inputPreview: "「给王同学排下周 3 节一对一英语，周三晚上有安排不排」",
    approvalPrompt: "AI 已生成 3 节排课草稿，整批冲突检测通过。落库前需要教务本人确认：",
    confirmLabel: "确认排课（3 节）",
    committedLabel: "已写回 3 节 · 已记录审计日志",
    committedPayload: JSON.stringify(
      {
        draft_id: "DRAFT-20261223-0091",
        committed_lessons: 3,
        approval: {
          approver_role: "所属教务本人",
          second_check: "PASSED (lessons/check 整批复检)",
        },
        audit_log: "已写入会话审计日志与课时操作记录",
      },
      null,
      2,
    ),
    nodes: [
      {
        id: "intent-input",
        title: "自然语言输入",
        subtitle: "接收教务一句话需求",
        summary: "教务在学员详情页直接提出排课诉求，页面上下文自动带入当前学员，不需要手动翻找学员 ID。",
        payloadLabel: "会话输入（演示数据）",
        payload: JSON.stringify(
          {
            message: "给王同学排下周 3 节一对一英语，周三晚上有安排不排",
            context: { page: "student_detail", student_name: "王同学", course: "一对一英语" },
          },
          null,
          2,
        ),
      },
      {
        id: "constraint-parse",
        title: "意图与约束解析",
        subtitle: "抽取时间、节数与禁忌时段",
        summary: "匹配技能 edu-schedule-batch，把中文自然语言转成结构化排课约束，缺槽位时生成表单追问而非瞎猜。",
        toolName: "skill: edu-schedule-batch",
        payloadLabel: "解析后的结构化约束",
        payload: JSON.stringify(
          {
            skill: "edu-schedule-batch",
            slots: {
              count: 3,
              date_range: "下周一 ~ 下周日",
              daily_limit: 1,
              duration_minutes: 60,
              exclude: ["周三 18:00 后"],
              prefer: "优先原授课老师",
            },
          },
          null,
          2,
        ),
      },
      {
        id: "schedule-options",
        title: "查询专属候选时段",
        subtitle: "按学员权限拉取可选老师与时间",
        summary: "调用学员专属 schedule-options 接口，普通教务只查自己有权限的数据，不依赖全量教师接口，从权限源头防越权。",
        toolName: "mrp.edu.students.schedule_options",
        payloadLabel: "工具返回候选摘要",
        payload: JSON.stringify(
          {
            tool: "mrp.edu.students.schedule_options",
            authorized_scope: "当前教务本人名下学员",
            candidates_found: 9,
            rejected_by_domain_rule: 0,
          },
          null,
          2,
        ),
      },
      {
        id: "conflict-check",
        title: "冲突与规则校验",
        subtitle: "调 Java 排课接口逐节校验",
        summary: "把候选时段交给业务后端 lessons/check 做硬冲突与规则检测：剔除 2 个教室/老师冲突时段、拦截 1 个周三晚上禁忌时段。",
        toolName: "mrp.edu.lessons.check",
        payloadLabel: "整批冲突检测结果",
        payload: JSON.stringify(
          {
            tool: "mrp.edu.lessons.check",
            input_candidates: 9,
            passed: 3,
            filtered_out: [
              { slot: "周一 19:00", reason: "教师已有班课（冲突）" },
              { slot: "周三 19:30", reason: "命中用户禁忌时段" },
              { slot: "周五 18:30", reason: "教室已被占用" },
            ],
          },
          null,
          2,
        ),
      },
      {
        id: "draft-preview",
        title: "生成排课草稿",
        subtitle: "预览卡展示逐行校验结果",
        summary: "通过校验的 3 节课写入会话草稿（30 分钟 TTL），此时数据库尚未发生任何写入，用户可继续对话改期或撤销。",
        payloadLabel: "草稿预览 rows",
        payload: JSON.stringify(
          {
            draft_status: "PENDING_CONFIRMATION",
            rows: [
              { date: "下周一", time: "18:30-19:30", teacher: "吴老师", room: "望京 A302" },
              { date: "下周四", time: "18:30-19:30", teacher: "吴老师", room: "望京 A302" },
              { date: "下周六", time: "10:00-11:00", teacher: "吴老师", room: "望京 A305" },
            ],
            ttl_minutes: 30,
          },
          null,
          2,
        ),
      },
      {
        id: "human-commit",
        title: "人审确认写回",
        subtitle: "确认后才调 commit，二次复检",
        summary: "必须点击确认或明确确认短句才触发写回；commit 前再次执行整批冲突复检，并校验当前用户必须是该学员所属教务。",
        toolName: "mrp.edu.lessons.commit",
        badge: "人审闸门",
        payloadLabel: "点击下方「确认排课」后查看写回结果 JSON",
        payload: JSON.stringify(
          {
            awaiting_human_approval: true,
            guard_checks: ["所属教务本人校验", "commit 前整批 lessons.check 二次复检", "写回幂等与审计日志"],
          },
          null,
          2,
        ),
      },
    ],
  },
  {
    id: "ad-report",
    tabLabel: "跨媒体广告报表",
    contextLabel: "跨媒体报表引擎 · 查询编译逻辑演示",
    inputPreview: "查询近 7 天 Meta / Google / TikTok 新客转化成本与消耗排行",
    nodes: [
      {
        id: "channel-ingest",
        title: "多渠道数据接入",
        subtitle: "Meta / Google / TikTok 报表拉数",
        summary: "不同媒体 API 的指标字段名各不相同（如 actions / conversions），连接器统一映射到标准事实表宽字段并做幂等 upsert。",
        payloadLabel: "标准化后的宽表记录片段（演示数据）",
        payload: JSON.stringify(
          {
            fact_table: "fact_ad_daily",
            channel: "meta",
            level: "campaign",
            date: "2026-12-20",
            spend_usd: 18420.5,
            conversions: 412,
            new_user_conversions: 318,
          },
          null,
          2,
        ),
      },
      {
        id: "currency-normalize",
        title: "指标与币种归一",
        subtitle: "统一新客转化口径与汇率折算",
        summary: "明确业务口径：新客转化以媒体回传的新客事件为准；多币种账户按业务配置币种折算后汇总，避免把美元和欧元直接相加。",
        payloadLabel: "口径映射配置片段",
        payload: JSON.stringify(
          {
            target_currency: "USD",
            metric_mapping: {
              cost: { meta: "spend", google: "metrics.cost_micros (÷1e6)" },
              new_users: { meta: "action_type:new_customer", google: "new_customers" },
            },
          },
          null,
          2,
        ),
      },
      {
        id: "sql-compile",
        title: "参数化查询编译",
        subtitle: "白名单校验列名与排序字段",
        summary: "指标列、筛选维度、排序字段先过白名单再拼入 SQL 骨架，所有用户值走绑定参数，替代数千行手写 SqlBuilder 拼接，杜绝注入。",
        toolName: "QueryCompiler",
        payloadLabel: "编译产物（绑定参数不含用户原文拼接）",
        payload: `SELECT channel, campaign_id,
       SUM(cost_usd) AS cost_usd,
       SUM(new_user_conversions) AS new_users
FROM fact_ad_daily
WHERE report_date BETWEEN :dateFrom AND :dateTo
  AND channel IN (:channels)
GROUP BY channel, campaign_id
ORDER BY cost_usd DESC
LIMIT :pageSize OFFSET :offset;`,
      },
      {
        id: "aggregate",
        title: "多层级聚合计算",
        subtitle: "比率指标按汇总值重算",
        summary: "CTR、CVR 与新客成本不能对行百分比取平均，必须在聚合后由 SUM(clicks)/SUM(impressions) 重新计算，口径才准确。",
        payloadLabel: "聚合结果（演示数据）",
        payload: JSON.stringify(
          {
            impressions: 4820000,
            clicks: 96400,
            cost_usd: 412850.0,
            new_users: 9210,
            ctr: "2.00%",
            cost_per_new_user: "$44.83",
          },
          null,
          2,
        ),
      },
      {
        id: "dashboard-render",
        title: "看板与明细输出",
        subtitle: "指标卡、趋势图与自定义列明细",
        summary: "前端看板同时输出趋势折线、渠道对比和明细表，支持自定义列、维度拆分（Breakdown）与异步导出。",
        payloadLabel: "看板响应结构",
        payload: JSON.stringify(
          {
            cards: ["总消耗 (USD)", "曝光", "点击率 CTR", "新客转化成本"],
            dimensions: ["channel", "campaign", "account"],
            exportable: true,
          },
          null,
          2,
        ),
      },
    ],
  },
  {
    id: "mall-crm",
    tabLabel: "商城私域转化",
    contextLabel: "杯间酒里商城 · 私域客户运营流程模拟",
    inputPreview: "用户扫「秋季品鉴会」专属渠道码进入小程序并完成口味画像问卷",
    nodes: [
      {
        id: "source-code",
        title: "专属来源识别",
        subtitle: "记录首次来源，不被后续扫码覆盖",
        summary: "渠道码携带 source_id 与活动参数，用户首次绑定来源后写库锁定，后续扫其他码只记触点不覆盖首次归因。",
        payloadLabel: "会员来源记录（演示数据）",
        payload: JSON.stringify(
          {
            member_id: "M-20881",
            first_source: "秋季线下品鉴会",
            source_locked: true,
            later_touchpoints: ["公众号菜单"],
          },
          null,
          2,
        ),
      },
      {
        id: "profile-quiz",
        title: "动态画像问卷",
        subtitle: "后台配置题目与标签映射",
        summary: "运营在后台配置口味偏好题目、选项和对应标签，前端 H5/小程序动态渲染，答完自动映射为结构化标签。",
        payloadLabel: "问卷答案映射标签",
        payload: JSON.stringify(
          {
            answers: { preferred_style: "清爽干白", budget_band: "200-400 元", taste_note: "偏好柑橘与矿物感" },
            auto_tags: ["偏好干白", "中产价位段", "风味清爽型"],
          },
          null,
          2,
        ),
      },
      {
        id: "tag-combo",
        title: "标签组合圈选",
        subtitle: "同组任一、跨组全部、排除规则",
        summary: "支持按标签组做复杂人群组合筛选并导出 Excel：例如（偏好干白 或 起泡酒）且（高复购）且排除（30 天内已领券）。",
        payloadLabel: "人群筛选表达式",
        payload: JSON.stringify(
          {
            groups: [
              { group: "风味偏好", logic: "ANY", tags: ["偏好干白", "起泡酒爱好者"] },
              { group: "会员价值", logic: "ALL", tags: ["高复购"] },
            ],
            exclude: ["30天内已领券未核销"],
          },
          null,
          2,
        ),
      },
      {
        id: "wecom-sync",
        title: "企微标签同步",
        subtitle: "会员与外部联系人映射同步",
        summary: "将小程序会员与企微外部联系人映射后同步企业标签，带同步状态查询、失败原因日志与后台一键重试。",
        toolName: "wecom externalcontact tag/sync",
        payloadLabel: "同步任务结果（演示数据）",
        payload: JSON.stringify(
          {
            external_contact_linked: true,
            synced_tags: ["秋季品鉴会-干白偏好", "杯间酒里会员"],
            sync_status: "SUCCESS",
            failed_log: 0,
          },
          null,
          2,
        ),
      },
      {
        id: "point-coupon",
        title: "积分兑券事务闭环",
        subtitle: "扣积分与发券同事务，失败回滚",
        summary: "积分商城兑券在单个数据库事务内完成扣减积分账户、写流水、发券与校验限兑次数，任一步失败整体回滚不丢积分。",
        payloadLabel: "事务执行记录",
        payload: JSON.stringify(
          {
            action: "积分兑券",
            points_before: 1200,
            points_deducted: 600,
            points_after: 600,
            coupon_granted: "干白甄选满减券 ¥50",
            transaction: "COMMITTED (ACID)",
          },
          null,
          2,
        ),
      },
    ],
  },
];

export function getPipelineDefinition(id: PipelineId): PipelineDefinition {
  const found = PIPELINES.find((p) => p.id === id);
  if (!found) {
    throw new Error(`Unknown pipeline: ${id}`);
  }
  return found;
}

export function initialBusState(pipelineId: PipelineId): BusState {
  return { pipelineId, stepIndex: 0, status: "running", committedCount: 0 };
}

export function advanceBus(state: BusState): BusState {
  if (state.status !== "running") {
    return state;
  }
  const def = getPipelineDefinition(state.pipelineId);
  const lastIndex = def.nodes.length - 1;
  const nextIndex = Math.min(state.stepIndex + 1, lastIndex);

  if (nextIndex === lastIndex) {
    if (def.approvalPrompt) {
      return { ...state, stepIndex: nextIndex, status: "awaiting-confirmation" };
    }
    return { ...state, stepIndex: nextIndex, status: "done" };
  }

  return { ...state, stepIndex: nextIndex, status: "running" };
}

export function confirmBusCommit(state: BusState): BusState {
  if (state.status !== "awaiting-confirmation") {
    return state;
  }
  return { ...state, status: "committed", committedCount: state.committedCount + 1 };
}

export function selectBusPipeline(pipelineId: PipelineId): BusState {
  return initialBusState(pipelineId);
}
