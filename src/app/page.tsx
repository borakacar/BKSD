import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageView } from "@/components/cms/page-view";
import { getPage } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPage("home");
  return pageMetadata({ seo: page?.seo ?? null, path: "/" });
}

export default async function HomePage() {
  const page = await getPage("home");
  if (!page) notFound();
  return <PageView page={page} />;
}
