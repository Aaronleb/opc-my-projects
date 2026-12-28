"use client";

import { useMemo, useState } from "react";
import { useDictionary, useLocale } from "@/i18n/LocaleProvider";
import {
  filterRowsByChannel,
  formatRowCell,
  formatSummaryCell,
  getAdColumns,
  getAdDemoRows,
  getChannelOptions,
  resolveVisibleColumns,
  summarizeRows,
  type ChannelFilter,
} from "./metrics";

export function AdMetricsDemo() {
  const locale = useLocale();
  const dict = useDictionary();
  const columns = useMemo(() => getAdColumns(locale), [locale]);
  const demoRows = useMemo(() => getAdDemoRows(locale), [locale]);
  const channelOptions = getChannelOptions(locale);
  const [channel, setChannel] = useState<ChannelFilter>("all");
  const [query, setQuery] = useState("");
  const [selectedKeys, setSelectedKeys] = useState<string[]>(
    columns.slice(0, 12).map((c) => c.key),
  );
  const [showPicker, setShowPicker] = useState(false);

  const visibleCols = useMemo(() => resolveVisibleColumns(columns, selectedKeys), [columns, selectedKeys]);
  const rows = useMemo(() => {
    const base = filterRowsByChannel(demoRows, channel);
    const q = query.trim().toLowerCase();
    return q ? base.filter((r) => r.campaign.toLowerCase().includes(q)) : base;
  }, [channel, demoRows, query]);
  const totals = useMemo(() => summarizeRows(rows), [rows]);

  function toggleColumn(key: string) {
    setSelectedKeys((prev) => (prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]));
  }

  return (
    <div className="rounded-2xl border border-line bg-surface p-5 sm:p-7" data-testid="ad-metrics-demo">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h3 className="text-xl font-bold text-ink">{dict.metricsDemo.title}</h3>
          <p className="mt-1 text-xs text-muted">{dict.metricsDemo.subtitle}</p>
        </div>
        <button
          type="button"
          aria-expanded={showPicker}
          onClick={() => setShowPicker((v) => !v)}
          className="rounded-lg border border-line bg-base px-4 py-2 text-xs font-semibold text-ink hover:border-accent"
        >
          {showPicker
            ? dict.metricsDemo.hideColumns
            : `${dict.metricsDemo.showColumnsPrefix}${visibleCols.length}${dict.metricsDemo.showColumnsMiddle}${columns.length}${dict.metricsDemo.showColumnsSuffix}`}
        </button>
      </div>

      {showPicker && (
        <div className="mt-5 rounded-xl border border-line bg-[#F8FAF9] p-4">
          <div className="mb-3 flex items-center justify-between text-xs text-muted">
            <span>{dict.metricsDemo.pickerHint}</span>
            <button
              type="button"
              onClick={() => setSelectedKeys(columns.map((c) => c.key))}
              className="font-medium text-accent hover:underline"
            >
              {dict.metricsDemo.selectAll}
            </button>
          </div>
          <div className="grid gap-2 sm:grid-cols-3 lg:grid-cols-4">
            {columns.map((col, idx) => (
              <label key={col.key} className="flex cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-xs text-ink hover:bg-white">
                <input
                  type="checkbox"
                  checked={visibleCols.some((vc) => vc.key === col.key)}
                  disabled={idx === 0}
                  onChange={() => toggleColumn(col.key)}
                  className="accent-[#1F49E0]"
                />
                <span className={idx === 0 ? "text-muted" : ""}>
                  {col.label}
                  {idx === 0 ? dict.metricsDemo.pinned : ""}
                </span>
              </label>
            ))}
          </div>
        </div>
      )}

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2" role="group" aria-label={dict.metricsDemo.filterAria}>
          {channelOptions.map((opt) => (
            <button
              key={opt.key}
              type="button"
              aria-pressed={channel === opt.key}
              onClick={() => setChannel(opt.key)}
              className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                channel === opt.key ? "bg-accent text-white" : "border border-line bg-base text-muted hover:text-ink"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={dict.metricsDemo.searchPlaceholder}
          aria-label={dict.metricsDemo.searchPlaceholder}
          className="h-9 rounded-lg border border-line bg-base px-3 text-xs text-ink placeholder:text-muted focus:bg-white"
        />
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <div className="rounded-xl bg-[#F4F7FB] p-4">
          <div className="text-xs text-muted">{dict.metricsDemo.totalSpend}</div>
          <div className="mt-1 font-mono text-xl font-bold text-ink">${totals.cost.toLocaleString("en-US", { maximumFractionDigits: 2 })}</div>
        </div>
        <div className="rounded-xl bg-[#F4F7FB] p-4">
          <div className="text-xs text-muted">{dict.metricsDemo.blendedCtr}</div>
          <div className="mt-1 font-mono text-xl font-bold text-ink">{(totals.ctr * 100).toFixed(2)}%</div>
        </div>
        <div className="rounded-xl bg-[#F4F7FB] p-4">
          <div className="text-xs text-muted">{dict.metricsDemo.totalConversions}</div>
          <div className="mt-1 font-mono text-xl font-bold text-ink">{totals.conversions.toLocaleString("en-US")}</div>
        </div>
        <div className="rounded-xl bg-[#F4F7FB] p-4">
          <div className="text-xs text-muted">{dict.metricsDemo.costPerNewUser}</div>
          <div className="mt-1 font-mono text-xl font-bold text-accent">${totals.costPerNewUser.toFixed(2)}</div>
        </div>
      </div>

      <div className="mt-5 overflow-x-auto rounded-xl border border-line">
        <table className="w-full min-w-max border-collapse text-left text-xs">
          <caption className="sr-only">{dict.metricsDemo.tableCaption}</caption>
          <thead>
            <tr className="bg-[#F6F8F7] text-muted">
              {visibleCols.map((col) => (
                <th key={col.key} scope="col" className={`whitespace-nowrap px-4 py-3 font-medium ${col.format === "text" ? "text-left" : "text-right"}`}>
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr className="bg-accent-soft/60 font-semibold text-ink">
              {visibleCols.map((col) => (
                <td key={col.key} className={`whitespace-nowrap px-4 py-3 font-mono ${col.format === "text" ? "font-sans text-left" : "text-right"}`}>
                  {formatSummaryCell(totals, col, locale)}
                </td>
              ))}
            </tr>
            {rows.map((r) => (
              <tr key={r.id} className="border-t border-line hover:bg-[#F8FAF9]">
                {visibleCols.map((col) => (
                  <td
                    key={col.key}
                    className={`whitespace-nowrap px-4 py-3 ${col.format === "text" ? "text-ink" : "text-right font-mono text-muted"}`}
                  >
                    {formatRowCell(r, col)}
                  </td>
                ))}
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan={visibleCols.length} className="px-4 py-8 text-center text-muted">
                  {dict.metricsDemo.empty}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
