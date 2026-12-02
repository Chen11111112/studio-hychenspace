export const locales = ["zh", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "zh";
export const localeCookie = "NEXT_LOCALE";

export const hasLocale = (value: string | null | undefined): value is Locale =>
  !!value && (locales as readonly string[]).includes(value);

/** <html lang> 與 Open Graph 使用的完整語系代碼 */
export const htmlLang: Record<Locale, string> = {
  zh: "zh-Hant-TW",
  en: "en",
};

/** 切換器上顯示的名稱（以該語言本身書寫） */
export const localeLabel: Record<Locale, string> = {
  zh: "中文",
  en: "EN",
};
