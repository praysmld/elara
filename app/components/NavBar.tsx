"use client";

import { useEffect, useState } from "react";
import { fontDisplay, fontBody, color } from "./tokens";

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  const [h, setH] = useState(false);
  return (
    <a
      href={href}
      onMouseEnter={() => setH(true)}
      onMouseLeave={() => setH(false)}
      style={{
        fontSize: 12,
        fontWeight: 400,
        textTransform: "uppercase",
        letterSpacing: "0.12em",
        color: color.ink,
        textDecoration: "none",
        opacity: h ? 1 : 0.55,
        transition: "opacity 0.2s ease",
      }}
    >
      {children}
    </a>
  );
}

export default function NavBar({ cartCount = 0 }: { cartCount?: number }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10);
    fn();
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        background: scrolled ? color.bg : "rgba(248,246,242,0.92)",
        backdropFilter: "blur(8px)",
        WebkitBackdropFilter: "blur(8px)",
        borderBottom: "0.5px solid rgba(26,23,20,0.1)",
        fontFamily: fontBody,
      }}
    >
      <div
        className="nav-inner"
        style={{
          maxWidth: 1320,
          margin: "0 auto",
          padding: "0 64px",
          height: 72,
          display: "grid",
          gridTemplateColumns: "1fr auto 1fr",
          alignItems: "center",
          gap: 16,
        }}
      >
        <div style={{ display: "flex", gap: 28 }}>
          <NavLink href="#collections">Collections</NavLink>
          <NavLink href="#craft">Craft</NavLink>
        </div>
        <a
          href="#top"
          aria-label="ELARA — home"
          style={{
            fontFamily: fontDisplay,
            fontSize: 22,
            fontWeight: 300,
            letterSpacing: "0.35em",
            color: color.ink,
            textDecoration: "none",
            textTransform: "uppercase",
            justifySelf: "center",
            paddingLeft: "0.35em",
          }}
        >
          ELARA
        </a>
        <div style={{ display: "flex", gap: 24, justifyContent: "flex-end" }}>
          <NavLink href="#newsletter">Search</NavLink>
          <NavLink href="#newsletter">{cartCount > 0 ? `Bag (${cartCount})` : "Bag (0)"}</NavLink>
        </div>
      </div>
    </nav>
  );
}
