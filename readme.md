# ELARA Design System

ELARA is a Florence-made luxury handbag brand. The design system captures its editorial aesthetic: restrained, material-led, and built on the quiet confidence of craft over logo visibility.

**Tagline:** Carry the Quiet  
**Tone:** Quiet luxury. Florence-made. No excess.  
**Audience:** Discerning buyers who value craft over logo visibility.

---

## Sources

This design system was built from the following resources:

- **Brand specification:** Inline brand brief — ELARA design system prompt (June 2026)
- **Reference codebase:** `Mestiza Handbag Store Website (Community)/` — a React/Tailwind handbag store with similar product architecture. Original Figma: https://www.figma.com/design/rdmErH04lW8No2vULG8909/Mestiza-Handbag-Store-Website--Community-
  - Provides structural reference for component architecture, section ordering, and product card patterns
  - Uses a different brand (Latin American heritage, bejuco + leather) but comparable e-commerce scope
- **Font source:** Google Fonts — Cormorant Garamond + DM Sans (exact brand spec matches; no substitutions)
- **Icon system:** Lucide Icons (CDN) — matching the reference codebase's icon weight and style

> Note: No official ELARA logo file was provided. A CSS/SVG wordmark is used as a placeholder throughout. Request actual brand logo files to replace.

---

## Content Fundamentals

### Voice & Tone
ELARA writes the way it dresses: with restraint. Copy is editorial, not promotional.

- **No superlatives.** Never "the finest", "the best", "unparalleled". Let the facts speak.
- **Understatement as luxury signal.** "Made by hand in Florence." Not "Exquisitely handcrafted."
- **Short sentences.** Fragments are welcome. "Full-grain leather. Crafted by hand."
- **Second person, sparing.** Avoid "you" overuse. The brand narrates; the customer discovers.
- **No exclamation points.** Never in body copy. Occasionally acceptable in CTAs if brand voice demands.
- **No emoji.** Ever.

### Casing conventions
| Context | Convention | Example |
|---|---|---|
| Brand name | Always ELARA (all caps) | — |
| Tagline | Sentence case | Carry the Quiet |
| Nav links | All-caps | COLLECTIONS |
| Eyebrow labels | All-caps | SPRING COLLECTION 2025 |
| Headings | Title-ish, mixed case | The collection |
| Body copy | Sentence case | — |
| Prices | No currency name, just symbol + number | $680 |

### Example copy samples
- Hero headline: "Carry / the Quiet" (line break is intentional — slash signals breath)
- Product sub-label: "Vegetable tanned, Natural tan"
- Philosophy quote: "Luxury is not the abundance of things..."
- CTA: "View the collection →" (arrow is always →, never >)
- Newsletter: "First access, always."

---

## Visual Foundations

### Color
Six colors total. Color is used as a **material signal**, not decoration.

| Token | Hex | Usage |
|---|---|---|
| `--elara-bg` | `#F8F6F2` | Page background — barely warm white |
| `--elara-ink` | `#1A1714` | Primary text, button backgrounds |
| `--elara-stone` | `#9E8572` | Leather accent — eyebrows, accents, craft section bg |
| `--elara-linen` | `#EDE8E0` | Secondary surface — product image bg, sections |
| `--elara-champagne` | `#C9A97A` | Highlight — prices, marquee separators, dark-mode accent |
| `--elara-dark` | `#120F0D` | Dark section bg — philosophy, footer |

Stone/mocha maps directly to the leather the bags are made of. Champagne appears only at price points and hardware references — the two moments where product value is most apparent.

### Typography
Two families only. Contrast does all the work.

- **Display:** Cormorant Garamond 300 (light) and 400 (regular), with italic variant. Used for all headings, product names, prices, and the brand wordmark.
- **Body/UI:** DM Sans 300 and 400. Used for all body copy, nav links, labels, and form elements.
- **All-caps:** Reserved for nav, eyebrows, and labels only. Never in body copy or headings.
- **Letter spacing on all-caps:** 0.14–0.2em depending on context.
- **ELARA wordmark:** 0.35em letter spacing.

