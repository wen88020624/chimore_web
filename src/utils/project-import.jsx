import { PROJECT_STATUSES } from "./project-rules";

// 約 1MB，使用匯入功能時才載入
const loadXlsx = () => import("../vendor/sheetjs/xlsx.mjs");

export const TEMPLATE_COLUMNS = [
  { key: "title", header: "標題", required: true },
  { key: "category", header: "分類", required: true },
  { key: "description", header: "描述", required: false },
  { key: "client", header: "實施者", required: false },
  { key: "siteLocation", header: "基地位置", required: false },
  { key: "siteArea", header: "基地面積", required: false },
  { key: "features", header: "計畫類型", required: false },
  { key: "status", header: "狀態", required: false },
  { key: "isFeatured", header: "精選", required: false },
  { key: "imageUrl", header: "圖片網址", required: false },
];

const HEADER_TO_KEY = {
  ...Object.fromEntries(
    TEMPLATE_COLUMNS.map((column) => [column.header, column.key]),
  ),
  // 舊版範本的欄名
  專案特色: "features",
};

const SAMPLE_ROWS = [
  {
    標題: "五股區中興段777地號都市更新案",
    分類: "新北市都市更新",
    描述: "都市更新事業計畫案，已通過審議大會。",
    實施者: "家騰建設股份有限公司",
    基地位置: "新北市五股區",
    基地面積: "",
    計畫類型: "事業計畫",
    狀態: "審議通過",
    精選: "是",
    圖片網址: "/assets/projectInHome2.jpg",
  },
  {
    標題: "範例：台北市○○區都市更新案",
    分類: "台北市都市更新",
    描述: "請填寫基地位置、核定日期與目前進度。",
    實施者: "",
    基地位置: "台北市大安區",
    基地面積: "",
    計畫類型: "事業計畫及權利變換",
    狀態: "施工中",
    精選: "否",
    圖片網址: "",
  },
];

const GUIDE_ROWS = [
  ["欄位", "說明", "必填"],
  ["標題", "案例名稱", "是"],
  ["分類", "必須與後台既有分類名稱完全一致（例如：新北市都市更新）", "是"],
  ["描述", "案例說明文字", "否"],
  ["實施者", "實施者名稱", "否"],
  ["基地位置", "請以縣市開頭，例如：新北市五股區", "否"],
  ["基地面積", "基地面積", "否"],
  ["計畫類型", "例如：事業計畫、事業計畫及權利變換", "否"],
  ["狀態", `建議使用：${PROJECT_STATUSES.join("、")}`, "否"],
  ["精選", "填 是/否、true/false 或 1/0；空白視為否", "否"],
  [
    "圖片網址",
    "以 / 或 https:// 開頭的圖片網址（不支援 Excel 內嵌圖片）",
    "否",
  ],
  ["", "", ""],
  ["注意事項", "", ""],
  ["1. 請在「案例資料」工作表填寫，勿修改表頭；匯入前請刪除範例列。", "", ""],
  ["2. 分類名稱必須已存在於後台，匯入時不會自動建立分類。", "", ""],
  ["3. 匯入成功後可於管理頁編輯單筆細節與圖片。", "", ""],
];

function cellToString(value) {
  if (value === null || value === undefined) {
    return "";
  }
  return String(value).trim();
}

export function parseFeaturedValue(value) {
  const normalized = cellToString(value).toLowerCase();
  if (!normalized) {
    return false;
  }
  return ["是", "true", "1", "y", "yes"].includes(normalized);
}

function buildImportTemplateWorkbook(XLSX) {
  const workbook = XLSX.utils.book_new();
  const dataSheet = XLSX.utils.json_to_sheet(SAMPLE_ROWS, {
    header: TEMPLATE_COLUMNS.map((column) => column.header),
  });
  const guideSheet = XLSX.utils.aoa_to_sheet(GUIDE_ROWS);

  XLSX.utils.book_append_sheet(workbook, dataSheet, "案例資料");
  XLSX.utils.book_append_sheet(workbook, guideSheet, "說明");

  return workbook;
}

export async function downloadProjectImportTemplate() {
  const XLSX = await loadXlsx();
  const workbook = buildImportTemplateWorkbook(XLSX);
  XLSX.writeFile(workbook, "案例實績匯入範本.xlsx");
}

export async function parseProjectImportFile(file) {
  const XLSX = await loadXlsx();
  const buffer = await file.arrayBuffer();
  const workbook = XLSX.read(buffer, { type: "array" });
  const sheetName = workbook.SheetNames.includes("案例資料")
    ? "案例資料"
    : workbook.SheetNames[0];

  if (!sheetName) {
    throw new Error("Excel 檔案沒有工作表");
  }

  const sheet = workbook.Sheets[sheetName];
  const rawRows = XLSX.utils.sheet_to_json(sheet, {
    defval: "",
    raw: false,
  });

  return rawRows.map((rawRow, index) => {
    const row = { rowNumber: index + 2 };

    for (const [header, value] of Object.entries(rawRow)) {
      const key = HEADER_TO_KEY[cellToString(header)];
      if (key) {
        row[key] = cellToString(value);
      }
    }

    for (const column of TEMPLATE_COLUMNS) {
      if (row[column.key] === undefined) {
        row[column.key] = "";
      }
    }

    return row;
  });
}

export function validateImportRows(rows, categories = []) {
  const categoryByTitle = new Map(
    categories.map((category) => [category.title, category]),
  );
  const valid = [];
  const errors = [];

  if (!rows.length) {
    errors.push({ rowNumber: null, message: "檔案沒有可匯入的資料列" });
    return { valid, errors };
  }

  for (const row of rows) {
    const rowErrors = [];

    if (!row.title) {
      rowErrors.push("缺少標題");
    }
    if (!row.category) {
      rowErrors.push("缺少分類");
    } else if (!categoryByTitle.has(row.category)) {
      rowErrors.push(`找不到分類「${row.category}」`);
    }

    if (row.imageUrl && !/^(\/(?!\/)|https:\/\/)/.test(row.imageUrl)) {
      rowErrors.push("圖片網址須以 / 或 https:// 開頭");
    }

    if (rowErrors.length > 0) {
      errors.push({
        rowNumber: row.rowNumber,
        message: rowErrors.join("、"),
      });
      continue;
    }

    const category = categoryByTitle.get(row.category);
    valid.push({
      ...row,
      categoryId: category.id,
      isFeatured: parseFeaturedValue(row.isFeatured),
    });
  }

  return { valid, errors };
}

export function rowToCreatePayload(row) {
  return {
    title: row.title,
    categoryId: row.categoryId,
    description: row.description || "",
    client: row.client || "",
    siteLocation: row.siteLocation || "",
    siteArea: row.siteArea || "",
    features: row.features || "",
    status: row.status || "",
    isFeatured: Boolean(row.isFeatured),
    imageUrl: row.imageUrl || "",
    imageFile: null,
  };
}
