import type { CaseStudyContent } from "../types";

export const atelierMallContentEn: CaseStudyContent = {
  slug: "atelier-mall",
  heroLayout: "mall-phones",
  introFacts: [
    { label: "My role", value: "Independent full-stack design and delivery" },
    { label: "Delivery form", value: "WeChat mini program + H5 + operations console" },
    { label: "Backend", value: "Spring Boot 3.5 · MySQL · Redis" },
    { label: "Frontend", value: "uni-app (Vue 3) · Vue 3 Element Plus" },
  ],
  factsStrip: [
    {
      label: "Core store capabilities",
      value: "A01 – A21",
      note: "Catalog, SKUs, fulfillment, after-sales, gifting, invoices, member points, distribution, and page decoration",
    },
    {
      label: "Customer operations",
      value: "B01 – B06",
      note: "Source tracking, dynamic profiles, manual tagging, member records, combination filters, and export",
    },
    {
      label: "Client output",
      value: "2 clients, 1 codebase",
      note: "uni-app Vue 3 compiles to WeChat mini program and H5, with Pinia for state",
    },
  ],
  problems: [
    {
      title: "A store that only checks out cannot create repeat brand buyers",
      body: "The brand did not need another template mini program. It needed a private-domain home that could recognize people from offline tastings, WeCom communities, and gift orders, tag them, and keep operating those relationships.",
    },
    {
      title: "Gift orders are awkward when the buyer does not know the address and the recipient wants privacy",
      body: "A standard store forces the payer to enter the shipping address. Corporate wine gifts and friend-to-friend gifts both feel wrong, and the recipient must not see the buyer's other orders, balance, or points.",
    },
    {
      title: "External integrations fail loudest when status is unclear",
      body: "Points deducted without a coupon, or a WeCom tag sync that failed while the UI said success, become customer complaints immediately. Money, points, and third-party APIs need visible, traceable, retryable status.",
    },
  ],
  decisions: [
    {
      title: "Gifting became “buyer pays and leaves a note; recipient enters the address”",
      problem:
        "The buyer often does not know the recipient's full address, and the recipient should not see the buyer's balance, points, or order history.",
      options:
        "Option A: make the buyer type the recipient address at checkout. Option B: after payment, generate a unique share card so the recipient opens it and fills in the address.",
      choice:
        "Chose B. Sharing is allowed only after payment, and each link is bound to one order. The recipient sees only that gift. Buyer account data stays isolated. Unclaimed gifts auto-cancel and refund, with an alcohol age-confirmation prompt.",
      tradeoff:
        "This adds a gifting state machine, share landing page, claim lock, and timeout-refund job versus a standard store, but it makes gifting actually usable and compliant.",
    },
    {
      title: "Points-to-coupon redemption is one transaction, with frequency limits",
      problem:
        "The classic points-mall incident is deducting points without issuing a coupon, or letting concurrent clicks farm coupons.",
      options:
        "Deduct points first and issue the coupon asynchronously (faster to build, can lose coupons), or deduct points, write the ledger, issue the coupon, and check limits in one database transaction.",
      choice:
        "Chose strong consistency in one transaction: points deduction, ledger entry, coupon issue, and limit check commit together. Any failure rolls everything back, so the member never loses points.",
      tradeoff:
        "Hot coupons can briefly contend on the same member row lock, so redemption limits and inventory checks bound concurrency and prevent over-issue.",
    },
    {
      title: "Lock first-touch source, and let WeCom tag sync be eventually consistent",
      problem:
        "A user may scan several channel codes. If a later scan overwrites source, channel performance cannot be measured. WeChat APIs also rate-limit and jitter, so sync sometimes fails.",
      options:
        "Update source on every scan, or lock it after first bind. For WeCom tags: block the user until sync finishes, or sync asynchronously with status lookup and retry.",
      choice:
        "First source is written and locked; later touchpoints are recorded without overwrite. Source can bind to a dedicated code and landing page. WeCom keeps a member-to-external-contact map, logs failures, and offers admin retry plus status lookup.",
      tradeoff:
        "WeCom tag sync is not millisecond-real-time and can lag by seconds, but operators can see every success and failure instead of a false success state.",
    },
  ],
  archLayers: [
    {
      title: "Touchpoints",
      items: [
        {
          name: "WeChat mini program store",
          tech: "uni-app Vue 3",
          detail:
            "Brand home, catalog and wine detail, cart, gift checkout and claim, points mall and check-in. One codebase publishes to the WeChat mini program.",
        },
        {
          name: "Brand H5 store",
          tech: "uni-app H5",
          detail:
            "The same codebase compiles to H5 for share links, channel landing pages, and poster scans, lowering the barrier outside WeChat.",
        },
        {
          name: "Brand operations console",
          tech: "Vue 3 + Element Plus",
          detail:
            "Menu- and permission-driven admin covering catalog, orders, after-sales, member profiles, tag segments, coupons, and campaign calendar.",
        },
      ],
    },
    {
      title: "Business services",
      items: [
        {
          name: "Store transactions",
          tech: "A01–A21",
          detail:
            "SKU and stock alerts, checkout, simulated payment, shipping and address changes, after-sales refunds, invoices, and the full gift-order lifecycle.",
        },
        {
          name: "Customer operations",
          tech: "B01–B06",
          detail:
            "Source management, profile-quiz config and tag mapping, tag groups and manual tagging, member combination filters (any / all / exclude), and export.",
        },
        {
          name: "Points and campaigns",
          tech: "Transactional guarantees",
          detail:
            "Points accounts and ledgers, check-in and task rewards, points-mall redemption with rollback, and campaign-calendar Excel import validation plus execution snapshots.",
        },
      ],
    },
    {
      title: "Integration and data",
      items: [
        {
          name: "WeCom integration",
          tech: "External Contact API",
          detail:
            "WeCom config and auth status, member-to-external-contact mapping, tag sync jobs, failure logs, and manual retry.",
        },
        {
          name: "Multi-tenant data layer",
          tech: "MySQL + Redis",
          detail:
            "MyBatis-Plus multi-tenant isolation on every API via tenant-id. Redis supports cache and concurrency control.",
        },
      ],
    },
  ],
  archNote:
    "The backend was delivered as an independent Spring Boot 3.5 + Java 17 + MyBatis-Plus repo, detached from the original template layout. Store transactions and private-domain operations share one member and tag model.",
  segmentDemo: true,
  gallery: [
    {
      src: "/projects/atelier-mall/images/admin-showcase.webp",
      alt: "ATELIER private-domain operations dashboard",
      caption:
        "Operations dashboard: source mix, profile completion, tag-segment size, and points-to-coupon ledger (redrawn from real modules; figures are demo data).",
      width: 1600,
      height: 1000,
      wide: true,
      tag: "Brand admin demo",
    },
    {
      src: "/projects/atelier-mall/images/phone-home.webp",
      alt: "ATELIER mini program homepage",
      caption:
        "Brand mini program home: Misty Bay hero and featured wine feed, keeping a premium wine-brand visual tone (device acceptance screenshot).",
      width: 780,
      height: 1688,
      portrait: true,
      tag: "Live UI screenshot",
    },
    {
      src: "/projects/atelier-mall/images/phone-detail.webp",
      alt: "Wine product detail and reviews page",
      caption:
        "Product detail: promo price comparison, tasting notes, spec selection, and reviews (brand imagery on the page is for functional demo only).",
      width: 780,
      height: 1688,
      portrait: true,
      tag: "Live UI screenshot",
    },
    {
      src: "/projects/atelier-mall/images/phone-gift.webp",
      alt: "Gifting rules and flow page",
      caption:
        "Gifting page: explains pay-then-share, recipient address capture, privacy isolation, and automatic refund if the gift is never claimed.",
      width: 780,
      height: 1688,
      portrait: true,
      tag: "Live UI screenshot",
    },
  ],
  deliverables: [
    {
      title: "Three independent code repositories",
      detail:
        "Cleaned server / app / admin repos, detached from the original open-source template layout, ready to clone, configure, and build.",
    },
    {
      title: "Incremental SQL and demo data",
      detail:
        "Base schema scripts plus ordered brand-store incremental tables and seed data, with local integration notes.",
    },
    {
      title: "UAT documents and cases",
      detail:
        "Execution reports covering the A/B/C capability domains, detailed test docs, and device acceptance screenshots.",
    },
    {
      title: "Deploy and cutover handbook",
      detail:
        "Deploy scripts, a go-live runbook, and an external-service integration checklist so the client or a later team can operate the system.",
    },
  ],
};
