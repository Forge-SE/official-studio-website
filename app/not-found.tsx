import type { Metadata } from "next";
import { ButtonLink } from "./components/loupe/ButtonLink";
import { EndlessZoom } from "./components/loupe/EndlessZoom";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="endless">
      <h1 className="sr-only">Page not found</h1>
      <EndlessZoom />
      <div className="endless-card">
        <p>Yes, we design these too. The page you wanted isn’t here, though.</p>
        <ButtonLink href="/">Back to the start</ButtonLink>
      </div>
    </main>
  );
}
