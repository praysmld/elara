import { fontDisplay, fontBody, color } from "./tokens";

const stats = [
  { num: "14", label: "Steps by hand" },
  { num: "6 wk", label: "Tanning process" },
  { num: "∞", label: "Years of patina" },
];

export default function Craft() {
  return (
    <section
      id="craft"
      className="craft-grid"
      style={{ display: "grid", gridTemplateColumns: "1fr 1fr", minHeight: 560 }}
    >
      <div
        style={{
          background: "color-mix(in srgb, #9E8572 12%, #F8F6F2)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          overflow: "hidden",
          minHeight: 420,
          padding: 64,
        }}
      >
        <svg
          aria-hidden
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.12 }}
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id="dots" x="0" y="0" width="16" height="16" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1" fill="#9E8572" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dots)" />
        </svg>
        <span
          aria-hidden
          style={{
            fontFamily: fontDisplay,
            fontStyle: "italic",
            fontWeight: 300,
            fontSize: 120,
            color: color.stone,
            opacity: 0.18,
            position: "absolute",
            userSelect: "none",
            lineHeight: 1,
          }}
        >
          F
        </span>
        <div
          style={{
            position: "absolute",
            bottom: 32,
            left: 40,
            fontFamily: fontBody,
            fontSize: 11,
            fontWeight: 400,
            textTransform: "uppercase",
            letterSpacing: "0.18em",
            color: color.ink,
            opacity: 0.55,
          }}
        >
          Florentine tanning, since 1987
        </div>
      </div>
      <div
        className="section-pad"
        style={{
          background: color.linen,
          padding: "80px 72px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 28,
        }}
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
          The craft
        </span>
        <h2
          style={{
            fontFamily: fontDisplay,
            fontSize: "clamp(28px, 3vw, 44px)",
            fontWeight: 300,
            color: color.ink,
            lineHeight: 1.15,
          }}
        >
          Built to outlast /<br />
          <em style={{ fontStyle: "italic" }}>the occasion</em>
        </h2>
        <p
          style={{
            fontFamily: fontBody,
            fontSize: 15,
            fontWeight: 300,
            color: color.ink,
            opacity: 0.7,
            lineHeight: 1.75,
            maxWidth: 400,
          }}
        >
          Our leather is sourced from the Santa Croce tannery in Florence — the same district that
          has been vegetable-tanning hides since the 13th century. Six weeks in oak-bark pits. A
          lifetime of character.
        </p>
        <div style={{ display: "flex", gap: 48, marginTop: 16, flexWrap: "wrap" }}>
          {stats.map((s) => (
            <div key={s.num} style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span
                style={{
                  fontFamily: fontDisplay,
                  fontSize: 38,
                  fontWeight: 300,
                  color: color.stone,
                  lineHeight: 1,
                }}
              >
                {s.num}
              </span>
              <span
                style={{
                  fontFamily: fontBody,
                  fontSize: 11,
                  fontWeight: 400,
                  textTransform: "uppercase",
                  letterSpacing: "0.14em",
                  color: color.ink,
                  opacity: 0.55,
                }}
              >
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
