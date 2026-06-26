"use client";

import { useState } from "react";
import Input from "./Input";
import Button from "./Button";
import { fontDisplay, fontBody, color } from "./tokens";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSent(true);
    setEmail("");
    setTimeout(() => setSent(false), 4000);
  }

  return (
    <section
      id="newsletter"
      className="section-pad"
      style={{
        padding: "100px 64px",
        borderTop: "0.5px solid rgba(26,23,20,0.1)",
        borderBottom: "0.5px solid rgba(26,23,20,0.1)",
        scrollMarginTop: 72,
      }}
    >
      <div
        className="news-grid"
        style={{
          maxWidth: 1320,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 80,
          alignItems: "center",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <h2
            style={{
              fontFamily: fontDisplay,
              fontSize: 36,
              fontWeight: 300,
              color: color.ink,
              lineHeight: 1.2,
            }}
          >
            First access, always.
          </h2>
          <p
            style={{
              fontFamily: fontBody,
              fontSize: 15,
              fontWeight: 300,
              color: color.ink,
              opacity: 0.65,
              lineHeight: 1.7,
              maxWidth: 380,
            }}
          >
            New pieces before they reach the floor. Artisan notes from Florence. No frequency
            promises — only things worth reading.
          </p>
        </div>
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <Input
            type="email"
            label="Email address"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            required
          />
          <Button type="submit" style={{ alignSelf: "flex-start" }}>
            {sent ? "Thank you" : "Subscribe →"}
          </Button>
          <span role="status" aria-live="polite" style={{ position: "absolute", left: -9999 }}>
            {sent ? "Thank you for subscribing." : ""}
          </span>
        </form>
      </div>
    </section>
  );
}
