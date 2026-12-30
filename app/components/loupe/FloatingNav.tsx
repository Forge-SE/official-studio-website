"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV_LINKS, START_LINK } from "@/lib/site";
import { LoupeSymbol } from "./Logo";
import { TransitionLink } from "./TransitionLink";

/** Menu that comes back when you scroll up. Starts hidden on every page. */
export function FloatingNav() {
  return <FloatingNavBar key={usePathname()} />;
}

function FloatingNavBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let last = window.scrollY;

    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) > 6) {
        setVisible(y < last && y > 500);
        last = y;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`floating-nav${visible ? " is-visible" : ""}`}
      aria-label="Quick menu"
    >
      <TransitionLink href="/" aria-label="Loupe home">
        <LoupeSymbol color="#1447FF" />
      </TransitionLink>
      {NAV_LINKS.map(({ label, href }) => (
        <TransitionLink key={href} href={href}>
          {label}
        </TransitionLink>
      ))}
      <TransitionLink className="pill" href={START_LINK.href}>
        {START_LINK.label}
      </TransitionLink>
    </nav>
  );
}
