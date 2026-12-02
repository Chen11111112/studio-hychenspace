// 繁體中文文案（主要語言）。en.ts 必須維持相同結構。
// 標註「示意」的內容為暫時性資料，正式上線前需替換。

export const zh = {
  meta: {
    title: "Hy.C Studio｜數位轉型與品牌形象網站",
    description:
      "Hy.C Studio 協助企業完成數位轉型：客製化線上系統、內部管理後台、預約與訂單平台，以及有記憶點的品牌形象網站。",
  },
  brand: {
    name: "Hy.C Studio",
    tagline: "數位轉型 × 品牌形象網站",
    replyTime: "1–2 個工作天",
    email: "contact@hychen.space",
  },
  nav: {
    items: [
      { label: "案例", href: "#work" },
      { label: "服務", href: "#services" },
      { label: "流程", href: "#process" },
      { label: "常見問題", href: "#faq" },
    ],
    cta: "預約諮詢",
    home: "Hy.C Studio 首頁",
    main: "主選單",
    mobile: "行動版選單",
    footer: "頁尾選單",
    openMenu: "開啟選單",
    menuDescription: "網站導覽",
    contact: "聯絡我們",
    language: "切換語言",
  },
  hero: {
    titleLine1: "把繁瑣的流程，",
    titleBefore: "打造成",
    titleHighlight: "會自己運轉",
    titleAfter: "的系統",
    description:
      "Hy.C Studio 協助企業完成數位轉型——從內部管理系統、線上預約與訂單平台，到有記憶點的品牌形象網站，從規劃、設計到上線一次到位。",
    primaryCta: "預約免費諮詢",
    secondaryCta: "看看過往作品",
    techLabel: "我們常用的技術",
  },
  pain: {
    eyebrow: "Why now",
    title: "你的團隊，是不是也卡在這裡？",
    description: "數位轉型不是買一套昂貴軟體，而是把每天最花時間的那幾件事，變得更簡單。",
    before: "現在",
    after: "導入系統後",
    toggleLabel: "切換導入系統前後",
    items: [
      {
        title: "訂單和客戶資料散在 Excel",
        description: "每週花好幾個小時對帳、複製貼上，資料一多就開始出錯。",
        afterTitle: "一個後台，資料只輸入一次",
        afterDescription: "訂單、客戶、庫存自動串連，報表一鍵產出，不再人工對帳。",
      },
      {
        title: "進度靠 LINE 群組追",
        description: "訊息被洗掉、交接靠記憶，主管無法即時掌握狀況。",
        afterTitle: "每件事都有狀態與負責人",
        afterDescription: "流程看板與自動通知，誰在處理、卡在哪裡，一眼就知道。",
      },
      {
        title: "官網多年沒更新",
        description: "品牌已經成長了，網站卻還停在過去，客戶第一印象打折。",
        afterTitle: "官網成為業務的一部分",
        afterDescription: "符合品牌調性的設計，加上能自己更新的 CMS 與 SEO，持續帶來詢問。",
      },
    ],
  },
  services: {
    eyebrow: "Services",
    title: "兩種專長，一個團隊",
    description: "系統與網站由同一個團隊規劃，品牌形象和營運流程從一開始就說同一種語言。",
    pillars: [
      {
        id: "system",
        eyebrow: "Digital Transformation",
        title: "數位轉型・線上系統",
        description:
          "把重複、手動、容易出錯的流程搬上線。從需求盤點開始，打造真正符合你團隊工作方式的客製化系統。",
        items: [
          { icon: "layout", title: "內部管理後台", text: "訂單、庫存、客戶、權限集中管理" },
          { icon: "calendar", title: "預約 / 訂單 / 會員系統", text: "顧客自助下單，後台自動通知" },
          { icon: "workflow", title: "流程自動化與串接", text: "LINE、金流、Google Workspace、既有 ERP" },
          { icon: "chart", title: "數據儀表板", text: "營運數字即時可視，決策不再靠感覺" },
        ],
      },
      {
        id: "website",
        eyebrow: "Brand Website",
        title: "形象網站・品牌體驗",
        description: "網站是品牌 24 小時的門面。我們結合設計與工程，做出好看、好用、也找得到的官網。",
        items: [
          { icon: "sparkles", title: "品牌形象官網", text: "依品牌調性客製視覺與互動" },
          { icon: "file", title: "CMS 內容管理", text: "不懂程式也能自己更新最新消息與作品" },
          { icon: "search", title: "SEO 與效能優化", text: "Core Web Vitals、結構化資料、多語系" },
          { icon: "box", title: "3D 與互動視覺", text: "WebGL 產品展示、捲動敘事動畫" },
        ],
      },
    ],
  },
  process: {
    eyebrow: "Process",
    title: "從第一次對話到穩定運作",
    description: "透明的流程，讓你在每個階段都知道我們在做什麼、下一步是什麼。點選各階段看看會拿到什麼。",
    deliverablesLabel: "這個階段你會拿到",
    steps: [
      {
        no: "01",
        title: "需求探索",
        text: "訪談關鍵人員、盤點現有流程與痛點，找出最值得先數位化的環節。",
        deliverables: ["現況流程圖", "痛點與優先順序清單", "初步可行性評估"],
      },
      {
        no: "02",
        title: "規劃與提案",
        text: "定義功能範圍、優先順序、時程與報價，讓預算花在刀口上。",
        deliverables: ["功能規格書", "分階段時程", "報價與合約"],
      },
      {
        no: "03",
        title: "設計與原型",
        text: "UI / UX 設計與可點擊原型，上線前就能實際操作、確認方向。",
        deliverables: ["介面設計稿", "可點擊原型", "設計規範"],
      },
      {
        no: "04",
        title: "開發與測試",
        text: "分階段迭代交付，每週同步進度，邊做邊驗證。",
        deliverables: ["每週進度展示", "測試環境", "測試報告"],
      },
      {
        no: "05",
        title: "上線與維運",
        text: "教育訓練、監控與持續優化，系統跟著你的業務一起成長。",
        deliverables: ["正式上線", "操作文件與教育訓練", "維運與監控方案"],
      },
    ],
  },
  work: {
    eyebrow: "Selected work",
    title: "解決真實問題的作品",
    description: "從醫學中心、大專院校到企業，我們把複雜的需求變成每天都在使用的系統與網站。",
    visit: "前往網站",
    internal: "內部系統",
    internalNote: "院內系統・畫面已去識別化",
    offline: "畫面整理中",
    filters: { all: "全部", system: "線上系統", website: "形象網站" },
    filterLabel: "依類型篩選作品",
    listLabel: "作品列表",
    prev: "上一個作品",
    next: "下一個作品",
    bringFront: "切換到這個作品",
    projects: {
      vghtpeEmergency: {
        client: "臺北榮民總醫院",
        title: "智慧病歷生成式 AI 輔助優化及擴充急診版資訊服務",
        summary:
          "為急診醫師打造的智慧病歷系統：整合過去病歷、檢驗報告與 ICD-10 搜尋，以生成式 AI 協助主訴推論、診斷建議與病歷摘要，並支援語音輸入。",
        tags: ["生成式 AI", "醫療資訊", "語音辨識"],
      },
      eshachem: {
        client: "益協實業有限公司",
        title: "品牌形象官網",
        summary:
          "為 1978 年創立的化學品進口商打造品牌官網，以 3D 分子網絡呈現化工專業，完整介紹代理產品與產品目錄，並提供中英雙語。",
        tags: ["形象官網", "3D 互動", "中英雙語"],
      },
      bircWebsite: {
        client: "國立臺北商業大學 資訊管理系 商業智慧研究中心",
        title: "形象官網與後臺管理系統",
        summary: "研究中心官網與內容管理後臺，成員、訓練課程、歷年專案與產業技術都能在後臺自行維護。",
        tags: ["形象官網", "後臺管理", "CMS"],
      },
      smartLocker: {
        client: "國立臺北商業大學 資訊管理系",
        title: "智取櫃儀表板系統",
        summary: "以 3D 模型呈現校園智取櫃的格位狀態，並統計各學期與每週使用量，可拖曳旋轉、點擊格子查看細節。",
        tags: ["3D 視覺化", "數據儀表板"],
      },
      lostCorner: {
        client: "國立臺北商業大學 資訊管理系",
        title: "失物招領系統",
        summary: "校園失物招領平台：登記拾獲物照片、地點與日期，追蹤領回狀態，並以學校 Google 帳號登入。",
        tags: ["校園服務", "Google 登入"],
      },
      printer: {
        client: "國立臺北商業大學 資訊管理系",
        title: "3D 列印服務",
        summary: "師生線上提交列印需求、切片檔與預覽圖，管理端審核排程，完成後以 Email 通知取件。",
        tags: ["線上申請", "審核流程", "Email 通知"],
      },
      labPractice: {
        client: "國立臺北商業大學 資訊管理系",
        title: "資管系機房練習申請系統",
        summary: "學生以月曆預約機房練習時段並登記同行成員，系統自動寄送確認信，管理門禁卡領取。",
        tags: ["預約系統", "月曆排程", "Email 通知"],
      },
      cytopathology: {
        client: "臺北榮民總醫院",
        title: "細胞病理管理平臺",
        summary: "協助病理單位管理細胞病理檢體與報告流程的院內平臺。",
        tags: ["醫療資訊", "管理後台"],
      },
    },
  },
  faq: {
    eyebrow: "FAQ",
    title: "常見問題",
    description: "沒看到你的問題？直接留言，或寫信到 contact@hychen.space。",
    items: [
      {
        q: "一個專案大概需要多久？",
        a: "形象網站通常約 4–8 週；線上系統會先以最小可行版本（MVP）上線，再依實際使用回饋逐步擴充。確切時程會在需求探索後提供。",
      },
      {
        q: "費用怎麼計算？",
        a: "依功能範圍與複雜度報價，並拆分為可分期執行的階段。第一次諮詢免費，我們會先幫你判斷哪些功能最值得先做。",
      },
      {
        q: "我們公司沒有工程師，上線後怎麼辦？",
        a: "我們提供教育訓練與操作文件，並有維運方案負責主機、備份、監控與小幅調整，讓你不需要自己養技術團隊。",
      },
      {
        q: "可以和現有的系統或工具串接嗎？",
        a: "可以。常見的包含 LINE、金流、電子發票、Google Sheets / Workspace，以及既有的 ERP 或 POS，會在規劃階段一起評估。",
      },
      {
        q: "網站上線後可以自己更新內容嗎？",
        a: "可以。我們會依需求導入 CMS，最新消息、作品、產品等內容都能在後台自行編輯，不需要寫程式。",
      },
    ],
  },
  contact: {
    eyebrow: "Contact",
    title: "聊聊你的下一步",
    description: "不確定要做系統還是網站、也不知道預算抓多少？沒關係，告訴我們你遇到的問題就好。",
    emailLabel: "比較習慣寫信？直接寄到",
    copyEmail: "複製 Email",
    copied: "已複製",
    promises: ["第一次諮詢免費，先聊需求再談報價", "1–2 個工作天內回覆", "可簽署保密協議（NDA）"],
    form: {
      name: "稱呼",
      namePlaceholder: "王小明",
      email: "Email",
      emailPlaceholder: "you@company.com",
      company: "公司 / 品牌名稱",
      optional: "選填",
      service: "需要的服務",
      budget: "預算範圍",
      select: "請選擇",
      message: "需求描述",
      messagePlaceholder: "例如：目前用 Excel 管理訂單，想做一個讓客人線上下單、後台自動統計的系統。",
      submit: "送出需求",
      submitting: "送出中…",
      successToast: "已收到您的訊息！",
      successTitle: "謝謝！",
      successTitleNamed: "謝謝，{name}！",
      successBody: "我們已收到您的需求，會在 1–2 個工作天內與您聯繫。",
      again: "再送出一則訊息",
      serviceOptions: {
        system: "數位轉型 / 線上系統",
        website: "形象網站",
        both: "兩者都需要",
        other: "還不確定，想先聊聊",
      },
      budgetOptions: {
        "lt-10": "10 萬以下",
        "10-30": "10–30 萬",
        "30-80": "30–80 萬",
        "gt-80": "80 萬以上",
        unknown: "尚未確定",
      },
      errors: {
        nameRequired: "請輸入您的稱呼",
        nameTooLong: "稱呼請在 50 字以內",
        email: "請輸入有效的 Email",
        companyTooLong: "公司名稱請在 80 字以內",
        service: "請選擇需要的服務",
        messageTooShort: "請簡單描述需求（至少 10 字）",
        messageTooLong: "內容請在 2000 字以內",
        summary: "有些欄位需要再確認一下。",
        delivery: "送出時發生問題，請稍後再試，或直接寫信到 contact@hychen.space。",
      },
    },
  },
  footer: {
    tagline: "數位轉型與品牌形象網站工作室。把想法，打造成可運作的數位產品。",
    rights: "© 2026 Hy.C Studio. All rights reserved.",
  },
  cursor: {
    view: "查看",
  },
};

export type Dictionary = typeof zh;
