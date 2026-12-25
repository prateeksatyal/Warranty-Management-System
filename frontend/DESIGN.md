# WarrantyFlow — Editorial Landing Page Design System (`DESIGN.md`)

**Scope:** Isolated `/landing` route (`frontend/src/pages/Landing.jsx` + `frontend/src/pages/Landing.module.css`)  
**Brand Personality:** Calm, dependable, structured  
**Preservation Guarantee:** All tokens and styles are scoped exclusively to `/landing`. Existing global styles (`src/index.css`), shared `Layout.jsx`, `Navbar.jsx`, `Footer.jsx`, `/` (`Home.jsx`), `components/landing/*`, and all authenticated/admin routes remain untouched.

---

## 1. Color Tokens & Usage Restrictions

Strictly limited to the core editorial palette—no unnecessary extra color tokens. Every foreground/background pairing meets **WCAG AA** contrast (`>= 4.5:1` for normal text, `>= 3:1` for large text and UI boundaries).

| Role | Token Name | Hex Value | Contrast & Usage Rule |
| :--- | :--- | :--- | :--- |
| **Page Background** | `--wf-bg` | `#F7F7F4` | Default page canvas; also used as the subtle selected/hover fill inside `#FFFFFF` surfaces. |
| **Surface** | `--wf-surface` | `#FFFFFF` | Bounded containers (hero screenshot placeholder frame, FAQ panel, Final CTA band). |
| **Primary Text** | `--wf-text-primary` | `#101827` | Headings, key labels, primary copy (~16.5:1 on `#F7F7F4`, ~17.8:1 on `#FFFFFF`). |
| **Secondary Text** | `--wf-text-secondary` | `#4B5563` | Supporting paragraphs, FAQ answers, captions (~7.0:1 on `#F7F7F4`, ~7.5:1 on `#FFFFFF`). |
| **Border** | `--wf-border` | `#D9DEDA` | Structural hairline dividers, section rules, and container boundaries. |
| **Accent** | `--wf-accent` | `#0F6B68` | **Restricted:** Primary CTA fill, `:focus-visible` outline, and key interactive/selected indicators only (~6.3:1 with `#FFFFFF`). Hover darkens via `filter: brightness(0.88)` / `#0B5754`; Active via `filter: brightness(0.78)` / `#084441`. |
| **Status: Success** | `--wf-success` | `#15803D` | Functional status communication only (not decorative). |
| **Status: Warning** | `--wf-warning` | `#B7791F` | Functional status communication only (not decorative). |
| **Status: Error** | `--wf-error` | `#B42318` | Functional status communication only (not decorative). |

### Strict Visual & Accent Bans
- Reserve `#0F6B68` exclusively for the primary CTA and key interactive states (focus ring, link hover, active FAQ left indicator). Never use it on headings, large backgrounds, illustrations, or ordinary borders.
- Never use gradients, gradient text, neon/glow borders, blurred blobs, glassmorphism, eyebrow pills, emoji icons, fake dashboards, or dark-mode default.

---

## 2. Typography & Type Scale

Zero external font requests or dependencies. Uses native system stacks for immediate rendering and an archival, editorial ledger character (explicitly avoiding Inter, Poppins, and Montserrat):

- **Heading Font (`--wf-font-heading`):** `Georgia, "Iowan Old Style", "Times New Roman", serif`
- **Body & UI Font (`--wf-font-body`):** `ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`
- **Numeric / Index Font (`--wf-font-mono`):** `ui-monospace, SFMono-Regular, Menlo, Consolas, monospace` with `font-variant-numeric: tabular-nums`

