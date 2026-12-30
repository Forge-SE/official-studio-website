import {
  CAREERS_LINK,
  CONTACT,
  NAV_LINKS,
  SOCIAL_LINKS,
  START_LINK,
} from "@/lib/site";
import { LoupeWordmark } from "./Logo";
import { TransitionLink } from "./TransitionLink";

export function SiteFooter() {
  return (
    <footer>
      <div className="footer-grid">
        <div>
          <p className="footer-line">
            Obsessively built
            <br />
            at every layer.
          </p>
          <p className="small-print">
            © {new Date().getFullYear()} Loupe Studios{" "}
            <span>You read the small print. We should talk.</span>
          </p>
        </div>
        <ul>
          {[...NAV_LINKS, CAREERS_LINK, START_LINK].map(({ label, href }) => (
            <li key={href}>
              <TransitionLink href={href}>{label}</TransitionLink>
            </li>
          ))}
        </ul>
        <ul>
          {SOCIAL_LINKS.map(({ label, href }) => (
            <li key={href}>
              <a href={href} target="_blank" rel="noopener noreferrer">
                {label}
              </a>
            </li>
          ))}
        </ul>
        <address>
          Barnes Road
          <br />
          Accra, Ghana
          <br />
          <br />
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          <br />
          <a href={CONTACT.phoneHref}>{CONTACT.phoneLabel}</a>
        </address>
      </div>
      <div className="footer-wordmark" aria-hidden="true">
        <LoupeWordmark />
      </div>
    </footer>
  );
}
