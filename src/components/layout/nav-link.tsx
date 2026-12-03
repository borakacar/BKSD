"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { newTabProps } from "@/lib/links";
import { cn } from "@/lib/utils";

export type NavItem = { label: string; href: string; openInNewTab: boolean };

export function NavLink({ href, label, openInNewTab }: NavItem) {
  const pathname = usePathname();
  const active = pathname === href || pathname.startsWith(`${href}/`);

  return (
    <Link
      href={href}
      {...newTabProps(openInNewTab)}
      aria-current={active ? "page" : undefined}
      className="group flex flex-col items-center gap-2 py-3 text-label tracking-[1px] uppercase"
    >
      <span className="text-muted-foreground transition-colors group-hover:text-foreground">
        {label}
      </span>
      <span aria-hidden className="flex h-px w-24 justify-center bg-input">
        <span
          className={cn(
            "h-px bg-brand transition-[width] duration-300 group-hover:w-full group-focus-visible:w-full",
            active ? "w-full" : "w-0",
          )}
        />
      </span>
    </Link>
  );
}
