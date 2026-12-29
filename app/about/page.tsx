import type { Metadata } from "next";
import { CONTACT } from "@/lib/site";
import { DrawnSymbol } from "../components/about/DrawnSymbol";
import { ClosingSection } from "../components/loupe/ClosingSection";
import { LoupeSymbol } from "../components/loupe/Logo";
import { Photo } from "../components/loupe/Photo";
import { SectionHead } from "../components/loupe/SectionHead";
import { SiteHeader } from "../components/loupe/SiteHeader";
import { TransitionLink } from "../components/loupe/TransitionLink";

export const metadata: Metadata = {
  title: "About",
  description:
    "Forge Studios is now Loupe Studios. Meet the team, and find out why we named ourselves after the lens experts use to see how well something is made.",
};

const VALUES = [
  {
    tone: "tone-ice",
    title: "Care about the unseen parts",
    text: "The backend gets the same attention as the interface.",
  },
  {
    tone: "tone-blue",
    title: "Freedom, with standards",
    text: "Work when you like. Ship when you said.",
  },
  {
    tone: "tone-deep",
    title: "Stay curious",
    text: "Ask one more question before opening Figma or the editor.",
  },
  {
    tone: "tone-spark",
    title: "Bring people up",
    text: "Teach what we know, openly.",
  },
];

// TODO: add the VP Finance once their details are confirmed.
const TEAM = [
  {
    tone: "tone-blue",
    name: "Selasie Sepenu",
    role: "Chief Executive Officer and Chief Technology Officer",
  },
  {
    tone: "tone-ice",
    name: "Sir David Cann",
    role: "Chief Operating Officer",
  },
  {
    tone: "tone-deep",
    name: "Favour Mabdouku",
    role: "Chief Product Officer",
  },
  {
    tone: "tone-ice",
    name: "Ishmael Boye",
    role: "Chief Financial Officer",
  },
  {
    tone: "tone-blue",
    name: "Frederick Noble",
    role: "Head of Growth, Sales",
  },
  {
    tone: "tone-spark",
    name: "Maame Sarpongmaa",
    role: "Head of Growth, Marketing",
  },
];

export default function AboutPage() {
  return (
    <main>
      <section className="page-hero about-hero">
        <SiteHeader />
        <DrawnSymbol />
        <h1>We like the parts nobody looks at.</h1>
        <p className="lead">
          Then we make sure they’re good, in case somebody does.
        </p>
      </section>

      <section className="why-loupe">
        <div>
          <h2>Why Loupe?</h2>
          <p>
            Forge Studios is now Loupe Studios. A loupe is the small lens
            experts use to see how well something is made. That’s the standard we
            want our work held to.
          </p>
          <p className="muted">Say it like “loop”. Spell it L-O-U-P-E.</p>
        </div>
        <Photo name="hands" sizes="(max-width: 760px) 100vw, 50vw" />
      </section>

      <SectionHead
        title={
          <>
            What we
            <br />
            care about
          </>
        }
      />
      <div className="value-grid">
        {VALUES.map(({ tone, title, text }) => (
          <section key={title} className={tone}>
            <h3>{title}</h3>
            <p>{text}</p>
          </section>
        ))}
      </div>

      <section className="statement">
        <h2>We build our own things too</h2>
        <p>
          It keeps us honest. When you run a product yourself, you find out
          quickly which corners shouldn’t have been cut.{" "}
          <TransitionLink href="/work/ovaal">
            <u>Ovaal</u>
          </TransitionLink>{" "}
          runs restaurants.{" "}
          <TransitionLink href="/work/noma">
            <u>Noma</u>
          </TransitionLink>{" "}
          looks after company spending.
        </p>
      </section>

      <SectionHead
        title={
          <>
            Good people,
            <br />
            close up.
          </>
        }
      />
      <div className="team-grid">
        {TEAM.map(({ tone, name, role }) => (
          <article key={name} className={tone}>
            <LoupeSymbol height={420} />
            <div>
              <h3>{name}</h3>
              <p>{role}</p>
            </div>
          </article>
        ))}
      </div>

      <section className="visit">
        <Photo name="laugh" sizes="100vw" />
        <div>
          <h2>Come and say hello</h2>
          <p>Barnes Road, Accra, Ghana</p>
          <p>
            The office is in Accra. The team works from Ghana, Nigeria and
            Texas.
          </p>
          <p>
            <a href={`mailto:${CONTACT.email}`}>
              <b>{CONTACT.email}</b>
            </a>
          </p>
        </div>
      </section>
      <ClosingSection />
    </main>
  );
}
