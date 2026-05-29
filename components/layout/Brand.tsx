import { brandContent } from "@/content/siteNav";

export function Brand() {
  return (
    <a href="/" className="brand" aria-label="We Buy St Pete Houses — home">
      <span className="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 11l9-8 9 8v10a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z" />
        </svg>
      </span>
      <span className="brand-name">
        {brandContent.name}
        <small>{brandContent.tagline}</small>
      </span>
    </a>
  );
}
