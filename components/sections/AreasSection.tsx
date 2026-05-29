import { areasContent } from "@/content/homeContent";

export function AreasSection() {
  return (
    <section className="section" id="areas">
      <h2>{areasContent.title}</h2>
      <div className="grid grid-2">
        <article className="card">
          <h3>Cities</h3>
          <ul>
            {areasContent.cities.map((city) => (
              <li key={city}>{city}</li>
            ))}
          </ul>
        </article>
        <article className="card">
          <h3>Counties</h3>
          <ul>
            {areasContent.counties.map((county) => (
              <li key={county}>{county}</li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}
