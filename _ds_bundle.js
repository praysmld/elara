/* @ds-bundle: {"format":3,"namespace":"ELARADesignSystem_25fda2","components":[{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Input","sourcePath":"components/core/Input.jsx"},{"name":"NavBar","sourcePath":"components/navigation/NavBar.jsx"},{"name":"ProductCard","sourcePath":"components/product/ProductCard.jsx"}],"sourceHashes":{"components/core/Badge.jsx":"9c127378bb4c","components/core/Button.jsx":"b9534e21aac3","components/core/Input.jsx":"07140347d078","components/navigation/NavBar.jsx":"50677f35a3b4","components/product/ProductCard.jsx":"ee9f56f4f6b4"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.ELARADesignSystem_25fda2 = window.ELARADesignSystem_25fda2 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Badge.jsx
try { (() => {
/**
 * ELARA Badge — small label chip for material tags, category markers, status.
 * Pill (999px) radius is the one exception to ELARA's flat-surface rule.
 */
function Badge({
  variant = 'stone',
  size = 'sm',
  children,
  style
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
    boxSizing: 'border-box'
  };
  const sizes = {
    xs: {
      fontSize: '9px',
      padding: '4px 8px',
      borderRadius: '999px'
    },
    sm: {
      fontSize: '10px',
      padding: '5px 11px',
      borderRadius: '999px'
    },
    md: {
      fontSize: '11px',
      padding: '6px 14px',
      borderRadius: '999px'
    }
  };
  const variants = {
    stone: {
      background: 'color-mix(in srgb, #9E8572 14%, #F8F6F2)',
      color: '#9E8572',
      borderColor: 'transparent'
    },
    champagne: {
      background: 'color-mix(in srgb, #C9A97A 14%, #F8F6F2)',
      color: '#9E7A3A',
      borderColor: 'transparent'
    },
    ink: {
      background: 'var(--elara-ink)',
      color: 'var(--elara-bg)',
      borderColor: 'transparent'
    },
    outline: {
      background: 'transparent',
      color: 'var(--elara-stone)',
      borderColor: 'var(--elara-stone)'
    },
    'outline-ink': {
      background: 'transparent',
      color: 'var(--elara-ink)',
      borderColor: 'var(--elara-ink)'
    },
    dark: {
      background: 'color-mix(in srgb, #C9A97A 18%, transparent)',
      color: '#C9A97A',
      borderColor: 'transparent'
    }
  };
  const computedStyle = {
    ...base,
    ...(sizes[size] ?? sizes.sm),
    ...(variants[variant] ?? variants.stone),
    ...style
  };
  return React.createElement('span', {
    style: computedStyle
  }, children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
/**
 * ELARA Button — primary interaction element.
 * Flat surfaces, no shadows. Ink → Stone on hover.
 */
function Button({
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
    boxSizing: 'border-box'
  };
  const sizes = {
    sm: {
      fontSize: '11px',
      padding: '10px 20px',
      letterSpacing: '0.14em'
    },
    md: {
      fontSize: '12px',
      padding: '14px 28px',
      letterSpacing: '0.14em'
    },
    lg: {
      fontSize: '13px',
      padding: '18px 36px',
      letterSpacing: '0.16em'
    }
  };
  const variants = {
    primary: {
      background: 'var(--elara-ink)',
      color: 'var(--elara-bg)'
    },
    secondary: {
      background: 'transparent',
      color: 'var(--elara-ink)',
      border: '1px solid var(--elara-ink)'
    },
    ghost: {
      background: 'transparent',
      color: 'var(--elara-ink)',
      padding: sizes[size]?.padding ?? sizes.md.padding,
      paddingLeft: 0,
      paddingRight: 0,
      borderBottom: '0.5px solid var(--elara-ink)'
    },
    stone: {
      background: 'var(--elara-stone)',
      color: 'var(--elara-bg)'
    }
  };
  const [hovered, setHovered] = React.useState(false);
  const hoverMap = {
    primary: {
      background: 'var(--elara-stone)',
      color: 'var(--elara-bg)'
    },
    secondary: {
      background: 'var(--elara-ink)',
      color: 'var(--elara-bg)'
    },
    ghost: {
      color: 'var(--elara-stone)',
      borderBottomColor: 'var(--elara-stone)'
    },
    stone: {
      background: 'var(--elara-accent-hover, #8a7260)',
      color: 'var(--elara-bg)'
    }
  };
  const variantStyle = variants[variant] ?? variants.primary;
  const hoverStyle = hovered && !disabled ? hoverMap[variant] ?? {} : {};
  const computedStyle = {
    ...base,
    ...(sizes[size] ?? sizes.md),
    ...variantStyle,
    ...hoverStyle,
    ...style
  };
  return React.createElement(Tag, {
    style: computedStyle,
    disabled: Tag === 'button' ? disabled : undefined,
    onClick: disabled ? undefined : onClick,
    onMouseEnter: () => setHovered(true),
    onMouseLeave: () => setHovered(false),
    ...rest
  }, children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Input.jsx
try { (() => {
/**
 * ELARA Input — editorial flat form field.
 * Hairline borders only. No rounding.
 */
function Input({
  label,
  type = 'text',
  placeholder = '',
  value,
  onChange,
  error,
  disabled = false,
  id,
  style,
  inputStyle,
  ...rest
}) {
  const [focused, setFocused] = React.useState(false);
  const inputId = id ?? (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);
  const wrapStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
    fontFamily: 'var(--font-body)',
    ...style
  };
  const labelStyle = {
    fontSize: '10px',
    fontFamily: 'var(--font-body)',
    fontWeight: 400,
    textTransform: 'uppercase',
    letterSpacing: '0.14em',
    color: error ? '#9E1A1A' : 'var(--elara-stone)',
    transition: 'color 0.2s ease'
  };
  const fieldStyle = {
    fontFamily: 'var(--font-body)',
    fontWeight: 300,
    fontSize: '14px',
    color: 'var(--elara-ink)',
    background: 'transparent',
    border: 'none',
    borderBottom: error ? '1px solid #9E1A1A' : focused ? '1px solid var(--elara-ink)' : '1px solid var(--color-border-strong)',
    outline: 'none',
    padding: '10px 0',
    width: '100%',
    transition: 'border-color 0.2s ease',
    opacity: disabled ? 0.45 : 1,
    cursor: disabled ? 'not-allowed' : 'text',
    boxSizing: 'border-box',
    ...inputStyle
  };
  const placeholderColor = 'var(--elara-ink-42, rgba(26,23,20,0.42))';
  return React.createElement('div', {
    style: wrapStyle
  }, label && React.createElement('label', {
    htmlFor: inputId,
    style: labelStyle
  }, label), React.createElement('input', {
    id: inputId,
    type,
    placeholder,
    value,
    onChange,
    disabled,
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
    style: {
      ...fieldStyle,
      '--placeholder-color': placeholderColor
    },
    ...rest
  }), error && React.createElement('span', {
    style: {
      fontSize: '11px',
      color: '#9E1A1A',
      fontFamily: 'var(--font-body)',
      fontWeight: 300
    }
  }, error));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Input.jsx", error: String((e && e.message) || e) }); }

// components/navigation/NavBar.jsx
try { (() => {
/**
 * ELARA NavBar — sticky 3-column editorial navigation.
 * Left: nav links / Center: ELARA wordmark / Right: utility links.
 */
function NavBar({
  transparent = false,
  cartCount = 0,
  style
}) {
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, {
      passive: true
    });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const bg = transparent && !scrolled && !mobileOpen ? 'transparent' : 'var(--elara-bg)';
  const navStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100,
    background: bg,
    borderBottom: '0.5px solid var(--color-border)',
    transition: 'background 0.3s ease',
    fontFamily: 'var(--font-body)',
    ...style
  };
  const innerStyle = {
    maxWidth: 'var(--page-max-w)',
    margin: '0 auto',
    padding: '0 var(--pad-nav)',
    height: 'var(--nav-height)',
    display: 'grid',
    gridTemplateColumns: '1fr auto 1fr',
    alignItems: 'center',
    gap: '16px'
  };
  const linkStyle = hovered => ({
    fontSize: '12px',
    fontWeight: 400,
    textTransform: 'uppercase',
    letterSpacing: 'var(--ls-nav)',
    color: 'var(--elara-ink)',
    textDecoration: 'none',
    opacity: hovered ? 1 : 0.55,
    transition: 'opacity 0.2s ease',
    cursor: 'pointer'
  });
  const wordmarkStyle = {
    fontFamily: 'var(--font-display)',
    fontSize: '22px',
    fontWeight: 300,
    letterSpacing: 'var(--ls-brand)',
    color: 'var(--elara-ink)',
    textDecoration: 'none',
    textTransform: 'uppercase',
    justifySelf: 'center'
  };
  const NavLink = ({
    href = '#',
    children
  }) => {
    const [h, setH] = React.useState(false);
    return React.createElement('a', {
      href,
      style: linkStyle(h),
      onMouseEnter: () => setH(true),
      onMouseLeave: () => setH(false)
    }, children);
  };
  return React.createElement('nav', {
    style: navStyle
  }, React.createElement('div', {
    style: innerStyle
  },
  // Left links
  React.createElement('div', {
    style: {
      display: 'flex',
      gap: '28px',
      alignItems: 'center'
    }
  }, React.createElement(NavLink, {
    href: '#collections'
  }, 'Collections'), React.createElement(NavLink, {
    href: '#about'
  }, 'About'), React.createElement(NavLink, {
    href: '#craft'
  }, 'Craft')),
  // Center wordmark
  React.createElement('a', {
    href: '#',
    style: wordmarkStyle
  }, 'ELARA'),
  // Right utility
  React.createElement('div', {
    style: {
      display: 'flex',
      gap: '24px',
      alignItems: 'center',
      justifyContent: 'flex-end'
    }
  }, React.createElement(NavLink, {
    href: '#'
  }, 'Search'), React.createElement(NavLink, {
    href: '#'
  }, cartCount > 0 ? `Bag (${cartCount})` : 'Bag (0)'))));
}
Object.assign(__ds_scope, { NavBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/NavBar.jsx", error: String((e && e.message) || e) }); }

// components/product/ProductCard.jsx
try { (() => {
/**
 * ELARA ProductCard — the core e-commerce unit.
 * 3/4 aspect image area on linen, hover reveals "View details" button.
 * No shadow, no rounding, flat surface only.
 */
function ProductCard({
  name,
  material,
  price,
  imageSrc,
  badge,
  href = '#',
  style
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
    ...style
  };
  const imageWrapStyle = {
    position: 'relative',
    aspectRatio: '3 / 4',
    background: hovered ? 'color-mix(in srgb, var(--elara-linen) 80%, var(--elara-stone))' : 'var(--elara-linen)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    transition: 'background-color 0.3s ease'
  };
  const imageStyle = imageSrc ? {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block'
  } : null;

  // Placeholder SVG bag when no image provided
  const placeholderStyle = {
    width: '60%',
    height: '60%',
    opacity: hovered ? 0.22 : 0.18,
    transition: 'opacity 0.3s ease'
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
    transition: 'opacity 0.25s ease, transform 0.3s ease'
  };
  const metaStyle = {
    padding: '20px 20px 22px',
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
    background: 'var(--elara-bg)'
  };
  const nameStyle = {
    fontFamily: 'var(--font-display)',
    fontSize: '22px',
    fontWeight: 400,
    color: 'var(--elara-ink)',
    lineHeight: 1.2,
    margin: 0
  };
  const rowStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginTop: '4px'
  };
  const materialStyle = {
    fontSize: '12px',
    fontWeight: 400,
    color: 'var(--elara-ink)',
    opacity: 0.42,
    lineHeight: 1.4
  };
  const priceStyle = {
    fontFamily: 'var(--font-display)',
    fontSize: '20px',
    fontWeight: 400,
    color: 'var(--elara-champagne)'
  };

  // Minimal SVG bag placeholder
  const PlaceholderBag = React.createElement('svg', {
    viewBox: '0 0 120 160',
    fill: 'none',
    style: placeholderStyle,
    xmlns: 'http://www.w3.org/2000/svg'
  },
  // Handle
  React.createElement('path', {
    d: 'M42 48 Q42 24 60 24 Q78 24 78 48',
    stroke: '#1A1714',
    strokeWidth: '1.5',
    fill: 'none'
  }),
  // Body
  React.createElement('rect', {
    x: '20',
    y: '48',
    width: '80',
    height: '96',
    rx: '0',
    fill: '#C9A97A',
    fillOpacity: '0.18',
    stroke: '#1A1714',
    strokeWidth: '1.5'
  }),
  // Dashed inner border
  React.createElement('rect', {
    x: '28',
    y: '56',
    width: '64',
    height: '80',
    fill: 'none',
    stroke: '#1A1714',
    strokeWidth: '0.5',
    strokeDasharray: '3 3'
  }),
  // Clasp
  React.createElement('rect', {
    x: '52',
    y: '92',
    width: '16',
    height: '10',
    fill: 'none',
    stroke: '#1A1714',
    strokeWidth: '1'
  }), React.createElement('circle', {
    cx: '60',
    cy: '97',
    r: '2.5',
    fill: '#C9A97A',
    fillOpacity: '0.6'
  }));
  return React.createElement('a', {
    href,
    style: cardStyle,
    onMouseEnter: () => setHovered(true),
    onMouseLeave: () => setHovered(false)
  }, React.createElement('div', {
    style: imageWrapStyle
  }, imageSrc ? React.createElement('img', {
    src: imageSrc,
    alt: name,
    style: imageStyle
  }) : PlaceholderBag, badge && React.createElement('div', {
    style: {
      position: 'absolute',
      top: '14px',
      left: '14px',
      background: 'var(--elara-bg)',
      fontSize: '9px',
      fontFamily: 'var(--font-body)',
      fontWeight: 400,
      textTransform: 'uppercase',
      letterSpacing: '0.14em',
      color: 'var(--elara-stone)',
      padding: '4px 8px',
      border: '0.5px solid var(--color-border)'
    }
  }, badge), React.createElement('div', {
    style: revealStyle
  }, 'View details')), React.createElement('div', {
    style: metaStyle
  }, React.createElement('h3', {
    style: nameStyle
  }, name), React.createElement('div', {
    style: rowStyle
  }, React.createElement('span', {
    style: materialStyle
  }, material), price && React.createElement('span', {
    style: priceStyle
  }, price))));
}
Object.assign(__ds_scope, { ProductCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/product/ProductCard.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.NavBar = __ds_scope.NavBar;

__ds_ns.ProductCard = __ds_scope.ProductCard;

})();
