// 作品集：與語言無關的資料（圖片、網址、版面）。各語言文案在字典的 work.projects。
//
// 截圖說明（public/work/）：
// - 以 1440×900 視窗擷取首屏，統一裁成 16:10 並輸出 WebP。
// - 急診 AI 系統：病患姓名、病歷號、就診號與 AI 對話中的臨床內容已模糊處理。
// - 3D 列印 / 機房練習：頁面上的個人學校信箱已模糊處理。

export type ProjectId =
  | "vghtpeEmergency"
  | "amechen"
  | "eshachem"
  | "bircWebsite"
  | "smartLocker"
  | "lostCorner"
  | "printer"
  | "labPractice"
  | "cytopathology";

export type ProjectCategory = "system" | "website";

export type Project = {
  id: ProjectId;
  category: ProjectCategory;
  /** null：目前沒有可公開的畫面 */
  image: { src: string; width: number; height: number } | null;
  /** null：不提供外部連結（院內系統、離線中） */
  url: string | null;
  /** 顯示在瀏覽器框網址列的文字；null 時顯示「內部系統」 */
  host: string | null;
};

const shot = (name: string, width = 800) => ({ src: `/work/${name}.webp`, width, height: width / 1.6 });

export const projects: Project[] = [
  {
    id: "vghtpeEmergency",
    category: "system",
    image: shot("vghtpe-emergency-ai"),
    // 系統畫面含病患資料，不對外連結
    url: null,
    host: null,
  },
  // 院內系統，不公開畫面與連結（與急診系統同為臺北榮總專案，放在一起）
  { id: "cytopathology", category: "system", image: null, url: null, host: null },
  {
    id: "amechen",
    category: "website",
    // 縮圖取自「店舗案內」區塊（店名書法字、店面與店內照片、直書菜單），比整頁照片的主視覺更能看出網站設計
    image: shot("amechen", 1600),
    url: "https://amechen.vercel.app/",
    host: "amechen.vercel.app",
  },
  {
    id: "eshachem",
    category: "website",
    image: shot("eshachem", 1600),
    url: "https://eshachem.com/",
    host: "eshachem.com",
  },
  { id: "bircWebsite", category: "website", image: shot("birc-website"), url: "https://ntubimdbirc.tw/", host: "ntubimdbirc.tw" },
  {
    id: "smartLocker",
    category: "system",
    image: shot("smart-locker-dashboard", 1600),
    url: "https://dashboard.hychen.space/",
    host: "dashboard.hychen.space",
  },
  {
    id: "lostCorner",
    category: "system",
    image: shot("lost-corner"),
    url: "https://lost-corner.ntubimdbirc.tw/",
    host: "lost-corner.ntubimdbirc.tw",
  },
  {
    id: "printer",
    category: "system",
    image: shot("birc-3d-printer"),
    url: "https://birc-support.ntubimdbirc.tw/3d-printer",
    host: "birc-support.ntubimdbirc.tw",
  },
  {
    id: "labPractice",
    category: "system",
    image: shot("birc-lab-practice"),
    url: "https://birc-support.ntubimdbirc.tw/lab-practice",
    host: "birc-support.ntubimdbirc.tw",
  },
];
