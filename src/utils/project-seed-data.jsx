export const seedCategories = [
  { id: "cat-new-taipei-urban", title: "新北市都市更新", sortOrder: 1 },
  { id: "cat-taipei-urban", title: "台北市都市更新", sortOrder: 2 },
];

const BUSINESS_PLAN = "事業計畫";
const BUSINESS_AND_RIGHTS = "事業計畫及權利變換";
const RIGHTS_CHANGE = "權利變換計畫變更";

const newTaipeiProjects = [
  {
    id: "wugu",
    categoryId: "cat-new-taipei-urban",
    title: "五股區中興段777地號都市更新案",
    description:
      "擬訂新北市五股區中興段777地號(原更寮段褒子寮小段73-4地號)等9筆(原5筆)土地都市更新事業計畫案，已通過審議大會。",
    image: "/assets/projectInHome2.jpg",
    client: "家騰建設股份有限公司",
    siteLocation: "新北市五股區",
    siteArea: "",
    features: BUSINESS_PLAN,
    status: "審議通過",
    isFeatured: true,
    sortOrder: 1,
  },
  {
    id: "zhonghe",
    categoryId: "cat-new-taipei-urban",
    title: "中和區健康段954地號都市更新案",
    description:
      "擬訂新北市中和區健康段954地號等7筆土地都市更新事業計畫案，已通過審議大會。",
    image: "/assets/projectInHome1.jpg",
    client: "光寶科技股份有限公司",
    siteLocation: "新北市中和區",
    siteArea: "",
    features: BUSINESS_PLAN,
    status: "審議通過",
    isFeatured: true,
    sortOrder: 2,
  },
];

