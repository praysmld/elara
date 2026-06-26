---
name: elara-design
description: Use this skill to generate well-branded interfaces and assets for ELARA, a Florence-made luxury handbag brand. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping. The brand aesthetic is quiet luxury — editorial, restrained, material-led.
user-invocable: true
---

Read the README.md file within this skill, and explore the other available files.

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

## Quick brand reference

**Brand:** ELARA — "Carry the Quiet"  
**Made in:** Florence, Italy  
**Audience:** Discerning buyers who value craft over logo visibility

### Colors (6 total)
- `#F8F6F2` — Background (barely warm white)
- `#1A1714` — Ink (warm near-black, text + primary buttons)
- `#9E8572` — Stone/Mocha (leather accent, eyebrows, craft section)
- `#EDE8E0` — Linen (secondary surfaces, product image bg)
- `#C9A97A` — Champagne (price points, marquee separators, dark-bg accent)
- `#120F0D` — Dark (philosophy section, footer)

### Fonts
- **Display:** Cormorant Garamond 300/400 + italic → headings, product names, prices
- **Body/UI:** DM Sans 300/400 → copy, labels, nav
- Load via: `https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=DM+Sans:wght@300;400&display=swap`

### Key design rules
- Zero drop shadows. Zero gradients. Borders only.
- Max border weight: 1.5px (SVG strokes); hairlines at 0.5px
- No rounded corners (except Badge pills at 999px)
- All-caps ONLY for nav, eyebrows, labels — never body copy
- Hover: opacity shifts (0.55→1) or background color change (ink→stone)
- Transitions: 0.2–0.3s ease always

### Components available
```js
const { Button, Input, Badge, ProductCard, NavBar } = window.ELARADesignSystem_25fda2;
```

Load in HTML with:
```html
<link rel="stylesheet" href="path/to/styles.css">
<script src="path/to/_ds_bundle.js"></script>
```
