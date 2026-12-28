export type PipelineId = "schedule-agent" | "ad-report" | "mall-crm";
export type BusStatus = "idle" | "running" | "awaiting-confirmation" | "committed" | "done";

export interface PipelineNode {
  id: string;
  title: string;
  subtitle: string;
  toolName?: string;
  summary: string;
  payloadLabel: string;
  payload: string;
  badge?: string;
}

export interface PipelineDefinition {
  id: PipelineId;
  tabLabel: string;
  contextLabel: string;
  inputPreview: string;
  nodes: PipelineNode[];
  approvalPrompt?: string;
  confirmLabel?: string;
  committedLabel?: string;
  committedPayload?: string;
}

export interface BusState {
  pipelineId: PipelineId;
  stepIndex: number;
  status: BusStatus;
  committedCount: number;
}

const PIPELINE_META: Record<PipelineId, { nodeCount: number; needsApproval: boolean }> = {
  "schedule-agent": { nodeCount: 6, needsApproval: true },
  "ad-report": { nodeCount: 5, needsApproval: false },
  "mall-crm": { nodeCount: 5, needsApproval: false },
};

export function initialBusState(pipelineId: PipelineId): BusState {
  return { pipelineId, stepIndex: 0, status: "running", committedCount: 0 };
}

export function advanceBus(state: BusState): BusState {
  if (state.status !== "running") {
    return state;
  }
  const meta = PIPELINE_META[state.pipelineId];
  const lastIndex = meta.nodeCount - 1;
  const nextIndex = Math.min(state.stepIndex + 1, lastIndex);

  if (nextIndex === lastIndex) {
    if (meta.needsApproval) {
      return { ...state, stepIndex: nextIndex, status: "awaiting-confirmation" };
    }
    return { ...state, stepIndex: nextIndex, status: "done" };
  }

  return { ...state, stepIndex: nextIndex, status: "running" };
}

export function confirmBusCommit(state: BusState): BusState {
  if (state.status !== "awaiting-confirmation") {
    return state;
  }
  return { ...state, status: "committed", committedCount: state.committedCount + 1 };
}

export function selectBusPipeline(pipelineId: PipelineId): BusState {
  return initialBusState(pipelineId);
}
