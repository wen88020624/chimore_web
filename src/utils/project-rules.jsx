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
  "已完成",
];
