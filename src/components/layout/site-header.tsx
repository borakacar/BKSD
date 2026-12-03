import Link from "next/link";
import { Suspense } from "react";
import { CmsImage } from "@/components/cms/cms-image";
import { MobileNav } from "@/components/layout/mobile-nav";
import { NavLink } from "@/components/layout/nav-link";
import { getSite } from "@/lib/content";
import { navItems } from "@/lib/links";

export async function SiteHeader() {
  const site = await getSite();
  const items = navItems(site.headerLinks);

  return (
    <header
      // Stays above the cards while they animate.
      style={{ viewTransitionName: "site-header" }}
      className="sticky top-0 z-40 border-b bg-background/75 backdrop-blur-md">
      <div className="flex h-(--header-height) items-center justify-between px-4 lg:px-[5%]">
        <Link href="/" className="flex h-full items-center lg:border-x lg:px-8">
          <CmsImage
            asset={{ ...site.logoHeader, alt: `${site.siteName} home` }}
            preload
            className="size-10 object-contain lg:size-14"
          />
        </Link>

        <nav aria-label="Main" className="hidden h-full lg:block">
          <ul className="flex h-full items-center gap-12 border-x px-10 xl:gap-20">
            {items.map((item) => (
              <li key={item.href}>
                {/* usePathname needs a boundary on dynamic routes */}
                <Suspense fallback={null}>
                  <NavLink {...item} />
                </Suspense>
              </li>
            ))}
          </ul>
        </nav>

        <MobileNav items={items} />
      </div>
    </header>
  );
}
