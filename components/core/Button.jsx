import React from 'react';

/**
 * ELARA Button — primary interaction element.
 * Flat surfaces, no shadows. Ink → Stone on hover.
 */
export function Button({
  variant = 'primary',
  size = 'md',
  disabled = false,
  as: Tag = 'button',
  onClick,
  children,
  style,
  ...rest
}) {
  const base = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    fontFamily: 'var(--font-body)',
    fontWeight: 400,
    textTransform: 'uppercase',
    letterSpacing: 'var(--ls-label)',
    border: 'none',
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.4 : 1,
    textDecoration: 'none',
    transition: 'background-color 0.2s ease, color 0.2s ease, opacity 0.2s ease',
    whiteSpace: 'nowrap',
    lineHeight: 1,
    boxSizing: 'border-box',
  };

  const sizes = {
    sm:  { fontSize: '11px', padding: '10px 20px', letterSpacing: '0.14em' },
    md:  { fontSize: '12px', padding: '14px 28px', letterSpacing: '0.14em' },
    lg:  { fontSize: '13px', padding: '18px 36px', letterSpacing: '0.16em' },
  };

  const variants = {
    primary: {
      background: 'var(--elara-ink)',
      color: 'var(--elara-bg)',
    },
    secondary: {
      background: 'transparent',
      color: 'var(--elara-ink)',
      border: '1px solid var(--elara-ink)',
    },
    ghost: {
      background: 'transparent',
      color: 'var(--elara-ink)',
      padding: sizes[size]?.padding ?? sizes.md.padding,
      paddingLeft: 0,
      paddingRight: 0,
      borderBottom: '0.5px solid var(--elara-ink)',
    },
    stone: {
      background: 'var(--elara-stone)',
      color: 'var(--elara-bg)',
    },
  };

  const [hovered, setHovered] = React.useState(false);

  const hoverMap = {
    primary:   { background: 'var(--elara-stone)', color: 'var(--elara-bg)' },
    secondary: { background: 'var(--elara-ink)', color: 'var(--elara-bg)' },
    ghost:     { color: 'var(--elara-stone)', borderBottomColor: 'var(--elara-stone)' },
    stone:     { background: 'var(--elara-accent-hover, #8a7260)', color: 'var(--elara-bg)' },
  };

  const variantStyle = variants[variant] ?? variants.primary;
  const hoverStyle = hovered && !disabled ? (hoverMap[variant] ?? {}) : {};

  const computedStyle = {
    ...base,
    ...sizes[size] ?? sizes.md,
    ...variantStyle,
    ...hoverStyle,
    ...style,
  };

  return React.createElement(Tag, {
    style: computedStyle,
    disabled: Tag === 'button' ? disabled : undefined,
    onClick: disabled ? undefined : onClick,
    onMouseEnter: () => setHovered(true),
    onMouseLeave: () => setHovered(false),
    ...rest,
  }, children);
}
