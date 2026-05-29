# We Buy St Pete Houses — Style Guide

This document is the **single source of truth** for building pages in the Next.js app. It is derived from the static HTML prototypes in `refrence/` (note: folder spelling matches the repo).

When implementing a page, match these tokens, class names, breakpoints, and layout patterns—not ad‑hoc styles.

---

## 1. Reference files

| File | Page type |
|------|-----------|
| `refrence/index.html` | Homepage — full marketing funnel |
| `refrence/get-cash-offer.html` | Conversion — offer form + calculator + pros/cons |
| `refrence/sell-your-house.html` | Conversion — sell flow + legal callout |
| `refrence/how-it-works.html` | Long-form guide (Article + TOC + widgets) |
| `refrence/blog.html` | Blog index — featured post + grid + subscribe |
| `refrence/blog-how-to-price-an-inherited-home-in-florida.html` | Blog post — article layout + glossary, pull quotes |
| `refrence/reviews.html` | Reviews hub — filters + review cards |
| `refrence/we-buy-houses-largo-fl.html` | City / location landing |
| `refrence/We Buy Houses Clearwater FL.html` | City landing (extended sections) |
| `refrence/We Buy Houses Clearwater FL (standalone).html` | Alternate Clearwater build — treat `We Buy Houses Clearwater FL.html` as primary |

Shared across all files: **top bar**, **site header**, **site footer**, **mobile call bar**, **CTA card**, **buttons**, **forms**, **FAQ**.

---

## 2. Brand & visual language

- **Tone:** Local, trustworthy, direct. Tampa Bay cash buyer since 2014. Owner-led (John Gardepe).
- **Look:** Warm sand backgrounds, editorial serif headlines, crisp sans body, mono for labels/metadata.
- **Accent:** Sun orange (`--sun`) for emphasis and CTAs; teal for eyebrows/trust; ink for structure.
- **Emphasis in headlines:** Use `<em>` inside `.h-display`, `.h-2`, `.article-hero h1`, etc. — italic serif in sun color.
- **Do not fabricate** reviews or stats. Use `[BRAND: …]` placeholders until real copy exists (see §12).

---

## 3. Design tokens (`:root`)

Use CSS custom properties only—no hardcoded hex in components when a token exists.

### Color

| Token | Value | Usage |
|-------|-------|--------|
| `--sand` | `#F4EEE2` | Page background |
| `--sand-2` | `#EBE3D3` | FAQ plus buttons, disclaimers |
| `--paper` | `#FBF7EF` | Cards, header drawer, inputs on sand |
| `--ink` | `#14242F` | Primary text, dark sections, top bar |
| `--ink-2` | `#2E4150` | Body / lede text |
| `--ink-soft` | `#586A78` | Meta, labels, muted |
| `--line` | `#D9CFBC` | Borders |
| `--line-soft` | `#E7DFCE` | Section dividers |
| `--sun` | `#D2603A` | CTA, accent em, stars |
| `--sun-deep` | `#B44E2A` | CTA hover, links |
| `--teal` | `#1F6B73` | Focus ring, eyebrows |
| `--teal-deep` | `#134C53` | Eyebrow text |
| `--leaf` | `#4E6B3C` | Phone icon badge |
| `--gold` | `#C99454` | Star rating, avatars |

### Typography

| Token | Stack |
|-------|--------|
| `--serif` | `'Instrument Serif', 'Iowan Old Style', Georgia, serif` |
| `--sans` | `'Geist', ui-sans-serif, system-ui, …` |
| `--mono` | `'JetBrains Mono', ui-monospace, 'SF Mono', Menlo, monospace` |

Load from Google Fonts (same URL in every reference HTML):

```
Instrument Serif (400, italic) · Geist (300–700) · JetBrains Mono (400, 500)
```

### Layout & elevation

| Token | Value |
|-------|--------|
| `--maxw` | `1280px` |
| `--gutter` | `clamp(20px, 4vw, 56px)` |
| `--section-y` | `clamp(56px, 8vw, 112px)` |
| `--topbar-h` | `38px` |
| `--nav-h` | `72px` (64px on very small phones in app) |
| `--radius-s` | `8px` |
| `--radius` | `14px` |
| `--radius-l` | `22px` |
| `--shadow-1` | Subtle card shadow |
| `--shadow-2` | Elevated card / lead form |

