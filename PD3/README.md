# Omar Mahamoud Portfolio: Design System

Project Deliverable #3 (PD3) - Update with Hospital Triage App.
This design system was first created in Deliverable #1 and is reused here. Everything under **Changes in PD3** is new or modified in this deliverable.

---

## 1. Colours

All colours are unchanged from Deliverable #1.

| Name | Hex | Used for |
|---|---|---|
| Navy | `#0F172A` | Page background, header, footer, hero, dark cards |
| Slate dark | `#1E293B` | Dark section background (`.section-dark`) |
| Slate line | `#334155` | Borders on dark cards |
| Sky | `#38BDF8` | Accent: buttons, labels, card numbers, focus ring |
| Sky light | `#7DD3FC` | Button hover |
| Sky text | `#0284C7` | Accent text on light backgrounds (tags, links) |
| Sky deep | `#0369A1` | Link hover, feature-card headings (PD2) |
| Off-white | `#F8FAFC` | Light section background, text on dark |
| Pale slate | `#E2E8F0` | Info cards, contact section, borders |
| White | `#FFFFFF` | Project cards, tech items (PD2) |
| Text dark | `#334155` | Lead paragraph |
| Text body | `#475569` | Paragraphs on light backgrounds |
| Text muted | `#64748B` | Secondary text, captions |
| Text light | `#CBD5E1` | Paragraphs on dark backgrounds |
| Text soft | `#94A3B8` | Hero description |

## 2. Typography

**Font family (unchanged):** `Arial, Helvetica, sans-serif`

| Element | Size | Weight | Notes |
|---|---|---|---|
| Hero `h1` | `clamp(48px, 8vw, 82px)` | bold | letter-spacing 2px |
| Section `h2` | `clamp(34px, 5vw, 48px)` | bold | |
| Subheading (PD2) | 26px (22px on mobile) | bold | Used inside the Yatzy section |
| Card `h3` | 21-22px | bold | |
| Item `h4` (PD2) | 17-19px | bold | Tech items, feature cards, callout |
| Lead paragraph | 20px | normal | |
| Body | 16px | normal | line-height 1.6 |
| Section label / eyebrow | 14px | bold | uppercase, letter-spacing 3px |

## 3. Layout and spacing

- `.container`: `width: min(1100px, 84%)`, centred (90% on mobile)
- Section padding: 90px top and bottom (65px on mobile)
- Grid gaps: 20-25px for card grids, 50px for the two-column about grid
- Breakpoints: 1000px (navigation wraps, PD2), 850px (grids collapse to one column), 550px (mobile spacing)
- Sections alternate between light and dark backgrounds to keep a clear rhythm.

## 4. Components

### Reused from Deliverable #1 (unchanged)

| Component | Class | Description |
|---|---|---|
| Header / nav | `.site-header`, `.nav-links` | Sticky navy bar with logo and links |
| Hero | `.hero` | Full-width navy hero with a subtle sky radial gradient |
| Buttons | `.button`, `.button-secondary` | Solid and outline sky buttons |
| Section label | `.section-label` | Numbered uppercase label above each heading |
| Info card | `.info-card` | Pale slate card with a sky left border |
| Dark card | `.card`, `.card-number` | Navy card with a slate border |
| Project card | `.project-card` | White card with image, tag, text, link |
| Text link | `.text-link` | Bold sky link |
| Contact section | `.contact-section` | Centred, pale slate background |
| Footer | `.site-footer` | Navy footer with links |

### Changes in PD2

**New components**

| Component | Class | Description |
|---|---|---|
| Skip link | `.skip-link` | Hidden link that appears on keyboard focus; jumps to `#main` |
| Focus ring | `a:focus-visible` | 3px sky outline for keyboard users |
| Subheading | `.subheading` | `h3` with a pale slate underline, used to split the long Yatzy section |
| Section intro | `.section-intro` | Intro paragraph under a heading on a dark section |
| Figure | `.figure` | Screenshot with a rounded border and a centred muted caption |
| Tech item | `.tech-item`, `.tech-grid` | White card with a sky left border; auto-fit grid (min 230px) |
| Feature card | `.feature-card`, `.feature-grid` | Pale slate card with a deep sky heading; two-column grid |
| Callout | `.callout` | Navy note box with a sky left border |
| Card list | `.card-list` | Bulleted list styled for dark cards |

**Modified components**

| Component | Change | Reason |
|---|---|---|
| `.project-grid` | `repeat(3, 1fr)` changed to `repeat(auto-fit, minmax(240px, 1fr))` | Four project cards now fit in one row with no orphan card |
| Navigation | Wrap breakpoint raised from 850px to 1000px | Seven links no longer fit in one row on tablets |
| Navigation links | Added "Yatzy" and "Technologies" | Two new sections |
| Section numbering | Now 01 About, 02 Skills, 03 Yatzy, 04 Technologies, 05 Projects, 06 Contact | New sections added |
| Project card image path | `lab04/screenshots/` changed to `screenshots/` | PD2 folder is self-contained |

**Unchanged:** all colours and the font family. Every new component uses only the existing palette.

### Changes in PD3

**New components**

| Component | Class | Description |
|---|---|---|
| Dropdown menu | `.dropdown`, `.dropdown-toggle`, `.dropdown-menu` | Click-to-open navigation menu (`script.js`); closes on outside click or Escape |
| Alternate section | `.section-alt` | Pale slate background to separate neighbouring light sections |
| Flush figure | `.figure-flush` | Figure with no top margin, used for the data schema |

**Modified**

| Item | Change |
|---|---|
| Navigation | Seven links grouped into Home, About, Projects and Contact |
| Sections | Added Hospital Triage App; numbering is now 01 to 07 |
| Yatzy section | Uses `.section-alt` |
| Jump links | `scroll-margin-top` keeps headings below the sticky header |

**Unchanged:** colours and font family.

## 5. Accessibility

- Semantic landmarks: `header`, `nav`, `main`, `section`, `article`, `aside`, `figure`, `footer`
- `aria-label` on navigation, `aria-labelledby` on each section
- Skip link and visible focus states
- Dropdown buttons use `aria-expanded` and `aria-controls`, and work with the keyboard
- Descriptive `alt` text on every image
- Text and background combinations use the high-contrast navy / off-white pairs from Deliverable #1

## 6. File structure (PD3)

```
PD3/
├── index.html
├── styles.css
├── script.js
├── README.md
└── screenshots/
    ├── lab2.png
    ├── resume.png
    ├── portfolio-home.png
    ├── yatzy.png
    ├── triage.png
    └── triage-schema.png
```