export const PAGES_BASE_PATH = "/opc-my-projects";
export const PAGES_SITE_URL = "https://aaronleb.github.io/opc-my-projects";

export function withBasePath(path: string): string {
  if (!path) return path;
  if (/^(https?:|mailto:|tel:|data:|blob:|#)/i.test(path)) return path;
  if (!path.startsWith("/")) return path;

  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  if (!basePath) return path;
  if (path === basePath || path.startsWith(`${basePath}/`)) return path;
  return `${basePath}${path}`;
}

export function getSiteUrl(): string {
  const fallback =
    process.env.NODE_ENV === "production" ? PAGES_SITE_URL : "http://localhost:3000";
  return (process.env.SITE_URL || fallback).replace(/\/$/, "");
}