### Meta

- `theme-color`: `#102634` (ink-adjacent)
- `viewport`: `width=device-width, initial-scale=1, viewport-fit=cover`

---

## 4. Typography scale

| Class / element | Font | Size | Notes |
|---------------|------|------|--------|
| `.h-display` | Serif 400 | `clamp(36px, 5.4vw, 76px)` | Hero H1 |
| `.h-2` | Serif 400 | `clamp(32px, 4.4vw, 56px)` | Section titles |
| `.h-3` | Sans 600 | `clamp(20px, 2vw, 24px)` | Subsections |
| `.eyebrow` | Mono uppercase | `12px`, tracking `.14em` | Teal + 36px rule below |
| `.lede` | Sans | `clamp(17px, 1.4vw, 19px)` | Max ~64ch |
| `body` | Sans | `17px` / `1.55` | Default |
| `.mono` | Mono uppercase | `12px` | Placeholders, notes |

**Article pages:** `.article-body h2` `clamp(28px, 3.4vw, 44px)` · `h3` `clamp(22px, 2vw, 28px)` · body `17–17.5px`, max-width ~68–70ch.

**Quotes:** `.tcard p.quote`, `.review p.quote` — serif ~19–22px with sun curly quotes via `::before` / `::after`.

---

## 5. Layout primitives

```html
<div class="wrap"><!-- max-width container --></div>
<section class="section"><!-- vertical section padding --></section>
<div class="section-head"><!-- eyebrow + h2 + lede --></div>
```

- **Content width:** `.wrap` inside every major block.
- **Section spacing:** `.section` or page-specific padding (blog/reviews sometimes use `clamp(40px, 5vw, 72px)`).
- **Alt sections:** `.section.alt` or inline `background: var(--paper); border-top/bottom: var(--line-soft)` for banded areas.
- **Scroll anchors:** `scroll-margin-top: calc(var(--topbar-h) + var(--nav-h) + 24px)` on in-page targets (`.article-body section`, `#offer`, etc.).
- **Smooth scroll offset:** ~80px from top when clicking `#` links (header height).

---

## 6. Breakpoints (canonical)

Use these consistently. Prefer **min-width** (mobile-first) unless hiding desktop-only chrome.

| Name | Width | Behavior |
|------|-------|----------|
| **xs** | `≤479px` | Tighter gutter; brand wraps; hide nav CTA label; 1-col area list; stack footer situations |
| **sm** | `≥520px` | `.row-2` two columns; signature card tweaks |
| **md** | `≥640px` | 2-col steps / icon grids / sit grids / blog posts (2-col) |
| **md+** | `≥700px` | Resources grid 2-col |
| **nav-md** | `≥760px` | Stats 4-col; footer 4-col (reference); hide `.mobile-call`; topbar extras hidden below this |
| **lg** | `≥880px` | Hero-adjacent splits: areas, guarantee, BA, CTA, featured blog, pros/cons, calc |
| **nav-lg** | `≥980px` | Desktop nav + phone; hide burger & drawer; article sidebar `280px` (how-it-works) |
| **xl** | `≥1000px` | Blog post / article TOC layout |
| **2xl** | `≥1080px` | 3–4 col steps, sit grid, reviews grid, blog 3-col |
| **hero** | `≥900px` | `.hero-grid` 2 columns |
| **hero-wide** | `≥1180px` | `.hero-grid` `1.15fr .85fr`; show `.lead-sticker` |
| **brand-xl** | `≥1200px` | Larger `.brand-name` |

### Top bar

- Below **760px:** hide `.topbar-hide-mobile` (BBB, home count separators).
- On **xs:** stack topbar rows; allow email to wrap.

### Navigation

| Viewport | UI |
|----------|-----|
| `<980px` | Burger + drawer (`#nav-drawer`); phone in drawer CTA |
| `≥980px` | Horizontal `.nav-links`; `.nav-phone` visible; drawer `display: none !important` |

Dropdowns: `li[data-menu]` + `button[aria-expanded]`; `.menu` / `.menu-2col` on `[data-open]`. Close on outside click + `Escape`.

### Mobile call bar

- Fixed bottom: Call (ghost) + Get cash offer (CTA).
- Hidden `≥760px`.
- `body { padding-bottom: 80px }` below 760px so content isn’t covered.

