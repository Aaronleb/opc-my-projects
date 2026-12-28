import { en } from "./en";
import type { Locale } from "./locale";
import type { UiDictionary } from "./types";
import { zh } from "./zh";

const dictionaries: Record<Locale, UiDictionary> = { zh, en };

export function getDictionary(locale: Locale): UiDictionary {
  return dictionaries[locale];
}

export type { UiDictionary };
