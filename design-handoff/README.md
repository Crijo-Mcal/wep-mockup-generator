# Web Mockup Generator: Design Handoff

Working name. This package describes the **visual design only**: colors, typography, spacing, components, screens, device mockups and icons. It says nothing about how the app is built or how data flows. Build with Next.js and Tailwind CSS.

**The product in one line:** a person pastes a link to a deployed website and gets four device mockups of it, each downloadable as PNG. Audience: developers who want portfolio images without opening Photoshop.

**Look:** modern, clean, minimal. Dark is the primary look. Three colors only: a near-black base, a light foreground, and one accent that is saved for what matters.

**Language:** all interface copy is English. **No logo** in this version: the header shows the name as text only.

---

## 1. What is in this package

```
README.md                    this file
tokens/
  tailwind.theme.js          colors, fonts and the type scale for tailwind.config
  tokens.css                 the same tokens as CSS variables
icons/                       8 SVG icons used in the design (24x24, stroke)
design/
  device-mockups.css         CSS for the device frames, the stand-in screen and the stage backgrounds
  artboards/                 source of every screen (see the note below)
```

**About `design/artboards/`:** these are the design tool's own source files (`.dc.html`). They are not runnable pages and contain tool-specific tags. Use them only to look up exact values (inline CSS, copy, sizes). If this README and an artboard ever disagree on a number, the artboard is the original.

| File | Screen |
|---|---|
| `01-home.dc.html` | Home (1280 wide) |
| `02-home-invalid-link.dc.html` | Home with the link-format error under the field |
| `03-error-site-unreachable.dc.html` | Error screen |
| `04-loading.dc.html` | Loading screen |
| `05-results-desktop.dc.html` | Results (1280 wide) |
| `06-results-mobile.dc.html` | Results (390 wide) |

---

## 2. Color

Three core colors. Everything else is a mix of the first two.

| Role | Token | Hex | Notes |
|---|---|---|---|
| **1 · Base** | `canvas` | `#0A0B0D` | Page background. A cool near-black. |
| **2 · Foreground** | `fg` | `#ECEDEE` | Headings and body text. About 16:1 on canvas. |
| **3 · Accent** | `accent` | `#FF5A1F` | Emphasis only. About 6:1 on canvas. Hover `#FF7A45`. Text on accent: `canvas`. |
| Surface | `surface` | `#121418` | Cards, input, toggle. Canvas with a little foreground. |
| Line | `line` | `#1E2127` | Card borders, header rule, hero grid lines, secondary button fill. |
| Line strong | `line-strong` | `#2E333B` | Input border, secondary button border, toggle track off edge. |
| Muted text | `muted` | `#9AA1AB` | Descriptions, placeholders, labels. About 7:1 on canvas. Never use a darker grey for text. |
| Stage | `stage` | `#DFE2E5` | Preview background when transparency is off. |
| Checkerboard | | `#1E2127` + `#2E333B`, 16 px squares | Preview background when transparency is on. |
| Toggle off | | `#6B727C` | Track of the switch when off (3:1 against surface). |

**Where the accent appears (and nowhere else):** the primary button, the focus ring, the active toggle, the current step in the loading list, and errors (field border, message, error icon). Do not use it for decoration, links in body text, or hover on neutral elements.

There is no red. Errors use the accent, always together with an icon and text.

---

## 3. Typography

Fonts (all from Google Fonts):

| Role | Family | Weights | Tailwind class |
|---|---|---|---|
| Display: the name and headlines | **Bricolage Grotesque** | 500, 600, 700 | `font-display` |
| Body and interface | **Geist** | 400, 500, 600 | `font-sans` |
| URLs, input text, small labels | **Geist Mono** | 400, 500 | `font-mono` |

Fallbacks: `ui-sans-serif, system-ui, sans-serif` and `ui-monospace, SFMono-Regular, Menlo, monospace`.

### Type scale

Base text is **14 px**. Nothing is smaller than **12 px**.

