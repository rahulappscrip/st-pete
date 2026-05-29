import { faqContent } from "@/content/homeContent";

export function FaqSection() {
  return (
    <section className="section" id="faq">
      <h2>Frequently asked questions</h2>
      {faqContent.map((item) => (
        <details className="card" key={item.q}>
          <summary>{item.q}</summary>
          <p>{item.a}</p>
        </details>
      ))}
    </section>
  );
}