### Lead form card

- `position: sticky` below header when `≥900px` and form in right column.
- `position: static` when `≤899px` (stacked layout).

### Hero portrait

- Default: image column + caption (`minmax(200px, 280px) 1fr`).
- Reference uses 2-col at `≤520px`; **prefer stacking to 1 column below ~640px** in the app for readability.

---

## 7. Global chrome (every page)

### 7.1 Top bar — `.topbar`

- Dark ink background; gold stars; optional BBB / homes bought; mailto link.
- Classes: `.topbar-l`, `.topbar-r`, `.sep`, `.topbar-hide-mobile`, `.stars` / `.stars-tb`.

### 7.2 Header — `.site-header` > `.nav`

| Element | Class | Notes |
|---------|-------|--------|
| Logo | `.brand`, `.brand-mark`, `.brand-name` | House SVG + sun dot on mark |
| Nav | `.nav-links` | How It Works, Reviews, Locations, Situations, Company |
| Menus | `.menu`, `.menu-2col`, `.menu-h`, `.menu-all` | Right-align 2-col menus (`min-width: 480px`) |
| CTA cluster | `.nav-cta` | `.nav-phone`, `.btn.btn--cta`, `.nav-burger` |
| Mobile | `.nav-drawer`, `.drawer-cta`, `details`/`summary` | Mirror desktop links |

Sticky header: `.site-header.is-scrolled` adds shadow after ~8px scroll.

### 7.3 Footer — `.site-foot`

Grid `.foot-grid`:

1. `.foot-brand` — blurb + `.foot-contact` (phone, email, address)
2. `.foot-col` — Company links
3. `.foot-col` — Cities + Counties
4. `.foot-col.foot-col--2col` — Situations (2-col link list)

`.foot-bottom` — copyright + `.mono-row` tagline (“Local. Fast. Fair.”).

**Responsive footer:**

- Mobile: 1 column
- Tablet (~600–959px): 2 columns, brand full width
- Desktop (≥960px in app / ≥760px in reference): 4 columns

### 7.4 Breadcrumbs — `.crumbs`

Mono uppercase trail above article/reviews heroes. Current page in `<span>` (not linked).

---

## 8. Buttons

Base: `.btn` — pill (`border-radius: 999px`), inline-flex, gap icon.

| Modifier | Use |
|----------|-----|
| `.btn--cta` | Primary conversion (sun, shadow) |
| `.btn--ghost` | Secondary outline |
| `.btn--link` | Text link with bottom border |
| `.arr` | 18×18 SVG arrow inside CTA |

Hover: `translateY(-1px)`; CTA hover → `--sun-deep`.

**Responsive:** On xs, nav CTA may show icon-only (hide `.nav-cta-offer__text`); full-width CTAs in stacked action rows.

---

## 9. Forms & inputs

| Class | Role |
|-------|------|
| `.lead-card` | Primary offer form container |
| `.field` + `label` | Stacked field |
| `.input`, `.select` | Full width, sand bg, teal focus ring |
| `.row-2` | Phone + email side-by-side (≥520px) |
| `.input-with-action` + `.input-action` | Address + Maps button |
| `.lead-consent` | TCPA / SMS disclaimer (no checkbox in reference) |
| `.lead-badges`, `.lead-badge`, `.lead-badge--5` | BBB / 5-star strip |
| `.lead-trust` | Avatars + stars below submit |

Submit: `.btn.btn--cta` full width on narrow viewports.

---

## 10. Component library

### 10.1 Marketing / homepage

| Component | Classes | Grid breakpoints |
|-----------|---------|------------------|
| Hero | `.hero`, `.hero-bg`, `.hero-grid`, `.hero-left`, `.hero-sub` | 1 → 2 col @900px → 1.15/.85 @1180px |
| Portrait | `.hero-portrait`, `__img`, `__cap`, `.line-*` | See §6 |
| Stats strip | `.stats`, `.stats-grid`, `.stat` | 2 col → 4 @760px |
| Process | `.steps`, `.step`, `.step-num`, `.step-meta` | 1 → 2 @640px → 4 @1080px |
| Areas | `.areas-section`, `.areas-grid`, `.area-map`, `.area-list`, `.pin-label` | 1 → 1.1/.9 @880px |
| Testimonials | `.test-grid`, `.tcard`, `.signature-card` | 1 → 2 @720px |
| Market | `.market-grid`, `.factor-list`, `.factor`, `.ph` | 1 → 2 @960px |
| Guarantee | `.guarantee`, `.guarantee-grid`, `.gi`, `.guarantee-aside` | 1 → .8/1.2 @960px |
| Resources | `.res-grid`, `.res` | 1 → 2 @700px |
| Before/after | `.ba-grid`, `.ba-card`, `.ba-frame`, `.ba-handle` | 1 → 2 @880px |
| FAQ | `.faq-list`, `.faq-item`, `details`, `.faq-q`, `.faq-a` | Accordion; open state styles plus icon |
| Final CTA | `.cta-card`, `.cta-actions`, `.cta-side` | 1 → 1.4/1 @880px |

