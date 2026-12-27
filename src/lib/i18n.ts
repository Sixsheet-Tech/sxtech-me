import { useRouterState } from "@tanstack/react-router";
import { en } from "@/lib/content/en";
import { th } from "@/lib/content/th";

/* English is the default locale at "/", Thai lives under "/th". */
export type Lang = "th" | "en";
export const DICTS = { th, en };

export const SITE = "https://sxtech.me";

export function langFromPath(pathname: string): Lang {
  return pathname === "/th" || pathname.startsWith("/th/") ? "th" : "en";
}

/** "/services" → "/th/services" for Thai; unchanged for English. */
export function localePath(lang: Lang, path: string) {
  if (lang === "en") return path;
  return path === "/" ? "/th" : `/th${path}`;
}

/** "/th/services" → "/services" (the locale-neutral path). */
export function stripLocale(pathname: string) {
  if (pathname === "/th" || pathname === "/th/") return "/";
  if (pathname.startsWith("/th/")) return pathname.slice(3);
  return pathname || "/";
}

export function useLang(): Lang {
  return langFromPath(useRouterState({ select: (s) => s.location.pathname }));
}

export function useT() {
  return DICTS[useLang()];
}

/** Returns a function that localizes an internal path for the current language. */
export function useLocalePath() {
  const lang = useLang();
  return (path: string) => localePath(lang, path);
}

export const PAGE_PATHS = {
  home: "/",
  services: "/services",
  aiTransformation: "/services/ai-transformation",
  fde: "/services/forward-deployed-ai",
  contentStudio: "/services/ai-content-studio",
  industries: "/industries",
  platforms: "/ventures",
  about: "/about",
  contact: "/contact",
  privacy: "/privacy",
  blog: "/blog",
} as const;
