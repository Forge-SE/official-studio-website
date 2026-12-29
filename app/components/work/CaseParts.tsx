import type { ReactNode } from "react";
import type { photos } from "@/lib/photos";
import { Arrow } from "../loupe/Icons";
import { Photo } from "../loupe/Photo";
import { SiteHeader } from "../loupe/SiteHeader";
import { TransitionLink } from "../loupe/TransitionLink";

type CaseHeroProps = {
  name: string;
  title: string;
  intro: string;
  facts: [term: string, detail: string][];
  children: ReactNode;
};

export function CaseHero({ name, title, intro, facts, children }: CaseHeroProps) {
  return (
    <section className="page-hero case-hero">
      <SiteHeader />
      <p className="breadcrumb">
        <TransitionLink href="/work">Work</TransitionLink> / {name}
      </p>
      <h1>{title}</h1>
      <div className="case-summary">
        <p>{intro}</p>
        <dl>
          {facts.map(([term, detail]) => (
            <div key={term}>
              <dt>{term}</dt>
              <dd>{detail}</dd>
            </div>
          ))}
        </dl>
      </div>
      {children}
    </section>
  );
}

type FeatureProps = {
  title: string;
  text: string;
  tone: "blue" | "ice" | "deep";
  reverse?: boolean;
};

const featureClass = (kind: string, { tone, reverse }: FeatureProps) =>
  `feature ${kind} tone-${tone}${reverse ? " feature-reverse" : ""}`;

function FeatureCopy({ title, text }: FeatureProps) {
  return (
    <div className="feature-copy">
      <h2>{title}</h2>
      <p>{text}</p>
    </div>
  );
}

export function PhotoFeature({
  photo,
  ...feature
}: FeatureProps & { photo: keyof typeof photos }) {
  return (
    <section className={featureClass("feature-photo", feature)}>
      <FeatureCopy {...feature} />
      <Photo name={photo} sizes="(max-width: 760px) 100vw, 62vw" />
    </section>
  );
}

export function DiagramFeature({
  children,
  ...feature
}: FeatureProps & { children: ReactNode }) {
  return (
    <section className={featureClass("feature-diagram", feature)}>
      <FeatureCopy {...feature} />
      {children}
    </section>
  );
}

export function ProgressSteps({
  steps,
  current,
}: {
  steps: string[];
  current: string;
}) {
  return (
    <ol className="progress-steps">
      {steps.map((step) => (
        <li key={step} className={step === current ? "is-active" : undefined}>
          {step}
        </li>
      ))}
    </ol>
  );
}

export function WordStack({ words }: { words: string[] }) {
  return (
    <div className="word-stack">
      {words.map((word) => (
        <b key={word}>{word}</b>
      ))}
    </div>
  );
}

export function FactList({ facts }: { facts: [term: string, detail: string][] }) {
  return (
    <dl className="fact-list">
      {facts.map(([term, detail]) => (
        <div key={term}>
          <dt>{term}</dt>
          <dd>{detail}</dd>
        </div>
      ))}
    </dl>
  );
}

export function FeatureLists({
  groups,
  short = false,
}: {
  groups: { title: string; items: string[] }[];
  short?: boolean;
}) {
  return (
    <div className={`feature-lists${short ? " feature-lists-short" : ""}`}>
      {groups.map(({ title, items }) => (
        <section key={title}>
          <h3>{title}</h3>
          <ul>
            {items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

export function NextProject({ name, href }: { name: string; href: string }) {
  return (
    <TransitionLink className="next-project" href={href}>
      <span>Next, look closely at</span>
      <b>
        {name}
        <Arrow />
      </b>
    </TransitionLink>
  );
}
