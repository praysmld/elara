/**
 * NavBar — ELARA sticky 3-column editorial navigation.
 * Left: nav links / Center: ELARA wordmark / Right: Search + Bag.
 * All links at 55% opacity, transitioning to 100% on hover.
 *
 * @example
 * <NavBar cartCount={2} />
 * <NavBar transparent /> // Transparent until scrolled
 *
 * @startingPoint section="Navigation" subtitle="Sticky 3-column editorial nav" viewport="1200x72"
 */

export interface NavBarProps {
  /** Start transparent (e.g. over a hero) and become opaque on scroll */
  transparent?: boolean;
  /** Item count shown in Bag (N) utility link */
  cartCount?: number;
  style?: React.CSSProperties;
}
