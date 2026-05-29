import { Brand } from "@/components/layout/Brand";
import {
  brandContent,
  footerCompanyLinks,
  footerSituationLinks,
  locationCities,
  locationCounties,
  siteContact,
} from "@/content/siteNav";

export function SiteFooter() {
  return (
    <footer className="site-foot" data-screen-label="Footer">
      <div className="wrap">
        <div className="foot-grid">
          <div className="foot-brand">
            <Brand />
            <p className="blurb">{brandContent.blurb}</p>
            <div className="foot-contact">
              <a href={siteContact.phoneTel}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M22 16v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2 3.2 2 2 0 0 1 4 1h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.6a2 2 0 0 1-.5 2.1L8 8.6a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.8.3 1.7.5 2.6.6A2 2 0 0 1 22 16z" />
                </svg>
                {siteContact.phone}
              </a>
              <a href={`mailto:${siteContact.sellEmail}`}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="M3 7l9 6 9-6" />
                </svg>
                {siteContact.sellEmail}
              </a>
              <span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 12-9 12S3 17 3 10a9 9 0 1 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                {siteContact.address}
              </span>
            </div>
          </div>

          <div className="foot-col">
            <h4>Company</h4>
            {footerCompanyLinks.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </div>

          <div className="foot-col">
            <h4>Cities</h4>
            {locationCities.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}

            <h4 style={{ marginTop: 28 }}>Counties</h4>
            {locationCounties.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </div>

          <div className="foot-col foot-col--2col">
            <h4>We Buy Houses In Any Situation</h4>
            <ul>
              {footerSituationLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="foot-bottom">
          <span>© 2026 We Buy St Pete Houses, LLC. All rights reserved.</span>
          <span className="mono-row">Local. Fast. Fair.</span>
        </div>
      </div>
    </footer>
  );
}
