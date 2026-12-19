import { loadInitialProjectData } from "@utils/project-server-data";
import IntroContent from "./content";

export const revalidate = 300;

export const metadata = {
  title: "公司簡介",
  description: "奇模工程有限公司的經營理念、專業歷程與合作過的實施者。",
  alternates: { canonical: "/intro" },
};

export default async function IntroPage() {
  return <IntroContent initialData={await loadInitialProjectData()} />;
}
