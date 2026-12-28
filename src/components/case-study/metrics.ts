import type { Locale } from "@/i18n/locale";

export type AdChannelKey = "meta" | "google" | "tiktok" | "apple";
export type ChannelFilter = "all" | AdChannelKey;

export interface MetricBase {
  impressions: number;
  clicks: number;
  cost: number;
  conversions: number;
  conversionValue: number;
  newUsers: number;
}

export interface AdRow extends MetricBase {
  id: string;
  channel: AdChannelKey;
  channelLabel: string;
  campaign: string;
  status: string;
  postType: string;
  authDaysLeft: number;
}

export interface AdTotals extends MetricBase {
  ctr: number;
  cpc: number;
  cvr: number;
  costPerNewUser: number;
}

export type ColumnFormat = "text" | "integer" | "currency" | "percent" | "decimal";

export interface AdMetricColumn {
  key: string;
  label: string;
  format: ColumnFormat;
  summarize: boolean;
}

export const CHANNEL_OPTIONS: { key: ChannelFilter; label: string }[] = [
  { key: "all", label: "全部渠道" },
  { key: "meta", label: "Meta" },
  { key: "google", label: "Google" },
  { key: "tiktok", label: "TikTok" },
  { key: "apple", label: "Apple" },
];

const CHANNEL_OPTIONS_EN: { key: ChannelFilter; label: string }[] = [
  { key: "all", label: "All channels" },
  { key: "meta", label: "Meta" },
  { key: "google", label: "Google" },
  { key: "tiktok", label: "TikTok" },
  { key: "apple", label: "Apple" },
];

export const AD_COLUMNS: AdMetricColumn[] = [
  { key: "campaign", label: "Campaign / 对象名称", format: "text", summarize: false },
  { key: "channelLabel", label: "渠道", format: "text", summarize: false },
  { key: "status", label: "状态", format: "text", summarize: false },
  { key: "impressions", label: "曝光 Impression", format: "integer", summarize: true },
  { key: "clicks", label: "点击 Click", format: "integer", summarize: true },
  { key: "ctr", label: "点击率 CTR", format: "percent", summarize: true },
  { key: "cost", label: "消耗 (USD)", format: "currency", summarize: true },
  { key: "cpm", label: "千次曝光 CPM (USD)", format: "currency", summarize: true },
  { key: "cpc", label: "单次点击 CPC (USD)", format: "currency", summarize: true },
  { key: "conversions", label: "转化数 Conversion", format: "integer", summarize: true },
  { key: "cvr", label: "转化率 CVR", format: "percent", summarize: true },
  { key: "cpa", label: "单次转化成本 CPA (USD)", format: "currency", summarize: true },
  { key: "conversionValue", label: "转化价值 (USD)", format: "currency", summarize: true },
  { key: "roas", label: "ROAS", format: "decimal", summarize: true },
  { key: "averageOrderValue", label: "客单价 AOV (USD)", format: "currency", summarize: true },
  { key: "newUsers", label: "新客转化 New User", format: "integer", summarize: true },
  { key: "costPerNewUser", label: "新客转化成本 (USD)", format: "currency", summarize: true },
  { key: "newUserRate", label: "新客占比", format: "percent", summarize: true },
  { key: "postType", label: "素材/帖子类型", format: "text", summarize: false },
  { key: "authDaysLeft", label: "授权剩余天数", format: "integer", summarize: false },
];

const AD_COLUMN_LABELS_EN: Record<string, string> = {
  campaign: "Campaign / object name",
  channelLabel: "Channel",
  status: "Status",
  impressions: "Impressions",
  clicks: "Clicks",
  ctr: "CTR",
  cost: "Spend (USD)",
  cpm: "CPM (USD)",
  cpc: "CPC (USD)",
  conversions: "Conversions",
  cvr: "CVR",
  cpa: "CPA (USD)",
  conversionValue: "Conversion value (USD)",
  roas: "ROAS",
  averageOrderValue: "AOV (USD)",
  newUsers: "New-user conversions",
  costPerNewUser: "Cost per new user (USD)",
  newUserRate: "New-user share",
  postType: "Creative / post type",
  authDaysLeft: "Auth days left",
};

