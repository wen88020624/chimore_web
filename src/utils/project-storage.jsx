import { getSeedData } from "./project-seed-data";

const STORAGE_KEY = "chimore_projects_v3";
const PREVIOUS_STORAGE_KEY = "chimore_projects_v2";

function isBrowser() {
  return typeof window !== "undefined";
}

function readStorage(key = STORAGE_KEY) {
  if (!isBrowser()) {
    return null;
  }

  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) {
      return null;
    }
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function writeStorage(data) {
  if (!isBrowser()) {
    return;
  }

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    throw new Error("瀏覽器儲存空間不足，請改用較小的圖片");
  }
  window.dispatchEvent(new CustomEvent("chimore-projects-updated"));
}

// 從舊版資料升級：沒編輯過的預設案例換成新內容，使用者改過或新增的保留
function migratePreviousData() {
  const previous = readStorage(PREVIOUS_STORAGE_KEY);
  if (!previous?.categories || !previous?.projects) {
    return null;
  }

  const seedById = new Map(
    getSeedData().projects.map((project) => [project.id, project]),
  );

  return {
    categories: previous.categories,
    projects: previous.projects.map((project) =>
      project.updatedAt ? project : (seedById.get(project.id) ?? project),
    ),
  };
}

function ensureStorage() {
  const existing = readStorage();
  if (existing?.categories && existing?.projects) {
    return existing;
  }

  const data = migratePreviousData() ?? getSeedData();
  writeStorage(data);
  return data;
}

export function loadProjectData() {
  return ensureStorage();
}

export function loadCategories() {
  return ensureStorage().categories;
}

export function loadProjects() {
  return ensureStorage().projects;
}

export function saveCategories(categories) {
  const data = ensureStorage();
  writeStorage({ ...data, categories });
  return categories;
}

export function saveProjects(projects) {
  const data = ensureStorage();
  writeStorage({ ...data, projects });
  return projects;
}

export function saveProjectData({ categories, projects }) {
  const data = { categories, projects };
  writeStorage(data);
  return data;
}

export function resetToSeed() {
  const seed = getSeedData();
  writeStorage(seed);
  return seed;
}

export function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export async function resolveProjectImage(imageUrl, imageFile) {
  if (imageFile instanceof File) {
    return fileToBase64(imageFile);
  }
  return imageUrl || "";
}

export function generateId(prefix = "id") {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}
