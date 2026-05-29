"use client";

import { useEffect, useState } from "react";
import { Brand } from "@/components/layout/Brand";
import {
  companyLinks,
  locationCities,
  locationCounties,
  primaryNavLinks,
  siteContact,
  situationLinks,
} from "@/content/siteNav";

function CaretIcon() {
  return (
    <svg className="caret" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg className="arr" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M22 16v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2 3.2 2 2 0 0 1 4 1h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.6a2 2 0 0 1-.5 2.1L8 8.6a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.8.3 1.7.5 2.6.6A2 2 0 0 1 22 16z" />
    </svg>
  );
}

function NavMenuLinks({
  links,
  onNavigate,
}: {
  links: { label: string; href: string }[];
  onNavigate?: () => void;
}) {
  return (
    <>
      {links.map((link) => (
        <a key={link.href} href={link.href} onClick={onNavigate}>
          {link.label}
        </a>
      ))}
    </>
  );
}

export function SiteHeader() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("nav-open", drawerOpen);
    return () => document.body.classList.remove("nav-open");
  }, [drawerOpen]);

  useEffect(() => {
    document.body.classList.remove("no-js");

    const header = document.querySelector(".site-header");
    const onScroll = () => {
      header?.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const items = document.querySelectorAll<HTMLLIElement>(".nav-links > li[data-menu]");
    const closeAll = () => {
      items.forEach((li) => {
        li.removeAttribute("data-open");
        const btn = li.querySelector("button");
        if (btn) btn.setAttribute("aria-expanded", "false");
      });
    };

    const cleanups: (() => void)[] = [];
    items.forEach((li) => {
      const btn = li.querySelector("button");
      const menu = li.querySelector(".menu");

      const onBtnClick = (e: Event) => {
        e.stopPropagation();
        const isOpen = li.hasAttribute("data-open");
        closeAll();
        if (!isOpen) {
          li.setAttribute("data-open", "");
          btn?.setAttribute("aria-expanded", "true");
        }
      };

      const onMenuClick = (e: Event) => e.stopPropagation();

      btn?.addEventListener("click", onBtnClick);
      menu?.addEventListener("click", onMenuClick);
      cleanups.push(() => {
        btn?.removeEventListener("click", onBtnClick);
        menu?.removeEventListener("click", onMenuClick);
      });
    });

    const onDocClick = () => closeAll();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeAll();
        setDrawerOpen(false);
      }
    };
    document.addEventListener("click", onDocClick);
    document.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("click", onDocClick);
      document.removeEventListener("keydown", onKeyDown);
      cleanups.forEach((fn) => fn());
    };
  }, []);

  const closeDrawer = () => setDrawerOpen(false);
  const toggleDrawer = () => setDrawerOpen((open) => !open);

  const situationCol1 = situationLinks.slice(0, 6);
  const situationCol2 = situationLinks.slice(6);

  return (
    <header className="site-header" data-screen-label="Header">
      <div className="wrap nav">
        <Brand />

        <ul className="nav-links" aria-label="Primary">
          {primaryNavLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
          <li data-menu>
            <button type="button" aria-haspopup="true" aria-expanded="false">
              Locations
              <CaretIcon />
            </button>
            <div className="menu menu-2col" role="menu">
              <div>
                <div className="menu-h">Cities</div>
                <NavMenuLinks links={locationCities} />
              </div>
              <div>
                <div className="menu-h">Counties</div>
                <NavMenuLinks links={locationCounties} />
                <a className="menu-all" href="/areas/">
                  All service areas
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </a>
              </div>
            </div>
          </li>
          <li data-menu>
            <button type="button" aria-haspopup="true" aria-expanded="false">
              Situations
              <CaretIcon />
            </button>
            <div className="menu menu-2col" role="menu">
              <div>
                <NavMenuLinks links={situationCol1} />
              </div>
              <div>
                <NavMenuLinks links={situationCol2} />
              </div>
            </div>
          </li>
          <li data-menu>
            <button type="button" aria-haspopup="true" aria-expanded="false">
              Company
              <CaretIcon />
            </button>
            <div className="menu" role="menu">
              <NavMenuLinks links={companyLinks} />
            </div>
          </li>
        </ul>

        <div className="nav-cta">
          <a className="nav-phone" href={siteContact.phoneTel}>
            <span className="ico" aria-hidden="true">
              <PhoneIcon />
            </span>
            {siteContact.phone}
          </a>
          <a href={siteContact.cashOfferHref} className="btn btn--cta nav-cta-offer">
            <span className="nav-cta-offer__text">Get Cash Offer</span>
            <ArrowIcon />
          </a>
          <button
            className="nav-burger"
            type="button"
            aria-label={drawerOpen ? "Close menu" : "Open menu"}
            aria-expanded={drawerOpen}
            onClick={toggleDrawer}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M3 6h18M3 12h18M3 18h18" />
            </svg>
          </button>
        </div>
      </div>

      <div
        className="nav-drawer-backdrop"
        data-open={drawerOpen ? "" : undefined}
        aria-hidden="true"
        onClick={closeDrawer}
      />

      <div className="nav-drawer" id="nav-drawer" data-open={drawerOpen ? "" : undefined}>
        {primaryNavLinks.map((link) => (
          <a key={link.href} href={link.href} className="top-link" onClick={closeDrawer}>
            {link.label}
          </a>
        ))}
        <details>
          <summary>
            Locations <CaretIcon />
          </summary>
          <div className="sub">
            <NavMenuLinks links={locationCities} onNavigate={closeDrawer} />
            <a href="/areas/" onClick={closeDrawer}>
              All service areas →
            </a>
          </div>
        </details>
        <details>
          <summary>
            Situations <CaretIcon />
          </summary>
          <div className="sub">
            <NavMenuLinks links={situationLinks} onNavigate={closeDrawer} />
          </div>
        </details>
        <details>
          <summary>
            Company <CaretIcon />
          </summary>
          <div className="sub">
            <NavMenuLinks links={companyLinks} onNavigate={closeDrawer} />
          </div>
        </details>
        <div className="drawer-cta">
          <a href={siteContact.phoneTel} className="btn btn--ghost" onClick={closeDrawer}>
            📞 {siteContact.phone}
          </a>
          <a href={siteContact.cashOfferHref} className="btn btn--cta" onClick={closeDrawer}>
            Get Cash Offer →
          </a>
        </div>
      </div>
    </header>
  );
}
