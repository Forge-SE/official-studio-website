"use client";

import { useEffect, useRef, type ReactNode } from "react";

const MAGNIFY = 1.7;

/** A lens over the headline. It wanders until you take it. */
export function LensHeadline({ children }: { children: ReactNode }) {
  const headline = useRef<HTMLHeadingElement>(null);
  const lens = useRef<HTMLDivElement>(null);
  const copy = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const title = headline.current;
    const glass = lens.current;
    const magnified = copy.current;
    if (!title || !glass || !magnified) return;

    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let held = false;
    let frame = 0;
    let mounted = true;

    const padding = () => {
      const style = getComputedStyle(title);
      return {
        left: parseFloat(style.paddingLeft),
        top: parseFloat(style.paddingTop),
        fontSize: style.fontSize,
      };
    };

    const place = (x: number, y: number) => {
      const half = glass.offsetWidth / 2;
      const { left, top, fontSize } = padding();

      glass.style.left = `${title.offsetLeft + x - half}px`;
      glass.style.top = `${title.offsetTop + y - half}px`;
      magnified.style.fontSize = fontSize;
      magnified.style.transform = `translate(${half - (x - left) * MAGNIFY}px, ${half - (y - top) * MAGNIFY}px) scale(${MAGNIFY})`;
    };

    const wander = (time: number) => {
      if (!mounted) return;
      if (!held) {
        const { left, top } = padding();
        place(
          left + magnified.offsetWidth * (0.42 + 0.34 * Math.sin(time / 2300)),
          top +
            (title.offsetHeight - top) * (0.5 + 0.24 * Math.sin(time / 1500)),
        );
      }
      if (!still) frame = requestAnimationFrame(wander);
    };

    const take = (event: PointerEvent) => {
      held = true;
      const box = title.getBoundingClientRect();
      place(event.clientX - box.left, event.clientY - box.top);
    };
    const release = () => {
      held = false;
    };

    document.fonts.ready.then(() => {
      if (mounted) frame = requestAnimationFrame(wander);
    });
    title.addEventListener("pointermove", take);
    title.addEventListener("pointerleave", release);

    return () => {
      mounted = false;
      cancelAnimationFrame(frame);
      title.removeEventListener("pointermove", take);
      title.removeEventListener("pointerleave", release);
    };
  }, []);

  return (
    <>
      <h1 className="lens-headline" ref={headline}>
        {children}
      </h1>
      <div className="headline-lens" ref={lens} aria-hidden="true">
        <h1 ref={copy}>{children}</h1>
      </div>
    </>
  );
}
