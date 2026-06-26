/**
 * Badge — small label chip for material tags, categories, or status.
 * Pill shape (999px) is the one rounding exception in the ELARA system.
 *
 * @example
 * <Badge variant="stone">Vegetable tanned</Badge>
 * <Badge variant="champagne">New</Badge>
 * <Badge variant="outline">Florence</Badge>
 *
 * @startingPoint section="Labels" subtitle="Pill-shaped label chip" viewport="300x40"
 */

export interface BadgeProps {
  /** Color variant */
  variant?: 'stone' | 'champagne' | 'ink' | 'outline' | 'outline-ink' | 'dark';
  /** Size */
  size?: 'xs' | 'sm' | 'md';
  children?: React.ReactNode;
  style?: React.CSSProperties;
}
