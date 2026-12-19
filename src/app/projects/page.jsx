import { loadInitialProjectData } from "@utils/project-server-data";
import ProjectsContent from "./content";

// 篩選條件在網址上，每次依網址輸出對應內容
export const dynamic = "force-dynamic";

export const metadata = {
  title: "案例實績",
  description:
    "奇模在台北市與新北市辦理的都市更新案件，可依進度、地區與計畫類型查詢。",
  alternates: { canonical: "/projects" },
};

export default async function ProjectsPage() {
  return <ProjectsContent initialData={await loadInitialProjectData()} />;
}
