import { heroContent } from "@/content/homeContent";

export function HeroSection() {
  return (
    <section className="section hero">
      <h1>{heroContent.title}</h1>
      <p>{heroContent.subtitle}</p>
      <p>
        <strong>{heroContent.buyerName}</strong> - {heroContent.buyerRole}
      </p>
      <div className="row">
        <button>{heroContent.ctaPrimary}</button>
        <a href="tel:+17274778998">{heroContent.ctaSecondary}</a>
      </div>
    </section>
  );
}
