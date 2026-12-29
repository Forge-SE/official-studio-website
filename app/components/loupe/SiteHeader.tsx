"use client";

import { usePathname } from "next/navigation";
import { useRef } from "react";
import { CAREERS_LINK, NAV_LINKS, START_LINK } from "@/lib/site";
import { LoupeLogo } from "./Logo";
import { TransitionLink } from "./TransitionLink";

export function SiteHeader() {
  const pathname = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);

  const current = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`) ? "page" : undefined;

  return (
    <header className="site-header">
      <TransitionLink className="logo-link" href="/" aria-label="Loupe home">
        <LoupeLogo height={34} />
      </TransitionLink>
      <nav aria-label="Main">
        {NAV_LINKS.map(({ label, href }) => (
          <TransitionLink key={href} href={href} aria-current={current(href)}>
            {label}
          </TransitionLink>
        ))}
      </nav>
      <TransitionLink className="pill" href={START_LINK.href}>
        {START_LINK.label}
      </TransitionLink>
      <details className="mobile-menu" ref={menu}>
        <summary>Menu</summary>
        <div>
          {[...NAV_LINKS, CAREERS_LINK].map(({ label, href }) => (
            <TransitionLink
              key={href}
              href={href}
              aria-current={current(href)}
              onClick={() => menu.current?.removeAttribute("open")}
            >
              {label}
            </TransitionLink>
          ))}
        </div>
      </details>
    </header>
  );
}
