import { en } from "./en";
import { tr } from "./tr";
import type { TranslationKeys } from "./en";
import type { Locale } from "../locales";

export const translations = { en, tr } as const;

export type Translations = TranslationKeys;

export function getTranslations(locale: Locale): Translations {
  return translations[locale] as Translations;
}
