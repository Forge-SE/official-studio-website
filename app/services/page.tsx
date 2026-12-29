import type { Metadata } from "next";
import { ClosingSection } from "../components/loupe/ClosingSection";
import { Faq } from "../components/loupe/Faq";
import { Icon, LensRing } from "../components/loupe/Icons";
import { SectionHead } from "../components/loupe/SectionHead";
import { SiteHeader } from "../components/loupe/SiteHeader";
import { DesignBuildHeadline } from "../components/services/DesignBuildHeadline";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Product design, product engineering, extra hands and technical reviews. Hire us for the whole product, one stubborn part of it, or a second pair of eyes.",
};

const SERVICES = [
  {
    id: "design",
    tone: "tone-ice",
    title: "Product design",
    lead: "Work out what it should be.",
    items: [
      "Flows",
      "A clickable prototype",
      "Final designs",
      "A design system your team can keep using",
    ],
  },
  {
    id: "engineering",
    tone: "tone-deep",
    title: "Product engineering",
    lead: "Build it so it lasts.",
    items: [
      "A working product",
      "Tests",
      "Documentation",
      "A setup your next engineer can understand",
    ],
  },
  {
    id: "hands",
    tone: "tone-spark",
    title: "Extra hands",
    lead: "Add people who care.",
    items: [
      "A teammate who can start on real work",
      "For a sprint, or for longer",
    ],
  },
  {
    id: "review",
    tone: "tone-blue",
    title: "Technical review",
    lead: "Find out what you’re standing on.",
    items: ["A written review", "Fixes, in the order we’d do them"],
  },
];

const TOOLS = [
  "Figma",
  "TypeScript",
  "React",
  "React Native",
  "GraphQL",
  "MongoDB",
  "Google Cloud",
  "Mapbox",
];

const STEPS = [
  {
    title: "We look closely",
    text: "You show us the product. We ask a lot of questions.",
  },
  {
    title: "We agree what matters",
    text: "One page: what we’re making, what it costs and when it’s due.",
  },
  {
    title: "We build in the open",
    text: "Every week, a link to something working.",
  },
  {
    title: "We hand it over properly",
    text: "The code, the files and the notes are yours.",
  },
];

const NEEDS = [
  {
    title: "Someone who can decide.",
    text: "One person who can say yes, so nothing waits for a meeting.",
  },
  {
    title: "The numbers, if you have them.",
    text: "Sign-ups, orders, complaints. Even the bad ones.",
  },
  {
    title: "The thing that worries you.",
    text: "Tell us on day one. It’s usually where we should start.",
  },
];

const QUESTIONS = [
  {
    question: "How much does it cost?",
    answer:
      "It depends on what you need. Give us a range on the form, and we’ll tell you honestly what it can cover.",
  },
  {
    question: "We already have a product. Can you take it on?",
    answer:
      "Yes. We usually start with a technical review, so nobody is surprised later.",
  },
  {
    question: "We only have an idea. Is that too early?",
    answer:
      "No. Product design is the cheapest place to find out if it works.",
  },
  {
    question: "Do we have to hire you for design and engineering?",
    answer: "No. Choose either one. They tend to come out better together.",
  },
  {
    question: "Where are you?",
    answer:
      "Our office is on Barnes Road in Accra, and our team works from Ghana, Nigeria and Texas. We’re happy to work with you wherever you are.",
  },
  {
    question: "Who owns the work?",
    answer: "You do, once it’s paid for.",
  },
  {
    question: "What if we change our minds halfway?",
    answer:
      "People do. We’ll tell you what it changes about the time and the cost before we touch anything.",
  },
  {
    question: "Will our own engineers be able to take over?",
    answer:
      "That’s the plan from the start. The code, the files and the notes are yours, and we walk your team through all of it.",
  },
];

export default function ServicesPage() {
  return (
    <main>
      <section className="page-hero">
        <SiteHeader />
        <DesignBuildHeadline />
        <p className="lead">
          Hire us for the whole product, one stubborn part of it, or a second
          pair of eyes.
        </p>
      </section>

      <div className="service-grid">
        {SERVICES.map(({ id, tone, title, lead, items }, index) => (
          <section key={id} id={id} className={tone}>
            <div className="focus-ring" data-active={index}>
              <LensRing />
            </div>
            <h2>{title}</h2>
            <p className="service-lead">{lead}</p>
            <ul>
              {items.map((item) => (
                <li key={item}>
                  <Icon name="check" />
                  {item}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <section className="tools-panel">
        <h2>What we build with</h2>
        <p>Tools we know well enough to argue about.</p>
        <ul>
          {TOOLS.map((tool) => (
            <li key={tool}>{tool}</li>
          ))}
        </ul>
      </section>

      <SectionHead title="How a project runs" />
      <div className="project-steps">
        {STEPS.map(({ title, text }) => (
          <section key={title}>
            <h3>{title}</h3>
            <p>{text}</p>
          </section>
        ))}
      </div>

      <section className="statement needs">
        <h2>What we need from you</h2>
        <ul>
          {NEEDS.map(({ title, text }) => (
            <li key={title}>
              <b>{title}</b>
              {text}
            </li>
          ))}
        </ul>
      </section>

      <Faq title="Questions founders ask" items={QUESTIONS} />
      <ClosingSection />
    </main>
  );
}
