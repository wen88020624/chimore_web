import {
  loadInitialProject,
  loadInitialProjectData,
} from "@utils/project-server-data";
import { cache } from "react";
import Content from "./content";

const getProject = cache(loadInitialProject);

export async function generateMetadata({ params }) {
  const { id } = await params;
  const project = await getProject(id);

  if (!project) {
    // 試用模式新增的案例只存在瀏覽器，伺服器端查不到，因此不直接回 404
    return { title: "案例實績", robots: { index: false } };
  }

  return {
    title: project.title,
    description: project.description || `${project.title}案例介紹。`,
    alternates: { canonical: `/projects/${id}` },
    openGraph: {
      title: project.title,
      ...(project.image?.startsWith("/") && { images: [project.image] }),
    },
  };
}

export default async function ProjectDetailPage({ params }) {
  const { id } = await params;
  const [project, data] = await Promise.all([
    getProject(id),
    loadInitialProjectData(),
  ]);

  return <Content projectId={id} initialProject={project} initialData={data} />;
}
