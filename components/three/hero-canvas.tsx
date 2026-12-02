"use client";

import dynamic from "next/dynamic";

// three.js 只在瀏覽器執行，不做 SSR，也不阻擋首屏
const HeroScene = dynamic(() => import("./hero-scene"), { ssr: false });

export function HeroCanvas({ className }: { className?: string }) {
  return <HeroScene className={className} />;
}
