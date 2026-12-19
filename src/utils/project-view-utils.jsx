const CITY_PATTERN = /^[^縣市]{2}[縣市]/;

export function getCategoryTitle(categories, categoryId) {
  return categories.find((category) => category.id === categoryId)?.title || "";
}

// 沒填或只填破折號的欄位視為空值，前台不顯示
export function hasValue(value) {
  return Boolean(value) && !/^[—–-]+$/.test(value.trim());
}

export function isInlineImage(src = "") {
  return src.startsWith("data:") || src.startsWith("blob:");
}

export function getCity(siteLocation = "") {
  return (
    siteLocation.trim().replace(/^臺/, "台").match(CITY_PATTERN)?.[0] ?? ""
  );
}

export function buildFeaturedProjects(projects) {
  return projects
    .filter((project) => project.isFeatured)
    .sort((a, b) => a.sortOrder - b.sortOrder);
}

// 前台統一順序：精選在前，其餘依分類、案例的 sortOrder
export function buildProjectList(categories, projects) {
  const categoryOrder = new Map(
    categories.map((category) => [category.id, category.sortOrder ?? 0]),
  );

  return [...projects].sort(
    (a, b) =>
      Number(b.isFeatured) - Number(a.isFeatured) ||
      (categoryOrder.get(a.categoryId) ?? 0) -
        (categoryOrder.get(b.categoryId) ?? 0) ||
      a.sortOrder - b.sortOrder,
  );
}

export function getUniqueValues(values) {
  return [...new Set(values.filter(hasValue))];
}