| Token | Size / line height | Used for |
|---|---|---|
| `xs` | 12 / 16 | Small labels (mono, uppercase), captions, the loading link |
| `base` | 14 / 20 | Body, buttons, input, helper and list text |
| `md` | 16 / 24 | Card titles, the name in the header |
| `lg` | 18 / 28 | The lead paragraph under the hero headline |
| `xl` | 22 / 28 | Reserved |
| `2xl` | 28 / 34 | Results title on mobile |
| `3xl` | 36 / 40 | Results title on desktop |
| `4xl` | 44 / 46 | Titles of the loading and error screens |
| `5xl` | 56 / 56 | Reserved |
| `6xl` | 72 / 72 | Hero headline |

### Text styles

| Style | Spec |
|---|---|
| Name in header | Bricolage 16/24, 600, tracking -0.01em |
| Hero headline | Bricolage 72/72, 700, tracking -0.045em, centered, balanced wrap |
| Lead | Geist 18/28, 400, muted, max width 520, centered |
| State title (loading, error) | Bricolage 44/46, 700, tracking -0.035em |
| Results title | Bricolage 36/40 (28/34 on mobile), 600, tracking -0.025em |
| Card title | Geist 16/24, 600 |
| Card subtitle | Geist 14/20, muted |
| Button | Geist 14/1, 600 |
| Input text | Geist Mono 14 |
| Label | Geist Mono 12/16, 500, uppercase, tracking 0.08em, muted |
| URL chip | Geist Mono 12, foreground |

---

## 4. Spacing, radius and layout

Multiples of 4 px, matching Tailwind's scale.

| px | Tailwind | Used for |
|---|---|---|
| 8 | 2 | Icon to text, gap between chips |
| 12 | 3 | Card padding, gap inside the field |
| 16 | 4 | Mobile gutter, card gap on mobile |
| 24 | 6 | Card gap on desktop, rhythm in the loading column |
| 32 | 8 | Desktop gutter, title to grid |
| 48 | 12 | Gap between example blocks |
| 96 | 24 | Space between page sections |
| 112 | 28 | Space above the hero |

**Radius:** 8 buttons · 12 input · 16 cards and stages · 10 stage inside a card · full for chips and the toggle.

**Containers:** page container `max-w-[1184px]` with `px-4` on mobile and `sm:px-8`. Hero column centered. Lead `max-w-[520px]`. Form `max-w-[640px]`. Example results `max-w-[960px]`. Loading and error columns `max-w-[520px]` and `max-w-[600px]`.

**Header:** 72 px tall on desktop (56 on mobile), name at the left, 1 px bottom rule in `line`. No logo, no navigation.

**Hero backdrop:** a 64 px square grid in `line` color at 70% opacity, starting under the header, 640 px tall, fading to transparent toward the bottom.

**Breakpoint:** `sm` = 640 px.

---

## 5. Components

Tailwind classes assume the theme in `tokens/tailwind.theme.js`.

**Primary button** (the only filled accent element)
`inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-accent px-5 text-base font-semibold text-canvas hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent`

**Secondary button** (Download PNG, Use a new link, Use another link)
`inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-line-strong bg-line px-4 text-base font-semibold text-fg hover:bg-line-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent`

**Ghost button** (Cancel): same size, no fill or border, text `muted`, hover `fg`.

**Link field** (the first thing the eye should find on Home)
Wrapper: `flex h-14 items-center gap-3 rounded-xl border border-line-strong bg-surface p-1.5 pl-4 focus-within:border-accent focus-within:ring-4 focus-within:ring-accent/20`
Contents: link icon 20 px in `muted`, the input, then the primary button inside the field on the right.
Input: `min-w-0 flex-1 bg-transparent font-mono text-base text-fg outline-none placeholder:text-muted`
Invalid: the wrapper border becomes `accent`. A message sits directly below: `mt-3 flex items-start gap-2 text-base text-accent` with the 18 px alert-circle icon.
Recommended for small screens (not drawn): the button moves below the field at full width, height 48; the hero headline drops to 44/46.

**URL chip:** `inline-flex h-8 max-w-full items-center gap-2 rounded-full border border-line px-3.5 font-mono text-xs text-fg`, with the globe icon in `muted`. On the loading screen the link is shown as plain 12 px mono text with a 14 px globe, no chip.

**Result card:** `rounded-2xl border border-line bg-surface p-3` (extra 4 px at the bottom). A stage, then a row with title and subtitle at the left and the secondary button at the right. On mobile the button drops below and goes full width.

