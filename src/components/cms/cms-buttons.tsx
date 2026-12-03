import Link from "next/link";
import { Button } from "@/components/ui/button";
import type { ButtonBlock } from "@/lib/content";
import { buttonHref, newTabProps } from "@/lib/links";
import { cn } from "@/lib/utils";

const VARIANTS = {
  primary: "default",
  outline: "outline",
  text: "link",
} as const;

export function CmsButtons({
  buttons,
  className,
}: {
  buttons: ButtonBlock[];
  className?: string;
}) {
  const links = buttons.flatMap((button) => {
    const href = buttonHref(button);
    return href ? [{ ...button, href }] : [];
  });
  if (links.length === 0) return null;

  return (
    <ul className={cn("mt-8 flex flex-wrap justify-center gap-4", className)}>
      {links.map((button) => (
        <li key={button.id}>
          <Button asChild size="lg" variant={VARIANTS[button.style]}>
            <Link href={button.href} {...newTabProps(button.openInNewTab)}>
              {button.label}
              {button.openInNewTab && (
                <span className="sr-only"> (opens in a new tab)</span>
              )}
            </Link>
          </Button>
        </li>
      ))}
    </ul>
  );
}
