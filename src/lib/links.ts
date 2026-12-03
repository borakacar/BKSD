import type { ButtonBlock } from "@/lib/content";

export const pagePath = (slug: string) => (slug === "home" ? "/" : `/${slug}`);

// Editors type URLs by hand, so schemes such as javascript: are refused.
const SAFE_URL = /^(https?:\/\/|mailto:|tel:|\/(?!\/)|#)/i;

/** Where a button points, or null when its target is not filled in. */
export function buttonHref(button: ButtonBlock): string | null {
  if (button.linkType === "page") {
    return button.page ? pagePath(button.page.slug) : null;
  }
  if (button.linkType === "project") {
    return button.project ? `/projects/${button.project.slug}` : null;
  }
  const url = button.url?.trim();
  return url && SAFE_URL.test(url) ? url : null;
}

export const newTabProps = (openInNewTab: boolean) =>
  openInNewTab ? { target: "_blank", rel: "noopener noreferrer" } : {};

/** Menu buttons that have a target. */
export const navItems = (buttons: ButtonBlock[]) =>
  buttons.flatMap((button) => {
    const href = buttonHref(button);
    return href
      ? [{ label: button.label, href, openInNewTab: button.openInNewTab }]
      : [];
  });
