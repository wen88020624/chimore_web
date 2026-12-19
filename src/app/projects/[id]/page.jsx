import * as projectService from "@redux/api/projectService";
import Content from "./content";

export async function generateMetadata({ params }) {
  const { id } = await params;

  try {
    const project = await projectService.fetchProjectById(id);
    return {
      title: `${project.title} | 奇模工程有限公司`,
      description: project.description || `${project.title}案例介紹。`,
    };
  } catch {
    // mock 模式下新增的案例只存在瀏覽器，伺服器端查不到
    return { title: "案例實績 | 奇模工程有限公司" };
  }
}

export default async function ProjectDetailPage({ params }) {
  const { id } = await params;
  return <Content projectId={id} />;
}
