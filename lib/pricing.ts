// 方案與報價：所有金額集中在這裡，文字說明在字典的 pricing。
//
// ⚠️ 目前的數字是「暫定草稿」，依台灣小型工作室常見接案區間先填入，
//    正式對外前請依自己的成本調整，並把 PRICING_DRAFT 改成 false
//   （true 時方案頁上方會顯示「價格為暫定草稿」提示）。

export const PRICING_DRAFT = true;

/** LINE 官方帳號連結；設定後方案頁與聯絡區會出現「LINE 直接問」按鈕 */
export const LINE_URL: string | null = null;

export type PlanId = "starter" | "booking" | "custom";
export type DemoId = "salon";

/** 方案卡下方的「作品參考」：實際作品（外部網站）或示範網站 */
export type RealWorkId = "eshachem" | "amechen";
export type PlanExample = { kind: "work"; id: RealWorkId; href: string } | { kind: "demo"; id: DemoId };

export type Plan = {
  id: PlanId;
  /** 價格帶（新台幣）；max 為 null 代表「起」 */
  price: { min: number; max: number | null };
  examples: PlanExample[];
  /** 聯絡表單預選的服務類型 */
  service: "website" | "system";
  featured?: boolean;
};

export const plans: Plan[] = [
  {
    id: "starter",
    price: { min: 18000, max: 30000 },
    examples: [
      { kind: "work", id: "eshachem", href: "https://eshachem.com/" },
      { kind: "work", id: "amechen", href: "https://amechen.vercel.app/" },
    ],
    service: "website",
  },
  { id: "booking", price: { min: 45000, max: 80000 }, examples: [{ kind: "demo", id: "salon" }], service: "system", featured: true },
  { id: "custom", price: { min: 100000, max: null }, examples: [], service: "system" },
];

/** 每年固定費用（新台幣） */
export const annualCosts = {
  domain: { min: 800, max: 1000 }, // .com.tw / .tw 網域，實報實銷
  hostingStarter: { min: 0, max: 1200 }, // 一頁式靜態網站
  hostingBooking: { min: 3000, max: 6000 }, // 含資料庫與預約後台
  maintenanceMonthly: 800, // 維護方案（選購）
};

/** 加購項目（新台幣，皆為「起」） */
export const addonPrices = {
  extraPage: 3000,
  bilingual: 8000,
  photography: 5000,
  copywriting: 2000,
  googleBusiness: 1500,
};

export const formatTWD = (n: number) => `NT$${n.toLocaleString("en-US")}`;

export function formatRange(min: number, max: number | null, fromSuffix: string) {
  if (max === null) return `${formatTWD(min)} ${fromSuffix}`;
  if (min === 0) return `${formatTWD(0)}–${max.toLocaleString("en-US")}`;
  return `${formatTWD(min)}–${max.toLocaleString("en-US")}`;
}
