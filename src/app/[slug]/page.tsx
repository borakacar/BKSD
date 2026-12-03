import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageView } from "@/components/cms/page-view";
import { getPage, getPageSlugs } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

export const instant = false;

export async function generateStaticParams() {
  const slugs = await getPageSlugs();
  return slugs.filter((slug) => slug !== "home").map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[slug]">): Promise<Metadata> {
  const page = await getPage((await params).slug);
  if (!page) return {};
  return pageMetadata({
    seo: page.seo,
    path: `/${page.slug}`,
    title: page.title,
  });
}

export default async function ContentPage({ params }: PageProps<"/[slug]">) {
  const { slug } = await params;
  const page = slug === "home" ? null : await getPage(slug);
  if (!page) notFound();
  return <PageView page={page} />;
}
