import { fontDisplay, fontBody, color } from "./tokens";
import styles from "./Footer.module.css";

const cols = [
  { h: "Shop", links: ["All collections", "Tote bags", "Crossbody bags", "Clutches", "New arrivals"] },
  { h: "Brand", links: ["Our story", "Craftsmanship", "Materials", "Sustainability", "Artisans"] },
  { h: "Support", links: ["Contact", "Shipping & returns", "Care instructions", "FAQ", "Size guide"] },
];

export default function Footer() {
  return (
    <footer style={{ background: color.ink, padding: "72px 64px 40px" }} className="section-pad">
      <div
        className="foot-grid"
        style={{
          maxWidth: 1320,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1.6fr 1fr 1fr 1fr",
          gap: 48,
          paddingBottom: 48,
          borderBottom: "0.5px solid rgba(248,246,242,0.1)",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <span
            style={{
              fontFamily: fontDisplay,
              fontSize: 32,
              fontWeight: 300,
              letterSpacing: "0.3em",
              color: color.bg,
              textTransform: "uppercase",
              lineHeight: 1,
            }}
          >
            ELARA
          </span>
          <span
            style={{
              fontFamily: fontBody,
              fontSize: 12,
              fontWeight: 300,
              color: color.bg,
              opacity: 0.32,
              lineHeight: 1.6,
              maxWidth: 220,
              marginTop: 4,
            }}
          >
            Carry the Quiet.
            <br />
            Florence-made. No excess.
          </span>
        </div>
        {cols.map((col) => (
          <nav key={col.h} aria-label={col.h} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <span
              style={{
                fontFamily: fontBody,
                fontSize: 10,
                fontWeight: 400,
                textTransform: "uppercase",
                letterSpacing: "0.14em",
                color: color.bg,
                opacity: 0.35,
              }}
            >
              {col.h}
            </span>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 10 }}>
              {col.links.map((l) => (
                <li key={l}>
                  <a href="#" className={styles.link} style={{ fontFamily: fontBody }}>
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div
        style={{
          maxWidth: 1320,
          margin: "0 auto",
          paddingTop: 28,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 12,
        }}
      >
        <span style={{ fontFamily: fontBody, fontSize: 11, fontWeight: 300, color: color.bg, opacity: 0.28 }}>
          © 2025 ELARA. All rights reserved.
        </span>
        <span
          style={{
            fontFamily: fontBody,
            fontSize: 11,
            fontWeight: 300,
            color: color.bg,
            opacity: 0.28,
            letterSpacing: "0.1em",
          }}
        >
          Florence · Paris · New York
        </span>
      </div>
    </footer>
  );
}
