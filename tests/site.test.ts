import { describe, expect, it } from "vitest";
import { getActiveContactChannels, hasQrCode, resolveContactChannels } from "@/data/site";
import { getProjectBySlug, projects, secondaryPractices } from "@/data/projects";

describe("contact configuration", () => {
  it("returns no contact channels by default and exposes no fake email or wechat", () => {
    expect(getActiveContactChannels()).toEqual([]);
    expect(hasQrCode()).toBe(false);
  });

  it("does not create mailto links for blank or whitespace email", () => {
    expect(resolveContactChannels({ wechat: "", email: "   ", qrImage: "" })).toEqual([]);
  });

  it("resolves wechat and mailto channels only from non-empty values", () => {
    const channels = resolveContactChannels({
      wechat: "real-wechat-id",
      email: "dev@example.com",
      qrImage: "/contact/qr.webp",
    });
    expect(channels).toHaveLength(2);
    expect(channels[0]).toMatchObject({ type: "wechat", value: "real-wechat-id" });
    expect(channels[1]).toMatchObject({ type: "email", href: "mailto:dev@example.com" });
  });
});

describe("projects catalog", () => {
  it("lists the four flagship projects in the approved order", () => {
    expect(projects.map((p) => p.slug)).toEqual([
      "brand-mall",
      "academic-admin",
      "academic-ai",
      "ad-platform",
    ]);
    expect(secondaryPractices).toHaveLength(3);
  });

  it("finds projects by slug and returns undefined for unknown slugs", () => {
    expect(getProjectBySlug("academic-ai")?.name).toBeTruthy();
    expect(getProjectBySlug("missing")).toBeUndefined();
  });
});
