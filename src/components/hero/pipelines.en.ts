import type { PipelineDefinition } from "./pipeline-state";

export const PIPELINES_EN: PipelineDefinition[] = [
  {
    id: "schedule-agent",
    tabLabel: "AI scheduling agent",
    contextLabel: "Academic AI assistant · scheduling-flow simulation",
    inputPreview:
      "“Schedule 3 one-on-one English lessons next week for Wang. Skip Wednesday evening.”",
    approvalPrompt:
      "The assistant drafted 3 lessons and the batch conflict check passed. An academic owner must confirm before anything is written:",
    confirmLabel: "Confirm schedule (3 lessons)",
    committedLabel: "Wrote back 3 lessons · audit log recorded",
    committedPayload: JSON.stringify(
      {
        draft_id: "DRAFT-20261223-0091",
        committed_lessons: 3,
        approval: {
          approver_role: "assigned academic owner",
          second_check: "PASSED (batch lessons/check revalidation)",
        },
        audit_log: "Wrote session audit log and lesson-operation records",
      },
      null,
      2,
    ),
    nodes: [
      {
        id: "intent-input",
        title: "Natural-language input",
        subtitle: "Capture a one-line academic request",
        summary:
          "Staff ask for scheduling from the student detail page. Page context already includes the current student, so nobody has to hunt for a student ID.",
        payloadLabel: "Session input (demo data)",
        payload: JSON.stringify(
          {
            message: "Schedule 3 one-on-one English lessons next week for Wang. Skip Wednesday evening.",
            context: {
              page: "student_detail",
              student_name: "Wang",
              course: "one-on-one English",
            },
          },
          null,
          2,
        ),
      },
      {
        id: "constraint-parse",
        title: "Intent and constraint parsing",
        subtitle: "Extract dates, lesson count, and blocked times",
        summary:
          "The edu-schedule-batch skill turns natural language into structured constraints. Missing slots trigger a follow-up form instead of a guess.",
        toolName: "skill: edu-schedule-batch",
        payloadLabel: "Parsed scheduling constraints",
        payload: JSON.stringify(
          {
            skill: "edu-schedule-batch",
            slots: {
              count: 3,
              date_range: "next Monday ~ next Sunday",
              daily_limit: 1,
              duration_minutes: 60,
              exclude: ["Wednesday after 18:00"],
              prefer: "prefer the usual teacher",
            },
          },
          null,
          2,
        ),
      },
      {
        id: "schedule-options",
        title: "Fetch scoped candidate slots",
        subtitle: "Load teachers and times the user is allowed to see",
        summary:
          "The student-scoped schedule-options API is used. Regular academic staff only see students in their own book, which blocks privilege abuse at the source.",
        toolName: "mrp.edu.students.schedule_options",
        payloadLabel: "Tool candidate summary",
        payload: JSON.stringify(
          {
            tool: "mrp.edu.students.schedule_options",
            authorized_scope: "students assigned to the current academic owner",
            candidates_found: 9,
            rejected_by_domain_rule: 0,
          },
          null,
          2,
        ),
      },
      {
        id: "conflict-check",
        title: "Conflict and rule checks",
        subtitle: "Validate each candidate against the Java scheduler",
        summary:
          "Candidates go to the business backend lessons/check API. Two room/teacher conflicts and one Wednesday-evening blocked slot are removed.",
        toolName: "mrp.edu.lessons.check",
        payloadLabel: "Batch conflict-check result",
        payload: JSON.stringify(
          {
            tool: "mrp.edu.lessons.check",
            input_candidates: 9,
            passed: 3,
            filtered_out: [
              { slot: "Monday 19:00", reason: "Teacher already has a group class" },
              { slot: "Wednesday 19:30", reason: "Hits the user's blocked window" },
              { slot: "Friday 18:30", reason: "Classroom already occupied" },
            ],
          },
          null,
          2,
        ),
      },
      {
        id: "draft-preview",
        title: "Create a scheduling draft",
        subtitle: "Preview card shows row-level check results",
        summary:
          "The 3 passing lessons are stored as a session draft with a 30-minute TTL. Nothing is written to the database yet, so the user can still reschedule or cancel in chat.",
        payloadLabel: "Draft preview rows",
        payload: JSON.stringify(
          {
            draft_status: "PENDING_CONFIRMATION",
            rows: [
              { date: "Next Monday", time: "18:30-19:30", teacher: "Wu", room: "Wangjing A302" },
              { date: "Next Thursday", time: "18:30-19:30", teacher: "Wu", room: "Wangjing A302" },
              { date: "Next Saturday", time: "10:00-11:00", teacher: "Wu", room: "Wangjing A305" },
            ],
            ttl_minutes: 30,
          },
          null,
          2,
        ),
      },
      {
        id: "human-commit",
        title: "Human review, then write-back",
        subtitle: "Commit only after confirm, with a second check",
        summary:
          "A click or an explicit confirmation phrase is required. Before commit, the batch is rechecked and the operator must be the student's assigned academic owner.",
        toolName: "mrp.edu.lessons.commit",
        badge: "Human gate",
        payloadLabel: "Click “Confirm schedule” below to inspect the write-back JSON",
        payload: JSON.stringify(
          {
            awaiting_human_approval: true,
            guard_checks: [
              "assigned academic owner check",
              "batch lessons.check revalidation before commit",
              "idempotent write-back and audit log",
            ],
          },
          null,
          2,
        ),
      },
    ],
  },
  {
    id: "ad-report",
    tabLabel: "Cross-channel ad reports",
    contextLabel: "Cross-channel reporting engine · query compilation demo",
    inputPreview: "Show last-7-day Meta / Google / TikTok new-user CPA and spend ranking",
    nodes: [
      {
        id: "channel-ingest",
        title: "Ingest multi-channel data",
        subtitle: "Pull Meta / Google / TikTok reports",
        summary:
          "Each media API names metrics differently (actions vs conversions). Connectors map them onto a standard fact table and upsert idempotently.",
        payloadLabel: "Normalized wide-table row (demo data)",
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
        title: "Normalize metrics and currency",
        subtitle: "Unify new-user conversion rules and FX",
        summary:
          "New-user conversions follow the media-reported new-customer event. Multi-currency accounts are converted to the configured reporting currency before totals are added.",
        payloadLabel: "Metric mapping config fragment",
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
        title: "Compile a parameterized query",
        subtitle: "Allow-list columns and sort fields",
        summary:
          "Metric columns, filter dimensions, and sort fields pass an allow-list before they enter the SQL skeleton. User values are bound parameters, replacing thousands of lines of hand-built SqlBuilder strings.",
        toolName: "QueryCompiler",
        payloadLabel: "Compiled SQL (user text is never concatenated)",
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
        title: "Aggregate across levels",
        subtitle: "Recompute ratio metrics from totals",
        summary:
          "CTR, CVR, and new-user cost cannot be averaged from row percentages. They must be recomputed after aggregation, for example SUM(clicks)/SUM(impressions).",
        payloadLabel: "Aggregation result (demo data)",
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
        title: "Render dashboard and detail",
        subtitle: "KPI cards, trends, and custom-column tables",
        summary:
          "The frontend dashboard shows trend lines, channel comparison, and a detail table with custom columns, breakdowns, and async export.",
        payloadLabel: "Dashboard response shape",
        payload: JSON.stringify(
          {
            cards: ["Total spend (USD)", "Impressions", "CTR", "Cost per new user"],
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
    tabLabel: "Store private-domain conversion",
    contextLabel: "Brand commerce store · private-domain operations simulation",
    inputPreview:
      "A shopper scans the Autumn tasting-event channel code, opens the mini program, and completes the taste-profile quiz",
    nodes: [
      {
        id: "source-code",
        title: "Lock the first-touch source",
        subtitle: "Record first source; later scans do not overwrite it",
        summary:
          "Channel codes carry a source_id and campaign params. After the first bind, later scans are stored as touchpoints and never overwrite first-touch attribution.",
        payloadLabel: "Member source record (demo data)",
        payload: JSON.stringify(
          {
            member_id: "M-20881",
            first_source: "Autumn offline tasting event",
            source_locked: true,
            later_touchpoints: ["Official-account menu"],
          },
          null,
          2,
        ),
      },
      {
        id: "profile-quiz",
        title: "Dynamic profile quiz",
        subtitle: "Admin configures questions and tag mapping",
        summary:
          "Operators configure taste questions, options, and tags in admin. H5 and the mini program render them dynamically and map answers to structured tags.",
        payloadLabel: "Quiz answers mapped to tags",
        payload: JSON.stringify(
          {
            answers: {
              preferred_style: "crisp dry white",
              budget_band: "CNY 200-400",
              taste_note: "citrus and mineral notes",
            },
            auto_tags: ["prefers dry white", "mid-premium price band", "crisp flavor profile"],
          },
          null,
          2,
        ),
      },
      {
        id: "tag-combo",
        title: "Combine tags into an audience",
        subtitle: "Any-in-group, all-across-groups, exclude",
        summary:
          "Operators can build complex audiences and export Excel, for example (prefers dry white OR sparkling) AND high repeat purchase, excluding anyone who claimed a coupon in the last 30 days.",
        payloadLabel: "Audience filter expression",
        payload: JSON.stringify(
          {
            groups: [
              { group: "Flavor preference", logic: "ANY", tags: ["prefers dry white", "sparkling fans"] },
              { group: "Member value", logic: "ALL", tags: ["high repeat purchase"] },
            ],
            exclude: ["claimed coupon in last 30 days, unused"],
          },
          null,
          2,
        ),
      },
      {
        id: "wecom-sync",
        title: "Sync WeCom tags",
        subtitle: "Map members to external contacts",
        summary:
          "Mini-program members are mapped to WeCom external contacts, then enterprise tags are synced with status lookup, failure logs, and one-click retry in admin.",
        toolName: "wecom externalcontact tag/sync",
        payloadLabel: "Sync job result (demo data)",
        payload: JSON.stringify(
          {
            external_contact_linked: true,
            synced_tags: ["Autumn tasting - dry white", "Brand store member"],
            sync_status: "SUCCESS",
            failed_log: 0,
          },
          null,
          2,
        ),
      },
      {
        id: "point-coupon",
        title: "Points-to-coupon transaction",
        subtitle: "Deduct points and issue the coupon together",
        summary:
          "Redemption deducts the points account, writes the ledger, issues the coupon, and checks redemption limits in one database transaction. Any failure rolls the whole unit back.",
        payloadLabel: "Transaction record",
        payload: JSON.stringify(
          {
            action: "points-to-coupon",
            points_before: 1200,
            points_deducted: 600,
            points_after: 600,
            coupon_granted: "Dry-white selection coupon CNY 50",
            transaction: "COMMITTED (ACID)",
          },
          null,
          2,
        ),
      },
    ],
  },
];
