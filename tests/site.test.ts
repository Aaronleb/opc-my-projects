import { describe, expect, it } from "vitest";
import { getActiveContactChannels, hasQrCode, resolveContactChannels } from "@/data/site";
import { getProjectBySlug, projects, secondaryPractices } from "@/data/projects";

describe("contact configuration", () => {
  it("publishes the configured email and phone channels without fake wechat or qr", () => {
    expect(getActiveContactChannels()).toEqual([
      {
        type: "email",
        label: "商务邮箱",
        value: "baoer.lee@foxmail.com",
        href: "mailto:baoer.lee@foxmail.com",
      },
      {
        type: "phone",
        label: "联系电话",
        value: "185 1425 4573",
        href: "tel:18514254573",
      },
    ]);
    expect(hasQrCode()).toBe(false);
  });

  it("does not create contact links for blank or whitespace values", () => {
    expect(resolveContactChannels({ wechat: "", email: "   ", phone: "  ", qrImage: "" })).toEqual([]);
  });

  it("resolves wechat, mailto, and tel channels only from non-empty values", () => {
    const channels = resolveContactChannels({
      wechat: "real-wechat-id",
      email: "dev@example.com",
      phone: "+86 138-0013-8000",
      qrImage: "/contact/qr.webp",
    });
    expect(channels).toHaveLength(3);
    expect(channels[0]).toMatchObject({ type: "wechat", value: "real-wechat-id" });
    expect(channels[1]).toMatchObject({ type: "email", href: "mailto:dev@example.com" });
    expect(channels[2]).toMatchObject({
      type: "phone",
      value: "+86 138-0013-8000",
      href: "tel:+8613800138000",
    });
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
