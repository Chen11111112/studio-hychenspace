import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, hasLocale, localeCookie, locales, type Locale } from "@/lib/i18n/config";

/** 依 Accept-Language 的權重挑選語系（zh-* → zh，en-* → en） */
function fromAcceptLanguage(header: string | null): Locale {
  if (!header) return defaultLocale;
  const ranked = header
    .split(",")
    .map((part) => {
      const [tag, q] = part.trim().split(";q=");
      return { tag: tag.toLowerCase(), q: q ? Number(q) : 1 };
    })
    .sort((a, b) => b.q - a.q);
  for (const { tag } of ranked) {
    const base = tag.split("-")[0];
    if (hasLocale(base)) return base;
  }
  return defaultLocale;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasPrefix = locales.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`));
  if (hasPrefix) return;

  // 使用者手動切換過語言 → 以 cookie 為準；否則看瀏覽器偏好
  const saved = request.cookies.get(localeCookie)?.value;
  const locale = hasLocale(saved) ? saved : fromAcceptLanguage(request.headers.get("accept-language"));

  request.nextUrl.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  // 排除 Next 內部路徑與任何帶副檔名的靜態檔（favicon、icon.svg…）
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
