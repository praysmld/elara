import { fontBody, color } from "./tokens";

const items = [
  "Full-grain Florentine leather",
  "Hand-stitched by artisans",
  "Solid brass hardware",
  "10-year craftsmanship guarantee",
  "Carbon-neutral shipping",
];

export default function Marquee() {
  const all = [...items, ...items];
  return (
    <div
      aria-hidden
      style={{
        borderTop: "0.5px solid rgba(26,23,20,0.1)",
        borderBottom: "0.5px solid rgba(26,23,20,0.1)",
        overflow: "hidden",
        padding: "14px 0",
      }}
    >
      <div
        className="marquee-track"
        style={{
          display: "flex",
          alignItems: "center",
          width: "max-content",
          animation: "marquee-scroll 30s linear infinite",
        }}
      >
        {all.map((item, i) => (
          <span key={i} style={{ display: "inline-flex", alignItems: "center" }}>
            <span
              style={{
                fontFamily: fontBody,
                fontSize: 11,
                fontWeight: 400,
                textTransform: "uppercase",
                letterSpacing: "0.18em",
                color: color.ink,
                opacity: 0.45,
                whiteSpace: "nowrap",
              }}
            >
              {item}
            </span>
            <span style={{ color: color.champagne, opacity: 0.7, margin: "0 20px", fontSize: 14 }}>·</span>
          </span>
        ))}
      </div>
    </div>
  );
}
