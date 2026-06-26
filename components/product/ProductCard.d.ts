/**
 * ProductCard — the ELARA e-commerce product card.
 * Shows a bag illustration (or image) on linen, with hover-reveal "View details" strip.
 *
 * @example
 * <ProductCard
 *   name="Arno Tote"
 *   material="Vegetable tanned · Natural tan"
 *   price="$680"
 *   badge="New"
 * />
 *
 * @startingPoint section="E-commerce" subtitle="Product card with hover reveal" viewport="300x480"
 */

export interface ProductCardProps {
  /** Product display name (Cormorant Garamond 22px) */
  name: string;
  /** Short material description (12px muted) */
  material?: string;
  /** Price string — include $ symbol */
  price?: string;
  /** Optional image URL — shows SVG bag placeholder if omitted */
  imageSrc?: string;
  /** Optional badge label (e.g. "New", "Sold out") */
  badge?: string;
  /** Card link href */
  href?: string;
  style?: React.CSSProperties;
}
