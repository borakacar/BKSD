import { PageIntro } from "@/components/cms/page-intro";
import { Sections } from "@/components/cms/sections";
import { SectionBreak } from "@/components/layout/section-break";
import type { Page } from "@/lib/content";

export function PageView({ page }: { page: Page }) {
  return (
    <>
      <PageIntro page={page} />
      <Sections
        sections={page.sections}
        label={page.title}
        hasIntro={page.headingDisplay !== "hidden"}
      />
      <SectionBreak />
    </>
  );
}