| Step | Size | Line Height | Weight | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Display (H1 Desktop)** | `56px` | `64px` (`1.14`) | `700` | Hero headline (`1280px` / `>= 1024px`). |
| **Display (H1 Tablet/Mobile)** | `40px` | `46px` (`1.15`) | `700` | Hero headline (`375px`–`768px`) and Final CTA heading on desktop. |
| **Section Heading (H2)** | `28px` | `36px` (`1.28`) | `700` | Section titles (Problem, How It Works, Included, FAQ) and mobile Final CTA heading. |
| **Subheading / Lead** | `20px` | `30px` (`1.50`) | `400` | Hero subheading and section lead copy. |
| **Body** | `16px` | `26px` (`1.62`) | `400` | Standard paragraphs, capability descriptions, FAQ answers (`max-width: 65ch`). |
| **UI / Caption** | `14px` | `20px` (`1.43`) | `500`–`600` | Buttons, inline links, placeholder label, tabular step indices (`01`, `02`, `03`). |

---

## 3. Spacing Scale

Every margin, padding, and gap strictly uses this scale:

`4px, 8px, 12px, 16px, 24px, 32px, 48px, 64px, 96px, 128px`

- **Max content width:** `1200px` centered.

---

## 4. Component-Based Radius & Elevation System

### Consistent Radius System
All corners follow one component-based rule set—never round elements indiscriminately:

- **Interactive Controls (`6px`):** Primary CTA buttons, focus rings on inline links.
- **Bounded Surface Containers (`8px`):** Hero screenshot placeholder frame, FAQ panel, Final CTA surface container.
- **Ruled Editorial Rows & Dividers (`0px`):** Section borders, numbered How It Works rows, capability definition list rows.

### Shadow System (Maximum 2 Neutral Levels)
- **Level 1 (`--wf-shadow-sm`):** `0 1px 2px rgba(16, 24, 39, 0.05)` — subtle lift on bounded surface containers.
- **Level 2 (`--wf-shadow-md`):** `0 4px 12px rgba(16, 24, 39, 0.06)` — subtle elevation on primary CTA hover.
- No colored shadows or glow effects.

---

## 5. Motion & Reduced-Motion Rules

- **Allowed transitions:** `150ms–250ms ease-out` strictly on functional interactive properties (`background-color`, `color`, `border-color`, `box-shadow`, `transform`).
- **Prohibited animations:** No infinite loops, pulsing elements, floating/bouncing icons, scroll-jacking, or decorative entrance animations that delay content visibility.
- **Reduced motion:** `@media (prefers-reduced-motion: reduce)` inside `Landing.module.css` sets `transition: none` and `transform: none` for all interactive elements.

---

## 6. Component & Interaction States

Every interactive element on `/landing` implements distinct, clearly distinguishable states:

| Element | Default | Hover | `:focus-visible` | Active / Pressed | Selected |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Primary CTA (`Create your account`)** | `#0F6B68` fill, `#FFFFFF` text, `6px` radius, `min-height: 44px`, `12px 24px` padding | `#0B5754` fill + `--wf-shadow-md` (`180ms ease-out`) | `2px solid #0F6B68` outline with `2px` offset | `#084441` fill, `translateY(1px)` | N/A |
| **Secondary Text Link (`Sign in`)** | `#101827` text, `1px` underline (`#4B5563`, `offset: 4px`), `min-height: 44px` inline-flex tap target | `#0F6B68` text + `#0F6B68` underline (`150ms ease-out`) | `2px solid #0F6B68` outline with `2px` offset, `6px` radius | `#084441` text | N/A |
| **FAQ Accordion Trigger** | `#FFFFFF` fill, `#101827` `600` weight text, `min-height: 48px`, `16px 24px` padding, `+` indicator | `#F7F7F4` fill (`180ms ease-out`) | `2px solid #0F6B68` outline with `-2px` inset offset | `#F7F7F4` fill + `2px solid #0F6B68` left border | `#F7F7F4` fill + `3px solid #0F6B68` left border + `700` bold `#101827` text + `−` indicator |

---

## 7. Responsive Behavior (375px, 768px, 1280px)

