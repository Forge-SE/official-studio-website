import type { Metadata } from "next";
import { CaseCards } from "../components/loupe/CaseCards";
import { ClosingSection } from "../components/loupe/ClosingSection";
import { SiteHeader } from "../components/loupe/SiteHeader";
import { LensHeadline } from "../components/work/LensHeadline";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Three case studies from Loupe Studios: Ovaal, Noma and Voyage. Pick one, zoom in, and see the decisions behind it.",
};

export default function WorkPage() {
  return (
    <main>
      <section className="page-hero">
        <SiteHeader />
        <LensHeadline>
          Look as closely
          <br />
          as you like.
        </LensHeadline>
        <p className="lead">
          Each project here opens up. Pick one, zoom in, and see the decisions
          behind it.
        </p>
      </section>
      <CaseCards />
      <ClosingSection
        title={
          <>
            Yours could
            <br />
            go here.
          </>
        }
      />
    </main>
  );
}
