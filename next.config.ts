import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

const PAGES_BASE_PATH = "/opc-my-projects";

export default function nextConfig(phase: string): NextConfig {
  const isDevServer = phase === PHASE_DEVELOPMENT_SERVER;
  const basePath = isDevServer ? "" : PAGES_BASE_PATH;

  return {
    output: "export",
    images: { unoptimized: true },
    trailingSlash: true,
    ...(basePath
      ? {
          basePath,
          assetPrefix: basePath,
        }
      : {}),
    env: {
      NEXT_PUBLIC_BASE_PATH: basePath,
    },
  };
}
