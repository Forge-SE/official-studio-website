import { FocusPull } from "./components/home/FocusPull";
import { LayerQuestions } from "./components/home/LayerQuestions";
import { OrderLayers } from "./components/home/OrderLayers";
import { ZoomOpening } from "./components/home/ZoomOpening";
import { ButtonLink } from "./components/loupe/ButtonLink";
import { CaseCards } from "./components/loupe/CaseCards";
import { ClosingSection } from "./components/loupe/ClosingSection";
import { LoupeLogo } from "./components/loupe/Logo";
import { Photo } from "./components/loupe/Photo";
import { PhotoTrio } from "./components/loupe/PhotoTrio";
import { SectionHead } from "./components/loupe/SectionHead";
import { TransitionLink } from "./components/loupe/TransitionLink";

export default function Home() {
  return (
    <main className="page-home">
      <TransitionLink className="announcement" href="/about">
        Forge Studios is now Loupe Studios. <u>Here’s why.</u>
      </TransitionLink>
      <ZoomOpening />

      <SectionHead
        id="layers"
        title={
          <>
            One order,
            <br />
            four layers down.
          </>
        }
      >
        The same care goes into every layer. Here’s what that looks like for a
        single restaurant order.
      </SectionHead>
      <OrderLayers />
      <p className="another-layer">There’s always another layer.</p>

      <SectionHead
        id="work"
        title={
          <>
            Hold it up
            <br />
            to the light.
          </>
        }
      >
        Three case studies, opened up so you can see the decisions inside.
      </SectionHead>
      <CaseCards />

      <FocusPull />

      <SectionHead
        title={
          <>
            What we ask
            <br />
            at every layer
          </>
        }
      >
        Most problems hide behind a question nobody asked. These are a few of
        ours.
      </SectionHead>
      <LayerQuestions />

      <section className="notice">
        <h2>What you’ll notice</h2>
        <PhotoTrio
          items={[
            {
              photo: "mentor",
              title: "It’s yours when we’re done.",
              text: "The code and the design files belong to you, once they’re paid for.",
            },
            {
              photo: "hands",
              title: "You see it every week.",
              text: "Something working, on a link you can open on your own phone.",
            },
            {
              photo: "smile",
              title: "We ask one more question.",
              text: "Usually the one that saves a week.",
            },
          ]}
        />
      </section>

      <section className="fellowship-feature">
        <Photo name="mentor" sizes="100vw" />
        <div className="fellowship-card">
          <LoupeLogo
            full
            height={30}
            symbolColor="var(--blue)"
            textColor="var(--deep)"
          />
          <h2>
            Learn it.
            <br />
            Then teach it.
          </h2>
          <p>
            The Loupe Fellowship helps university students go from zero to
            confidently applying for their first job in tech.
          </p>
          <ButtonLink href="/fellowship" tone="blue">
            About the fellowship
          </ButtonLink>
        </div>
      </section>

      <ClosingSection />
    </main>
  );
}