| Breakpoint | Container Padding & Width | Typography Scaling | Grid & Layout Changes | Spacing & Button Behavior |
| :--- | :--- | :--- | :--- | :--- |
| **375px (Mobile)** | `16px` horizontal padding; `100%` width; zero horizontal overflow | Hero H1 `40px/46px`, H2 `28px/36px`, Lead `16px/26px`, Body `16px/26px` | Single-column stack across all sections: Hero copy stacks above screenshot placeholder; How It Works rows stack number/title above description; Capabilities index stacks 1-col; Final CTA stacks vertically | Section padding `64px` vertical; Primary CTA is `width: 100%` (`min-height: 48px`) for comfortable thumb tapping; secondary link centered below |
| **768px (Tablet)** | `24px` horizontal padding; `100%` width | Hero H1 `40px/46px`, H2 `28px/36px`, Lead `20px/30px`, Body `16px/26px` | Hero remains stacked or 2-col balanced; How It Works uses 2-col row grid (`4 cols` title / `8 cols` description); Capabilities uses 2-col definition grid; Final CTA shifts to horizontal split | Section padding `96px` vertical; Primary CTA switches to `width: auto` (`min-height: 44px`, `12px 24px` padding) with secondary link inline beside it |
| **1280px (Desktop)** | `32px` horizontal padding; `max-width: 1200px` centered | Hero H1 `56px/64px`, H2 `28px/36px`, Lead `20px/30px`, Body `16px/26px` | Hero uses asymmetric 12-col grid (`7 cols` copy / `5 cols` placeholder frame); Problem uses offset single-column `65ch` measure; Capabilities uses asymmetric `4 cols` heading / `8 cols` 2-col definition list | Section padding `96px` vertical (`128px` Hero top/bottom breathing room); Primary CTA `width: auto` aligned left in Hero and right in Final CTA |

---

## 8. Accessibility Specification

- **Semantic HTML:** Single `<h1>` in the Hero; sequential `<h2>` section headings and `<h3>` item headings; `<section aria-labelledby="...">` landmarks; `<dl>` / `<dt>` / `<dd>` or structured list semantics for the Capabilities index.
- **WCAG AA Contrast:** Verified for every text/surface combination (`#101827` on `#F7F7F4`/`#FFFFFF` >= 16.5:1; `#4B5563` on `#F7F7F4`/`#FFFFFF` >= 7.0:1; `#FFFFFF` on `#0F6B68` ~ 6.3:1).
- **Images & Placeholders:** Informative product visuals include descriptive `alt` text; the labeled screenshot placeholder uses a semantic `<figure>` and `<figcaption>` with clear non-fabricated labeling; decorative SVG dividers or `+`/`−` markers use `aria-hidden="true"`.
- **Keyboard Navigation & Focus:** All interactive controls are native `<Link>` / `<button type="button">` elements reachable via `Tab` / `Enter` / `Space` with a clear `2px solid #0F6B68` `:focus-visible` outline.
- **Accessible Accordion (FAQ):** Each trigger is a native `<button type="button">` wrapped in `<h3>`, with `aria-expanded={isOpen}` and `aria-controls={panelId}`. Each answer panel uses `id={panelId}`, `role="region"`, and `aria-labelledby={buttonId}`.

---

## 9. Existing UI Preservation & Isolation Guarantee

- **Shared Shell Untouched:** `/landing` reuses the existing `Layout`, `Navbar`, and `Footer` components as-is—zero edits to `Layout.jsx`, `Navbar.jsx`, or `Footer.jsx`.
- **Existing Routes & Pages Untouched:** `/` (`Home.jsx`), `components/landing/*`, `/login`, `/register`, `/terms`, `/dashboard`, `/products`, `/warranties`, `/services`, `/documents`, `/admin/users`, and `/admin/categories` are completely untouched.
- **Style Isolation:** All styles for `/landing` live exclusively in `frontend/src/pages/Landing.module.css` using CSS Module class scoping. `frontend/src/index.css` and global selectors (`body`, `html`, `*`, shared elements) are not modified.
- **Minimal Routing Addition:** Only a single route (`<Route path="/landing" element={<Landing />} />`) will be added to `frontend/src/App.jsx` in Phase 4.
