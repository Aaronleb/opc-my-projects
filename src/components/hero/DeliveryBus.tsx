"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { ChevronDownIcon } from "@/components/ui/Icons";
import {
  advanceBus,
  confirmBusCommit,
  initialBusState,
  selectBusPipeline,
  type BusState,
  type PipelineDefinition,
  type PipelineId,
} from "./pipeline-state";
import { NodeInspector } from "./NodeInspector";
import { useDictionary } from "@/i18n/LocaleProvider";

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

export function DeliveryBus({ pipelines }: { pipelines: PipelineDefinition[] }) {
  const dict = useDictionary();
  const [state, setState] = useState<BusState>(() => initialBusState("schedule-agent"));
  const [selectedOverride, setSelectedOverride] = useState<number | null>(null);
  const [mobileOpen, setMobileOpen] = useState<number | null>(null);
  const [typedLen, setTypedLen] = useState<number>(0);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getServerReducedMotionSnapshot,
  );

  const pipeline = pipelines.find((item) => item.id === state.pipelineId) ?? pipelines[0]!;
  const inspectorIndex = selectedOverride ?? Math.min(state.stepIndex, pipeline.nodes.length - 1);
  const isTyping = !reducedMotion && typedLen < pipeline.inputPreview.length;
  const shownInput = reducedMotion ? pipeline.inputPreview : pipeline.inputPreview.slice(0, typedLen);

  useEffect(() => {
    if (reducedMotion || state.status !== "running") return;
    const timer = setTimeout(() => {
      setSelectedOverride(null);
      setState((prev) => advanceBus(prev));
    }, 350);
    return () => clearTimeout(timer);
  }, [reducedMotion, state.status, state.stepIndex, state.pipelineId]);

  useEffect(() => {
    if (reducedMotion) return;
    let count = 0;
    let tickTimer: ReturnType<typeof setTimeout> | undefined;
    const fullText = pipeline.inputPreview;
    const tick = () => {
      tickTimer = setTimeout(() => {
        count = Math.min(fullText.length, count + 2);
        setTypedLen(count);
        if (count < fullText.length) tick();
      }, 26);
    };
    const startTimer = setTimeout(tick, 280);
    return () => {
      clearTimeout(startTimer);
      if (tickTimer) clearTimeout(tickTimer);
    };
  }, [state.pipelineId, pipeline.inputPreview, reducedMotion]);

  function handleSelectPipeline(id: PipelineId) {
    setState(selectBusPipeline(id));
    setSelectedOverride(null);
    setMobileOpen(null);
    if (!reducedMotion) setTypedLen(0);
  }

  function handleConfirm() {
    setSelectedOverride(pipeline.nodes.length - 1);
    setState((prev) => confirmBusCommit(prev));
  }

  function handleTabKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const idx = pipelines.findIndex((p) => p.id === state.pipelineId);
    const nextIdx = e.key === "ArrowRight" ? (idx + 1) % pipelines.length : (idx - 1 + pipelines.length) % pipelines.length;
    const next = pipelines[nextIdx];
    if (next) {
      handleSelectPipeline(next.id);
      document.getElementById(`bus-tab-${next.id}`)?.focus();
    }
  }

  function handleTiltMove(e: React.PointerEvent<HTMLButtonElement>) {
    if (reducedMotion || e.pointerType !== "mouse") return;
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(680px) rotateX(${(-py * 5).toFixed(2)}deg) rotateY(${(px * 6).toFixed(2)}deg) translateY(-3px)`;
  }

  function handleTiltLeave(e: React.PointerEvent<HTMLButtonElement>) {
    e.currentTarget.style.transform = "";
  }

  function nodeStatus(i: number): "done" | "active" | "awaiting" | "upcoming" {
    if (state.status === "committed" || state.status === "done") return "done";
    if (i < state.stepIndex) return "done";
    if (i === state.stepIndex) return state.status === "awaiting-confirmation" ? "awaiting" : "active";
    return "upcoming";
  }

  const progressRatio =
    state.status === "committed"
      ? 1
      : pipeline.nodes.length > 1
        ? state.stepIndex / (pipeline.nodes.length - 1)
        : 0;

  return (
    <div
      data-testid="delivery-bus"
      data-stage-spot
      className="bus-stage overflow-hidden rounded-[24px] border border-white/10 bg-dark text-on-dark shadow-[0_28px_70px_-30px_rgba(8,34,38,0.55)]"
    >
      <div className="stage-top-sheen flex flex-col gap-2 border-b border-white/10 px-5 py-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-4 sm:px-7">
        <div className="flex min-w-0 items-start gap-3 sm:items-center">
          <span className="node-ping-wrap mt-1.5 flex h-2.5 w-2.5 shrink-0 sm:mt-0" aria-hidden="true">
            {state.status === "running" && !reducedMotion && (
              <span className="node-ping-ring" />
            )}
            <span className={`h-2.5 w-2.5 rounded-full ${state.status === "committed" ? "bg-ok-on-dark" : "bg-accent-on-dark"}`} />
          </span>
          <span className="min-w-0 text-[13px] font-medium leading-snug text-on-dark sm:text-sm">{pipeline.contextLabel}</span>
        </div>
        <span className="pl-5 text-xs text-on-dark-muted sm:pl-0">{dict.bus.localDemo}</span>
      </div>

      <div className="px-5 pt-5 sm:px-7">
        <div
          role="tablist"
          aria-label={dict.bus.tablistAria}
          onKeyDown={handleTabKeyDown}
          className="flex flex-wrap gap-2"
        >
          {pipelines.map((item) => {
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
                    ? "bg-accent text-white shadow-[0_6px_20px_-6px_rgba(7,118,122,0.8)]"
                    : "border border-white/12 bg-white/[0.04] text-on-dark-muted hover:bg-white/10 hover:text-on-dark"
                }`}
              >
                {item.tabLabel}
              </button>
            );
          })}
        </div>

        <div className="mt-5 flex min-h-[46px] items-center rounded-xl border border-white/8 bg-black/20 px-4 py-3 text-sm text-on-dark">
          <span className="sr-only">{pipeline.inputPreview}</span>
          <span className="mr-3 shrink-0 text-xs text-on-dark-muted" aria-hidden="true">{dict.bus.demoInput}</span>
          <span className="font-medium" aria-hidden="true">
            {shownInput}
            {isTyping && <span className="typewriter-caret" />}
          </span>
        </div>

        {/* Desktop topology */}
        <div
          role="tabpanel"
          aria-labelledby={`bus-tab-${state.pipelineId}`}
          className="relative mt-7 hidden pb-2 lg:block"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[8%] right-[8%] top-[30px] z-0 h-[2px]"
          >
            <div className="relative h-full w-full overflow-hidden rounded-full bg-white/12">
              <div
                className={`bus-rail-progress h-full w-full ${state.status === "committed" ? "bg-ok-on-dark/80" : "bg-accent-on-dark"}`}
                style={{ transform: `scaleX(${progressRatio})` }}
              />
            </div>
            {state.status === "running" && !reducedMotion && (
              <>
                <span className="rail-comet" />
                <span className="rail-comet rail-comet-2" />
              </>
            )}
          </div>

          <div
            className={`relative z-10 grid gap-3 ${
              pipeline.nodes.length === 6 ? "grid-cols-6" : "grid-cols-5"
            }`}
          >
            {pipeline.nodes.map((node, i) => {
              const st = nodeStatus(i);
              const isInspected = inspectorIndex === i;
              const isLastCommitted = st === "done" && state.status === "committed" && i === pipeline.nodes.length - 1;
              const borderCls =
                st === "awaiting"
                  ? "border-accent-2-on-dark/70 bg-accent-2-on-dark/10"
                  : st === "active"
                    ? "border-accent-on-dark bg-dark-2 shadow-[0_10px_30px_-12px_rgba(113,221,215,0.38)]"
                    : st === "done"
                      ? "border-ok-on-dark/35 bg-ok-on-dark/10"
                      : "border-white/12 bg-dark-2";

              return (
                <button
                  key={node.id}
                  type="button"
                  data-spotlight
                  onClick={() => setSelectedOverride(i)}
                  onPointerMove={handleTiltMove}
                  onPointerLeave={handleTiltLeave}
                  aria-pressed={isInspected}
                  className={`bus-node-card ${st === "done" ? "bus-node-committed" : ""} flex min-h-[164px] flex-col rounded-xl border p-4 text-left ${borderCls} ${
                    isInspected ? "ring-2 ring-accent-on-dark/70 ring-offset-2 ring-offset-dark" : "hover:border-white/35"
                  }`}
                >
                  <div className="flex w-full items-center justify-between">
                    <span className="node-ping-wrap flex h-7 w-7 shrink-0 items-center justify-center">
                      {(st === "active" || st === "awaiting") && !reducedMotion && (
                        <span className={`node-ping-ring ${st === "awaiting" ? "node-ping-amber" : ""}`} />
                      )}
                      <span
                        className={`flex h-7 w-7 items-center justify-center rounded-full font-mono text-xs font-semibold ${
                          st === "done"
                            ? "bg-ok-on-dark/20 text-ok-on-dark"
                            : st === "awaiting"
                              ? "bg-accent-2-on-dark text-ink"
                              : st === "active"
                                ? "bg-accent text-white"
                                : "bg-white/8 text-on-dark-muted"
                        }`}
                      >
                        {st === "done" ? (
                          <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="m4.5 10.5 3.5 3.5 7.5-8" className={isLastCommitted ? "check-draw" : ""} />
                          </svg>
                        ) : (
                          i + 1
                        )}
                      </span>
                    </span>
                    <span
                      className={`text-[11px] font-medium ${
                        st === "awaiting"
                          ? "text-accent-2-on-dark"
                          : st === "active"
                            ? "text-accent-on-dark"
                            : st === "done"
                              ? "text-ok-on-dark/90"
                              : "text-on-dark-muted/80"
                      }`}
                    >
                      {st === "awaiting"
                        ? dict.bus.statusAwaiting
                        : st === "active"
                          ? dict.bus.statusActive
                          : st === "done"
                            ? dict.bus.statusDone
                            : dict.bus.statusUpcoming}
                    </span>
                  </div>
                  <div className="mt-4 text-[15px] font-semibold leading-snug text-on-dark">{node.title}</div>
                  <p className="mt-1.5 text-xs leading-relaxed text-on-dark-muted">{node.subtitle}</p>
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
        <div role="tabpanel" aria-label={dict.bus.mobileStepsAria} className="mt-6 lg:hidden">
          <ol className="relative space-y-3">
            {pipeline.nodes.map((node, i) => {
              const st = nodeStatus(i);
              const isOpen = (mobileOpen ?? state.stepIndex) === i;
              const dotCls =
                st === "done"
                  ? "bg-ok-on-dark/20 text-ok-on-dark border-ok-on-dark/40"
                  : st === "awaiting"
                    ? "bg-accent-2-on-dark text-ink border-accent-2-on-dark"
                    : st === "active"
                      ? "bg-accent text-white border-accent"
                      : "bg-white/5 text-on-dark-muted border-white/15";
              return (
                <li key={node.id} className={`rounded-xl border border-white/10 bg-white/[0.03] transition-colors duration-300 ${st === "active" || st === "awaiting" ? "border-accent-on-dark/45" : ""}`}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setMobileOpen(isOpen ? -1 : i)}
                    className="flex w-full items-center gap-3 px-4 py-3.5 text-left"
                  >
                    <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-xs font-semibold transition-transform duration-300 ${dotCls}`}>
                      {st === "done" ? "✓" : i + 1}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold text-on-dark">{node.title}</span>
                      <span className="mt-0.5 block truncate text-xs text-on-dark-muted">{node.subtitle}</span>
                    </span>
                    <ChevronDownIcon className={`h-4 w-4 shrink-0 text-on-dark-muted transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
                  </button>
                  {isOpen && (
                    <div className="reveal-panel border-t border-white/8 px-4 pb-4 pt-3">
                      <p className="text-sm leading-relaxed text-on-dark-muted">{node.summary}</p>
                      <pre className="mt-3 max-h-44 overflow-auto rounded-lg bg-dark p-3 font-mono text-[11.5px] leading-relaxed text-on-dark">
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
        <div key={`${state.pipelineId}-${state.status}`} className="reveal-panel">
          {state.status === "awaiting-confirmation" && (
            <div
              data-testid="bus-approval-bar"
              className="flex flex-col justify-between gap-4 rounded-xl border border-accent-2-on-dark/35 bg-accent-2-on-dark/[0.08] p-4 sm:flex-row sm:items-center sm:px-5"
            >
              <p className="text-sm leading-relaxed text-accent-2-on-dark">{pipeline.approvalPrompt}</p>
              <button
                type="button"
                data-testid="bus-confirm"
                onClick={handleConfirm}
                className="shrink-0 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_24px_-8px_rgba(7,118,122,0.9)] transition-all duration-200 hover:scale-[1.03] hover:bg-accent-strong active:scale-[0.98]"
              >
                {pipeline.confirmLabel}
              </button>
            </div>
          )}

          {state.status === "committed" && (
            <div
              data-testid="bus-committed"
              className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-ok-on-dark/35 bg-ok-on-dark/10 px-5 py-4"
            >
              <div className="flex items-center gap-3 text-sm font-medium text-ok-on-dark">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ok-on-dark text-ink shadow-[0_0_18px_rgba(114,224,178,0.55)]">
                  <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m4.5 10.5 3.5 3.5 7.5-8" className="check-draw" />
                  </svg>
                </span>
                {pipeline.committedLabel}
              </div>
              <button
                type="button"
                onClick={() => handleSelectPipeline(state.pipelineId)}
                className="rounded-lg border border-white/20 px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white/10"
              >
                {dict.bus.replayOnce}
              </button>
            </div>
          )}

          {state.status === "running" && (
            <div className="flex flex-wrap items-center justify-between gap-3 px-1 text-xs text-on-dark-muted">
              <span>
                {reducedMotion
                  ? dict.bus.reducedMotionHint
                  : `${dict.bus.runningHintPrefix}${state.stepIndex + 1}${dict.bus.runningHintMiddle}${pipeline.nodes.length}${dict.bus.runningHintSuffix}`}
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
                    {dict.bus.nextStep}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => handleSelectPipeline(state.pipelineId)}
                  className="rounded-md border border-white/12 px-3 py-1.5 text-on-dark-muted hover:bg-white/10"
                >
                  {dict.bus.replay}
                </button>
              </div>
            </div>
          )}

          {state.status === "done" && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-5 py-3.5 text-sm text-on-dark">
              <span>{dict.bus.doneHint}</span>
              <button
                type="button"
                onClick={() => handleSelectPipeline(state.pipelineId)}
                className="rounded-lg bg-white px-3.5 py-1.5 text-xs font-semibold text-ink hover:bg-accent-soft"
              >
                {dict.bus.replayAgain}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
