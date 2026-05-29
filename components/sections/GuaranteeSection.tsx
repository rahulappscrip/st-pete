import { guaranteeContent } from "@/content/homeContent";

export function GuaranteeSection() {
  return (
    <section className="section" id="guarantee">
      <h2>{guaranteeContent.title}</h2>
      <div className="grid grid-2">
        {guaranteeContent.points.map((point) => (
          <article key={point} className="card">
            <p>{point}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
