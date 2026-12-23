"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { CheckIcon, ChevronDownIcon } from "@/components/ui/Icons";
import {
  PIPELINES,
  advanceBus,
  confirmBusCommit,
  getPipelineDefinition,
  initialBusState,
  selectBusPipeline,
  type BusState,
  type PipelineId,
} from "./pipelines";
import { NodeInspector } from "./NodeInspector";

function subscribeReducedMotion(onStoreChange: () => void) {
  const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
  mql.addEventListener("change", onStoreChange);
  return () => mql.removeEventListener("change", onStoreChange);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getServerReducedMotionSnapshot() {
  return false;
}

export function DeliveryBus() {
  const [state, setState] = useState<BusState>(() => initialBusState("schedule-agent"));
  const [selectedOverride, setSelectedOverride] = useState<number | null>(null);
  const [mobileOpen, setMobileOpen] = useState<number | null>(null);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getServerReducedMotionSnapshot,
  );

  const pipeline = getPipelineDefinition(state.pipelineId);
  const inspectorIndex = selectedOverride ?? Math.min(state.stepIndex, pipeline.nodes.length - 1);

  useEffect(() => {
    if (reducedMotion || state.status !== "running") return;
    const timer = setTimeout(() => {
      setSelectedOverride(null);
      setState((prev) => advanceBus(prev));
    }, 350);
    return () => clearTimeout(timer);
  }, [reducedMotion, state.status, state.stepIndex, state.pipelineId]);

  function handleSelectPipeline(id: PipelineId) {
    setState(selectBusPipeline(id));
    setSelectedOverride(null);
    setMobileOpen(null);
  }

  function handleConfirm() {
    setSelectedOverride(pipeline.nodes.length - 1);
    setState((prev) => confirmBusCommit(prev));
  }

  function handleTabKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const idx = PIPELINES.findIndex((p) => p.id === state.pipelineId);
    const nextIdx = e.key === "ArrowRight" ? (idx + 1) % PIPELINES.length : (idx - 1 + PIPELINES.length) % PIPELINES.length;
    const next = PIPELINES[nextIdx];
    if (next) {
      handleSelectPipeline(next.id);
      document.getElementById(`bus-tab-${next.id}`)?.focus();
    }
  }

  function nodeStatus(i: number): "done" | "active" | "awaiting" | "upcoming" {
    if (state.status === "committed" || state.status === "done") return "done";
    if (i < state.stepIndex) return "done";
    if (i === state.stepIndex) return state.status === "awaiting-confirmation" ? "awaiting" : "active";
    return "upcoming";
  }

  return (
    <div
      data-testid="delivery-bus"
      className="overflow-hidden rounded-[24px] border border-white/10 bg-ink text-white shadow-[0_28px_70px_-30px_rgba(21,35,33,0.45)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-7">
        <div className="flex items-center gap-3">
          <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
            <span className={`h-2.5 w-2.5 rounded-full ${state.status === "committed" ? "bg-emerald-400" : "bg-[#4D7CFF]"}`} />
          </span>
          <span className="text-sm font-medium text-[#D7E4E0]">{pipeline.contextLabel}</span>
        </div>
        <span className="text-xs text-[#8FA6A0]">本地交互演示 · 不连接线上业务库</span>
      </div>

      <div className="px-5 pt-5 sm:px-7">
        <div
          role="tablist"
          aria-label="切换演示管线"
          onKeyDown={handleTabKeyDown}
          className="flex flex-wrap gap-2"
        >
          {PIPELINES.map((item) => {
            const active = item.id === state.pipelineId;
            return (
              <button
                key={item.id}
                id={`bus-tab-${item.id}`}
                role="tab"
                type="button"
                aria-selected={active}
                tabIndex={active ? 0 : -1}
                onClick={() => handleSelectPipeline(item.id)}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-[#1F49E0] text-white shadow-[0_6px_20px_-6px_rgba(31,73,224,0.8)]"
                    : "border border-white/12 bg-white/[0.04] text-[#BCCBC7] hover:bg-white/10 hover:text-white"
                }`}
              >
                {item.tabLabel}
              </button>
            );
          })}
        </div>

        <div className="mt-5 rounded-xl border border-white/8 bg-black/15 px-4 py-3 text-sm text-[#D7E4E0]">
          <span className="mr-3 text-xs text-[#8FA6A0]">演示输入</span>
          <span className="font-medium">{pipeline.inputPreview}</span>
        </div>

        {/* Desktop topology: 6 or 5 node cards on one rail */}
        <div
          role="tabpanel"
          aria-labelledby={`bus-tab-${state.pipelineId}`}
          className="relative mt-7 hidden pb-2 lg:block"
        >
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute left-[6%] right-[6%] top-[46px] z-0 h-[2px] ${
              state.status === "running" && !reducedMotion
                ? "bus-rail-active"
                : state.status === "committed"
                  ? "bg-emerald-400/50"
                  : "bg-white/12"
            }`}
          />
          <div
            className={`relative z-10 grid gap-3 ${
              pipeline.nodes.length === 6 ? "grid-cols-6" : "grid-cols-5"
            }`}
          >
            {pipeline.nodes.map((node, i) => {
              const st = nodeStatus(i);
              const isInspected = inspectorIndex === i;
              const borderCls =
                st === "awaiting"
                  ? "border-amber-300/75 bg-[#2A2A1E]"
                  : st === "active"
                    ? "border-[#4D7CFF] bg-[#1B302D]"
                    : st === "done"
                      ? "border-emerald-400/30 bg-[#18322A]"
                      : "border-white/12 bg-[#192B28]";

              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setSelectedOverride(i)}
                  aria-pressed={isInspected}
                  className={`flex min-h-[164px] flex-col rounded-xl border p-4 text-left transition-all duration-200 ${borderCls} ${
                    isInspected ? "ring-2 ring-[#4D7CFF]/60 ring-offset-2 ring-offset-ink" : "hover:border-white/30"
                  }`}
                >
                  <div className="flex w-full items-center justify-between">
                    <span
                      className={`flex h-7 w-7 items-center justify-center rounded-full font-mono text-xs font-semibold ${
                        st === "done"
                          ? "bg-emerald-400/20 text-emerald-300"
                          : st === "awaiting"
                            ? "bg-amber-300 text-[#152321]"
                            : st === "active"
                              ? "bg-[#1F49E0] text-white"
                              : "bg-white/8 text-[#8FA6A0]"
                      }`}
                    >
                      {st === "done" ? <CheckIcon className="h-4 w-4" /> : i + 1}
                    </span>
                    <span
                      className={`text-[11px] font-medium ${
                        st === "awaiting"
                          ? "text-amber-200"
                          : st === "active"
                            ? "text-[#8DA6FF]"
                            : st === "done"
                              ? "text-emerald-300/90"
                              : "text-[#7E9690]"
                      }`}
                    >
                      {st === "awaiting" ? "待人审" : st === "active" ? "进行中" : st === "done" ? "已完成" : "待执行"}
                    </span>
                  </div>
                  <div className="mt-4 text-[15px] font-semibold leading-snug text-white">{node.title}</div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#A8BCB7]">{node.subtitle}</p>
                </button>
              );
            })}
          </div>

          <div className="mt-6">
            <NodeInspector
              pipeline={pipeline}
              node={pipeline.nodes[inspectorIndex]!}
              nodeIndex={inspectorIndex}
              state={state}
            />
          </div>
        </div>

        {/* Mobile & tablet vertical step accordion */}
        <div
          role="tabpanel"
          aria-label="移动端步骤流"
          className="mt-6 lg:hidden"
        >
          <ol className="relative space-y-3">
            {pipeline.nodes.map((node, i) => {
              const st = nodeStatus(i);
              const isOpen = (mobileOpen ?? state.stepIndex) === i;
              const dotCls =
                st === "done"
                  ? "bg-emerald-500/25 text-emerald-300 border-emerald-400/40"
                  : st === "awaiting"
                    ? "bg-amber-300 text-ink border-amber-300"
                    : st === "active"
                      ? "bg-[#1F49E0] text-white border-[#1F49E0]"
                      : "bg-white/5 text-[#8FA6A0] border-white/15";
              return (
                <li key={node.id} className="rounded-xl border border-white/10 bg-white/[0.03]">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setMobileOpen(isOpen ? -1 : i)}
                    className="flex w-full items-center gap-3 px-4 py-3.5 text-left"
                  >
                    <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-xs font-semibold ${dotCls}`}>
                      {st === "done" ? <CheckIcon className="h-4 w-4" /> : i + 1}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold text-white">{node.title}</span>
                      <span className="mt-0.5 block truncate text-xs text-[#9EB3AD]">{node.subtitle}</span>
                    </span>
                    <ChevronDownIcon className={`h-4 w-4 shrink-0 text-[#8FA6A0] transition-transform ${isOpen ? "rotate-180" : ""}`} />
                  </button>
                  {isOpen && (
                    <div className="border-t border-white/8 px-4 pb-4 pt-3">
                      <p className="text-sm leading-relaxed text-[#BCCBC7]">{node.summary}</p>
                      <pre className="mt-3 max-h-44 overflow-auto rounded-lg bg-[#0D1715] p-3 font-mono text-[11.5px] leading-relaxed text-[#CFE3DE]">
                        <code>{node.payload}</code>
                      </pre>
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </div>

      <div className="px-5 pb-6 pt-5 sm:px-7">
        {state.status === "awaiting-confirmation" && (
          <div
            data-testid="bus-approval-bar"
            className="flex flex-col justify-between gap-4 rounded-xl border border-amber-300/30 bg-amber-300/[0.08] p-4 sm:flex-row sm:items-center sm:px-5"
          >
            <p className="text-sm leading-relaxed text-[#F6E7B2]">{pipeline.approvalPrompt}</p>
            <button
              type="button"
              data-testid="bus-confirm"
              onClick={handleConfirm}
              className="shrink-0 rounded-lg bg-[#1F49E0] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_24px_-8px_rgba(31,73,224,0.9)] transition-colors hover:bg-[#2E5CFF]"
            >
              {pipeline.confirmLabel}
            </button>
          </div>
        )}

        {state.status === "committed" && (
          <div
            data-testid="bus-committed"
            className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-emerald-400/30 bg-emerald-400/10 px-5 py-4"
          >
            <div className="flex items-center gap-3 text-sm font-medium text-emerald-200">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-400 text-ink">
                <CheckIcon className="h-4 w-4" />
              </span>
              {pipeline.committedLabel}
            </div>
            <button
              type="button"
              onClick={() => handleSelectPipeline(state.pipelineId)}
              className="rounded-lg border border-white/20 px-3.5 py-1.5 text-xs font-medium text-white hover:bg-white/10"
            >
              再演示一次
            </button>
          </div>
        )}

        {state.status === "running" && (
          <div className="flex flex-wrap items-center justify-between gap-3 px-1 text-xs text-[#8FA6A0]">
            <span>
              {reducedMotion
                ? "已按系统设置停用自动动画，可手动推进或点击节点查看"
                : `正在推进第 ${state.stepIndex + 1} / ${pipeline.nodes.length} 步 · 点击任意节点可查看该环节输入输出`}
            </span>
            <div className="flex items-center gap-2">
              {reducedMotion && (
                <button
                  type="button"
                  data-testid="bus-step"
                  onClick={() => {
                    setSelectedOverride(null);
                    setState((prev) => advanceBus(prev));
                  }}
                  className="rounded-md border border-white/20 px-3 py-1.5 text-white hover:bg-white/10"
                >
                  下一步
                </button>
              )}
              <button
                type="button"
                onClick={() => handleSelectPipeline(state.pipelineId)}
                className="rounded-md border border-white/12 px-3 py-1.5 text-[#BCCBC7] hover:bg-white/10"
              >
                重播
              </button>
            </div>
          </div>
        )}

        {state.status === "done" && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-5 py-3.5 text-sm text-[#D7E4E0]">
            <span>本轮链路演示已完成，可切换上方其他业务管线继续体验。</span>
            <button
              type="button"
              onClick={() => handleSelectPipeline(state.pipelineId)}
              className="rounded-lg bg-white px-3.5 py-1.5 text-xs font-semibold text-ink hover:bg-[#E6ECFC]"
            >
              重新演示
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