### 10.2 Conversion pages (`get-cash-offer`, `sell-your-house`)

- Same **hero + lead-card** as homepage.
- **Pros/cons:** `.proscons`, `.pccard.pros`, `.pccard.cons`
- **Compare table:** `.compare`, `.compare-grid` (3 columns; shrink padding @640px)
- **Calculator:** `.calc`, `.calc-fields`, `.calc-result`, range inputs (sun thumb)
- **Legal (sell-your-house):** `.legal` 2-col @880px
- **Steps on get-cash-offer:** 3 columns @640px (not 4)

### 10.3 City / location (`we-buy-houses-*`, Clearwater)

- Hero + form (as homepage).
- **Situations grid:** `.sit-grid`, `.sit` or `.sit` cards — 1 → 2 @640px → 3 @1080px.
- **Trust:** `.trust-grid`, `.trust-card` — up to 4 cols @1080px (Largo/Clearwater).
- **Neighborhoods (get-cash-offer):** `.neigh-grid` — 1 → 2 @640px → 3 @1080px.
- Clearwater file may use `.hero-split`, `.insights-grid`, `.media` — follow that file for city-specific sections.

### 10.4 Reviews (`reviews.html`)

| Component | Classes |
|-----------|---------|
| Hero | `.rev-hero`, `.summary`, `.badge`, `.badge--bbb` |
| Filters | `.review-filters` pill buttons + `.active` |
| Grid | `.reviews-grid`, `.review` |
| Process | `.process-grid`, `.pstep` (same visual as steps) |

Reviews grid: 1 → 2 @760px → 3 @1080px.

### 10.5 Blog index (`blog.html`)

| Component | Classes |
|-----------|---------|
| Hero | `.blog-hero` |
| Filters | `.filter-bar`, `.pill`, `.filter-search` |
| Featured | `.featured`, `.featured-img`, `.featured-body` |
| Grid | `.posts`, `.post`, `.post-img.tone-*` |
| Subscribe | `.subscribe` 2-col @760px |
| Pagination | `.pagination` |

Posts: 1 → 2 @640px → 3 @1080px. Image placeholders use `.stripes` tone variants: `tone-sun`, `tone-teal`, `tone-ink`, `tone-leaf`, `tone-gold`, `tone-sand`.

### 10.6 Long-form content (`how-it-works.html`, blog posts)

| Component | Classes |
|-----------|---------|
| Hero | `.article-hero` or `.article-hero` + `.tag-row` |
| Layout | `.article-wrap` = content + `.toc` sidebar |
| TOC | Sticky @980px+ (how-it-works) or @1000px+ (blog post); static below |
| Body | `.article-body`, `.intro` / `.lede` |
| Media | `.ph-inline`, `.figure`, `.hero-image` |
| Callouts | `.glossary`, `.pull`, `.checklist`, `.mistakes`, `.disclaimer` |
| Widgets | `.timeline-widget`, `.compare-callout`, `.process-steps`, `.icon-grid` |
| Author | `.author-bio` |

### 10.7 Placeholders — `.ph`

Striped blocks for missing images:

- `data-label="[IMAGE: …]"` or `data-tone="sun|teal|ink"`
- Used in market chart, before/after, inline article images.

### 10.8 Motion — `.reveal`

- Optional scroll-in: `.reveal`, `.reveal-d1` … `.reveal-d3`, class `.in` added via `IntersectionObserver`.
- **Content must remain visible without JS** (reference: no opacity:0 on `.reveal` alone).
- Respect `prefers-reduced-motion: reduce` — disable animations.

