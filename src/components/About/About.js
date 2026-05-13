import { useTheme } from "../../context/ThemeContext";
import { useIsMobile } from "../../hooks";
import { PERSONAL, ABOUT_CARDS, ABOUT_INFO } from "../../data/config";
import SectionHeading from "../UI/SectionHeading";
import SectionReveal  from "../UI/SectionReveal";

function InfoCell({ label, value, dark }) {
  return (
    <div
      style={{
        background:   dark ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.8)",
        border:       `1px solid ${dark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.1)"}`,
        borderRadius: 10,
        padding:      "12px 16px",
        backdropFilter: "blur(10px)",
      }}
    >
      <div
        className="font-mono"
        style={{ fontSize: 10, color: "#00d9ff", fontWeight: 700, marginBottom: 4, letterSpacing: "0.1em" }}
      >
        {label}
      </div>
      <div style={{ fontSize: 14, fontWeight: 600, color: dark ? "#f1f5f9" : "#0f172a" }}>
        {value}
      </div>
    </div>
  );
}

function FeatureCard({ card, dark }) {
  return (
    <div
      style={{
        background:   dark ? "rgba(255,255,255,0.03)" : "rgba(255,255,255,0.75)",
        border:       `1px solid ${dark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.09)"}`,
        borderRadius: 12,
        padding:      "16px 20px",
        backdropFilter: "blur(10px)",
        display:      "flex",
        gap:          16,
        alignItems:   "flex-start",
        transition:   "border-color 0.25s, box-shadow 0.25s",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = "rgba(0,217,255,0.3)";
        e.currentTarget.style.boxShadow   = "0 0 20px rgba(0,217,255,0.08)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = dark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.09)";
        e.currentTarget.style.boxShadow   = "none";
      }}
    >
      <span style={{ fontSize: 22, flexShrink: 0 }}>{card.icon}</span>
      <div>
        <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 5, color: dark ? "#f1f5f9" : "#0f172a" }}>
          {card.title}
        </div>
        <div style={{ fontSize: 13, color: dark ? "rgba(255,255,255,0.5)" : "rgba(0,0,0,0.5)", lineHeight: 1.65 }}>
          {card.desc}
        </div>
      </div>
    </div>
  );
}

export default function About() {
  const { dark }   = useTheme();
  const isMobile   = useIsMobile();

  return (
    <section id="about" style={{ position: "relative", zIndex: 1 }}>
      <div className="section-container">
        <SectionReveal>
          <SectionHeading title="Mission Profile" subtitle="// ABOUT THE ENGINEER" />
        </SectionReveal>

        <div
          style={{
            display:             "grid",
            gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
            gap:                 isMobile ? 32 : 48,
            alignItems:          "center",
          }}
        >
          {/* Left: bio + info cells */}
          <SectionReveal delay={100}>
            <p
              style={{
                fontSize:   "clamp(14px, 1.7vw, 15.5px)",
                lineHeight: 1.9,
                color:      dark ? "rgba(255,255,255,0.62)" : "rgba(0,0,0,0.62)",
                marginBottom: 28,
              }}
            >
              {PERSONAL.about}
            </p>

            <div
              style={{
                display:             "grid",
                gridTemplateColumns: "1fr 1fr",
                gap:                 12,
              }}
            >
              {ABOUT_INFO.map((item) => (
                <InfoCell key={item.label} label={item.label} value={item.value} dark={dark} />
              ))}
            </div>
          </SectionReveal>

          {/* Right: feature cards */}
          <SectionReveal delay={200}>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {ABOUT_CARDS.map((card) => (
                <FeatureCard key={card.title} card={card} dark={dark} />
              ))}
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
