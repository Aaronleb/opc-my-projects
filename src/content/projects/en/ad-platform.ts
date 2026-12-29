import type { CaseStudyContent } from "../types";

export const adPlatformContentEn: CaseStudyContent = {
  slug: "ad-platform",
  heroLayout: "single-image",
  heroImageSize: { width: 1600, height: 1000 },
  introFacts: [
    { label: "Project type", value: "Enterprise collaboration product (cross-border ad tech)" },
    { label: "My role", value: "Campaign management and cross-channel reporting modules" },
    { label: "Channels", value: "Meta · Google · TikTok · Apple Search Ads" },
    { label: "Managed objects", value: "Accounts / Campaigns / Ad Sets / Ads / Creatives / Posts" },
  ],
  factsStrip: [
    {
      label: "Overseas media channels",
      value: "4 channels",
      note: "Meta (Facebook/Instagram), Google, TikTok, and Apple Search Ads managed from one entry point",
    },
    {
      label: "Configurable metric columns",
      value: "20+ metrics",
      note: "Impressions, clicks, CTR, USD spend, CPC, conversions, new-user conversions, authorization windows, and more",
    },
    {
      label: "Report query compiler replica",
      value: "Personal rebuild",
      note: "A local refactor project independently implements QueryCompiler and the wide-table query path",
    },
  ],
  problems: [
    {
      title: "Operators jump between channel consoles whose objects and metrics do not match",
      body: "Buyers run Meta, Google, TikTok, and Apple Search Ads at once. Hierarchy names, metric fields, and currencies differ, and hand-stitched Excel exports are easy to get wrong.",
    },
    {
      title: "Wide metric tables have too many columns to scan and stall on load",
      body: "A Posts page carries media IDs, authorization windows and codes, plus content type, language, SKU tags, and dozens of performance columns. It needs custom columns, pinned columns, and smooth horizontal scroll.",
    },
    {
      title: "Report SQL built from thousands of concatenated strings makes every change a minefield",
      body: "Cross-channel reports often live in 2,000–4,000 line SqlBuilder classes. They are hard to maintain, invite injection, and a definition change in one place is easy to miss in another.",
    },
  ],
  decisions: [
    {
      title: "Drive multi-level objects from one metadata table framework",
      problem:
        "Accounts, Campaigns, Ad Sets, Ads, Creatives, Posts, Landing Pages, and Feed differ widely. Hand-building filters and tables per page does not scale.",
      options:
        "Build and maintain each page separately, or abstract a shared filter bar, column config, breakdowns, and bulk-action skeleton, describing object differences in config.",
      choice:
        "Chose config-driven object views: date range, multi-condition filters, data dimensions, custom columns, export, and refresh are shared. Channel and level differences live in column definitions and API params.",
      tradeoff:
        "The table framework had to plan for virtual scroll, pinned columns, and horizontal scroll up front. Design is heavier, but a new channel or field does not require rewriting the page.",
    },
    {
      title: "Always recompute ratio metrics from totals, and keep definitions and currency strict",
      problem:
        "Averaging campaign CTRs produces the wrong number. Adding spend across accounts with different settlement currencies also misleads decisions.",
      options:
        "Sum or average ratio fields returned by the API on the client, or aggregate on the server with one definition and recompute summary rows from totals.",
      choice:
        "Summary rows and dashboard cards recompute CTR, CVR, and new-user cost from formulas such as SUM(clicks)/SUM(impressions). Spend and conversion value are labeled with the USD conversion rule.",
      tradeoff:
        "Frontend and backend must share one metric dictionary. Name or formula changes need coordinated regression tests.",
    },
    {
      title: "Replace giant SQL concatenation with allow-lists and parameterized compilation (personal replica)",
      problem:
        "To prove a safe query path for 5 channels × 10+ levels × 1,000+ metrics, and to avoid SqlBuilder injection risk, I built a minimal runnable replica in a local `refactor` repo.",
      options:
        "Keep maintaining a 2,000-line SqlBuilder with if-else string building, or implement allow-listed field checks plus parameterized QueryCompiler.",
      choice:
        "The personal replica runs media ingest → idempotent wide-table upsert → allow-listed QueryCompiler → REST query → ECharts dashboard. Fields outside the allow-list are rejected, and all user input is bound.",
      tradeoff:
        "This is an independent technical replica for understanding the reporting architecture, not the enterprise platform source. Unusual SQL needs new compiler operators, but compiled output is predictable and easy to regress.",
    },
  ],
  archLayers: [
    {
      title: "Presentation",
      items: [
        {
          name: "Campaign workbench",
          tech: "Multi-level object views",
          detail:
            "Left-side channel switch (Summary / Meta / Google / TikTok / Apple), top-level Accounts-to-Feed switch, shared filters, and bulk actions.",
        },
        {
          name: "Multi-metric table",
          tech: "Custom columns · horizontal scroll",
          detail:
            "Summary row, custom column picker, breakdowns, async export, and data-dimension switching.",
        },
        {
          name: "Visual analysis board",
          tech: "ECharts report widgets",
          detail:
            "Spend trends, channel mix, and level comparison charts (dashboard-to-detail linking implemented in the local replica).",
        },
      ],
    },
    {
      title: "API and query compilation",
      items: [
        {
          name: "Unified query protocol",
          tech: "REST Query DTO",
          detail:
            "Accepts date range, channel and level, filters, breakdowns, paging, and sort, then validates required fields and enums.",
        },
        {
          name: "Allow-listed query compiler",
          tech: "QueryCompiler design",
          detail:
            "Maps metrics and dimensions onto a controlled field allow-list and emits SQL fragments with bound parameters. Unlisted columns and raw user strings cannot be concatenated.",
        },
        {
          name: "Permissions and account scope",
          tech: "RBAC data scope",
          detail:
            "Filters data to the ad accounts visible to the signed-in user, limiting cross-team budget and account access.",
        },
      ],
    },
    {
      title: "Media ingest and data",
      items: [
        {
          name: "Cross-channel connectors",
          tech: "Media Connector",
          detail:
            "Adapters for Meta / Google / TikTok / Apple Search Ads report APIs, including pagination cursors and rate limits.",
        },
        {
          name: "Metric and currency normalization",
          tech: "Definition mapping",
          detail:
            "Maps heterogeneous media fields onto standard impressions, clicks, spend, conversions, and new users, then converts settlement currency.",
        },
        {
          name: "Fact wide-table storage",
          tech: "Wide table + idempotent upsert",
          detail:
            "Stores daily × channel × account × campaign grain. Repeat pulls overwrite by unique key so report totals are not double-counted.",
        },
      ],
    },
  ],
  archNote:
    "Note: this case study shows the real product complexity of an enterprise collaboration platform and the reporting-query architecture. Homepage and architecture skeletons are masked redraws. The live Meta DPA screenshot has sensitive fields replaced. QueryCompiler is an independent technical replica in a local `refactor` repo.",
  metricsDemo: true,
  gallery: [
    {
      src: "/projects/ad-platform/images/facebook-dpa-masked.webp",
      alt: "Masked screenshot of the ads platform Meta DPA product page",
      caption:
        "Masked live Meta → Product (DPA) screenshot: original layout and table headers kept; platform branding, account details, SKU / Ad IDs, product names, and metrics replaced with synthetic demo values.",
      width: 1600,
      height: 1000,
      wide: true,
      tag: "Masked live admin screenshot",
    },
    {
      src: "/projects/ad-platform/images/ad-board-showcase.webp",
      alt: "Cross-channel Campaigns report UI skeleton",
      caption:
        "Redrawn Campaigns-level skeleton: Summary row, status tags, and 20+ metric columns with horizontal browsing (synthetic demo data, not real client spend).",
      width: 1600,
      height: 1000,
      wide: true,
      tag: "UI skeleton demo",
    },
  ],
  deliverables: [
    {
      title: "Cross-channel campaign management",
      detail:
        "Multi-level query, filter, bulk action, and custom-column capability from accounts through ads, creatives, and authorized creator posts.",
    },
    {
      title: "Reporting definitions and query cleanup",
      detail:
        "Contributed to unifying cross-channel metric definitions and to parameterized query / SQL construction refactors.",
    },
    {
      title: "Personal replica project (local)",
      detail:
        "The `refactor` directory contains a minimal loop of ingest and storage, QueryCompiler, REST, and a Vue 3 + ECharts dashboard for technical walkthroughs.",
    },
  ],
};
