"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  useEffect,
  type AnchorHTMLAttributes,
  type MouseEvent,
} from "react";

let finishTransition: (() => void) | null = null;

/** Tells a running page transition that the next page is on screen. */
export function PageTransitionListener() {
  const pathname = usePathname();

  useEffect(() => {
    finishTransition?.();
    finishTransition = null;
  }, [pathname]);

  return null;
}

type TransitionLinkProps = Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  "href"
> & { href: string };

/** A Next link that zooms into the next page where the browser supports it. */
export function TransitionLink({
  href,
  onClick,
  ...props
}: TransitionLinkProps) {
  const router = useRouter();
  const pathname = usePathname();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);

    const opensElsewhere =
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey;

    if (
      event.defaultPrevented ||
      opensElsewhere ||
      href.split("#")[0] === pathname ||
      !("startViewTransition" in document) ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    event.preventDefault();
    document.startViewTransition(
      () =>
        new Promise<void>((resolve) => {
          finishTransition = resolve;
          router.push(href);
          // Never hold the page still for a slow load.
          setTimeout(resolve, 1500);
        }),
    );
  };

  return <Link href={href} onClick={handleClick} {...props} />;
}
