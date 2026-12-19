import { Suspense } from "react";
import ProjectsContent from "./content";

export const metadata = {
  title: "案例實績 | 奇模工程有限公司",
  description: "奇模都市更新與都市計畫案例實績展示。",
};

export default function ProjectsPage() {
  return (
    <Suspense>
      <ProjectsContent />
    </Suspense>
  );
}