export function getChannelOptions(locale: Locale = "zh") {
  return locale === "en" ? CHANNEL_OPTIONS_EN : CHANNEL_OPTIONS;
}

export function getAdColumns(locale: Locale = "zh"): AdMetricColumn[] {
  if (locale !== "en") return AD_COLUMNS;
  return AD_COLUMNS.map((col) => ({ ...col, label: AD_COLUMN_LABELS_EN[col.key] ?? col.label }));
}

function safeDiv(a: number, b: number): number {
  return b > 0 ? a / b : 0;
}

export function metricValue(source: MetricBase, key: string): number {
  switch (key) {
    case "impressions":
      return source.impressions;
    case "clicks":
      return source.clicks;
    case "ctr":
      return safeDiv(source.clicks, source.impressions);
    case "cost":
      return source.cost;
    case "cpm":
      return source.impressions > 0 ? (source.cost / source.impressions) * 1000 : 0;
    case "cpc":
      return safeDiv(source.cost, source.clicks);
    case "conversions":
      return source.conversions;
    case "cvr":
      return safeDiv(source.conversions, source.clicks);
    case "cpa":
      return safeDiv(source.cost, source.conversions);
    case "conversionValue":
      return source.conversionValue;
    case "roas":
      return safeDiv(source.conversionValue, source.cost);
    case "averageOrderValue":
      return safeDiv(source.conversionValue, source.conversions);
    case "newUsers":
      return source.newUsers;
    case "costPerNewUser":
      return safeDiv(source.cost, source.newUsers);
    case "newUserRate":
      return safeDiv(source.newUsers, source.conversions);
    default:
      return 0;
  }
}

export function summarizeRows(rows: MetricBase[]): AdTotals {
  const base = rows.reduce<MetricBase>(
    (acc, r) => ({
      impressions: acc.impressions + r.impressions,
      clicks: acc.clicks + r.clicks,
      cost: acc.cost + r.cost,
      conversions: acc.conversions + r.conversions,
      conversionValue: acc.conversionValue + r.conversionValue,
      newUsers: acc.newUsers + r.newUsers,
    }),
    { impressions: 0, clicks: 0, cost: 0, conversions: 0, conversionValue: 0, newUsers: 0 },
  );
  return {
    ...base,
    ctr: safeDiv(base.clicks, base.impressions),
    cpc: safeDiv(base.cost, base.clicks),
    cvr: safeDiv(base.conversions, base.clicks),
    costPerNewUser: safeDiv(base.cost, base.newUsers),
  };
}

