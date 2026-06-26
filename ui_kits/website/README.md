# ELARA Website UI Kit

A full-page interactive prototype of the ELARA luxury handbag website.

## Sections

1. **Navigation** — sticky 3-column (NavBar component)
2. **Hero** — full-viewport 2-col split with SVG tote + ghost ELARA text
3. **Marquee** — infinite scrolling text strip (CSS only)
4. **Collections** — 3-column product grid (ProductCard component)
5. **Philosophy** — dark (#120F0D) centered blockquote
6. **Craft** — 2-col split: stone panel + copy with stats
7. **Newsletter** — 2-col with Input component + live submit handler
8. **Footer** — dark 4-col grid with cities line

## Components used from DS

- `NavBar` — sticky editorial nav
- `ProductCard` — with bag SVG placeholders
- `Button` — used for hero CTA interaction
- `Input` — newsletter email field
- `Badge` — on Ponte Saddle card ("New")

## Responsive breakpoints

- Below 900px: hero collapses to single column (right image hidden)
- Below 900px: products go 2-col
- Below 600px: products go 1-col

## Notes

- No external images used — all bag illustrations are inline SVG
- Newsletter form is a live demo (submit clears + shows "Thank you")
- Marquee uses pure CSS animation (no JS)
