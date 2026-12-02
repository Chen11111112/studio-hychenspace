import { cn } from "@/lib/utils";

// 路徑取自 hyc-logo-final/svg（官方正式資產，勿修改幾何）。
// 依 README：以 fill="currentColor" 內聯，深色底使用白色（文字色）版本。

const ICON_PATH =
  "M18 0h44a18 18 0 0 1 18 18v44a18 18 0 0 1-18 18H18A18 18 0 0 1 0 62V18A18 18 0 0 1 18 0m47.579 56.228a25 25 0 1 1 0-33.456l-5.946 5.353a17 17 0 1 0 0 22.75ZM7 47.5h13v13H7Z";

const LOCKUP_WORDMARK_PATH =
  "M120 66.301V1.461h11.872v30.996l-5.443-3.946h38.156l-5.443 3.946V1.461h11.872v64.84h-11.872v-31.36l5.443 3.908h-38.156l5.443-3.908v31.36ZM187.105 80v-9.059h6.192q2.411 0 3.571-.722 1.159-.721 1.799-2.456l1.297-3.398h-3.379l-17.389-46.831h12.128l12.274 35.909 11.635-35.909h12.128l-19.087 53.9q-1.589 4.548-4.566 6.557T195.416 80Zm53.498-34.447h20.749v20.748h-20.749Zm65.187 22.21q-8.822 0-15.598-4.046T279.598 52.11t-3.817-18.137q0-10.393 3.726-18.019t10.52-11.79Q296.822 0 305.936 0q12.402 0 19.27 6.155 6.867 6.156 8.913 17.261L321.717 24q-1.187-6.393-5.114-10.027-3.927-3.635-10.667-3.635-5.516 0-9.525 2.895t-6.183 8.201q-2.173 5.306-2.173 12.539 0 7.306 2.21 12.566t6.219 8.073 9.379 2.813q7.215 0 11.178-3.955t5.005-10.876l12.438.584q-1.26 7.617-4.913 13.114t-9.617 8.484-14.164 2.987";

/** 橫向組合（C6 圖標 + Hy.C 字標）。頁首建議高度 ≥ 40px（寬約 166px，符合最小 160px）。 */
export function HycLockup({
  className,
  title = "Hy.C Studio",
  decorative = false,
}: {
  className?: string;
  title?: string;
  /** 外層已提供名稱時設為 true，避免螢幕閱讀器重複念 */
  decorative?: boolean;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="-0.5 -0.5 335.484 81"
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : title}
      aria-hidden={decorative ? true : undefined}
      className={cn("text-foreground", className)}
    >
      <path fill="currentColor" fillRule="evenodd" d={ICON_PATH} />
      <path fill="currentColor" d={LOCKUP_WORDMARK_PATH} />
    </svg>
  );
}

/**
 * 頁首品牌：C6 圖標（32px，README 建議頁首 28–32px）+ 文字「Hy.C Studio」。
 * 文字是網站名稱，不是標誌字標；間距 10px 大於圖標預留空間（句點邊長 ≈ 5px）。
 */
export function HycStudioLogo({ className, label = "Hy.C Studio" }: { className?: string; label?: string }) {
  return (
    <span className={cn("inline-flex shrink-0 items-center gap-2.5", className)}>
      <HycIcon className="size-8" />
      <span className="text-[19px] leading-none font-semibold tracking-tight whitespace-nowrap text-foreground">{label}</span>
    </span>
  );
}

/** C6 圖標（圓角方塊鏤空 .C） */
export function HycIcon({ className, title }: { className?: string; title?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 80 80"
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      className={cn("text-foreground", className)}
    >
      <path fill="currentColor" fillRule="evenodd" d={ICON_PATH} />
    </svg>
  );
}
