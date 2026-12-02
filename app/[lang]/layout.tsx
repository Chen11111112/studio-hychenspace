import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import { CustomCursor } from "@/components/interactions/custom-cursor";
import { Toaster } from "@/components/ui/sonner";
import { getDictionary, hasLocale, htmlLang, locales } from "@/lib/i18n";
import "../globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const { meta } = getDictionary(lang);
  return {
    title: { default: meta.title, template: `%s｜Hy.C Studio` },
    description: meta.description,
    alternates: {
      canonical: `/${lang}`,
      languages: { "zh-Hant-TW": "/zh", en: "/en" },
    },
    openGraph: { title: meta.title, description: meta.description, locale: htmlLang[lang] },
  };
}

export const viewport: Viewport = {
  themeColor: "#08090a",
  colorScheme: "dark",
};

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <html lang={htmlLang[lang]} className={`${inter.variable} ${jetbrains.variable} dark h-full antialiased`}>
      {/* 瀏覽器擴充功能（如 ColorZilla 的 cz-shortcut-listen）會在 React 載入前改寫 <body> 屬性，
          這裡只忽略 body 本身的屬性差異，不影響子元素的 hydration 檢查 */}
      <body className="flex min-h-full flex-col" suppressHydrationWarning>
        {children}
        <CustomCursor viewLabel={dict.cursor.view} />
        <Toaster theme="dark" position="bottom-right" />
      </body>
    </html>
  );
}
