"use client";

import { useEffect } from "react";

export function SiteScripts() {
  useEffect(() => {
    const onAnchorClick = (e: MouseEvent) => {
      const target = e.target as Element | null;
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;

      const id = anchor.getAttribute("href");
      if (!id || id.length <= 1) return;

      const section = document.querySelector(id);
      if (!section) return;

      e.preventDefault();
      const top = section.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top, behavior: "smooth" });
    };

    document.addEventListener("click", onAnchorClick);
    return () => document.removeEventListener("click", onAnchorClick);
  }, []);

  return null;
}
