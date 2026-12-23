import { afterEach, describe, expect, it } from "vitest";
import { getSiteUrl, withBasePath } from "../src/lib/base-path";

describe("withBasePath", () => {
  const original = process.env.NEXT_PUBLIC_BASE_PATH;

  afterEach(() => {
    if (original === undefined) {
      delete process.env.NEXT_PUBLIC_BASE_PATH;
    } else {
      process.env.NEXT_PUBLIC_BASE_PATH = original;
    }
  });

  it("leaves paths unchanged when no base path is configured", () => {
    delete process.env.NEXT_PUBLIC_BASE_PATH;
    expect(withBasePath("/projects/atelier-mall/")).toBe("/projects/atelier-mall/");
    expect(withBasePath("/#cases")).toBe("/#cases");
  });

  it("prefixes app-relative paths for GitHub Pages", () => {
    process.env.NEXT_PUBLIC_BASE_PATH = "/opc-my-projects";
    expect(withBasePath("/")).toBe("/opc-my-projects/");
    expect(withBasePath("/#cases")).toBe("/opc-my-projects/#cases");
    expect(withBasePath("/projects/mr-harness/images/workbench-real.webp")).toBe(
      "/opc-my-projects/projects/mr-harness/images/workbench-real.webp",
    );
  });

  it("does not rewrite external, hash, or already-prefixed URLs", () => {
    process.env.NEXT_PUBLIC_BASE_PATH = "/opc-my-projects";
    expect(withBasePath("https://github.com/Aaronleb")).toBe("https://github.com/Aaronleb");
    expect(withBasePath("#contact")).toBe("#contact");
    expect(withBasePath("/opc-my-projects/projects/ad-platform/")).toBe(
      "/opc-my-projects/projects/ad-platform/",
    );
  });
});

describe("getSiteUrl", () => {
  const originalSiteUrl = process.env.SITE_URL;

  afterEach(() => {
    if (originalSiteUrl === undefined) {
      delete process.env.SITE_URL;
    } else {
      process.env.SITE_URL = originalSiteUrl;
    }
  });

  it("prefers an explicit SITE_URL", () => {
    process.env.SITE_URL = "https://example.com/portfolio/";
    expect(getSiteUrl()).toBe("https://example.com/portfolio");
  });
});