// 依臺北市都市更新處「核定案件一覽表」（統計至 2026/12/9）與「更新審議辦理情形」整理
const taipeiProjects = [
  {
    id: "daan-tonghua-336",
    title: "大安區通化段四小段336地號等26筆土地都市更新案",
    description:
      "基地位於安和路二段與通安街一帶。事業計畫於 2022 年 8 月核定，之後辦理兩次變更，第二次變更於 2026 年 10 月核定，目前施工中。",
    client: "永陞建設股份有限公司",
    siteLocation: "台北市大安區安和路二段、通安街",
    features: BUSINESS_PLAN,
    status: "施工中",
  },
  {
    id: "zhongzheng-heti-21",
    title: "中正區河堤段二小段21地號等38筆土地都市更新案",
    description:
      "基地位於和平西路一段與南昌路二段一帶。事業計畫於 2019 年 2 月核定，權利變換計畫於 2022 年 12 月核定，第二次變更於 2025 年 10 月核定，目前施工中。",
    client: "正隆股份有限公司",
    siteLocation: "台北市中正區和平西路一段、南昌路二段",
    features: BUSINESS_AND_RIGHTS,
    status: "施工中",
  },
  {
    id: "xinyi-yaxiang-469",
    title: "信義區雅祥段二小段469地號等5筆土地都市更新案",
    description:
      "基地位於永吉路120巷與180巷之間，由住戶組成更新會自行實施的海砂屋重建案。變更事業計畫及權利變換計畫已於 2026 年 6 月經審議會審議通過，奇模受更新會委任於審議會說明與答覆。",
    client: "雅祥段二小段469地號等5筆土地都市更新會",
    siteLocation: "台北市信義區永吉路120巷",
    features: BUSINESS_AND_RIGHTS,
    status: "待核定",
  },
  {
    id: "nangang-xinguang-134",
    title: "南港區新光段二小段134地號等13筆土地都市更新案",
    description:
      "基地位於成福路以東、成德國中以南。事業計畫於 2022 年 4 月核定，權利變換計畫於 2024 年 6 月核定，目前施工中。",
    client: "海華建設股份有限公司",
    siteLocation: "台北市南港區成福路",
    features: BUSINESS_AND_RIGHTS,
    status: "施工中",
  },
  {
    id: "beitou-zhenxing-400",
    title: "北投區振興段四小段400地號等11筆土地都市更新案",
    description:
      "基地位於義理街以西、義理街49巷以北。事業計畫於 2026 年 1 月核定。",
    client: "永陞建設股份有限公司",
    siteLocation: "台北市北投區義理街",
    features: BUSINESS_PLAN,
    status: "已核定",
  },
  {
    id: "datong-shifu-613",
    title: "大同區市府段二小段613地號等33筆土地都市更新案",
    description:
      "基地位於太原路與重慶北路一段83巷一帶。事業計畫於 2019 年 9 月核定，變更事業計畫及權利變換計畫已經幹事會審查，目前審議中。",
    client: "有富國際實業股份有限公司",
    siteLocation: "台北市大同區太原路、重慶北路一段83巷",
    features: BUSINESS_AND_RIGHTS,
    status: "審議中",
  },
  {
    id: "zhongzheng-yongchang-277",
    title: "中正區永昌段一小段277地號等13筆土地都市更新案",
    description:
      "基地位於詔安街與重慶南路三段一帶。事業計畫於 2018 年 9 月核定，變更事業計畫及權利變換計畫於 2022 年 4 月核定，目前施工中。",
    client: "全坤建設開發股份有限公司",
    siteLocation: "台北市中正區詔安街、重慶南路三段",
    features: BUSINESS_AND_RIGHTS,
    status: "施工中",
  },
  {
    id: "daan-ruian-221",
    title: "大安區瑞安段一小段221-3地號等3筆土地都市更新案",
    description:
      "基地位於建國南路二段與信義路三段134巷之間。事業計畫於 2022 年 9 月核定，變更事業計畫及權利變換計畫已經審議會審議通過。",
    client: "家騰建設股份有限公司",
    siteLocation: "台北市大安區建國南路二段",
    features: BUSINESS_AND_RIGHTS,
    status: "待核定",
  },
  {
    id: "neihu-donghu-16",
    title: "內湖區東湖段一小段16-11地號土地都市更新案",
    description:
      "基地位於康樂街以西、康樂街136巷以南。事業計畫於 2019 年 5 月核定，權利變換計畫於 2021 年 1 月核定，目前施工中。",
    client: "家騰建設股份有限公司",
    siteLocation: "台北市內湖區康樂街",
    features: BUSINESS_AND_RIGHTS,
    status: "施工中",
  },
  {
    id: "xinyi-yaxiang-735",
    title: "信義區雅祥段四小段735地號等44筆土地都市更新案",
    description:
      "基地位於忠孝東路五段15巷與71巷之間，由住戶組成更新會自行實施。變更事業計畫及權利變換計畫於 2023 年 5 月核定，奇模為協辦單位，目前施工中。",
    client: "雅祥段四小段735地號等44筆土地都市更新會",
    siteLocation: "台北市信義區忠孝東路五段71巷",
    features: BUSINESS_AND_RIGHTS,
    status: "施工中",
  },
  {
    id: "beitou-daye-762",
    title: "北投區大業段三小段762地號等31筆土地都市更新案",
    description:
      "基地位於大業路與大興街一帶。事業計畫及權利變換計畫於 2019 年 10 月核定，之後辦理兩次變更，第二次變更於 2026 年 3 月核定，已完工。",
    client: "萬企建設股份有限公司",
    siteLocation: "台北市北投區大業路、大興街",
    features: BUSINESS_AND_RIGHTS,
    status: "已完工",
  },
  {
    id: "zhongzheng-heti-399",
    title: "中正區河堤段五小段399地號等3筆土地都市更新案",
    description:
      "基地位於牯嶺街與廈門街99巷口。事業計畫及權利變換計畫於 2019 年 9 月核定，之後辦理三次變更，最近一次於 2024 年 10 月核定，已完工。",
    client: "永陞建設股份有限公司",
    siteLocation: "台北市中正區牯嶺街、廈門街99巷",
    features: BUSINESS_AND_RIGHTS,
    status: "已完工",
  },
  {
    id: "zhongzheng-linyi-363",
    title: "中正區臨沂段二小段363地號等28筆土地都市更新案",
    description:
      "基地位於濟南路二段與杭州南路一段口。事業計畫於 2008 年 11 月核定，2017 年 10 月與 2023 年 3 月分別核定事業計畫與權利變換計畫變更，已完工。",
    client: "正隆股份有限公司",
    siteLocation: "台北市中正區濟南路二段、杭州南路一段",
    features: BUSINESS_AND_RIGHTS,
    status: "已完工",
  },
  {
    id: "zhongzheng-heti-435",
    title: "中正區河堤段二小段435地號等45筆土地都市更新案",
    description:
      "基地位於羅斯福路三段、金門街與晉江街之間。奇模辦理權利變換計畫第二次至第四次變更，於 2018 年 9 月至 2019 年 5 月陸續核定，已完工。",
    client: "正隆股份有限公司",
    siteLocation: "台北市中正區羅斯福路三段、金門街",
    features: RIGHTS_CHANGE,
    status: "已完工",
  },
  {
    id: "xinyi-fude-624",
    title: "信義區福德段一小段624-1地號等13筆土地都市更新案",
    description:
      "基地位於中坡南路201巷與福德街300巷一帶。事業計畫於 2015 年 9 月核定，變更於 2017 年 7 月核定，已完工。",
    client: "大師開發股份有限公司",
    siteLocation: "台北市信義區中坡南路201巷、福德街300巷",
    features: BUSINESS_PLAN,
    status: "已完工",
  },
  {
    id: "songshan-baoqing-132",
    title: "松山區寶清段七小段132地號土地都市更新案",
    description:
      "位於南京東路沿線的單一基地重建案（原松園大廈基地）。第二次變更事業計畫於 2017 年 3 月核定，已完工。",
    client: "正隆股份有限公司",
    siteLocation: "台北市松山區南京東路沿線",
    features: BUSINESS_PLAN,
    status: "已完工",
  },
  {
    id: "wanhua-wanda-119",
    title: "萬華區萬大段二小段119地號土地都市更新案",
    description:
      "基地位於民和街與德昌街之間。事業計畫於 2014 年 9 月核定，變更於 2016 年 10 月核定，已完工並完成成果備查。",
    client: "富力陽建設股份有限公司",
    siteLocation: "台北市萬華區民和街、德昌街",
    features: BUSINESS_PLAN,
    status: "已完工",
  },
  {
    id: "zhongzheng-heti-527",
    title: "中正區河堤段四小段527地號等22筆土地都市更新案",
    description:
      "基地位於汀州路二段與廈門街口。奇模辦理的第二次變更事業計畫於 2016 年 9 月核定，已完工並完成成果備查。",
    client: "汎利建設股份有限公司",
    siteLocation: "台北市中正區汀州路二段、廈門街",
    features: BUSINESS_PLAN,
    status: "已完工",
  },
  {
    id: "nangang-nangang-527",
    title: "南港區南港段一小段527地號等4筆土地都市更新案",
    description:
      "南港 R13 街廓更新案。奇模辦理的權利變換計畫變更於 2013 年 9 月核定，已完工並完成成果備查。",
    client: "正隆股份有限公司",
    siteLocation: "台北市南港區",
    features: RIGHTS_CHANGE,
    status: "已完工",
  },
].map((project, index) => ({
  categoryId: "cat-taipei-urban",
  image: "",
  siteArea: "",
  isFeatured: false,
  sortOrder: index + 1,
  ...project,
}));

export const seedProjects = [...newTaipeiProjects, ...taipeiProjects];

// v3 以前的預設案例；升級時用來分辨哪些是新加入的案例
export const PREVIOUS_SEED_IDS = [
  "wugu",
  "zhonghe",
  "wugu-plan",
  "zhonghe-plan",
  "banqiao-eval",
  "sanchong-plan",
  "xinyi-zoning",
  "neihu-detail",
  "shilin-permit",
  "beitou-research",
];

export function getSeedData() {
  return {
    categories: seedCategories.map((c) => ({ ...c })),
    projects: seedProjects.map((p) => ({ ...p })),
  };
}
