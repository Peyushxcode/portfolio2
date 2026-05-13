import { useState } from "react";
import { useTheme } from "../../context/ThemeContext";
import { SKILLS, SKILL_CATEGORIES, CS_FUNDAMENTALS } from "../../data/config";
import SectionHeading from "../UI/SectionHeading";
import SectionReveal  from "../UI/SectionReveal";

function SkillCard({ skill, dark }) {
  const [hovered, setHovered] = useState(false);
  const color = SKILL_CATEGORIES[skill.category] || "#00d9ff";

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background:   hovered
          ? (dark ? `${color}0f` : `${color}09`)
          : (dark ? "rgba(255,255,255,0.03)" : "rgba(255,255,255,0.7)"),
        border:       `1px solid ${hovered ? color : (dark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.1)")}`,
        borderRadius: 12,
        padding:      "15px 18px",
        transition:   "all 0.28s ease",
        boxShadow:    hovered ? `0 0 18px ${color}28` : "none",
        backdropFilter: "blur(10px)",
      }}
    >
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
        <span style={{ fontWeight: 700, fontSize: 14, color: dark ? "#e2e8f0" : "#1e293b" }}>
          {skill.name}
        </span>
        <span
          style={{
            fontSize:     10,
            color:        color,
            background:   `${color}20`,
            padding:      "2px 9px",
            borderRadius: 20,
            fontWeight:   700,
            fontFamily:   "'JetBrains Mono', monospace",
            letterSpacing: "0.04em",
          }}
        >
          {skill.category}
        </span>
      </div>

      {/* Progress bar */}
      <div
        style={{
          background:   dark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.07)",
          borderRadius: 4,
          height:       4,
          overflow:     "hidden",
        }}
      >
        <div
          style={{
            height:     "100%",
            width:      hovered ? `${skill.level}%` : "0%",
            background: `linear-gradient(90deg, ${color}, ${color}88)`,
            borderRadius: 4,
            transition: "width 0.9s ease",
            boxShadow:  `0 0 6px ${color}55`,
          }}
        />
      </div>

      <div
        style={{
          textAlign:  "right",
          fontSize:   11,
          color:      dark ? "rgba(255,255,255,0.35)" : "rgba(0,0,0,0.35)",
          marginTop:  5,
          fontFamily: "'JetBrains Mono', monospace",
        }}
      >
        {skill.level}%
      </div>
    </div>
  );
}

export default function Skills() {
  const { dark } = useTheme();

  return (
    <section
      id="skills"
      style={{
        position:   "relative",
        zIndex:     1,
        background: dark ? "rgba(255,255,255,0.012)" : "rgba(0,0,0,0.018)",
      }}
    >
      <div className="section-container">
        <SectionReveal>
          <SectionHeading title="Tech Arsenal" subtitle="// CORE SYSTEMS & MISSION EQUIPMENT" />
        </SectionReveal>

        <SectionReveal delay={100}>
          <div
            style={{
              display:             "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
              gap:                 12,
              marginBottom:        44,
            }}
          >
            {SKILLS.map((skill) => (
              <SkillCard key={skill.name} skill={skill} dark={dark} />
            ))}
          </div>
        </SectionReveal>

        {/* CS fundamentals */}
        <SectionReveal delay={200}>
          <div style={{ textAlign: "center" }}>
            <p
              className="font-mono"
              style={{ fontSize: 11, color: dark ? "rgba(255,255,255,0.35)" : "rgba(0,0,0,0.35)", marginBottom: 12, letterSpacing: "0.12em" }}
            >
              CS FUNDAMENTALS
            </p>
            <div style={{ display: "flex", justifyContent: "center", gap: 10, flexWrap: "wrap" }}>
              {CS_FUNDAMENTALS.map((s) => (
                <span
                  key={s}
                  style={{
                    fontSize:     12,
                    color:        dark ? "rgba(255,255,255,0.45)" : "rgba(0,0,0,0.45)",
                    border:       `1px solid ${dark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)"}`,
                    padding:      "5px 14px",
                    borderRadius: 20,
                    fontFamily:   "'JetBrains Mono', monospace",
                    letterSpacing: "0.03em",
                  }}
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
