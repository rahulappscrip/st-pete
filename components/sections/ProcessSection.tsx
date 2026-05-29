import { processContent } from "@/content/homeContent";

export function ProcessSection() {
  return (
    <section className="section" id="process">
      <h2>{processContent.title}</h2>
      <p>{processContent.lede}</p>
      <div className="grid grid-2">
        {processContent.steps.map((step) => (
          <article key={step.id} className="card">
            <p className="muted">Step {step.id}</p>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
            <p className="muted">{step.meta}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
