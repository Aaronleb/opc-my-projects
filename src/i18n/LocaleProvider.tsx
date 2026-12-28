"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { UiDictionary } from "./types";
import type { Locale } from "./locale";
import { zh } from "./zh";

interface LocaleContextValue {
  locale: Locale;
  dict: UiDictionary;
}

const LocaleContext = createContext<LocaleContextValue>({ locale: "zh", dict: zh });

export function LocaleProvider({
  locale,
  dict,
  children,
}: {
  locale: Locale;
  dict: UiDictionary;
  children: ReactNode;
}) {
  return <LocaleContext.Provider value={{ locale, dict }}>{children}</LocaleContext.Provider>;
}

export function useLocale(): Locale {
  return useContext(LocaleContext).locale;
}

export function useDictionary(): UiDictionary {
  return useContext(LocaleContext).dict;
}
