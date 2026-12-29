import { useDictionary } from "@/i18n/LocaleProvider";
import type { BusState, PipelineDefinition, PipelineNode } from "./pipeline-state";

interface NodeInspectorProps {
  pipeline: PipelineDefinition;
  node: PipelineNode;
  nodeIndex: number;
  state: BusState;
}

export function NodeInspector({ pipeline, node, nodeIndex, state }: NodeInspectorProps) {
  const dict = useDictionary();
  const isCommittedLast = state.status === "committed" && nodeIndex === pipeline.nodes.length - 1;
  const payload = isCommittedLast && pipeline.committedPayload ? pipeline.committedPayload : node.payload;

  return (
    <div className="grid gap-6 rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6 lg:grid-cols-12 lg:items-start">
      <div key={`text-${node.id}`} className="reveal-panel lg:col-span-5">
        <div className="flex flex-wrap items-center gap-2 text-xs text-on-dark-muted">
          <span>{`${dict.bus.inspectorStepPrefix}${nodeIndex + 1}${dict.bus.inspectorStepSuffix}`}</span>
          {node.badge && (
            <span className="rounded-full bg-amber-400/15 px-2 py-0.5 font-medium text-amber-200">{node.badge}</span>
          )}
          {state.status === "awaiting-confirmation" && nodeIndex === pipeline.nodes.length - 1 && (
            <span className="rounded-full bg-amber-400/20 px-2 py-0.5 font-medium text-amber-200">{dict.bus.awaitingBadge}</span>
          )}
          {state.status === "committed" && (
            <span className="rounded-full bg-emerald-400/15 px-2 py-0.5 font-medium text-emerald-300">{dict.bus.committedBadge}</span>
          )}
        </div>
        <p className="mt-2 text-lg font-semibold text-on-dark">{node.title}</p>
        {node.toolName && (
          <div className="mt-3 inline-flex max-w-full items-center rounded-md bg-accent-on-dark/15 px-2.5 py-1 font-mono text-xs text-accent-on-dark">
            {node.toolName}
          </div>
        )}
        <p className="mt-3 text-sm leading-relaxed text-on-dark-muted">{node.summary}</p>
      </div>

      <div key={`code-${node.id}-${isCommittedLast}`} className="lb-slide lg:col-span-7">
        <div className="overflow-hidden rounded-xl border border-white/10 bg-dark">
          <div className="flex items-center justify-between border-b border-white/8 px-4 py-2.5 text-xs text-on-dark-muted">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-white/15" />
              <span className="h-2 w-2 rounded-full bg-white/15" />
              <span className={`h-2 w-2 rounded-full ${isCommittedLast ? "bg-ok-on-dark" : "bg-accent-on-dark"}`} />
            </div>
            <span className="truncate pl-3">{isCommittedLast ? dict.bus.committedPayloadLabel : node.payloadLabel}</span>
          </div>
          <pre className="max-h-56 overflow-x-auto p-4 font-mono text-[12px] leading-relaxed text-on-dark">
            <code>{payload}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}
