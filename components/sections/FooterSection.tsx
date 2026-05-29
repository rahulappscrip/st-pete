import { footerContent } from "@/content/homeContent";

export function FooterSection() {
  return (
    <footer className="section footer">
      <h3>{footerContent.company}</h3>
      <p>{footerContent.tagline}</p>
      <p>
        <a href="tel:+17274778998">{footerContent.phone}</a> | <a href="mailto:SellFast@WeBuyStPeteHouses.com">{footerContent.email}</a>
      </p>
      <small>{footerContent.copyright}</small>
    </footer>
  );
}
