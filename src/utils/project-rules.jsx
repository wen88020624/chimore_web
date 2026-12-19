export const projectRules = {
  title: {
    required: "請輸入專案標題",
  },
  categoryId: {
    required: "請選擇分類",
  },
  description: {},
  client: {},
  siteLocation: {},
  siteArea: {},
  features: {},
  status: {},
  sortOrder: {
    min: { value: 1, message: "請輸入 1 以上的數字" },
    validate: (value) =>
      value === "" || Number.isInteger(Number(value)) || "請輸入整數",
  },
};

export const categoryRules = {
  title: {
    required: "請輸入分類名稱",
  },
};

export const PROJECT_STATUSES = [
  "評估中",
  "規劃中",
  "執行中",
  "審議中",
  "審議通過",
  "待核定",
  "已核定",
  "施工中",
  "已完工",
];
