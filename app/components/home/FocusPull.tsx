"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import type { photos } from "@/lib/photos";
import { Arrow, LensRing } from "../loupe/Icons";
import { Photo } from "../loupe/Photo";
import { TransitionLink } from "../loupe/TransitionLink";

const LINES: {
  line: string;
  photo: keyof typeof photos;
  service: string;
  href: string;
  answer: string;
}[] = [
  {
    line: "I’ve got an idea.",
    photo: "pair",
    service: "Product design",
    href: "/services#design",
    answer: "We’ll make it clickable before you pay to build it.",
  },
  {
    line: "I’ve got designs.",
    photo: "two",
    service: "Product engineering",
    href: "/services#engineering",
    answer: "We’ll build them so they last.",
  },
  {
    line: "I need more hands.",
    photo: "laugh",
    service: "Extra hands",
    href: "/services#hands",
    answer: "We’ll join your team for a sprint, or for longer.",
  },
  {
    line: "Something’s not right.",
    photo: "mentor",
    service: "Technical review",
    href: "/services#review",
    answer: "We’ll find it, and tell you what to fix first.",
  },
];

/** The chosen line is sharp and the others blur. Runs once, then waits. */
export function FocusPull() {
  const [active, setActive] = useState(0);
  const section = useRef<HTMLElement>(null);
  const timer = useRef<ReturnType<typeof setInterval> | undefined>(undefined);
  const finished = useRef(false);

  const stop = useCallback(() => {
    finished.current = true;
    clearInterval(timer.current);
  }, []);

  const choose = (index: number) => {
    stop();
    setActive(index);
  };

  useEffect(() => {
    if (!section.current) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        if (finished.current) return;

        let step = 0;
        timer.current = setInterval(() => {
          step += 1;
          setActive(step % LINES.length);
          if (step === LINES.length) stop();
        }, 2300);
      },
      { threshold: 0.45 },
    );

    observer.observe(section.current);
    return () => {
      observer.disconnect();
      clearInterval(timer.current);
    };
  }, [stop]);

  return (
    <section
      className="focus-pull"
      data-active={active}
      ref={section}
      onPointerDown={stop}
    >
      <h2>Which one sounds like you?</h2>
      <div className="focus-lines">
        {LINES.map(({ line }, index) => (
          <button
            key={line}
            type="button"
            aria-pressed={index === active}
            style={{ "--blur": Math.abs(index - active) } as CSSProperties}
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") choose(index);
            }}
            onFocus={() => choose(index)}
            onClick={() => choose(index)}
          >
            {line}
          </button>
        ))}
      </div>
      <div className="focus-lens">
        {LINES.map(({ photo }, index) => (
          <Photo
            key={photo}
            name={photo}
            decorative
            sizes="(max-width: 760px) 50vw, 25vw"
            className={index === active ? "is-active" : undefined}
          />
        ))}
        <LensRing />
      </div>
      <div className="focus-answers">
        {LINES.map(({ service, href, answer }, index) => (
          <div key={service} className={index === active ? "is-active" : undefined}>
            <TransitionLink href={href}>
              {service}
              <Arrow />
            </TransitionLink>
            <p>{answer}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
