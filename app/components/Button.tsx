"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import { fontBody, color } from "./tokens";

type Variant = "primary" | "secondary" | "ghost" | "stone";
type Size = "sm" | "md" | "lg";

interface ButtonProps {
  variant?: Variant;
  size?: Size;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  children: ReactNode;
  style?: CSSProperties;
}

const sizes: Record<Size, CSSProperties> = {
  sm: { fontSize: 11, padding: "10px 20px" },
  md: { fontSize: 12, padding: "14px 28px" },
  lg: { fontSize: 13, padding: "18px 36px" },
};

export default function Button({
  variant = "primary",
  size = "md",
  disabled = false,
  type = "button",
  onClick,
  children,
  style,
}: ButtonProps) {
  const [hov, setHov] = useState(false);
  const active = hov && !disabled;

  const variants: Record<Variant, CSSProperties> = {
    primary: { background: active ? color.stone : color.ink, color: color.bg },
    secondary: {
      background: active ? color.ink : "transparent",
      color: active ? color.bg : color.ink,
      border: `1px solid ${color.ink}`,
    },
    ghost: {
      background: "transparent",
      color: active ? color.stone : color.ink,
      padding: 0,
      borderBottom: `0.5px solid ${active ? color.stone : color.ink}`,
    },
    stone: { background: active ? color.stoneHover : color.stone, color: color.bg },
  };

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={disabled ? undefined : onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: fontBody,
        fontWeight: 400,
        textTransform: "uppercase",
        letterSpacing: "0.14em",
        lineHeight: 1,
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.4 : 1,
        textDecoration: "none",
        transition: "background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease",
        border: "none",
        whiteSpace: "nowrap",
        ...sizes[size],
        ...variants[variant],
        ...style,
      }}
    >
      {children}
    </button>
  );
}
