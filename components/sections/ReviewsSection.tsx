import { reviewsContent } from "@/content/homeContent";

export function ReviewsSection() {
  return (
    <section className="section" id="reviews">
      <h2>{reviewsContent.title}</h2>
      <div className="grid grid-2">
        {reviewsContent.items.map((item) => (
          <article key={item.author} className="card">
            <p>{item.quote}</p>
            <p className="muted">{item.author}</p>
          </article>
        ))}
      </div>
      <blockquote className="card">{reviewsContent.founderQuote}</blockquote>
    </section>
  );
}
