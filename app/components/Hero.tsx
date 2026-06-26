"use client";

import Image from "next/image";
import { useState } from "react";
import { fontDisplay, fontBody, color } from "./tokens";

export default function Hero() {
  const [hov, setHov] = useState(false);
  return (
    <section
      id="top"
      className="hero-grid"
      style={{ minHeight: "100vh", display: "grid", gridTemplateColumns: "1fr 1fr" }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "120px 72px 80px",
          gap: 28,
        }}
        className="section-pad"
      >
        <span
          style={{
            fontFamily: fontBody,
            fontSize: 11,
            fontWeight: 400,
            textTransform: "uppercase",
            letterSpacing: "0.18em",
            color: color.stone,
          }}
        >
          Spring Collection 2025
        </span>
        <h1
          style={{
            fontFamily: fontDisplay,
            fontWeight: 300,
            fontSize: "clamp(52px, 5vw, 88px)",
            lineHeight: 1.06,
            color: color.ink,
          }}
        >
          Carry /&nbsp;
          <em style={{ fontStyle: "italic", color: color.stone }}>the Quiet</em>
        </h1>
        <p
          style={{
            fontFamily: fontBody,
            fontSize: 16,
            fontWeight: 300,
            color: color.ink,
            opacity: 0.7,
            lineHeight: 1.7,
            maxWidth: 380,
          }}
        >
          Made for those who let quality speak without announcement. Full-grain leather,
          crafted by hand in Florence.
        </p>
        <a
          href="#collections"
          onMouseEnter={() => setHov(true)}
          onMouseLeave={() => setHov(false)}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: hov ? 14 : 8,
            fontFamily: fontBody,
            fontSize: 12,
            fontWeight: 400,
            textTransform: "uppercase",
            letterSpacing: "0.14em",
            color: hov ? color.stone : color.ink,
            borderBottom: `0.5px solid ${hov ? color.stone : color.ink}`,
            textDecoration: "none",
            paddingBottom: 3,
            width: "fit-content",
            transition: "gap 0.25s ease, color 0.2s ease, border-color 0.2s ease",
          }}
        >
          View the collection <span aria-hidden>→</span>
        </a>
      </div>
      <div
        className="hero-right"
        style={{
          background: color.linen,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <span
          aria-hidden
          style={{
            position: "absolute",
            bottom: 24,
            right: 20,
            fontFamily: fontDisplay,
            fontWeight: 300,
            fontSize: "clamp(100px, 14vw, 180px)",
            letterSpacing: "0.18em",
            color: color.ink,
            opacity: 0.05,
            userSelect: "none",
            lineHeight: 1,
            textTransform: "uppercase",
            zIndex: 1,
          }}
        >
          ELARA
        </span>
        <div style={{ position: "relative", zIndex: 2, width: "78%", maxWidth: 420, aspectRatio: "3 / 4" }}>
          <Image
            src="/products/brown-doctorbag-handles.jpeg"
            alt="Arno Doctor bag — full-grain cognac leather, top-handle view"
            fill
            priority
            sizes="(max-width: 900px) 0px, 40vw"
            style={{ objectFit: "contain" }}
          />
        </div>
      </div>
    </section>
  );
}
