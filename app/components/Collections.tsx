"use client";

import { useState } from "react";
import ProductCard from "./ProductCard";
import { products } from "./products";
import { fontDisplay, fontBody, color } from "./tokens";

export default function Collections() {
  const [hov, setHov] = useState(false);
  return (
    <section
      id="collections"
      className="section-pad"
      style={{ padding: "120px 64px", maxWidth: 1320, margin: "0 auto", scrollMarginTop: 72 }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          marginBottom: 64,
          flexWrap: "wrap",
          gap: 16,
        }}
      >
        <h2
          style={{
            fontFamily: fontDisplay,
            fontSize: 46,
            fontWeight: 300,
            color: color.ink,
            lineHeight: 1.1,
          }}
        >
          The collection
        </h2>
        <a
          href="#collections"
          onMouseEnter={() => setHov(true)}
          onMouseLeave={() => setHov(false)}
          style={{
            fontFamily: fontBody,
            fontSize: 12,
            fontWeight: 400,
            textTransform: "uppercase",
            letterSpacing: "0.14em",
            color: color.stone,
            textDecoration: "none",
            borderBottom: `0.5px solid ${hov ? color.stone : "transparent"}`,
            paddingBottom: 2,
            transition: "border-color 0.2s ease",
          }}
        >
          View all pieces →
        </a>
      </div>
      <div
        className="prod-grid"
        style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 32 }}
      >
        {products.map((p, i) => (
          <ProductCard key={p.slug} product={p} priority={i === 0} />
        ))}
      </div>
    </section>
  );
}
