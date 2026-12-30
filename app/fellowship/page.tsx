import type { Metadata } from "next";
import { WaitlistForm } from "../components/forms/WaitlistForm";
import { ArcTiles } from "../components/loupe/ArcTiles";
import { ButtonLink } from "../components/loupe/ButtonLink";
import { Faq } from "../components/loupe/Faq";
import { Icon, type IconName } from "../components/loupe/Icons";
import { SymbolPattern } from "../components/loupe/Logo";
import { Photo } from "../components/loupe/Photo";
import { PhotoTrio } from "../components/loupe/PhotoTrio";
import { SectionHead } from "../components/loupe/SectionHead";
import { SiteHeader } from "../components/loupe/SiteHeader";

export const metadata: Metadata = {
  title: "Fellowship",
  description:
    "A three-month, hands-on programme for university students. Build real things with engineers and designers beside you. Applications open 4 July 2027.",
};

const ANGLES = [
  90, 90, 180, 270, 0, 0, 270, 180, 90, 90, 270, 270, 270, 90, 90, 90, 270, 0,
  0, 90,
];

const PROGRAMME: { icon: IconName; title: string; text: string }[] = [
  {
    icon: "person",
    title: "A mentor who does this for a living",
    text: "They’ll read your code, look at your designs and tell you the truth kindly.",
  },
  {
    icon: "phone",
    title: "Live projects",
    text: "You’ll work on something people will use, with a deadline and a team.",
  },
  {
    icon: "speech",
    title: "A seat where decisions are made",
    text: "Sit in when we choose what to build, and ask why.",
  },
  {
    icon: "book",
    title: "Your turn to teach",
    text: "Explain something to the next person. You’ll find out how well you know it.",
  },
];

const DATES = [
  { when: "Now", text: "Join the waitlist, so you hear about it first." },
  {
    when: "4 July 2027",
    text: "Applications open. Tick the box if the fee would stop you joining.",
  },
  {
    when: "Three months",
    text: "You build, with engineers and designers beside you.",
  },
  {
    when: "After",
    text: "You leave with work to show, and people who can speak for you.",
  },
];

const QUESTIONS = [
  {
    question: "I can’t afford the fee. Should I still apply?",
    answer:
      "Yes. Three scholarships cover the whole fee. Tick the scholarship box when you apply. It won’t affect whether you get a place, and you’ll hear from us before you pay anything.",
  },
  {
    question: "What will I learn?",
    answer: "TypeScript, React, and how a team ships software together.",
  },
  {
    question: "What do I need?",
    answer: "To be a university student, and a laptop.",
  },
  {
    question: "Will I get a job at the end?",
    answer:
      "We can’t promise one. You’ll leave with work to show, practice at explaining it, and people who can speak for you.",
  },
];

export default function FellowshipPage() {
  return (
    <main>
      <section className="page-hero fellowship-hero">
        <SiteHeader />
        <span className="label-pill tone-spark">
          Applications open 4 July 2027
        </span>
        <h1>
          Learn it.
          <br />
          Then teach it.
        </h1>
        <p className="lead">
          The Loupe Fellowship is a three-month, hands-on programme for
          university students. You build real things, with engineers and
          designers beside you, until applying for a job in tech feels normal.
        </p>
        <ButtonLink href="#wait">Join the waitlist</ButtonLink>
        <div className="arc-panel">
          <ArcTiles rows={5} angles={ANGLES} />
        </div>
      </section>

      <div className="fellowship-facts">
        <Photo name="mentor" sizes="(max-width: 760px) 100vw, 50vw" />
        <div className="tone-spark fact">
          <b>3 months</b>
          <p>Mostly building</p>
        </div>
        <div className="tone-deep fact">
          <b>GHS 1,500</b>
          <p>To enrol</p>
        </div>
        <div className="tone-ice fact-pattern">
          <SymbolPattern />
        </div>
        <div className="tone-blue fact">
          <b>3 scholarships</b>
          <p>Covering the whole fee</p>
        </div>
      </div>

      <SectionHead
        title={
          <>
            Three months,
            <br />
            mostly building
          </>
        }
      />
      <div className="quartet">
        {PROGRAMME.map(({ icon, title, text }) => (
          <article key={title}>
            <Icon name={icon} />
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>

      <SectionHead
        title={
          <>
            How we
            <br />
            work together
          </>
        }
      />
      <PhotoTrio
        className="inset-section"
        items={[
          {
            photo: "two",
            title: "Nobody debugs alone.",
            text: "Stuck for an hour? Pull up a chair next to someone.",
          },
          {
            photo: "smile",
            title: "Two pairs of eyes on the hard bits.",
            text: "You’ll see how other people think, which is most of the lesson.",
          },
          {
            photo: "hands",
            title: "Work when you like. Ship when you said.",
            text: "Your hours are yours. Your deadline is shared.",
          },
        ]}
      />

      <div className="dates">
        {DATES.map(({ when, text }) => (
          <div key={when}>
            <b>{when}</b>
            <p>{text}</p>
          </div>
        ))}
      </div>

      <section className="statement">
        <h2>You don’t have to be good yet</h2>
        <p>
          You do have to be curious, and able to give it proper time. If you’ve
          started a tutorial and wondered how the real thing works, apply.
        </p>
      </section>
      <Faq title="Questions students ask" items={QUESTIONS} />

      <section className="form-panel" id="wait">
        <h2>Hear about it first</h2>
        <WaitlistForm />
      </section>
    </main>
  );
}
