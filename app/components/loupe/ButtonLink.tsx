import type { ReactNode } from "react";
import { Arrow } from "./Icons";
import { TransitionLink } from "./TransitionLink";

type ButtonLinkProps = {
  href: string;
  tone?: "white" | "outline" | "blue";
  children: ReactNode;
};

const tones = {
  white: "button-white",
  outline: "button-outline",
  blue: "tone-blue",
};

export function ButtonLink({
  href,
  tone = "white",
  children,
}: ButtonLinkProps) {
  const className = `button ${tones[tone]}`;
  const content = (
    <>
      {children}
      <Arrow />
    </>
  );

  return href.startsWith("#") ? (
    <a className={className} href={href}>
      {content}
    </a>
  ) : (
    <TransitionLink className={className} href={href}>
      {content}
    </TransitionLink>
  );
}
