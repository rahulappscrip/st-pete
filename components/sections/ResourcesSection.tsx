import { resourcesContent } from "@/content/homeContent";

export function ResourcesSection() {
  return (
    <section className="section" id="resources">
      <h2>{resourcesContent.title}</h2>
      <div className="grid grid-2">
        {resourcesContent.links.map((link) => (
          <a key={link.label} className="card" href={link.href} target="_blank" rel="noreferrer">
            {link.label}
          </a>
        ))}
      </div>
    </section>
  );
}
