import type { Locale } from "./locale";

export interface UiDictionary {
  locale: Locale;
  htmlLang: string;
  skipToContent: string;
  languageSwitcher: string;
  nav: {
    ariaMain: string;
    ariaMobile: string;
    cases: string;
    services: string;
    delivery: string;
    about: string;
    contact: string;
    menu: string;
    close: string;
  };
  hero: {
    summarySuffix: string;
    ctaPrimary: string;
    ctaSecondary: string;
    bullets: [string, string, string];
  };
  workShowcase: {
    role: string;
    galleryAria: string;
    demoHeading: string;
    demoIntro: string;
  };
  cases: {
    heading: string;
    intro: string;
    mallBullets: [string, string, string, string];
    mallCta: string;
    mallAdminAlt: string;
    mallAdminLabel: string;
    mallCaption: string;
    eduFrameLabel: string;
    eduMiniLabel: string;
    eduMiniAlt: string;
    eduTitleSuffix: string;
    eduQuestion: string;
    eduBullets: [string, string, string];
    eduCta: string;
    eduAiLink: string;
    harnessCaption: string;
    harnessMetrics: [
      { value: string; label: string },
      { value: string; label: string },
      { value: string; label: string },
    ];
    harnessCta: string;
    adsFrameLabel: string;
    adsCaption: string;
    adsCta: string;
  };
  phones: {
    groupAria: string;
    hint: string;
    viewAriaPrefix: string;
    viewAriaSuffix: string;
    items: {
      id: "home" | "detail" | "gift";
      label: string;
      title: string;
      desc: string;
      bullets: [string, string];
      src: string;
      alt: string;
    }[];
  };
  services: {
    heading: string;
    intro: string;
  };
  delivery: {
    heading: string;
    intro: string;
  };
  secondary: {
    heading: string;
    intro: string;
  };
  contact: {
    eyebrow: string;
    heading: string;
    chips: [string, string, string];
    cardEyebrow: string;
    cardTitle: string;
    cardIntro: string;
    placeholderTitle: string;
    placeholderBody: string;
    qrAlt: string;
    qrHint: string;
    githubLabel: string;
    wechatLabel: string;
    emailLabel: string;
    copyWechat: string;
    copiedWechat: string;
  };
  footer: {
    rights: string;
    cases: string;
    services: string;
    disclaimer: string;
  };
  bus: {
    localDemo: string;
    tablistAria: string;
    demoInput: string;
    mobileStepsAria: string;
    statusAwaiting: string;
    statusActive: string;
    statusDone: string;
    statusUpcoming: string;
    replayOnce: string;
    reducedMotionHint: string;
    runningHintPrefix: string;
    runningHintMiddle: string;
    runningHintSuffix: string;
    nextStep: string;
    replay: string;
    doneHint: string;
    replayAgain: string;
    inspectorStepPrefix: string;
    inspectorStepSuffix: string;
    awaitingBadge: string;
    committedBadge: string;
    committedPayloadLabel: string;
  };
  caseStudy: {
    back: string;
    pageNavAria: string;
    navProblem: string;
    navDecision: string;
    navArch: string;
    navDemo: string;
    navEvidence: string;
    navDeliverable: string;
    mallHomeAlt: string;
    mallDetailAlt: string;
    mallGiftAlt: string;
    mallHeroCaption: string;
    heroCaptionSuffix: string;
    problemHeading: string;
    decisionHeading: string;
    decisionIntro: string;
    decisionProblem: string;
    decisionOptions: string;
    decisionChoice: string;
    decisionTradeoff: string;
    archHeading: string;
    archIntro: string;
    demoHeading: string;
    evidenceHeading: string;
    evidenceIntro: string;
    deliverableHeading: string;
    ctaHeading: string;
    ctaBody: string;
    ctaButton: string;
    relatedHeading: string;
    notFound: string;
  };
  arch: {
    aria: string;
    hint: string;
    itemAriaSeparator: string;
    nameLimit: number;
    techLimit: number;
  };
  lightbox: {
    dialogAria: string;
    prev: string;
    next: string;
    close: string;
  };
  metricsDemo: {
    title: string;
    subtitle: string;
    hideColumns: string;
    showColumnsPrefix: string;
    showColumnsMiddle: string;
    showColumnsSuffix: string;
    pickerHint: string;
    selectAll: string;
    pinned: string;
    filterAria: string;
    searchPlaceholder: string;
    totalSpend: string;
    blendedCtr: string;
    totalConversions: string;
    costPerNewUser: string;
    tableCaption: string;
    empty: string;
    summaryLabel: string;
    allChannels: string;
  };
  segmentDemo: {
    title: string;
    subtitle: string;
    memberTags: string;
    exclusionLabel: string;
    rulesTitle: string;
    ruleA: string;
    ruleB: string;
    exclusionOn: string;
    exclusionOff: string;
    hit: string;
    miss: string;
    candidateTags: string[];
    groups: { groupTag: string; rule: string; tags: string[] }[];
    defaultUserTags: string[];
    exclusionTag: string;
  };
  metadata: {
    titleDefault: string;
    titleTemplate: string;
    description: string;
    siteName: string;
    ogAlt: string;
    jobTitle: string;
    notFound: string;
  };
}
