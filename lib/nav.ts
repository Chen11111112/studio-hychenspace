import type { Locale } from "@/lib/i18n/config";

/**
 * 導覽連結：字典裡寫 "#work"（首頁區塊）或 "/pricing"（獨立頁面）。
 * 在首頁時區塊連結維持 "#work"；在其他頁面要帶回首頁 "/zh#work"。
 */
export function resolveHref(href: string, locale: Locale, onHome: boolean) {
  if (href.startsWith("#")) return onHome ? href : `/${locale}${href}`;
  return `/${locale}${href}`;
}
