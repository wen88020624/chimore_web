export const homeHero = {
  headline: "專業都更，展望未來",
  subline: "安居樂業 × 永續共生",
  descriptionLines: [
    "擬訂事業計畫與權利變換計畫、回覆審查意見，",
    "從前期評估一路陪您走到完工。",
  ],
  ctas: [
    { label: "查看案例", href: "/projects", primary: true },
    { label: "聯絡我們", href: "/contact" },
  ],
};

export const homeIntro = {
  title: "奇模簡介",
  subtitle: "都市更新與都市計畫顧問",
  description:
    "奇模成立於 2006 年，業務涵蓋都市更新、都市計畫、區域計畫與規劃研究。近年以都市更新案件為主，從事業計畫、權利變換計畫到核定後的計畫變更都有辦理經驗，也熟悉都市計畫通盤檢討與個案變更。",
  facts: [
    { label: "主要業務", value: "都市更新・都市計畫・區域計畫" },
    { label: "服務地區", value: "台北市・新北市" },
  ],
};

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
    id: "urban-renewal",
    icon: "renewal",
    title: "都市更新",
    items: [
      "可行性與權利變換評估",
      "事業計畫編撰",
      "審議程序協助",
      "住戶與地主溝通協調",
    ],
    link: { href: "/projects", label: "看都市更新案例" },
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

// 不同身分的訪客常見的需求與對應的協助
export const audiences = [
  {
    id: "owner",
    icon: "building",
    title: "地主與住戶",
    question: "老屋想重建，不知道從哪裡開始",
    help: "先評估基地條件與可行性，用看得懂的方式說明程序、權利與分配。",
  },
  {
    id: "association",
    icon: "projectManagement",
    title: "都市更新會",
    question: "想自己當實施者，需要專業團隊協助",
    help: "協助擬訂計畫書圖、整理審查意見，並在審議會上說明與答覆。",
  },
  {
    id: "developer",
    icon: "blueprint",
    title: "建設公司",
    question: "案件要報核、審議，或核定後需要變更",
    help: "辦理事業計畫與權利變換計畫的擬訂及變更，配合工程時程推進。",
  },
];

export const renewalSteps = [
  {
    title: "前期評估",
    description: "確認更新單元範圍、容積與獎勵、初步財務條件。",
    role: "可行性評估與權利變換試算",
  },
  {
    title: "整合說明",
    description: "向所有權人說明程序與權益，舉辦公聽會、徵求同意。",
    role: "說明資料製作與溝通協調",
  },
  {
    title: "計畫報核",
    description: "擬訂事業計畫送件，經公開展覽蒐集意見。",
    role: "計畫書圖編撰與送件",
  },
  {
    title: "審議核定",
    description: "經幹事會、聽證與審議會審查後，由主管機關核定。",
    role: "審查意見回覆、出席審議會說明",
  },
  {
    title: "權利變換",
    description:
      "估價後計算各所有權人應分配的價值，辦理選配。可與事業計畫一併報核。",
    role: "權利變換計畫擬訂",
  },
  {
    title: "施工與變更",
    description: "申請建照、施工至完工；設計調整時辦理計畫變更。",
    role: "計畫變更與成果備查協助",
  },
];

// 資料來源：臺北市都市更新處「都市更新核定案件一覽表」
export const milestones = [
  { year: "2006", text: "奇模工程有限公司成立於台北" },
  {
    year: "2008",
    text: "中正區臨沂段二小段363地號等更新案，事業計畫核定",
    href: "/projects/zhongzheng-linyi-363",
  },
  {
    year: "2013",
    text: "南港區南港段 R13 街廓，權利變換計畫變更核定",
    href: "/projects/nangang-nangang-527",
  },
  { year: "2019", text: "中正、北投、大同、內湖共 5 案事業計畫核定" },
  { year: "2022", text: "大安、南港共 3 案事業計畫核定" },
  {
    year: "2026",
    text: "北投區振興段四小段400地號等更新案，事業計畫核定",
    href: "/projects/beitou-zhenxing-400",
  },
];

export const caseSource = {
  name: "臺北市都市更新處公開資料",
  url: "https://uro.gov.taipei/cp.aspx?n=963B15B39CADB94E",
  date: "2026 年 12 月 9 日",
};

// 辦理時間依臺北市都市更新處「更新案實施者及規劃單位資料清冊」（統計至 2025/6/30）
// 的申請與核定日期計算
export const faqs = [
  {
    question: "什麼是「事業計畫」？",
    answer:
      "說明更新範圍、建築設計、財務與拆遷安置等內容的計畫書。送件後要經過公開展覽與審議，核定後才能依計畫推動。",
  },
  {
    question: "什麼是「權利變換」？",
    answer:
      "先由估價師評估更新前後的價值，再依每位所有權人原有的權利價值比例，分配更新後的房屋與土地。更新所需的費用，通常以部分房地折價抵付。",
  },
  {
    question: "住戶可以自己辦都更嗎？",
    answer:
      "可以。所有權人可以組成「都市更新會」自行擔任實施者，再委託規劃、建築、估價等專業團隊協助。信義區雅祥段的兩個案件就是這種方式。",
  },
  {
    question: "從送件到核定要多久？",
    answer:
      "每個案件差異很大。以奇模規劃的台北市案件為例，事業計畫從申請到核定，最短約 11 個月（萬華區萬大段，單一基地），也有超過 10 年的案件。整合程度、基地條件與審議過程都會影響時間。",
  },
  {
    question: "計畫核定後還能修改嗎？",
    answer:
      "可以，需要辦理計畫變更並再次送審。奇模的案件中，有些在核定後辦過兩到三次變更。",
  },
];

export const contactPreparations = [
  "基地的地址或地號",
  "土地與建物的所有權狀或謄本",
  "大約的戶數、屋齡與樓層",
  "目前鄰居或其他所有權人的意願",
];
