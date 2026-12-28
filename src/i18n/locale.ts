export const LOCALES = ["zh", "en"] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "zh";

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

export function htmlLang(locale: Locale): string {
  return locale === "en" ? "en" : "zh-CN";
}

export function ogLocale(locale: Locale): string {
  return locale === "en" ? "en_US" : "zh_CN";
}

/** Strip GitHub Pages basePath and trailing slash noise from a pathname. */
export function stripBasePath(pathname: string): string {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  let path = pathname || "/";
  if (basePath && (path === basePath || path.startsWith(`${basePath}/`))) {
    path = path.slice(basePath.length) || "/";
  }
  if (!path.startsWith("/")) path = `/${path}`;
  return path;
}

export function localeFromPathname(pathname: string): Locale {
  const path = stripBasePath(pathname);
  if (path === "/en" || path.startsWith("/en/")) return "en";
  return "zh";
}

function splitPathAndHash(path: string): { pathname: string; hash: string } {
  const hashIndex = path.indexOf("#");
  if (hashIndex === -1) return { pathname: path, hash: "" };
  return { pathname: path.slice(0, hashIndex) || "/", hash: path.slice(hashIndex) };
}

function ensureTrailingSlash(pathname: string): string {
  if (pathname === "/") return "/";
  return pathname.endsWith("/") ? pathname : `${pathname}/`;
}

/** Prefix an app-relative path with `/en` when locale is English. */
export function localizePath(locale: Locale, path: string): string {
  if (!path) return path;
  if (/^(https?:|mailto:|tel:|data:|blob:)/i.test(path)) return path;
  if (path.startsWith("#")) return path;

  const { pathname, hash } = splitPathAndHash(path);
  const normalized = pathname.startsWith("/") ? pathname : `/${pathname}`;
  const withoutLocale =
    normalized === "/en" || normalized.startsWith("/en/")
      ? normalized.replace(/^\/en(?=\/|$)/, "") || "/"
      : normalized;

  if (locale === "zh") {
    const zhPath = withoutLocale === "/" ? "/" : ensureTrailingSlash(withoutLocale);
    return `${zhPath}${hash}`;
  }

  if (withoutLocale === "/") return `/en/${hash}`;
  return `/en${ensureTrailingSlash(withoutLocale)}${hash}`;
}

export function switchLocalePath(pathname: string, target: Locale, hash = ""): string {
  const stripped = stripBasePath(pathname);
  const current = localeFromPathname(stripped);
  const withoutLocale =
    current === "en" ? stripped.replace(/^\/en(?=\/|$)/, "") || "/" : stripped;
  const localized = localizePath(target, withoutLocale === "" ? "/" : withoutLocale);
  return `${localized}${hash}`;
}

export function homePath(locale: Locale): string {
  return localizePath(locale, "/");
}

export function projectPath(locale: Locale, slug: string): string {
  return localizePath(locale, `/projects/${slug}/`);
}
