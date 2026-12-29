import type { Metadata } from "next";
import { StartProject } from "../components/forms/StartProject";
import { SiteHeader } from "../components/loupe/SiteHeader";

export const metadata: Metadata = {
  title: "Start a project",
  description:
    "Tell us what you’re building, where it is today and when you need it. Someone who builds things will reply within two working days.",
};

export default function StartPage() {
  return (
    <main>
      <section className="page-hero start-hero">
        <SiteHeader />
        <StartProject />
      </section>
    </main>
  );
}
