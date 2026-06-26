import { fontDisplay, fontBody, color } from "./tokens";

export default function Philosophy() {
  return (
    <section
      className="section-pad"
      style={{ background: color.dark, padding: "140px 64px", textAlign: "center" }}
    >
      <div style={{ maxWidth: 760, margin: "0 auto", display: "flex", flexDirection: "column", gap: 32 }}>
        <span
          style={{
            fontFamily: fontBody,
            fontSize: 11,
            fontWeight: 400,
            textTransform: "uppercase",
            letterSpacing: "0.18em",
            color: color.champagne,
            opacity: 0.65,
          }}
        >
          Our Ethos
        </span>
        <blockquote
          style={{
            fontFamily: fontDisplay,
            fontStyle: "italic",
            fontWeight: 300,
            fontSize: "clamp(22px, 3vw, 36px)",
            lineHeight: 1.55,
            color: color.bg,
            border: "none",
            margin: 0,
            padding: 0,
          }}
        >
          &ldquo;Luxury is not the abundance of things. It is the presence of things made well,
          chosen with intention, kept for a lifetime.&rdquo;
        </blockquote>
        <p
          style={{
            fontFamily: fontBody,
            fontSize: 11,
            fontWeight: 400,
            textTransform: "uppercase",
            letterSpacing: "0.18em",
            color: color.bg,
            opacity: 0.25,
          }}
        >
          Elara Manifesto, 2019
        </p>
      </div>
    </section>
  );
}
