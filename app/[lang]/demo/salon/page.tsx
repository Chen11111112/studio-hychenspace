import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DemoBar } from "@/components/demo/demo-bar";
import { SalonSite } from "@/components/demo/salon-site";
import { getDictionary, hasLocale } from "@/lib/i18n";

// 虛構店家的示範網站：不讓搜尋引擎收錄
export const metadata: Metadata = {
  title: "小日子髮廊（示範網站）",
  robots: { index: false, follow: false },
};

export default async function SalonDemoPage({ params }: PageProps<"/[lang]/demo/salon">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const { demo } = getDictionary(lang);
  return (
    <>
      <DemoBar locale={lang} dict={demo} />
      <SalonSite dict={demo} />
    </>
  );
}
