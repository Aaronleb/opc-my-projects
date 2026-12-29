import type { CaseStudyContent } from "../types";

export const academicAdminContentEn: CaseStudyContent = {
  slug: "academic-admin",
  heroLayout: "single-image",
  heroImageSize: { width: 1600, height: 1000 },
  introFacts: [
    { label: "Project type", value: "Modernizing a live academic ERP" },
    { label: "Before", value: "ThinkPHP 3.2 legacy system" },
    { label: "After", value: "Java 17 + Spring Boot 3 + Vue 3" },
    { label: "Also delivered", value: "Academic WeChat mini program" },
  ],
  factsStrip: [
    {
      label: "Cutover method",
      value: "1 shared database",
      note: "The PHP legacy system and the Java system share one MySQL database and are replaced module by module",
    },
    {
      label: "Business domains",
      value: "7+ core domains",
      note: "Students, contracts and deposits, group classes, 1:1 scheduling, lesson-hour accounting, workbench, system permissions",
    },
    {
      label: "Quality gates",
      value: "4 hard checks",
      note: "JUnit 5 + ArchUnit architecture guards + Checkstyle + JaCoCo coverage",
    },
  ],
  problems: [
    {
      title: "The ThinkPHP 3.2 system was hard to maintain, but the school still taught and billed every day",
      body: "Contracts, scheduling, and lesson-hour deductions were live business. The school could not freeze for weeks for a rewrite. The engine had to be swapped while operations continued.",
    },
    {
      title: "Academic staff are not at a desk all day; attendance and scheduling happen on a phone",
      body: "The old web admin was a poor fit for checking timetables, taking attendance, or seeing remaining lesson hours on campus. A companion WeChat mini program was required.",
    },
    {
      title: "Large rebuilds easily become messier with every change",
      body: "Dozens of tables and complex lesson-hour math will grow into another unmaintainable system unless module boundaries and architecture tests are explicit.",
    },
  ],
  decisions: [
    {
      title: "Share one MySQL database and cut over module by module",
      problem: "How do you replace PHP with Java without interrupting academic operations?",
      options:
        "Option A: freeze and migrate in one cutover. Option B: dual-write two databases, then switch. Option C: point both codebases at the same MySQL and move menu modules to Java APIs over time.",
      choice:
        "Chose C. Unmigrated modules stay on PHP. Migrated modules read and write the same tables through Spring Boot, with no user-facing disruption. If a module misbehaves, traffic can fall back to the old entry quickly.",
      tradeoff:
        "Schema changes must stay compatible with both codebases. DDL can only be additive; renames and semantic changes wait until after cutover.",
    },
    {
      title: "Authenticate with JWT plus a Redis session allow-list",
      problem:
        "Stateless JWTs cannot be revoked quickly when staff leave or change roles. Pure sessions are awkward to share across instances.",
      options:
        "Long-lived JWT only; look up the user in the database on every request; or JWT plus a Redis allow-list.",
      choice:
        "Spring Security + JWT + Redis session allow-list: Redis stores valid session keys, admins can force logout, role changes take effect immediately, and MyBatis-Plus handles data access.",
      tradeoff:
        "Each auth check adds one Redis read versus pure JWT, in exchange for the account control an academic system needs. Redis cost stays in the millisecond range.",
    },
    {
      title: "Encode module boundaries as ArchUnit tests",
      problem:
        "With AI-assisted coding and multiple contributors, controllers calling mappers directly or leaking internals across modules will rot the architecture.",
      options:
        "Rely on code review alone, or add ArchUnit tests that fail CI / mvn verify.",
      choice:
        "Layering and dependency direction are ArchUnit rules, alongside JUnit 5 + H2 tests, Checkstyle, and JaCoCo. One `mvn clean verify` runs the lot.",
      tradeoff:
        "Drawing shared / system / student / contract package boundaries and writing architecture tests took time up front, but every later feature has a guardrail and regression cost dropped.",
    },
  ],
  archLayers: [
    {
      title: "Clients",
      items: [
        {
          name: "Academic web admin",
          tech: "Vben Admin 5 · Vue 3",
          detail:
            "Built on the Vben monorepo apps/web-ele app with Element Plus and Tailwind. Covers students, contracts, group classes, scheduling, and system admin. The uni-app mini program shares the same APIs.",
        },
        {
          name: "Academic WeChat mini program",
          tech: "uni-app (Vue 3)",
          detail:
            "A clean light-blue visual language across the mobile academic desk, daily timetable, student records, remaining hours, attendance, and approvals.",
        },
        {
          name: "Legacy ThinkPHP admin",
          tech: "Runs during transition",
          detail:
            "Unmigrated historical modules keep running. Menu switching or route dispatch makes the split transparent to users.",
        },
      ],
    },
    {
      title: "Security and gateway",
      items: [
        {
          name: "JWT auth filter",
          tech: "Spring Security",
          detail:
            "Validates JWT signature and expiry, then injects identity and role context into the SecurityContext.",
        },
        {
          name: "Redis session allow-list",
          tech: "Redis",
          detail:
            "Checks that the session is still allow-listed, supporting forced logout, multi-device control, and immediate account-status blocks.",
        },
      ],
    },
    {
      title: "Academic domain",
      items: [
        {
          name: "Students and contracts",
          tech: "student / contract",
          detail:
            "Student records, trial and formal enrollment, contracts, deposits, and receipts, keeping PHP and Java aligned on contract amounts.",
        },
        {
          name: "Scheduling and lesson hours",
          tech: "timetable / classinfo",
          detail:
            "Group and 1:1 scheduling, conflict rules, lesson consumption, and hour-account changes. Later AI scheduling reuses these Java check APIs.",
        },
        {
          name: "Workbench and permissions",
          tech: "workbench / system",
          detail:
            "Today's lessons and to-dos, RBAC menus and button permissions, dictionaries, and campus configuration.",
        },
      ],
    },
    {
      title: "Data and quality",
      items: [
        {
          name: "Shared MySQL 8",
          tech: "MyBatis-Plus",
          detail:
            "The original schema evolves in place. Compatible column extensions let old and new systems read and write at the same time.",
        },
        {
          name: "Automated quality base",
          tech: "JUnit5 · ArchUnit · JaCoCo",
          detail:
            "Unit tests run on in-memory H2 without a real MySQL. ArchUnit enforces package direction. Scripts publish to the test environment in one step.",
        },
      ],
    },
  ],
  archNote:
    "The project also produced an academic-ops handbook (Word/PDF/Markdown), a PRD library, and the test-environment deploy script `scripts/deploy_edu_test.sh`, so the school and a later engineering team can take over directly.",
  gallery: [
    {
      src: "/projects/academic-admin/images/web-admin-clean.webp",
      alt: "Redesigned academic admin workbench",
      caption:
        "The new web admin workbench (based on a masked screenshot of the real system; company names, people, and operational data are synthetic demo content).",
      width: 1600,
      height: 1000,
      wide: true,
      tag: "Masked UI demo",
    },
    {
      src: "/projects/academic-admin/images/miniprogram-board.webp",
      alt: "Academic management WeChat mini program four-screen board",
      caption:
        "Light-blue mini program direction: workbench, timetable, student records, and profile (masked redraw with synthetic people and data).",
      width: 1680,
      height: 1140,
      wide: true,
      tag: "Mini program visual and structure demo",
    },
  ],
  deliverables: [
    {
      title: "Independently deployable Java backend",
      detail:
        "`edu_server` Maven project with shared/system/student/contract/classinfo/timetable/workbench modules and local H2 test config.",
    },
    {
      title: "Web and mini program frontends",
      detail: "`edu_web` pnpm/turbo monorepo (web-ele app) and the `edu_wxmp` WeChat mini program project.",
    },
    {
      title: "Academic operations handbook, PDF / Word",
      detail:
        "An illustrated Academic Management Module Handbook written against real screens, so staff can learn the system without a walkthrough.",
    },
    {
      title: "Release scripts and test-case library",
      detail: "One-step test-environment deploy script, test-case docs, and a production release checklist.",
    },
  ],
};
