"use client";

import {
  createContext,
  useContext,
  type ReactNode,
} from "react";
import type { Dictionary } from "@/dictionaries/types";
import type { Locale } from "@/lib/i18n/config";
import { localePath } from "@/lib/i18n/path";

type LocaleContextValue = {
  locale: Locale;
  dict: Dictionary;
  path: (href?: string) => string;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({
  locale,
  dict,
  children,
}: {
  locale: Locale;
  dict: Dictionary;
  children: ReactNode;
}) {
  const value: LocaleContextValue = {
    locale,
    dict,
    path: (href = "/") => localePath(locale, href),
  };

  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  );
}

export function useLocaleContext() {
  const ctx = useContext(LocaleContext);
  if (!ctx) {
    throw new Error("useLocaleContext must be used within LocaleProvider");
  }
  return ctx;
}
