import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { getPageSlugs, getProjectCards } from "@/lib/content";
import { pagePath } from "@/lib/links";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [pages, projects] = await Promise.all([
    getPageSlugs(),
    getProjectCards(),
  ]);
  const paths = [
    ...pages.map(pagePath),
    ...projects.map((project) => `/projects/${project.slug}`),
  ];

  return paths.map((path) => ({
    url: new URL(path, siteConfig.url).toString(),
  }));
}
