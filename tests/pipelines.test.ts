import { describe, expect, it } from "vitest";
import {
  PIPELINES,
  advanceBus,
  confirmBusCommit,
  initialBusState,
  selectBusPipeline,
} from "@/components/hero/pipelines";

describe("Delivery Bus state machine", () => {
  it("exposes three pipelines with schedule-agent first", () => {
    expect(PIPELINES.map((p) => p.id)).toEqual(["schedule-agent", "ad-report", "mall-crm"]);
  });

  it("pauses at awaiting-confirmation indefinitely and never commits without human approval", () => {
    let state = initialBusState("schedule-agent");
    for (let i = 0; i < 20; i += 1) {
      state = advanceBus(state);
    }
    expect(state.status).toBe("awaiting-confirmation");
    expect(state.committedCount).toBe(0);
    expect(confirmBusCommit(initialBusState("schedule-agent")).committedCount).toBe(0);
  });

  it("commits exactly once on confirmation and is idempotent on repeated clicks", () => {
    let state = initialBusState("schedule-agent");
    for (let i = 0; i < 20; i += 1) state = advanceBus(state);
    state = confirmBusCommit(state);
    expect(state.status).toBe("committed");
    expect(state.committedCount).toBe(1);
    expect(confirmBusCommit(state).committedCount).toBe(1);
    expect(advanceBus(state).status).toBe("committed");
  });

  it("completes non-approval pipelines to done and resets cleanly when switching tabs", () => {
    for (const id of ["ad-report", "mall-crm"] as const) {
      let state = initialBusState(id);
      for (let i = 0; i < 20; i += 1) state = advanceBus(state);
      expect(state.status).toBe("done");
    }

    let running = initialBusState("ad-report");
    running = advanceBus(running);
    running = advanceBus(running);
    expect(running.stepIndex).toBe(2);

    const switched = selectBusPipeline("schedule-agent");
    expect(switched).toMatchObject({ pipelineId: "schedule-agent", stepIndex: 0, committedCount: 0 });
  });
});
