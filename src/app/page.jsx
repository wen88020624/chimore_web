import { loadInitialProjectData } from "@utils/project-server-data";
import HomeContent from "./content";

export const revalidate = 300;

export const metadata = { alternates: { canonical: "/" } };

export default async function HomePage() {
  return <HomeContent initialData={await loadInitialProjectData()} />;
}
