import { useState } from "react";
import { useTheme } from "../../context/ThemeContext";
import { ACHIEVEMENTS, STATS } from "../../data/config";
import SectionHeading from "../UI/SectionHeading";
import SectionReveal from "../UI/SectionReveal";

function AchievementBadge({ item, dark, index }) {
  const [hovered, setHovered] = useState(false);

  return (
    <SectionReveal delay={index * 100}>
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          background: hovered
            ? (dark ? `${item.color}12` : `${item.color}09`)
            : (dark ? "rgba(255,255,255,0.03)" : "rgba(255,255,255,0.75)"),
          border: `1px solid ${hovered ? item.color : (dark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.1)")}`,
          borderRadius: 16,
          padding: "24px 20px",
          transition: "all 0.3s ease",
          boxShadow: hovered ? `0 0 28px ${item.color}28` : "none",
          textAlign: "center",
          backdropFilter: "blur(10px)",
          transform: hovered ? "translateY(-4px)" : "none",
        }}
      >
        <div
          style={{
            fontSize: 38,
            marginBottom: 12,
            filter: hovered ? `drop-shadow(0 0 10px ${item.color}88)` : "none",
            transition: "filter 0.3s",
          }}
        >
          {item.icon}
        </div>
        <div
          className="font-syne"
          style={{
            fontSize: 15,
            fontWeight: 700,
            color: dark ? "#f1f5f9" : "#0f172a",
            marginBottom: 6,
          }}
        >
          {item.title}
        </div>
        <div
          style={{
            fontSize: 12,
            color: dark ? "rgba(255,255,255,0.45)" : "rgba(0,0,0,0.5)",
            lineHeight: 1.5,
          }}
        >
          {item.detail}
        </div>
      </div>
    </SectionReveal>
  );
}

function StatBox({ stat, dark }) {
  return (
    <div style={{ textAlign: "center" }}>
      <div
        className="font-syne gradient-text"
        style={{
          fontSize: "clamp(24px, 4vw, 34px)",
          fontWeight: 800,
          lineHeight: 1,
          marginBottom: 6,
        }}
      >
        {stat.value}
      </div>
      <div
        style={{
          fontSize: 12,
          color: dark ? "rgba(255,255,255,0.42)" : "rgba(0,0,0,0.45)",
          fontFamily: "'JetBrains Mono', monospace",
          letterSpacing: "0.04em",
        }}
      >
        {stat.label}
      </div>
    </div>
  );
}

export default function Achievements() {
  const { dark } = useTheme();

  return (
    <section
      id="achievements"
      style={{
        position: "relative",
        zIndex: 1,
        background: dark ? "rgba(255,255,255,0.012)" : "rgba(0,0,0,0.018)",
      }}
    >
      <div className="section-container">
        <SectionReveal>
          <SectionHeading title="Mission Commendations" subtitle="// ACHIEVEMENTS & HONORS" />
        </SectionReveal>

        {/* Achievement badges grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
            gap: 16,
            marginBottom: 48,
          }}
        >
          {ACHIEVEMENTS.map((item, i) => (
            <AchievementBadge key={item.title} item={item} dark={dark} index={i} />
          ))}
        </div>

        {/* Stats banner */}
        <SectionReveal delay={300}>
          <div
            style={{
              background: dark
                ? "rgba(0,217,255,0.03)"
                : "rgba(0,100,200,0.03)",
              border: "1px solid rgba(0,217,255,0.15)",
              borderRadius: 16,
              padding: "28px 32px",
            }}
          >
            <p
              className="font-mono"
              style={{
                textAlign: "center",
                fontSize: 11,
                color: "#00d9ff",
                letterSpacing: "0.16em",
                marginBottom: 24,
                fontWeight: 700,
              }}
            >
              COMPETITIVE PROGRAMMING STATS
            </p>
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                gap: "clamp(24px, 6vw, 64px)",
                flexWrap: "wrap",
              }}
            >
              {STATS.map((s) => (
                <StatBox key={s.label} stat={s} dark={dark} />
              ))}
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
