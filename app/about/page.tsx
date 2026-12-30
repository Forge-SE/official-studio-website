import type { Metadata } from "next";
import Image, { type StaticImageData } from "next/image";
import { CONTACT } from "@/lib/site";
import frederickPhoto from "@/public/noble.png";
import davidPhoto from "@/public/team/david-cann.jpg";
import selasiePhoto from "@/public/team/selasie-sepenu.jpg";
import { DrawnSymbol } from "../components/about/DrawnSymbol";
import { LoupeStory } from "../components/about/LoupeStory";
import { Values } from "../components/about/Values";
import { ClosingSection } from "../components/loupe/ClosingSection";
import { LoupeSymbol } from "../components/loupe/Logo";
import { Photo } from "../components/loupe/Photo";
import { SectionHead } from "../components/loupe/SectionHead";
import { SiteHeader } from "../components/loupe/SiteHeader";

export const metadata: Metadata = {
  title: "About",
  description:
    "Forge Studios is now Loupe Studios. Meet the team, and find out why we named ourselves after the lens experts use to see how well something is made.",
};

// TODO: add the VP Finance once their details are confirmed.
// Leaders without a photo show the Loupe symbol on their backdrop colour.
const MANAGEMENT: {
  firstName: string;
  lastName: string;
  role: string;
  /** Colour of the name plate. */
  tone: string;
  backdrop?: string;
  photo?: StaticImageData;
  /** Where to crop, as a CSS object-position. Defaults to the top. */
  crop?: string;
}[] = [
  {
    firstName: "Selasie",
    lastName: "Sepenu",
    role: "Chief Executive Officer and Chief Technology Officer",
    tone: "tone-blue",
    photo: selasiePhoto,
    crop: "50% 60%",
  },
  {
    firstName: "David",
    lastName: "Cann",
    role: "Chief Operating Officer",
    tone: "tone-spark",
    photo: davidPhoto,
  },
  {
    firstName: "Favour",
    lastName: "Mabdouku",
    role: "Chief Product Officer",
    tone: "tone-deep",
    backdrop: "tone-ice",
  },
  {
    firstName: "Ishmael",
    lastName: "Boye",
    role: "Chief Financial Officer",
    tone: "tone-ice",
    backdrop: "tone-deep",
  },
  {
    firstName: "Frederick",
    lastName: "Noble",
    role: "Head of Growth, Sales",
    tone: "tone-blue",
    photo: frederickPhoto,
  },
  {
    firstName: "Maame",
    lastName: "Sarpongmaa",
    role: "Head of Growth, Marketing",
    tone: "tone-spark",
    backdrop: "tone-blue",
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

      <LoupeStory />

      <SectionHead
        title={
          <>
            What we
            <br />
            care about
          </>
        }
      />
      <Values />

      <section className="statement">
        <h2>We build our own things too</h2>
        <p>
          It keeps us honest. When you run a product yourself, you find out
          quickly which corners shouldn’t have been cut. Ovaal runs restaurants.
          Noma looks after company spending.
        </p>
      </section>

      <SectionHead title="Our management team">
        Good people, close up.
      </SectionHead>
      <div className="team-grid">
        {MANAGEMENT.map((leader) => (
          <article key={leader.lastName} className="team-card">
            <div className={`team-photo ${leader.backdrop ?? ""}`}>
              {leader.photo ? (
                <Image
                  src={leader.photo}
                  alt={`Portrait of ${leader.firstName} ${leader.lastName}`}
                  style={{ objectPosition: leader.crop }}
                  sizes="(max-width: 760px) 100vw, 33vw"
                />
              ) : (
                <LoupeSymbol />
              )}
            </div>
            <div className={`name-plate ${leader.tone}`}>
              <h3>
                {leader.firstName} <span>{leader.lastName}</span>
              </h3>
              <p>{leader.role}</p>
              <LoupeSymbol height={30} />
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
