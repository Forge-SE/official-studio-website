import type { Metadata } from "next";
import { OPEN_ROLES } from "@/lib/roles";
import { LocalClock } from "../components/careers/LocalClock";
import { CareersForm } from "../components/forms/CareersForm";
import { ButtonLink } from "../components/loupe/ButtonLink";
import { Icon } from "../components/loupe/Icons";
import { PhotoTrio } from "../components/loupe/PhotoTrio";
import { SectionHead } from "../components/loupe/SectionHead";
import { SiteHeader } from "../components/loupe/SiteHeader";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "What it’s like to work at Loupe Studios, and any roles we have open. We’re a small, remote team that cares how things are made.",
};

const OFFICES = [
  { place: "Ghana", timeZone: "Africa/Accra" },
  { place: "Nigeria", timeZone: "Africa/Lagos" },
  { place: "Texas", timeZone: "America/Chicago" },
];

const isHiring = OPEN_ROLES.length > 0;

export default function CareersPage() {
  return (
    <main className="page-careers">
      <section className="page-hero">
        <SiteHeader />
        <h1>
          Work when you like.
          <br />
          Ship when you said.
        </h1>
        <p className="lead">
          We’re a small, remote team that cares how things are made. If you’ve
          ever fixed something nobody asked you to fix, you’ll like it here.
        </p>
        {isHiring && <ButtonLink href="#roles">See open roles</ButtonLink>}
        <div className="clocks">
          {OFFICES.map(({ place, timeZone }) => (
            <div key={place}>
              <span>{place}</span>
              <LocalClock timeZone={timeZone} />
            </div>
          ))}
        </div>
      </section>

      <PhotoTrio
        className="inset-section"
        items={[
          {
            photo: "two",
            title: "You’ll own things early.",
            text: "A whole feature, from the first question to the release.",
          },
          {
            photo: "smile",
            title: "You’ll hear back quickly.",
            text: "Feedback comes the same week, while you still remember what you were thinking.",
          },
          {
            photo: "laugh",
            title: "You’ll be close to the decisions.",
            text: "You’ll know why we’re building it, and you can disagree.",
          },
        ]}
      />

      {isHiring ? (
        <>
          <SectionHead id="roles" title="Open roles">
            These are internships, currently unpaid, and remote.
          </SectionHead>
          <div className="roles">
            {OPEN_ROLES.map(({ title, summary, work, needs }, index) => (
              <details key={title} open={index === 0}>
                <summary>
                  <h3>{title}</h3>
                  <span>{summary}</span>
                  <Icon name="plus" />
                </summary>
                <div>
                  <p>
                    <b>You’ll do</b>
                    {work}
                  </p>
                  <p>
                    <b>You’ll need</b>
                    {needs}
                  </p>
                  <ButtonLink href="#apply" tone="blue">
                    Apply
                  </ButtonLink>
                </div>
              </details>
            ))}
          </div>

          <section className="form-panel" id="apply">
            <h2>Show us something you made</h2>
            <CareersForm />
          </section>
        </>
      ) : (
        <SectionHead id="roles" title="No open roles right now">
          We’re not hiring at the moment. When that changes, we’ll list the
          roles here.
        </SectionHead>
      )}
    </main>
  );
}
