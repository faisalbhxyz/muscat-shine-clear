import { type Locale, defaultLocale, isLocale } from "@/lib/i18n/config";

/** Build a locale-prefixed path. `path` should start with `/` or be empty. */
export function localePath(locale: Locale, path = "/"): string {
  const normalized = !path || path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  return `/${locale}${normalized}`;
}

/** Strip the leading locale segment from a pathname. */
export function stripLocale(pathname: string): string {
  const segments = pathname.split("/");
  const maybeLocale = segments[1];
  if (maybeLocale && isLocale(maybeLocale)) {
    const rest = `/${segments.slice(2).join("/")}`;
    return rest === "/" ? "/" : rest.replace(/\/$/, "") || "/";
  }
  return pathname || "/";
}

/** Read locale from a pathname, falling back to default. */
export function localeFromPathname(pathname: string): Locale {
  const maybeLocale = pathname.split("/")[1];
  return maybeLocale && isLocale(maybeLocale) ? maybeLocale : defaultLocale;
}

/** Swap the locale in the current pathname. */
export function switchLocalePath(pathname: string, nextLocale: Locale): string {
  return localePath(nextLocale, stripLocale(pathname));
}
