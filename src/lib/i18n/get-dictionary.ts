import type { Dictionary } from "@/dictionaries/types";
import { ar } from "@/dictionaries/ar";
import { en } from "@/dictionaries/en";
import type { Locale } from "@/lib/i18n/config";

const dictionaries: Record<Locale, Dictionary> = { en, ar };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries.en;
}