**Stage:** `relative aspect-[16/10] overflow-hidden rounded-[10px]` (`aspect-[4/3]` on mobile). Solid: `bg-stage`. Transparent: `bg-line bg-[conic-gradient(#2e333b_25%,transparent_0_50%,#2e333b_0_75%,transparent_0)] bg-[length:16px_16px]`. One toggle changes all stages at once.

**Toggle** ("Transparent background"): a 44 px tall button with a 40x24 track and an 18 px knob. Off: track `#6B727C`, knob `fg`. On: track `accent`, knob `canvas`, knob moves 16 px, 150 ms. A 16 px checkerboard swatch and a short hint ("The checkerboard means the PNG background is transparent.") appear only when on.

**Error panel:** icon box 56 px, `rounded-2xl`, border `accent/40`, fill `accent/10`, alert-triangle icon 28 px in accent. Below: title, lead, URL chip, a checklist card (`rounded-2xl border border-line bg-surface px-6 py-5`, mono 12 uppercase label, 14/20 items prefixed with mono numbers 01 to 03), then two buttons side by side.

**Loading progress:** a 4 px bar in `line` with a 35% wide accent segment sliding left to right (1.4 s, ease-in-out, infinite). The step list is static: done = 20 px filled circle in `line-strong` with a check; current = 20 px circle with a 2 px accent ring and an 8 px accent dot, text `fg` weight 500; next = 20 px hollow circle with a 2 px `line-strong` ring, text `muted`.

**Skeleton cards:** same shell as result cards, with shimmering blocks (see Motion).

---

## 6. Screens

All screens use the page background `canvas`, the header and the text styles above.

**Home (1280).** Centered column. Headline "From link to mockup." Lead below it. The link field below that. Nothing else is placed near the field, so the field is the focal point. 96 px lower, "Example results": a small mono label row ("Example results" left, "Each one downloads as PNG" right), one wide stage (aspect 2.1:1, radius 16) showing Template 1, a caption "01 Desktop + Tablet + Phone", then a 3-column grid of stages (aspect 16:10, radius 16) for "02 Phone", "03 Desktop", "04 Monitor", each with its caption (mono number, then 14/500 title). One column on mobile.

**Home, invalid link.** Same layout as Home with the field showing the typed text, an accent border, and the validation message under it. Message: "Invalid link format. Use a full address that starts with https://, for example https://your-site.com."

**Loading.** Centered column 520 wide, 72 px below the header. Top to bottom, with 24 px between the first three: the link in 12 px mono with the globe icon, the title "Capturing your site…", the progress bar. Then the step list 32 px below: "Opening the site", "Capturing desktop and phone screenshots", "Building 4 mockup templates". A ghost "Cancel" button 24 px below. Beneath, 56 px lower, four skeleton cards in a row (min 220 wide each). No duration text. Only the progress bar and the skeleton shimmer move; there are no spinners.

**Error.** Centered column 600 wide, 96 px below the header. Error icon box, title "Can't open this site", lead "Check the link and try again.", the URL chip, the checklist card "Things to check" (1 "The address has a typo, or the site isn't deployed yet." 2 "The site is down or needs a login to open." 3 "The site's server blocks automated access."), then buttons "Try again" (primary, with the rotate icon) and "Use another link" (secondary).

**Results, desktop (1280).** Container 1184. Title "Your mockups are ready" with the URL chip under it (no scheme, e.g. `project-name.vercel.app`) on the left; on the right the toggle and the secondary button "Use a new link" (rotate icon). 32 px below, a 2-column grid of four result cards, 24 px gap.
Cards: "Template 1 · Desktop + Tablet + Phone", "Template 2 · Phone only", "Template 3 · Desktop only", "Template 4 · Monitor only", each with a "Download PNG" secondary button (download icon).

**Results, mobile (390).** Header 56. Title at 28/34 and the URL chip. A toolbar sticks to the top while scrolling (background canvas at 92%, 1 px lines above and below, padding 12 16): the toggle fills the row and a "New link" secondary button sits at its right. Cards stack in one column with 16 px gap, stage 4:3, and a full-width "Download PNG" button under the title.

---

