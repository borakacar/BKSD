import { IntroWords } from "@/components/motion/intro-words";
import { PageHeading } from "@/components/typography/page-heading";
import type { Page } from "@/lib/content";

/** The page's only h1. Sections never render one. */
export function PageIntro({ page }: { page: Page }) {
  const { heading, headingDisplay, headingHighlight } = page;

  if (headingDisplay === "hidden") {
    return <PageHeading className="sr-only">{heading}</PageHeading>;
  }

  if (headingDisplay === "label") {
    return (
      <div className="px-gutter pt-12 lg:pt-20">
        <PageHeading className="mx-auto text-center text-label tracking-[2px] text-muted-foreground uppercase">
          {heading}
        </PageHeading>
      </div>
    );
  }

  const [before, after] = headingHighlight
    ? heading.split(headingHighlight)
    : [heading];
  const words = (value: string) => value.trim().split(" ").filter(Boolean);

  return (
    <div className="px-gutter pt-12 lg:pt-24">
      <PageHeading className="max-w-[49rem] lg:ml-7">
        {after === undefined ? (
          <IntroWords text={heading} />
        ) : (
          <>
            <IntroWords text={before.trim()} />
            <IntroWords
              text={headingHighlight!}
              startIndex={words(before).length}
              className="text-brand"
            />
            <IntroWords
              text={after.trim()}
              startIndex={
                words(before).length + words(headingHighlight!).length
              }
            />
          </>
        )}
      </PageHeading>
    </div>
  );
}
