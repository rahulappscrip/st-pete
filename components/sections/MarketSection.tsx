import { marketContent } from "@/content/homeContent";

export function MarketSection() {
  return (
    <section className="section" id="market">
      <h2>{marketContent.title}</h2>
      <ul className="card">
        {marketContent.factors.map((factor) => (
          <li key={factor}>{factor}</li>
        ))}
      </ul>
    </section>
  );
}