## 7. Device mockups

Devices are drawn with CSS. The captured screenshot fills each device's screen. In the artboards a drawn page stands in for the screenshot.

| Device | Screen ratio / shape | Notes |
|---|---|---|
| Browser window | 16:10 | Top bar 9% of the height, three 24%-wide dots, a centered address pill. Corner radius 1.6% of width. |
| Tablet | 3:4 portrait | Bezel 3.6%, radius 6%. |
| Phone | 9:19.5 portrait | Bezel about 4.4%, radius 14%, small pill at the top. |
| Monitor | screen 16:9 | Thin bezel with a thicker chin, a short neck and a rounded base. |

Bezels are `#0B0B0D`, browser bar `#22252B`, each with a 1 px translucent white ring and a soft shadow. Exact CSS: `design/device-mockups.css`.

**Placement inside the stage** (left, top or bottom, width; percentages of the stage):

| Template | Desktop stage 16:10 | Mobile stage 4:3 |
|---|---|---|
| 1 Desktop + Tablet + Phone | browser 9, top 12, 64 · tablet 57, bottom 8, 20 · phone 79, bottom 8, 11 | browser 6, top 10, 68 · tablet 52, bottom 8, 22 · phone 78, bottom 8, 12 |
| 2 Phone | phone 38, top 8, 24 | phone 39, top 13, 22 |
| 3 Desktop | browser 14, top 14, 72 | browser 12, top 18, 76 |
| 4 Monitor | monitor 18, top 17, 64 | monitor 15, top 20, 70 |

Home example stage (2.1:1): browser 18, top 13, 52 · tablet 60, bottom 9, 16 · phone 73, bottom 9, 8.6. Home small cards (16:10): phone 38, top 8, 24 · browser 14, top 14, 72 · monitor 18, top 17, 64.

---

## 8. Icons

Eight icons in `icons/`, 24x24 viewBox, `stroke="currentColor"`, no fill, round caps and joins. Default stroke 1.75 (the arrow, download, rotate and check use 2; the check inside a step circle uses 3.5). Rendered sizes: 14, 16, 18, 20 and 28 px depending on the context.

| File | Used for |
|---|---|
| `link.svg` | Inside the link field (20, muted) |
| `arrow-right.svg` | Primary button "Create mockup" (18) |
| `download.svg` | "Download PNG" buttons (18) |
| `rotate-ccw.svg` | "Use a new link", "New link", "Try again" (18) |
| `alert-triangle.svg` | Error icon box (28, accent) |
| `alert-circle.svg` | Validation message (18, accent) |
| `globe.svg` | URL chip and loading link (14 or 16, muted) |
| `check.svg` | Completed step (12, in a filled circle) |

---

## 9. Motion

| Element | Motion |
|---|---|
| Progress bar segment | translateX from -100% to 300%, 1.4 s, ease-in-out, infinite |
| Skeleton blocks | background gradient sliding, 1.6 s, linear, infinite. Gradient `#181B20` to `#232830` to `#181B20`, size 200% |
| Toggle | 150 ms for track color and knob position |
| Buttons | color change on hover, no movement |

Keep it calm: the loading screen has exactly one moving indicator (the bar) plus the skeleton shimmer. No spinners. Turn off all animation under `prefers-reduced-motion: reduce`.

---

## 10. Accessibility

- Text contrast at least 4.5:1: foreground about 16:1, muted about 7:1, accent about 6:1 on canvas. Text on the accent button is `canvas`.
- Controls are at least 44 px tall.
- Focus is always visible: a 2 px accent outline with a 2 px offset (a 4 px accent/20 ring on the field).
- Use real elements: `button`, `input` with a visually hidden `label`. The toggle is `role="switch"` with `aria-checked`. Icon-only graphics are decorative (`aria-hidden`). Error messages use `role="alert"`; the loading block uses `role="status"`.
- Errors are never shown by color alone: icon and text always accompany the accent.

---

## 11. Rules to keep

1. English copy only. No logo in this version; the header is the name as text.
2. Three colors. The accent is for emphasis only.
3. Smallest text is 12 px; body is 14 px.
4. On Home, nothing competes with the link field: no helper text under it.
5. One moving indicator on the loading screen.
