/**
 * Button — ELARA's primary interactive element.
 * Use for all call-to-action moments: Subscribe, View collection, Add to bag.
 *
 * @example
 * <Button variant="primary" size="md">View the collection →</Button>
 * <Button variant="secondary" size="sm">Learn more</Button>
 * <Button variant="ghost">View all pieces →</Button>
 * <Button variant="stone" size="lg" disabled>Sold out</Button>
 *
 * @variants primary | secondary | ghost | stone
 * @sizes sm | md | lg
 */

export interface ButtonProps {
  /** Visual variant */
  variant?: 'primary' | 'secondary' | 'ghost' | 'stone';
  /** Size */
  size?: 'sm' | 'md' | 'lg';
  /** Disabled state */
  disabled?: boolean;
  /** Render as different element (e.g. 'a' for links) */
  as?: string;
  /** Click handler */
  onClick?: () => void;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}
