import React from 'react';

/**
 * ELARA ProductCard — the core e-commerce unit.
 * 3/4 aspect image area on linen, hover reveals "View details" button.
 * No shadow, no rounding, flat surface only.
 */
export function ProductCard({
  name,
  material,
  price,
  imageSrc,
  badge,
  href = '#',
  style,
}) {
  const [hovered, setHovered] = React.useState(false);

  const cardStyle = {
    display: 'flex',
    flexDirection: 'column',
    fontFamily: 'var(--font-body)',
    border: '1px solid var(--color-border)',
    background: 'var(--elara-bg)',
    cursor: 'pointer',
    textDecoration: 'none',
    color: 'inherit',
    transition: 'border-color 0.2s ease',
    borderColor: hovered ? 'var(--color-border-strong)' : 'var(--color-border)',
    ...style,
  };

  const imageWrapStyle = {
    position: 'relative',
    aspectRatio: '3 / 4',
    background: hovered
      ? 'color-mix(in srgb, var(--elara-linen) 80%, var(--elara-stone))'
      : 'var(--elara-linen)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    transition: 'background-color 0.3s ease',
  };

  const imageStyle = imageSrc ? {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
  } : null;

  // Placeholder SVG bag when no image provided
  const placeholderStyle = {
    width: '60%',
    height: '60%',
    opacity: hovered ? 0.22 : 0.18,
    transition: 'opacity 0.3s ease',
  };

  const revealStyle = {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    background: 'var(--elara-ink)',
    color: 'var(--elara-bg)',
    fontFamily: 'var(--font-body)',
    fontSize: '11px',
    fontWeight: 400,
    textTransform: 'uppercase',
    letterSpacing: '0.14em',
    padding: '14px 0',
    textAlign: 'center',
    opacity: hovered ? 1 : 0,
    transform: hovered ? 'translateY(0)' : 'translateY(100%)',
    transition: 'opacity 0.25s ease, transform 0.3s ease',
  };

  const metaStyle = {
    padding: '20px 20px 22px',
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
    background: 'var(--elara-bg)',
  };

  const nameStyle = {
    fontFamily: 'var(--font-display)',
    fontSize: '22px',
    fontWeight: 400,
    color: 'var(--elara-ink)',
    lineHeight: 1.2,
    margin: 0,
  };

  const rowStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginTop: '4px',
  };

  const materialStyle = {
    fontSize: '12px',
    fontWeight: 400,
    color: 'var(--elara-ink)',
    opacity: 0.42,
    lineHeight: 1.4,
  };

  const priceStyle = {
    fontFamily: 'var(--font-display)',
    fontSize: '20px',
    fontWeight: 400,
    color: 'var(--elara-champagne)',
  };

  // Minimal SVG bag placeholder
  const PlaceholderBag = React.createElement('svg', {
    viewBox: '0 0 120 160', fill: 'none', style: placeholderStyle,
    xmlns: 'http://www.w3.org/2000/svg',
  },
    // Handle
    React.createElement('path', {
      d: 'M42 48 Q42 24 60 24 Q78 24 78 48',
      stroke: '#1A1714', strokeWidth: '1.5', fill: 'none',
    }),
    // Body
    React.createElement('rect', {
      x: '20', y: '48', width: '80', height: '96', rx: '0',
      fill: '#C9A97A', fillOpacity: '0.18',
      stroke: '#1A1714', strokeWidth: '1.5',
    }),
    // Dashed inner border
    React.createElement('rect', {
      x: '28', y: '56', width: '64', height: '80',
      fill: 'none', stroke: '#1A1714', strokeWidth: '0.5', strokeDasharray: '3 3',
    }),
    // Clasp
    React.createElement('rect', {
      x: '52', y: '92', width: '16', height: '10',
      fill: 'none', stroke: '#1A1714', strokeWidth: '1',
    }),
    React.createElement('circle', {
      cx: '60', cy: '97', r: '2.5',
      fill: '#C9A97A', fillOpacity: '0.6',
    })
  );

  return React.createElement('a', {
    href,
    style: cardStyle,
    onMouseEnter: () => setHovered(true),
    onMouseLeave: () => setHovered(false),
  },
    React.createElement('div', { style: imageWrapStyle },
      imageSrc
        ? React.createElement('img', { src: imageSrc, alt: name, style: imageStyle })
        : PlaceholderBag,
      badge && React.createElement('div', {
        style: {
          position: 'absolute', top: '14px', left: '14px',
          background: 'var(--elara-bg)',
          fontSize: '9px', fontFamily: 'var(--font-body)', fontWeight: 400,
          textTransform: 'uppercase', letterSpacing: '0.14em',
          color: 'var(--elara-stone)',
          padding: '4px 8px',
          border: '0.5px solid var(--color-border)',
        }
      }, badge),
      React.createElement('div', { style: revealStyle }, 'View details')
    ),
    React.createElement('div', { style: metaStyle },
      React.createElement('h3', { style: nameStyle }, name),
      React.createElement('div', { style: rowStyle },
        React.createElement('span', { style: materialStyle }, material),
        price && React.createElement('span', { style: priceStyle }, price)
      )
    )
  );
}
