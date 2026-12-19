import { loadInitialProjectData } from "@utils/project-server-data";
import { SITE_URL } from "@utils/site-url";

export const revalidate = 300;

export default async function sitemap() {
  const data = await loadInitialProjectData();
  const paths = [
    "/",
    "/intro",
    "/service",
    "/projects",
    "/contact",
    ...(data?.projects ?? []).map((project) => `/projects/${project.id}`),
  ];

  return paths.map((path) => ({ url: `${SITE_URL}${path}` }));
}