const intFormatter = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });
const currencyFormatter = new Intl.NumberFormat("en-US", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

function formatByType(value: number, format: ColumnFormat): string {
  switch (format) {
    case "integer":
      return intFormatter.format(Math.round(value));
    case "currency":
      return currencyFormatter.format(value);
    case "percent":
      return `${(value * 100).toFixed(2)}%`;
    case "decimal":
      return value.toFixed(2);
    default:
      return String(value);
  }
}

export function formatRowCell(row: AdRow, col: AdMetricColumn): string {
  if (col.format === "text") {
    const raw = row[col.key as keyof AdRow];
    return typeof raw === "string" || typeof raw === "number" ? String(raw) : "-";
  }
  return formatByType(metricValue(row, col.key), col.format);
}

export function formatSummaryCell(
  totals: AdTotals,
  col: AdMetricColumn,
  locale: Locale = "zh",
): string {
  if (!col.summarize) {
    if (col.key === AD_COLUMNS[0]?.key) return locale === "en" ? "Summary" : "Summary 汇总";
    return "-";
  }
  return formatByType(metricValue(totals, col.key), col.format);
}

export function filterRowsByChannel(rows: AdRow[], channel: string): AdRow[] {
  if (channel === "all") return rows;
  return rows.filter((r) => r.channel === channel);
}

export function resolveVisibleColumns(columns: AdMetricColumn[], selectedKeys: string[]): AdMetricColumn[] {
  const picked = columns.filter((c) => selectedKeys.includes(c.key));
  const base = picked.length === 0 ? columns.slice(0, 8) : picked;
  const first = columns[0];
  if (first && !base.some((c) => c.key === first.key)) {
    return [first, ...base];
  }
  return base;
}

export const AD_DEMO_ROWS: AdRow[] = [
  { id: "d1", channel: "meta", channelLabel: "Meta", campaign: "EU_WineClub_Autumn_Prospecting", status: "投放中", impressions: 842000, clicks: 21892, cost: 32450.8, conversions: 642, conversionValue: 48200, newUsers: 498, postType: "Reels 达人授权帖", authDaysLeft: 45 },
  { id: "d2", channel: "meta", channelLabel: "Meta", campaign: "UK_Gifting_Season_Stories", status: "投放中", impressions: 512000, clicks: 11776, cost: 19280.4, conversions: 318, conversionValue: 24600, newUsers: 241, postType: "Stories 品牌素材", authDaysLeft: 62 },
  { id: "d3", channel: "meta", channelLabel: "Meta", campaign: "DE_Creator_UGC_Boost_01", status: "学习期", impressions: 268000, clicks: 6432, cost: 9810.2, conversions: 124, conversionValue: 8900, newUsers: 102, postType: "KOL 授权视频", authDaysLeft: 29 },
  { id: "d4", channel: "google", channelLabel: "Google", campaign: "Search_EU_BrandCore_EN", status: "投放中", impressions: 320000, clicks: 25600, cost: 41200, conversions: 768, conversionValue: 65200, newUsers: 512, postType: "Search RSA 广告", authDaysLeft: 0 },
  { id: "d5", channel: "google", channelLabel: "Google", campaign: "PMax_UK_HighIntent_SKU", status: "投放中", impressions: 940000, clicks: 19740, cost: 28400.6, conversions: 492, conversionValue: 41900, newUsers: 365, postType: "PMax 购物组合素材", authDaysLeft: 0 },
  { id: "d6", channel: "tiktok", channelLabel: "TikTok", campaign: "TikTok_SparkAds_Tasting_NL", status: "投放中", impressions: 1250000, clicks: 30000, cost: 15800.5, conversions: 236, conversionValue: 18400, newUsers: 208, postType: "Spark Ads 原生帖", authDaysLeft: 88 },
  { id: "d7", channel: "tiktok", channelLabel: "TikTok", campaign: "TikTok_UGC_Creator_Pack_FR", status: "学习期", impressions: 680000, clicks: 13600, cost: 9620, conversions: 98, conversionValue: 7400, newUsers: 85, postType: "达人合作视频", authDaysLeft: 54 },
  { id: "d8", channel: "apple", channelLabel: "Apple", campaign: "ASA_Brand_Exact_Search_CN", status: "投放中", impressions: 96000, clicks: 8640, cost: 12480, conversions: 620, conversionValue: 15200, newUsers: 470, postType: "App Store 搜索广告", authDaysLeft: 0 },
  { id: "d9", channel: "apple", channelLabel: "Apple", campaign: "ASA_Category_Generic_Retarget", status: "已暂停", impressions: 54000, clicks: 3240, cost: 5130.4, conversions: 145, conversionValue: 3600, newUsers: 96, postType: "App Store 品类词", authDaysLeft: 0 },
];

const STATUS_EN: Record<string, string> = {
  投放中: "Active",
  学习期: "Learning",
  已暂停: "Paused",
};

const POST_TYPE_EN: Record<string, string> = {
  "Reels 达人授权帖": "Reels creator-authorized post",
  "Stories 品牌素材": "Stories brand creative",
  "KOL 授权视频": "KOL authorized video",
  "Search RSA 广告": "Search RSA ad",
  "PMax 购物组合素材": "PMax shopping asset group",
  "Spark Ads 原生帖": "Spark Ads native post",
  达人合作视频: "Creator collab video",
  "App Store 搜索广告": "App Store search ad",
  "App Store 品类词": "App Store category keyword",
};

export function getAdDemoRows(locale: Locale = "zh"): AdRow[] {
  if (locale !== "en") return AD_DEMO_ROWS;
  return AD_DEMO_ROWS.map((row) => ({
    ...row,
    status: STATUS_EN[row.status] ?? row.status,
    postType: POST_TYPE_EN[row.postType] ?? row.postType,
  }));
}
