import React from 'react';

/**
 * ELARA NavBar — sticky 3-column editorial navigation.
 * Left: nav links / Center: ELARA wordmark / Right: utility links.
 */
export function NavBar({
  transparent = false,
  cartCount = 0,
  style,
}) {
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const bg = transparent && !scrolled && !mobileOpen
    ? 'transparent'
    : 'var(--elara-bg)';

  const navStyle = {
    position: 'fixed',
    top: 0, left: 0, right: 0,
    zIndex: 100,
    background: bg,
    borderBottom: '0.5px solid var(--color-border)',
    transition: 'background 0.3s ease',
    fontFamily: 'var(--font-body)',
    ...style,
  };

  const innerStyle = {
    maxWidth: 'var(--page-max-w)',
    margin: '0 auto',
    padding: '0 var(--pad-nav)',
    height: 'var(--nav-height)',
    display: 'grid',
    gridTemplateColumns: '1fr auto 1fr',
    alignItems: 'center',
    gap: '16px',
  };

  const linkStyle = (hovered) => ({
    fontSize: '12px',
    fontWeight: 400,
    textTransform: 'uppercase',
    letterSpacing: 'var(--ls-nav)',
    color: 'var(--elara-ink)',
    textDecoration: 'none',
    opacity: hovered ? 1 : 0.55,
    transition: 'opacity 0.2s ease',
    cursor: 'pointer',
  });

  const wordmarkStyle = {
    fontFamily: 'var(--font-display)',
    fontSize: '22px',
    fontWeight: 300,
    letterSpacing: 'var(--ls-brand)',
    color: 'var(--elara-ink)',
    textDecoration: 'none',
    textTransform: 'uppercase',
    justifySelf: 'center',
  };

  const NavLink = ({ href = '#', children }) => {
    const [h, setH] = React.useState(false);
    return React.createElement('a', {
      href, style: linkStyle(h),
      onMouseEnter: () => setH(true),
      onMouseLeave: () => setH(false),
    }, children);
  };

  return React.createElement('nav', { style: navStyle },
    React.createElement('div', { style: innerStyle },
      // Left links
      React.createElement('div', { style: { display: 'flex', gap: '28px', alignItems: 'center' } },
        React.createElement(NavLink, { href: '#collections' }, 'Collections'),
        React.createElement(NavLink, { href: '#about' }, 'About'),
        React.createElement(NavLink, { href: '#craft' }, 'Craft'),
      ),
      // Center wordmark
      React.createElement('a', { href: '#', style: wordmarkStyle }, 'ELARA'),
      // Right utility
      React.createElement('div', { style: { display: 'flex', gap: '24px', alignItems: 'center', justifyContent: 'flex-end' } },
        React.createElement(NavLink, { href: '#' }, 'Search'),
        React.createElement(NavLink, { href: '#' },
          cartCount > 0 ? `Bag (${cartCount})` : 'Bag (0)'
        ),
      )
    )
  );
}
