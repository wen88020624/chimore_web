export const homeHero = {
  headline: "專業都更，展望未來",
  subline: "安居樂業 × 永續共生",
  descriptionLines: [
    "區域計畫、都市計畫與都市更新的專業顧問，",
    "從可行性評估陪您走到審議通過。",
  ],
  ctas: [
    { label: "查看案例", href: "/projects", primary: true },
    { label: "聯絡我們", href: "/contact" },
  ],
};

export const homeIntro = {
  title: "奇模簡介",
  subtitle: "成立於 2006 年・台北",
  description:
    "奇模成立於2006年，主要營業項目包括區域計畫、都市計畫、都市更新以及各種主題之規劃研究，以成為多元化經營與發展的都市計畫專業顧問公司為目標。對於都市計畫通盤檢討及個案變更均涉獵極深，目前亦執行許多個案變更之案例。",
  facts: [
    { label: "主要業務", value: "區域計畫・都市計畫・都市更新" },
    { label: "服務地區", value: "台北市・新北市" },
  ],
};

export const quickNavLinks = [
  {
    href: "/intro",
    label: "公司簡介",
    icon: "building",
    image: "/assets/office.jpg",
    imageAlt: "奇模台北辦公室",
  },
  {
    href: "/service",
    label: "服務項目",
    icon: "blueprint",
    image: "/assets/workspaceEnv.jpg",
    imageAlt: "團隊討論規劃內容",
  },
  {
    href: "/projects",
    label: "案例實績",
    icon: "cases",
    image: "/assets/serviceImg.jpg",
    imageAlt: "住宅大樓外觀",
  },
];

export const introPhilosophy = {
  title: "經營理念",
  description:
    "我們以專業、誠信與創新為核心，致力於協助客戶完成都市計畫與都市更新相關業務。透過跨領域整合與務實的規劃方法，為城市發展與居住品質創造長期價值。",
};

// 以下為空陣列時，公司簡介不顯示對應區塊；取得正式素材後填入即可
// 人員格式：{ name, title, image }
export const teamLeaders = [];
export const teamMembers = [];
// 數據格式：{ label, value, unit }
export const teamStats = [];
// 照片格式：{ id, src, alt }
export const groupPhotos = [];

export const serviceSections = [
  {
    id: "region",
    icon: "region",
    title: "區域計畫",
    items: [
      "區域計畫編撰與修訂",
      "政策與發展策略分析",
      "土地使用與空間配置建議",
      "跨部門協調與公聽規劃",
    ],
  },
  {
    id: "urban-planning",
    icon: "zoning",
    title: "都市計畫",
    items: [
      "通盤檢討與細部計畫",
      "土地使用分區變更",
      "開發強度與公共設施檢討",
      "計畫書與圖說編製",
    ],
  },
  {
    id: "urban-renewal",
    icon: "renewal",
    title: "都市更新",
    items: [
      "可行性與權利變換評估",
      "事業計畫編撰",
      "審議程序協助",
      "住戶與地主溝通協調",
    ],
  },
  {
    id: "research",
    icon: "research",
    title: "規劃研究",
    items: [
      "交通與停車研究",
      "環境與景觀分析",
      "社會住宅與社區規劃",
      "主題性政策研究",
    ],
  },
  {
    id: "project-management",
    icon: "projectManagement",
    title: "專案管理",
    items: [
      "時程與里程碑管理",
      "跨單位文件整合",
      "審查意見回覆",
      "現場勘查與會議支援",
    ],
  },
];
