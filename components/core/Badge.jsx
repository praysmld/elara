import React from 'react';

/**
 * ELARA Badge — small label chip for material tags, category markers, status.
 * Pill (999px) radius is the one exception to ELARA's flat-surface rule.
 */
export function Badge({
  variant = 'stone',
  size = 'sm',
  children,
  style,
}) {
  const base = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: 'var(--font-body)',
    fontWeight: 400,
    textTransform: 'uppercase',
    letterSpacing: '0.12em',
    lineHeight: 1,
    whiteSpace: 'nowrap',
    border: '1px solid transparent',
    boxSizing: 'border-box',
  };

  const sizes = {
    xs: { fontSize: '9px',  padding: '4px 8px',   borderRadius: '999px' },
    sm: { fontSize: '10px', padding: '5px 11px',  borderRadius: '999px' },
    md: { fontSize: '11px', padding: '6px 14px',  borderRadius: '999px' },
  };

  const variants = {
    stone: {
      background: 'color-mix(in srgb, #9E8572 14%, #F8F6F2)',
      color: '#9E8572',
      borderColor: 'transparent',
    },
    champagne: {
      background: 'color-mix(in srgb, #C9A97A 14%, #F8F6F2)',
      color: '#9E7A3A',
      borderColor: 'transparent',
    },
    ink: {
      background: 'var(--elara-ink)',
      color: 'var(--elara-bg)',
      borderColor: 'transparent',
    },
    outline: {
      background: 'transparent',
      color: 'var(--elara-stone)',
      borderColor: 'var(--elara-stone)',
    },
    'outline-ink': {
      background: 'transparent',
      color: 'var(--elara-ink)',
      borderColor: 'var(--elara-ink)',
    },
    dark: {
      background: 'color-mix(in srgb, #C9A97A 18%, transparent)',
      color: '#C9A97A',
      borderColor: 'transparent',
    },
  };

  const computedStyle = {
    ...base,
    ...sizes[size] ?? sizes.sm,
    ...variants[variant] ?? variants.stone,
    ...style,
  };

  return React.createElement('span', { style: computedStyle }, children);
}
