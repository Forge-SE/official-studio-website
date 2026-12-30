"use client";

import { useState } from "react";
import type { photos } from "@/lib/photos";
import { Arrow } from "../loupe/Icons";
import { Photo } from "../loupe/Photo";
import { TransitionLink } from "../loupe/TransitionLink";

const SITUATIONS: {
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

/** Each situation links to the service that fits. The photo follows the row in use. */
export function ServiceFinder() {
  const [active, setActive] = useState(0);

  return (
    <section className="service-finder">
      <div className="finder-copy">
        <h2>Which one sounds like you?</h2>
        <ul>
          {SITUATIONS.map(({ line, service, href, answer }, index) => (
            <li key={service}>
              <TransitionLink
                href={href}
                onPointerEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
              >
                <b>{line}</b>
                <span>
                  <strong>{service}</strong>
                  {answer}
                </span>
                <Arrow />
              </TransitionLink>
            </li>
          ))}
        </ul>
      </div>
      <div className="finder-photos">
        {SITUATIONS.map(({ photo }, index) => (
          <Photo
            key={photo}
            name={photo}
            decorative
            sizes="(max-width: 760px) 100vw, 40vw"
            className={index === active ? "is-active" : undefined}
          />
        ))}
      </div>
    </section>
  );
}
