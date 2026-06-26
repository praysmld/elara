"use client";

import { useState, type CSSProperties } from "react";
import { fontBody, color } from "./tokens";

interface InputProps {
  label?: string;
  type?: string;
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  disabled?: boolean;
  required?: boolean;
  id?: string;
  autoComplete?: string;
  style?: CSSProperties;
}

export default function Input({
  label,
  type = "text",
  placeholder = "",
  value,
  onChange,
  error,
  disabled = false,
  required = false,
  id,
  autoComplete,
  style,
}: InputProps) {
  const [focused, setFocused] = useState(false);
  const inputId =
    id ?? (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);
  const errorId = error && inputId ? `${inputId}-error` : undefined;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 6,
        fontFamily: fontBody,
        ...style,
      }}
    >
      {label && (
        <label
          htmlFor={inputId}
          style={{
            fontSize: 10,
            fontWeight: 400,
            textTransform: "uppercase",
            letterSpacing: "0.14em",
            color: error ? color.error : color.stone,
          }}
        >
          {label}
        </label>
      )}
      <input
        id={inputId}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        disabled={disabled}
        required={required}
        autoComplete={autoComplete}
        aria-invalid={error ? true : undefined}
        aria-describedby={errorId}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          fontFamily: fontBody,
          fontWeight: 300,
          fontSize: 16,
          color: color.ink,
          background: "transparent",
          border: "none",
          borderBottom: error
            ? `1px solid ${color.error}`
            : focused
              ? `1px solid ${color.ink}`
              : "1px solid rgba(26,23,20,0.22)",
          outline: "none",
          padding: "10px 0",
          width: "100%",
          transition: "border-color 0.2s ease",
          opacity: disabled ? 0.45 : 1,
        }}
      />
      {error && (
        <span
          id={errorId}
          role="alert"
          style={{
            fontSize: 11,
            color: color.error,
            fontFamily: fontBody,
            fontWeight: 300,
          }}
        >
          {error}
        </span>
      )}
    </div>
  );
}
