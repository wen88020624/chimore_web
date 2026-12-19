const CITY_PATTERN = /^[^縣市]{2}[縣市]/;
const DISTRICT_PATTERN = /^[^區鄉鎮市]{1,3}[區鄉鎮市]/;

// 「審議通過」沒有說明後續進度，因此不歸入任何一類
const ONGOING_STATUSES = [
  "評估中",
  "規劃中",
  "執行中",
  "審議中",
  "待核定",
  "已核定",
  "施工中",
];
const FINISHED_STATUSES = ["已完工", "已完成"];

export const PROJECT_PHASES = [
  { value: "ongoing", label: "進行中", statuses: ONGOING_STATUSES },
  { value: "finished", label: "已完工", statuses: FINISHED_STATUSES },
];

export function getCategoryTitle(categories, categoryId) {
  return categories.find((category) => category.id === categoryId)?.title || "";
}

// 沒填或只填破折號的欄位視為空值，前台不顯示
export function hasValue(value) {
  return Boolean(value) && !/^[—–-]+$/.test(value.trim());
}

// 只有站內圖片走 next/image 最佳化；data/blob 與外部網址直接載入，否則會報錯
export function isLocalImage(src = "") {
  return src.startsWith("/") && !src.startsWith("//");
}

export function getCity(siteLocation = "") {
  return (
    siteLocation.trim().replace(/^臺/, "台").match(CITY_PATTERN)?.[0] ?? ""
  );
}

export function getDistrict(siteLocation = "") {
  const rest = siteLocation.trim().slice(getCity(siteLocation).length).trim();
  return rest.match(DISTRICT_PATTERN)?.[0] ?? "";
}

export function getPhase(project) {
  return (
    PROJECT_PHASES.find((phase) => phase.statuses.includes(project.status))
      ?.value ?? ""
  );
}

// 各實施者的案件數，多的在前；更新會名稱含地號，合併成一項
export function buildClientList(projects) {
  const counts = new Map();
  for (const { client } of projects) {
    if (!hasValue(client)) continue;
    const name = client.endsWith("更新會")
      ? "都市更新會（住戶自組）"
      : client.replace(/股份有限公司$/, "");
    counts.set(name, (counts.get(name) ?? 0) + 1);
  }
  return [...counts]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);
}

// 去掉縣市與行政區，只留路名
export function getStreet(siteLocation = "") {
  return siteLocation
    .trim()
    .slice(getCity(siteLocation).length)
    .trim()
    .slice(getDistrict(siteLocation).length)
    .trim();
}

// 有路名時以「行政區＋路名」稱呼案件，否則用案名
export function getShortName(project) {
  const street = getStreet(project.siteLocation);
  return street
    ? `${getDistrict(project.siteLocation)} ${street}`
    : project.title;
}

export const PROGRESS_STEPS = [
  { label: "規劃", statuses: ["評估中", "規劃中", "執行中"] },
  { label: "審議", statuses: ["審議中", "審議通過", "待核定"] },
  { label: "核定", statuses: ["已核定"] },
  { label: "施工", statuses: ["施工中"] },
  { label: "完工", statuses: FINISHED_STATUSES },
];

// 回傳目前所在階段的索引；自訂的狀態無法對應時回傳 -1
export function getProgressIndex(project) {
  return PROGRESS_STEPS.findIndex((step) =>
    step.statuses.includes(project.status),
  );
}

export function buildProjectStats(projects) {
  const countPhase = (value) =>
    projects.filter((project) => getPhase(project) === value).length;

  return {
    ongoing: countPhase("ongoing"),
    finished: countPhase("finished"),
    districts: getUniqueValues(
      projects.map(({ siteLocation }) =>
        getDistrict(siteLocation)
          ? getCity(siteLocation) + getDistrict(siteLocation)
          : "",
      ),
    ).length,
  };
}

export function buildFeaturedProjects(projects) {
  return projects
    .filter((project) => project.isFeatured)
    .sort((a, b) => a.sortOrder - b.sortOrder);
}

function getPhaseOrder(project) {
  const order = { ongoing: 0, finished: 2 };
  return order[getPhase(project)] ?? 1;
}

// 前台統一順序：進行中、其他、已完工；同一組內精選在前，
// 其餘依分類、案例的 sortOrder
export function buildProjectList(categories, projects) {
  const categoryOrder = new Map(
    categories.map((category) => [category.id, category.sortOrder ?? 0]),
  );

  return [...projects].sort(
    (a, b) =>
      getPhaseOrder(a) - getPhaseOrder(b) ||
      Number(b.isFeatured) - Number(a.isFeatured) ||
      (categoryOrder.get(a.categoryId) ?? 0) -
        (categoryOrder.get(b.categoryId) ?? 0) ||
      a.sortOrder - b.sortOrder,
  );
}

// 依進度分組，沒有歸類的進度以狀態本身當標題
export function groupByPhase(projects) {
  const groups = new Map();
  for (const project of projects) {
    const label =
      PROJECT_PHASES.find((phase) => phase.value === getPhase(project))
        ?.label ||
      project.status ||
      "其他案件";
    groups.set(label, [...(groups.get(label) ?? []), project]);
  }
  return [...groups].map(([label, items]) => ({ label, items }));
}

export function getUniqueValues(values) {
  return [...new Set(values.filter(hasValue))];
}
