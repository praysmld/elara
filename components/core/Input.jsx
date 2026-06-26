import React from 'react';

/**
 * ELARA Input — editorial flat form field.
 * Hairline borders only. No rounding.
 */
export function Input({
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
    ...style,
  };

  const labelStyle = {
    fontSize: '10px',
    fontFamily: 'var(--font-body)',
    fontWeight: 400,
    textTransform: 'uppercase',
    letterSpacing: '0.14em',
    color: error ? '#9E1A1A' : 'var(--elara-stone)',
    transition: 'color 0.2s ease',
  };

  const fieldStyle = {
    fontFamily: 'var(--font-body)',
    fontWeight: 300,
    fontSize: '14px',
    color: 'var(--elara-ink)',
    background: 'transparent',
    border: 'none',
    borderBottom: error
      ? '1px solid #9E1A1A'
      : focused
      ? '1px solid var(--elara-ink)'
      : '1px solid var(--color-border-strong)',
    outline: 'none',
    padding: '10px 0',
    width: '100%',
    transition: 'border-color 0.2s ease',
    opacity: disabled ? 0.45 : 1,
    cursor: disabled ? 'not-allowed' : 'text',
    boxSizing: 'border-box',
    ...inputStyle,
  };

  const placeholderColor = 'var(--elara-ink-42, rgba(26,23,20,0.42))';

  return React.createElement('div', { style: wrapStyle },
    label && React.createElement('label', { htmlFor: inputId, style: labelStyle }, label),
    React.createElement('input', {
      id: inputId,
      type,
      placeholder,
      value,
      onChange,
      disabled,
      onFocus: () => setFocused(true),
      onBlur:  () => setFocused(false),
      style: {
        ...fieldStyle,
        '--placeholder-color': placeholderColor,
      },
      ...rest,
    }),
    error && React.createElement('span', {
      style: {
        fontSize: '11px',
        color: '#9E1A1A',
        fontFamily: 'var(--font-body)',
        fontWeight: 300,
      }
    }, error)
  );
}
