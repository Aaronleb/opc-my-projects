import { describe, expect, it } from "vitest";
import { evaluateSegment, matchesMultiGroup } from "@/components/case-study/segment";

describe("customer tag segment rules", () => {
  it("matches any tag inside one tag group (同组任一)", () => {
    const rule = { groupTag: "口味偏好", tags: ["干白", "起泡酒"] };
    expect(evaluateSegment(["干白", "红酒"], rule)).toBe(true);
    expect(evaluateSegment(["红酒"], rule)).toBe(false);
  });

  it("requires every group to match when combining groups (跨组全部) and honors exclusions (排除)", () => {
    const groups = [
      { groupTag: "偏好", tags: ["干白", "起泡酒"] },
      { groupTag: "城市", tags: ["上海", "杭州"] },
    ];
    expect(matchesMultiGroup(["干白", "上海"], groups, [])).toBe(true);
    expect(matchesMultiGroup(["干白", "北京"], groups, [])).toBe(false);
    expect(matchesMultiGroup(["干白", "上海", "黑名单"], groups, ["黑名单"])).toBe(false);
    expect(evaluateSegment(["干白", "高意向勿扰"], { groupTag: "偏好", tags: ["干白"], excludedTags: ["高意向勿扰"] })).toBe(false);
  });
});
