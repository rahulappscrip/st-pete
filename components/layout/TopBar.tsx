import { siteContact, topBarContent } from "@/content/siteNav";

export function TopBar() {
  return (
    <div className="topbar" data-screen-label="Top bar">
      <div className="wrap">
        <div className="topbar-l">
          <span>
            <span className="stars">★★★★★</span> {topBarContent.rating}
          </span>
        </div>
        <div className="topbar-r">
          {topBarContent.badges.map((badge, index) => (
            <span key={badge}>
              {index > 0 ? <span className="sep topbar-hide-mobile" /> : null}
              <span className="topbar-hide-mobile">{badge}</span>
            </span>
          ))}
          <span className="sep topbar-hide-mobile" />
          <a href={`mailto:${siteContact.topBarEmail}`}>{siteContact.topBarEmail}</a>
        </div>
      </div>
    </div>
  );
}
