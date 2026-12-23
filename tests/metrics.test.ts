import { describe, expect, it } from "vitest";
import {
  AD_COLUMNS,
  AD_DEMO_ROWS,
  filterRowsByChannel,
  metricValue,
  resolveVisibleColumns,
  summarizeRows,
} from "@/components/case-study/metrics";

describe("ad metrics aggregation and columns", () => {
  it("computes CTR and cost ratios from summed totals rather than averaging row percentages", () => {
    const totals = summarizeRows([
      { impressions: 1000, clicks: 100, cost: 50, conversions: 5, conversionValue: 100, newUsers: 4 },
      { impressions: 2000, clicks: 10, cost: 100, conversions: 1, conversionValue: 50, newUsers: 1 },
    ]);
    expect(totals.impressions).toBe(3000);
    expect(totals.clicks).toBe(110);
    expect(totals.ctr).toBeCloseTo(110 / 3000, 10);
    expect(totals.cpc).toBeCloseTo(150 / 110, 10);
  });

  it("handles empty input and zero denominators without NaN or Infinity", () => {
    const empty = summarizeRows([]);
    expect(empty).toMatchObject({ impressions: 0, clicks: 0, ctr: 0, cpc: 0, cvr: 0, costPerNewUser: 0 });
    expect(Number.isFinite(empty.cpc)).toBe(true);
    expect(metricValue(empty, "ctr")).toBe(0);
  });

  it("keeps the identity column and falls back to a non-empty default set when selection is empty", () => {
    const fallback = resolveVisibleColumns(AD_COLUMNS, []);
    expect(fallback.length).toBeGreaterThan(0);
    expect(fallback[0]?.key).toBe(AD_COLUMNS[0]?.key);

    const onlyCost = resolveVisibleColumns(AD_COLUMNS, ["cost"]);
    expect(onlyCost.some((c) => c.key === AD_COLUMNS[0]?.key)).toBe(true);
    expect(onlyCost.some((c) => c.key === "cost")).toBe(true);
  });

  it("filters demo rows by channel and aggregates each channel cleanly", () => {
    for (const channel of ["meta", "google", "tiktok", "apple"] as const) {
      const rows = filterRowsByChannel(AD_DEMO_ROWS, channel);
      expect(rows.length).toBeGreaterThan(0);
      expect(rows.every((r) => r.channel === channel)).toBe(true);
      const totals = summarizeRows(rows);
      expect(totals.cost).toBeGreaterThan(0);
      expect(metricValue(totals, "ctr")).toBeGreaterThan(0);
    }
    expect(filterRowsByChannel(AD_DEMO_ROWS, "all")).toHaveLength(AD_DEMO_ROWS.length);
  });
});
