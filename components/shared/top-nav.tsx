"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { MaterialIcon } from "@/components/shared/material-icon";
import { homepageContent } from "@/lib/site-content";
import type { NavItem } from "@/lib/content-types";

const navItems: NavItem[] = [
  { href: "/projects", label: "Work" },
  { href: "/#experience", label: "Experience" },
  { href: "/blog", label: "Writing" },
  { href: "/#hire", label: "Hire" },
];

const NAV_CTA_LABEL = "Download CV";

/** True on the page a nav link opens and on the pages under it, e.g. /projects/geofix for /projects. */
function isCurrent(pathname: string, href: string): boolean {
  return !href.includes("#") && (pathname === href || pathname.startsWith(`${href}/`));
}

export function TopNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="top-0 z-50 bg-surface-container-lowest border-b border-outline-variant">
      <nav className="flex justify-between items-center w-full px-margin-mobile md:px-margin-desktop py-6 max-w-max-width mx-auto">
        <Link href="/" className="tap-target whitespace-nowrap font-headline-lg-mobile text-headline-lg-mobile font-bold tracking-tighter text-primary">
          {homepageContent.brand}
        </Link>

        <div className="hidden xl:flex gap-8 whitespace-nowrap items-center">
          {navItems.map((item) => (
            <a
              key={item.label}
              aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
              className="tap-target font-label-bold text-label-bold uppercase tracking-widest text-secondary hover:text-primary aria-[current=page]:text-primary transition-colors duration-200"
              href={item.href}
            >
              {item.label}
            </a>
          ))}

          <a
            href={homepageContent.navCta.href}
            className="tap-target bg-primary text-on-primary px-6 py-2 font-label-bold text-label-bold uppercase tracking-widest hover:bg-secondary transition-colors duration-300"
            target="_blank"
            rel="noopener noreferrer"
          >
            {NAV_CTA_LABEL}
          </a>
        </div>

        <button className="tap-target xl:hidden text-primary" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-label="Toggle menu">
          <MaterialIcon icon={open ? "close" : "menu"} className="text-primary" />
        </button>
      </nav>

      {open ? (
        <div className="xl:hidden border-t border-outline-variant px-margin-mobile md:px-margin-desktop pb-6 flex flex-col bg-surface-container-lowest">
          {navItems.map((item) => (
            <a
              key={`mobile-${item.label}`}
              aria-current={isCurrent(pathname, item.href) ? "page" : undefined}
              className="py-3 font-label-bold text-label-bold uppercase tracking-widest text-secondary hover:text-primary aria-[current=page]:text-primary transition-colors duration-200"
              href={item.href}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a
            href={homepageContent.navCta.href}
            className="mt-2 bg-primary text-on-primary px-6 py-3 font-label-bold text-label-bold uppercase tracking-widest text-center"
            onClick={() => setOpen(false)}
            target="_blank"
            rel="noopener noreferrer"
          >
            {NAV_CTA_LABEL}
          </a>
        </div>
      ) : null}
    </header>
  );
}
