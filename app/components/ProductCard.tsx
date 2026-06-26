"use client";

import Image from "next/image";
import { useState } from "react";
import { fontDisplay, fontBody, color } from "./tokens";
import type { Product } from "./products";

export default function ProductCard({
  product,
  priority = false,
}: {
  product: Product;
  priority?: boolean;
}) {
  const [hov, setHov] = useState(false);
  const { name, material, price, image, alt, badge } = product;

  return (
    <a
      href="#collections"
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      aria-label={`${name} — ${material}, ${price}. View details`}
      style={{
        display: "flex",
        flexDirection: "column",
        border: `1px solid ${hov ? "rgba(26,23,20,0.22)" : "rgba(26,23,20,0.1)"}`,
        background: color.bg,
        cursor: "pointer",
        textDecoration: "none",
        color: "inherit",
        transition: "border-color 0.2s ease",
      }}
    >
      <div
        style={{
          position: "relative",
          aspectRatio: "3 / 4",
          background: color.linen,
          overflow: "hidden",
        }}
      >
        <Image
          src={image}
          alt={alt}
          fill
          priority={priority}
          sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 33vw"
          style={{ objectFit: "cover" }}
        />
        {badge && (
          <div
            style={{
              position: "absolute",
              top: 14,
              left: 14,
              background: color.bg,
              fontSize: 9,
              fontFamily: fontBody,
              fontWeight: 400,
              textTransform: "uppercase",
              letterSpacing: "0.14em",
              color: color.stone,
              padding: "4px 8px",
              border: "0.5px solid rgba(26,23,20,0.1)",
              zIndex: 2,
            }}
          >
            {badge}
          </div>
        )}
        <div
          aria-hidden
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            background: color.ink,
            color: color.bg,
            fontFamily: fontBody,
            fontSize: 11,
            fontWeight: 400,
            textTransform: "uppercase",
            letterSpacing: "0.14em",
            padding: "14px 0",
            textAlign: "center",
            opacity: hov ? 1 : 0,
            transform: hov ? "translateY(0)" : "translateY(100%)",
            transition: "opacity 0.25s ease, transform 0.3s ease",
          }}
        >
          View details
        </div>
      </div>
      <div
        style={{
          padding: "20px 20px 22px",
          display: "flex",
          flexDirection: "column",
          gap: 6,
          background: color.bg,
        }}
      >
        <h3
          style={{
            fontFamily: fontDisplay,
            fontSize: 22,
            fontWeight: 400,
            color: color.ink,
            lineHeight: 1.2,
            margin: 0,
          }}
        >
          {name}
        </h3>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "baseline",
            marginTop: 4,
          }}
        >
          <span style={{ fontSize: 12, fontWeight: 400, color: color.ink, opacity: 0.42, lineHeight: 1.4 }}>
            {material}
          </span>
          <span style={{ fontFamily: fontDisplay, fontSize: 20, fontWeight: 400, color: color.champagne }}>
            {price}
          </span>
        </div>
      </div>
    </a>
  );
}
