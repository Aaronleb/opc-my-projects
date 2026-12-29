import type { CaseStudyContent } from "../types";

export const academicAiContentEn: CaseStudyContent = {
  slug: "academic-ai",
  heroLayout: "single-image",
  heroImageSize: { width: 1600, height: 910 },
  introFacts: [
    { label: "Positioning", value: "Education Agent Harness (forward-deployed delivery)" },
    { label: "Integration", value: "Standalone workbench + Nginx-injected floating assistant" },
    { label: "Safety stance", value: "Read-first · writes need review · permissions pushed down" },
    { label: "Runtime", value: "Native Node.js ESM · zero external service dependencies" },
  ],
  factsStrip: [
    {
      label: "Batch scheduling cap",
      value: "100 lessons",
      note: "Parses date ranges, teacher lesson counts, daily limits, and preference constraints",
    },
    {
      label: "Draft isolation",
      value: "30-minute TTL",
      note: "Pending drafts are isolated by login session and conversation; confirm and button share one write gate",
    },
    {
      label: "Daily LLM quota",
      value: "1,000 calls / user",
      note: "Over-quota traffic falls back to a local summary; token usage is persisted daily",
    },
  ],
  problems: [
    {
      title: "A generic chat box cannot do real school operations",
      body: "Ask a general model to schedule a student and it cannot see remaining hours or a teacher's real availability, has no permission model, and should not write the academic database.",
    },
    {
      title: "If the model writes on its own, one mistake is a teaching incident",
      body: "Scheduling collides across teacher, room, student, and remaining hours. The model can also misread Chinese dates or holiday constraints, so the authority boundary has to be explicit.",
    },
    {
      title: "The school did not want the academic system rewritten just to add an assistant",
      body: "The existing Java/Vben admin should stay untouched. The assistant needed a low-cost overlay, plus control of model cost and a way to check answer quality.",
    },
  ],
  decisions: [
    {
      title: "Build a six-concept Harness runtime instead of forking an open-source kernel",
      problem:
        "Open-source Agent Harness projects such as deepseek-harness have useful layering, but forking means chasing upstream changes, and scheduling approval plus academic permissions do not fit a black-box kernel.",
      options:
        "Fork the dsh kernel and heavily modify it, or keep the same layering ideas and write a slim Node.js ESM runtime.",
      choice:
        "Built a lightweight runtime around profile / preset / skill / tool / session / guard. Business capability is packed as advisor, teacher, and academic skill packs with explicit tool contracts.",
      tradeoff:
        "The tool loop, skill routing, and eval scripts have to be owned in-house. In return, every auth, approval, and streaming path is visible, and the server starts with zero third-party npm dependencies.",
    },
    {
      title: "Scheduling writes follow draft-first, three checks, and a human gate",
      problem:
        "Natural-language parsing can be wrong. Even when it is right, a teacher or room can be taken between draft and confirm.",
      options:
        "Let the model call create APIs directly; let it only preview, then write without a recheck; or draft + Java batch check + second check before commit + human confirmation.",
      choice:
        "Chose the third path. Candidate slots are generated, Java `lessons/check` must pass for the whole batch before a rows draft appears, and the preview can still be rescheduled. After Confirm schedule or an explicit confirmation phrase, commit re-runs batch `lessons/check` and verifies the operator is the student's assigned academic owner.",
      tradeoff:
        "A human confirmation click remains. There is no unattended write-to-database demo, but mis-schedules, race conditions, and unauthorized writes stay as low as possible.",
    },
    {
      title: "Govern the model with Guard injection, cost limits, and eval sets",
      problem:
        "The school worried about two things: staff asking for student data they should not see, and token spend or answer quality drifting without anyone noticing.",
      options:
        "Prompt the model not to overreach, or enforce checks and argument injection in the tool layer, with quotas and automated evals.",
      choice:
        "Before a Connector tool runs, RBAC allow-lists and `injectScopedArgs` data-scope injection block privilege abuse by construction. Each user has a default 1,000 LLM calls per day and persisted token stats. “Not useful” votes become eval candidates and are replayed by intent regression scripts.",
      tradeoff:
        "Intent fixtures (intent-cases) need ongoing maintenance and candidate review, in exchange for predictable cost, auditable permissions, and measurable quality.",
    },
  ],
  archLayers: [
    {
      title: "Interaction",
      items: [
        {
          name: "Standalone AI workbench",
          tech: "Native HTML/CSS/JS + SSE",
          detail:
            "A chat-demo style workbench with conversation list, collapsible reasoning timeline (understand → match skill → tool call → conflict check → draft), structured cards, and a quality panel.",
        },
        {
          name: "Floating assistant widget",
          tech: "assistant-widget.js",
          detail:
            "Goes live by adding one Nginx sub_filter script line on the existing academic admin. The original frontend stays unchanged. The floating assistant can be dragged and opens a popover or wide drawer.",
        },
        {
          name: "CLI auth POC",
          tech: "apps/cli",
          detail:
            "A command-line proof that admin CLI, RBAC, data scope, and approval gates can share the same permission checks.",
        },
      ],
    },
    {
      title: "Harness runtime",
      items: [
        {
          name: "Six-concept runtime",
          tech: "packages/runtime",
          detail:
            "profile / preset / skill / tool / session / guard load skill prompts and tool allow-lists, exposing only the minimum tools for the current role.",
        },
        {
          name: "Session and draft context",
          tech: "Session + Draft TTL",
          detail:
            "The session remembers the focused student, so “is he free next week?” resolves correctly. Pending drafts are isolated by session and conversation and expire after 30 minutes.",
        },
        {
          name: "LLM gateway and limiter",
          tech: "Usage stats and fallback",
          detail:
            "Supports model switching and records token usage per call. After the daily quota, traffic falls back to local summaries so basic academic functions still work.",
        },
      ],
    },
    {
      title: "Packs and connectors",
      items: [
        {
          name: "Academic skill pack",
          tech: "edu-schedule-* / guide",
          detail:
            "Single and batch scheduling skills, a 13-topic academic how-to knowledge base that returns step cards, plus lesson-consumption and revenue trend cards.",
        },
        {
          name: "Guard connector",
          tech: "connector-edu",
          detail:
            "The academic connector supports mock and live API modes. Guard allow-lists, RBAC, and data-scope argument injection intercept unauthorized tool calls.",
        },
        {
          name: "WeCom draft approval exit",
          tech: "dry-run by default",
          detail:
            "Inspection workers draft WeCom follow-ups for missed attendance or renewal risk. Default is dry-run; nothing is sent until a human clicks Approve and send.",
        },
      ],
    },
    {
      title: "Business system and evals",
      items: [
        {
          name: "Java academic APIs",
          tech: "Spring Boot REST",
          detail:
            "Student-scoped schedule-options (regular staff do not need a full teacher directory), lessons/check conflict detection, create_draft, and commit write-back.",
        },
        {
          name: "Eval and feedback loop",
          tech: "eval / intent-cases",
          detail:
            "Intent regression fixtures replay skill hits, card types, and scheduling drafts. Up/down votes collect candidate samples for Markdown/JSON review export.",
        },
      ],
    },
  ],
  archNote:
    "Local mock mode can demo login, role permissions, scheduling conflict checks, and human-reviewed write-back end to end. The screens below come from a local demo workbench, not a customer production database.",
  gallery: [
    {
      src: "/projects/academic-ai/images/workbench-real.webp",
      alt: "Academic AI assistant generating a scheduling card pending confirmation",
      caption:
        "Local workbench screenshot: after conflict checks pass, a “1:1 schedule · pending confirmation” card appears, stating that write-back to Java happens only after the approval gate and nothing is stored until then.",
      width: 1600,
      height: 910,
      wide: true,
      tag: "Local live workbench screenshot",
    },
    {
      src: "/projects/academic-ai/images/widget-inject.webp",
      alt: "Floating assistant widget injected into the academic host page",
      caption:
        "Zero-touch Nginx injection demo: the academic AI widget is injected at the bottom-right of a simulated admin page and opens the workbench and today's to-do hub.",
      width: 1600,
      height: 1000,
      wide: true,
      tag: "Non-invasive embed demo",
    },
  ],
  deliverables: [
    {
      title: "Full agent source",
      detail:
        "packages/runtime, advisor/teacher/academic skill packs, packages/connector-edu, and the apps/web-server workbench.",
    },
    {
      title: "M0–M2 acceptance and handover assets",
      detail:
        "Acceptance criteria, deploy and run handbook, forward-deployed handover checklist, and CHANGELOG history.",
    },
    {
      title: "Permission and scheduling test suite",
      detail:
        "`npm test` covers schedule parsing, rows payloads, batch plans, and commit mock flows, plus intent-regression E2E tests.",
    },
    {
      title: "Nginx injection config for launch",
      detail:
        "`ops/nginx-assistant-inject.conf` is a ready rule set for safely embedding the assistant in the existing admin.",
    },
  ],
};
