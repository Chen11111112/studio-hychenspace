import type { Locale } from "./config";
import { en } from "./dictionaries/en";
import { zh, type Dictionary } from "./dictionaries/zh";

const dictionaries: Record<Locale, Dictionary> = { zh, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export type { Dictionary };
export * from "./config";
