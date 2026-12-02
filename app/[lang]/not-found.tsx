import Link from "next/link";
import { HycStudioLogo } from "@/components/site/hyc-logo";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 px-4 py-32 text-center">
      <HycStudioLogo />
      <h1 className="text-title font-semibold">404</h1>
      <p className="text-muted-foreground">找不到這個頁面 · Page not found</p>
      <Button asChild size="lg">
        <Link href="/">回首頁 · Home</Link>
      </Button>
    </main>
  );
}
