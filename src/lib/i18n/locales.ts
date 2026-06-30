export type Locale = "tr" | "en";

export const LOCALES: { code: Locale; label: string; flag: string }[] = [
  { code: "tr", label: "Türkçe", flag: "🇹🇷" },
  { code: "en", label: "English", flag: "🇬🇧" },
];

export const DEFAULT_LOCALE: Locale = "tr";