---

## 11. Page templates (checklist)

### A. Standard marketing page

1. Top bar → Header  
2. Hero (optional lead-card `#offer`)  
3. One or more `.section` blocks with `.section-head`  
4. Final `.cta-card`  
5. Footer → Mobile call bar  

### B. Article / guide

1. Chrome  
2. `.crumbs`  
3. `.article-hero` + byline  
4. `.article-wrap` (body + `.toc`)  
5. CTA + footer  

### C. Blog index

1. Chrome  
2. `.blog-hero` + `.filter-bar`  
3. `.featured`  
4. `.posts` grid  
5. `.subscribe` + pagination  
6. Footer  

### D. Reviews

1. Chrome  
2. `.rev-hero` with rating summary  
3. `.review-filters` + `.reviews-grid`  
4. Trust / process sections  
5. CTA + footer  

---

## 12. Content & placeholder conventions

| Pattern | Meaning |
|---------|---------|
| `[BRAND: …]` | Replace with real, verified copy before launch |
| `[IMAGE: …]` | Image asset to design/dev |
| `[MAP: …]` | Map graphic for area section |
| `[ PHOTO: John Gardepe …]` | Hero portrait photography |

**Never invent** star ratings, review text, or closing counts beyond what legal/marketing approves.

**Contact constants:**

- Phone: `(727) 477-8998` → `tel:+17274778998`
- Sell email: `SellFast@WeBuyStPeteHouses.com`
- Top bar email: `hello@webuystpetehouses.com`
- Address: `PO Box 143, St. Petersburg, FL 33731`

---

## 13. Accessibility & UX

- **Focus:** `:focus-visible` — 2px teal outline, 3px offset.
- **Semantics:** Landmarks — `header.site-header`, `footer.site-foot`, `section` + `aria-label` where helpful.
- **Menus:** `aria-haspopup`, `aria-expanded` on nav buttons; `role="menu"` on dropdown panels.
- **FAQ:** Native `<details>` / `<summary>` with visible `.plus` icon.
- **Forms:** Labels tied to inputs; consent text readable at 12px minimum.
- **Touch:** Mobile drawer scrollable; min tap targets ~42px (burger, pagination, pills).
- **Images:** Meaningful `alt` when replacing placeholders; decorative heroes `aria-hidden` where appropriate.

---

## 14. Next.js implementation notes

| Concern | Approach |
|---------|----------|
| Global CSS | `app/globals.css` — keep in sync with this guide |
| Chrome | `components/layout/*` — `TopBar`, `SiteHeader`, `SiteFooter`, `MobileCallBar` |
| Nav data | `content/siteNav.ts` |
| Page copy | `content/*` or co-located TS modules — avoid giant `dangerouslySetInnerHTML` for new pages |
| Viewport | `export const viewport` in `app/layout.tsx` |
| Client JS | Nav drawer, scroll reveal, BA slider, maps link — client components or `SiteScripts` |
| New page | Add route under `app/`, reuse layout chrome, match section classes from §10 |

When porting a reference HTML file:

1. Copy **section markup** and **class names** verbatim unless React structure requires a semantic tweak.  
2. Port **only** missing rules into `globals.css` (don’t duplicate).  
3. Verify at **375px, 768px, 1280px** widths.  
4. Confirm sticky form, mobile menu, and bottom call bar do not overlap content.

---

## 15. Responsive QA checklist

Before shipping any page:

- [ ] No horizontal scroll at 320–414px width  
- [ ] Brand name and top bar do not overflow  
- [ ] Lead form usable (full-width submit, stacked fields on phone)  
- [ ] Tables/grids (compare, stats, reviews) readable or scroll gracefully  
- [ ] Footer link columns stack sensibly  
- [ ] Mobile call bar visible <760px; content has bottom padding  
- [ ] Desktop nav dropdowns fit viewport (2-col menus max-width ~480px)  
- [ ] `prefers-reduced-motion` honored  
- [ ] Placeholders flagged for content team where `[BRAND:]` remains  

---

## 16. File maintenance

- **Authoritative visuals:** `refrence/*.html`  
- **Living styles:** `app/globals.css`  
- **This guide:** update when reference HTML or shared components change  

If reference HTML and `globals.css` disagree, **fix the implementation** to match the approved reference—or update both together after a deliberate design change.
