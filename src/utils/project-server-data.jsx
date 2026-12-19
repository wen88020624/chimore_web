import * as projectService from "@redux/api/projectService";

// 讓伺服器先輸出案例內容（首屏不空白、搜尋引擎可讀），瀏覽器端載入後再更新
export async function loadInitialProjectData() {
  try {
    return await projectService.fetchProjectData();
  } catch {
    return null;
  }
}

export async function loadInitialProject(id) {
  try {
    return await projectService.fetchProjectById(id);
  } catch {
    return null;
  }
}