### Backgrounds & Surfaces
- No images used as decorative backgrounds (hero is an exception — product on linen)
- Alternate sections between `--elara-bg` and `--elara-linen`
- Dark sections (`--elara-dark`) used sparingly — philosophy quote only
- No gradients. No overlays. No textures (except the craft section's subtle dot-pattern at 12% opacity as a leather-feel motif)

### Borders & Shape
- **Zero drop shadows.** Borders separate surfaces instead.
- **Hairline:** 0.5px — nav bottom border, marquee strip borders
- **Standard:** 1px — card borders, input fields
- **Maximum:** 1.5px — SVG bag strokes only
- **No rounded corners.** All containers are sharp-edged rectangles.
- **Exception:** Tags/badges may use `border-radius: 999px` for pill shape.

### Hover & Interaction States
- **Nav links:** opacity 0.55 → 1.0 (0.2s ease)
- **Product cards:** background darkens slightly + "View details" button fades up from bottom (opacity 0 → 1)
- **CTA links:** arrow gap widens + color shifts to stone
- **Buttons:** background shifts from ink to stone
- **Images:** No zoom on hover (ELARA is static/editorial; Mestiza used scale-105 but ELARA does not)
- **All transitions:** 0.2–0.3s ease. Never spring, bounce, or scale.

### Animation
- Only the marquee strip uses continuous animation (CSS keyframes, 30s loop)
- No entrance animations, scroll effects, or parallax
- No decorative motion anywhere

### Spacing
Generous. "Breathe" is a design directive. Section padding: 128px vertical minimum. Card gaps: 64px on desktop. Reduce to 32px on mobile.

### Imagery
- Product shots on linen (`#EDE8E0`) background
- No stock photography for brand sections
- SVG line drawings for bag illustrations (champagne fill at 18% opacity, ink stroke at 1.5px)
- Ghost text "ELARA" at ~5% opacity layered behind hero illustration — signature editorial element

---

## Iconography

ELARA uses **Lucide Icons** (same as reference codebase), loaded via CDN:
```html
<script src="https://unpkg.com/lucide@latest/dist/umd/lucide.min.js"></script>
```

Usage in plain HTML: `<i data-lucide="shopping-bag"></i>` then `lucide.createIcons()`.
Usage in React: `import { ShoppingBag } from 'lucide-react'`.

Key icons in use:
- `shopping-bag` — cart/bag utility
- `menu` / `x` — mobile nav toggle
- `arrow-right` — CTA arrows (prefer `→` Unicode in copy, icon in interactive elements)
- `instagram` / `facebook` — social links in footer
- `leaf`, `scissors`, `layers`, `sparkles` — craftsmanship process steps

No custom icon set. No icon font. Lucide is the sole icon source — use its stroke-weight-1 default, which matches ELARA's hairline aesthetic. **Never use filled icons.**

No emoji anywhere in the brand.

---

## File Index

```
styles.css                        ← Global entry point (@imports only)
tokens/
  colors.css                      ← All color custom properties
  typography.css                  ← Font + type scale tokens
  spacing.css                     ← Spacing scale + semantic aliases
  borders.css                     ← Border widths, styles, radius
  motion.css                      ← Transition tokens + marquee keyframe
fonts/
  fonts.css                       ← Google Fonts @import
assets/                           ← Logo placeholder (see note above)
guidelines/                       ← @dsCard specimen cards
  colors-brand.card.html
  colors-semantic.card.html
  colors-surfaces.card.html
  type-display.card.html
  type-body.card.html
  type-scale.card.html
  type-labels.card.html
  spacing-scale.card.html
  borders.card.html
  motion.card.html
  brand-voice.card.html
components/
  core/
    Button.jsx + .d.ts + .prompt.md
    Input.jsx + .d.ts + .prompt.md
    Badge.jsx + .d.ts + .prompt.md
    core.card.html
  product/
    ProductCard.jsx + .d.ts + .prompt.md
    product.card.html
  navigation/
    NavBar.jsx + .d.ts
    navigation.card.html
ui_kits/
  website/
    README.md
    index.html                    ← Full ELARA website prototype
SKILL.md
readme.md                         ← This file
```

---

## Components

| Component | Location | Description |
|---|---|---|
| `Button` | `components/core/` | Primary, secondary, ghost variants |
| `Input` | `components/core/` | Text + email inputs with labels |
| `Badge` | `components/core/` | Small label chips (stone, champagne, ink) |
| `ProductCard` | `components/product/` | E-commerce card with hover reveal |
| `NavBar` | `components/navigation/` | Sticky 3-col editorial nav |

---

## UI Kits

| Kit | Location | Surfaces |
|---|---|---|
| ELARA Website | `ui_kits/website/` | Nav, Hero, Collection, Philosophy, Craft, Newsletter, Footer |
