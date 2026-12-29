"use client";

import { useState } from "react";
import { useDictionary } from "@/i18n/LocaleProvider";

export interface ArchItem {
  name: string;
  tech?: string;
  detail: string;
}

export interface ArchLayer {
  title: string;
  items: ArchItem[];
}

export function ArchDiagram({ layers }: { layers: ArchLayer[] }) {
  const dict = useDictionary();
  const [activeKey, setActiveKey] = useState<string | null>(null);

  const W = 1040;
  const leftLabelW = 152;
  const padX = 24;
  const boxGap = 16;
  const rowGap = 46;
  const boxH = 78;
  const layerGapLabel = 22;

  const totalHeight =
    36 + layers.length * boxH + (layers.length - 1) * (rowGap + layerGapLabel) + 32;

  interface BoxGeom {
    key: string;
    x: number;
    y: number;
    w: number;
    item: ArchItem;
    layerTitle: string;
    layerIndex: number;
  }

  const boxes: BoxGeom[] = [];
  const layerLabels: { text: string; y: number }[] = [];

  layers.forEach((layer, li) => {
    const y = 28 + li * (boxH + rowGap + layerGapLabel);
    const innerW = W - leftLabelW - padX * 2;
    const bw = (innerW - boxGap * (layer.items.length - 1)) / layer.items.length;
    layerLabels.push({ text: layer.title, y: y + boxH / 2 });
    layer.items.forEach((item, ii) => {
      boxes.push({
        key: `${li}-${ii}`,
        x: leftLabelW + padX + ii * (bw + boxGap),
        y,
        w: bw,
        item,
        layerTitle: layer.title,
        layerIndex: li,
      });
    });
  });

  const activeBox = boxes.find((b) => b.key === activeKey) ?? boxes[0]!;

  return (
    <div className="rounded-2xl border border-line bg-surface p-4 sm:p-6">
      <div className="overflow-x-auto">
        <svg
          viewBox={`0 0 ${W} ${totalHeight}`}
          className="min-w-[780px] w-full"
          role="group"
          aria-label={dict.arch.aria}
        >
          <defs>
            <marker id="arch-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M 0 1 L 8 5 L 0 9" fill="none" stroke="var(--color-accent)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </marker>
          </defs>

          {layerLabels.map((lbl) => (
            <text key={lbl.text} x={14} y={lbl.y + 5} fontSize="12.5" fontWeight={600} fill="var(--color-ink)">
              {lbl.text}
            </text>
          ))}

          {/* Flow connectors between adjacent layers */}
          {layers.slice(0, -1).map((layer, li) => {
            const fromBoxes = boxes.filter((b) => b.layerIndex === li);
            const toBoxes = boxes.filter((b) => b.layerIndex === li + 1);
            const y1 = 28 + li * (boxH + rowGap + layerGapLabel) + boxH;
            const y2 = 28 + (li + 1) * (boxH + rowGap + layerGapLabel);
            const midY = (y1 + y2) / 2;
            return (
              <g key={`conn-${li}`}>
                <line x1={fromBoxes[0]!.x + fromBoxes[0]!.w / 2} y1={y1} x2={fromBoxes[0]!.x + fromBoxes[0]!.w / 2} y2={midY} stroke="var(--color-line)" strokeWidth={1.5} />
                <line
                  x1={fromBoxes[0]!.x + fromBoxes[0]!.w / 2}
                  y1={midY}
                  x2={toBoxes[toBoxes.length - 1]!.x + toBoxes[toBoxes.length - 1]!.w / 2}
                  y2={midY}
                  stroke="var(--color-accent)"
                  strokeOpacity={li === activeBox.layerIndex || li === activeBox.layerIndex - 1 ? 1 : 0.28}
                  strokeWidth={li === activeBox.layerIndex ? 2.2 : 1.4}
                  className={li === activeBox.layerIndex ? "arch-dash-active" : ""}
                  strokeDasharray="5 4"
                />
                {toBoxes.map((tb) => (
                  <line key={`arr-${li}-${tb.key}`} x1={tb.x + tb.w / 2} y1={midY} x2={tb.x + tb.w / 2} y2={y2 - 4} stroke="var(--color-accent)" strokeWidth={1.6} markerEnd="url(#arch-arrow)" />
                ))}
              </g>
            );
          })}

          {boxes.map((b) => {
            const isActive = activeBox.key === b.key;
            const tech = b.item.tech ?? "";
            return (
              <g
                key={b.key}
                tabIndex={0}
                role="button"
                aria-label={`${b.item.name}${dict.arch.itemAriaSeparator}${b.item.detail}`}
                aria-pressed={isActive}
                onMouseEnter={() => setActiveKey(b.key)}
                onFocus={() => setActiveKey(b.key)}
                onClick={() => setActiveKey(b.key)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveKey(b.key);
                  }
                }}
                className="cursor-pointer outline-none"
              >
                <rect
                  x={b.x}
                  y={b.y}
                  width={b.w}
                  height={boxH}
                  rx={12}
                  fill={isActive ? "var(--color-accent-soft)" : "var(--color-surface-soft)"}
                  stroke={isActive ? "var(--color-accent)" : "var(--color-line)"}
                  strokeWidth={isActive ? 2.2 : 1.2}
                />
                <rect x={b.x} y={b.y} width={4} height={boxH} rx={2} fill={isActive ? "var(--color-accent)" : "var(--color-ink)"} fillOpacity={isActive ? 1 : 0.65} />
                <text x={b.x + 16} y={b.y + 32} fontSize="14.5" fontWeight={600} fill="var(--color-ink)">
                  {b.item.name.length > dict.arch.nameLimit ? b.item.name.slice(0, dict.arch.nameLimit) + "…" : b.item.name}
                </text>
                <text x={b.x + 16} y={b.y + 56} fontSize="11.5" fill={isActive ? "var(--color-accent)" : "var(--color-muted)"}>
                  {tech.length > dict.arch.techLimit ? tech.slice(0, dict.arch.techLimit) + "…" : tech}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div aria-live="polite" className="mt-4 rounded-xl border border-line bg-surface-soft p-5">
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-md bg-accent-soft px-2.5 py-1 text-xs font-semibold text-accent">{activeBox.layerTitle}</span>
          <h4 className="text-base font-bold text-ink">{activeBox.item.name}</h4>
          {activeBox.item.tech && <span className="font-mono text-xs text-muted">{activeBox.item.tech}</span>}
        </div>
        <p className="mt-3 text-sm leading-relaxed text-ink">{activeBox.item.detail}</p>
        <p className="mt-2 text-xs text-muted">{dict.arch.hint}</p>
      </div>
    </div>
  );
}
