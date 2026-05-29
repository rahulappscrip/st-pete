import { finalCtaContent } from "@/content/homeContent";

export function FinalCtaSection() {
  return (
    <section className="section">
      <div className="card">
        <h2>{finalCtaContent.title}</h2>
        <p>{finalCtaContent.description}</p>
        <p>
          <a href="tel:+17274778998">{finalCtaContent.phone}</a> | <a href="mailto:SellFast@WeBuyStPeteHouses.com">{finalCtaContent.email}</a>
        </p>
      </div>
    </section>
  );
}
