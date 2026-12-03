import Link from "next/link";
import { CmsImage } from "@/components/cms/cms-image";
import { getSite } from "@/lib/content";
import { navItems, newTabProps } from "@/lib/links";

async function CopyrightYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function SiteFooter() {
  const site = await getSite();
  const { phone, email, address, siteName: name } = site;
  const nav = navItems(site.footerLinks);
  const phoneHref = `tel:${phone.replaceAll(" ", "")}`;

  return (
    <footer className="border-t bg-background">
      <div className="grid gap-10 px-gutter py-12 text-center md:grid-cols-3 md:items-center md:text-left">
        <Link href="/" className="justify-self-center md:justify-self-start">
          <CmsImage
            asset={{ ...site.logoFooter, alt: `${name} home` }}
            className="size-24 object-contain"
          />
        </Link>

        <nav aria-label="Footer">
          <ul className="flex justify-center gap-8 text-caption tracking-[1px] uppercase">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  {...newTabProps(item.openInNewTab)}
                  className="py-2 hover:text-brand"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <address className="flex flex-col items-center gap-2 not-italic md:items-end md:text-right">
          <a href={phoneHref} className="hover:text-brand">
            {phone}
          </a>
          <p className="max-w-72 text-muted-foreground">{address}</p>
          <a href={`mailto:${email}`} className="hover:text-brand">
            {email}
          </a>
        </address>
      </div>

      <div className="bg-surface px-gutter py-6 text-center text-caption text-muted-foreground md:text-left">
        © {name} <CopyrightYear />. All Rights Reserved.
      </div>
    </footer>
  );
}
