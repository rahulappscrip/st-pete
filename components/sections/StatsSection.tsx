import { statsContent } from "@/content/homeContent";

export function StatsSection() {
  return (
    <section className="section">
      <div className="grid grid-4">
        {statsContent.map((item) => (
          <article key={item.label} className="card">
            <h3>{item.value}</h3>
            <p><strong>{item.label}</strong></p>
            <p>{item.sub}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
