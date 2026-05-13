import { useState } from "react";
import { useTheme } from "../../context/ThemeContext";
import { PROJECTS } from "../../data/config";
import SectionHeading from "../UI/SectionHeading";
import SectionReveal  from "../UI/SectionReveal";

function ProjectCard({ project, dark, index }) {
  const [hovered, setHovered] = useState(false);

  const statusColors = {
    Live:     "#10b981",
    Complete: "#3b82f6",
    WIP:      "#f97316",
  };
  const statusColor = statusColors[project.status] || "#00d9ff";

  return (
    <SectionReveal delay={index * 120}>
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          background:   dark ? "rgba(255,255,255,0.03)" : "rgba(255,255,255,0.75)",
          border:       `1px solid ${hovered ? project.color : (dark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.1)")}`,
          borderRadius: 16,
          padding:      24,
          transition:   "all 0.3s ease",
          boxShadow:    hovered ? `0 10px 40px ${project.color}28` : (dark ? "none" : "0 2px 14px rgba(0,0,0,0.06)"),
          transform:    hovered ? "translateY(-5px)" : "none",
          backdropFilter: "blur(12px)",
          display:      "flex",
          flexDirection: "column",
          gap:           14,
          height:        "100%",
        }}
      >
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ fontSize: 30, filter: `drop-shadow(0 0 8px ${project.color}55)` }}>
              {project.icon}
            </span>
            <div>
              <h3
                className="font-syne"
                style={{ margin: 0, fontSize: 17, fontWeight: 700, color: dark ? "#f1f5f9" : "#0f172a", marginBottom: 4 }}
              >
                {project.title}
              </h3>
              <span
                style={{
                  fontSize:     10,
                  color:        statusColor,
                  fontWeight:   700,
                  background:   `${statusColor}18`,
                  padding:      "2px 9px",
                  borderRadius: 20,
                  fontFamily:   "'JetBrains Mono', monospace",
                  letterSpacing: "0.06em",
                }}
              >
                {project.status}
              </span>
            </div>
          </div>
          {project.featured && (
            <span
              style={{
                fontSize:     10,
                color:        "#f59e0b",
                background:   "rgba(245,158,11,0.12)",
                border:       "1px solid rgba(245,158,11,0.25)",
                padding:      "2px 10px",
                borderRadius: 20,
                fontWeight:   700,
                fontFamily:   "monospace",
              }}
            >
              ★ FEATURED
            </span>
          )}
        </div>

        {/* Description */}
        <p
          style={{
            margin:     0,
            fontSize:   13.5,
            lineHeight: 1.75,
            color:      dark ? "rgba(255,255,255,0.55)" : "rgba(0,0,0,0.58)",
            flexGrow:   1,
          }}
        >
          {project.description}
        </p>

        {/* Tech stack */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {project.tech.map((t) => (
            <span
              key={t}
              style={{
                fontSize:     11,
                color:        dark ? "rgba(255,255,255,0.45)" : "rgba(0,0,0,0.5)",
                background:   dark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.05)",
                padding:      "3px 10px",
                borderRadius: 20,
                fontFamily:   "'JetBrains Mono', monospace",
              }}
            >
              {t}
            </span>
          ))}
        </div>

        {/* Buttons */}
        <div style={{ display: "flex", gap: 10 }}>
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            style={{
              flex:           1,
              textAlign:      "center",
              padding:        "9px 0",
              border:         `1px solid ${dark ? "rgba(255,255,255,0.14)" : "rgba(0,0,0,0.14)"}`,
              borderRadius:   8,
              fontSize:       12,
              fontWeight:     700,
              color:          dark ? "rgba(255,255,255,0.65)" : "rgba(0,0,0,0.65)",
              textDecoration: "none",
              transition:     "all 0.2s",
              fontFamily:     "'Syne', sans-serif",
              letterSpacing:  "0.04em",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.35)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = dark ? "rgba(255,255,255,0.14)" : "rgba(0,0,0,0.14)"; }}
          >
            ⌥ GitHub
          </a>
          <a
            href={project.demo}
            target="_blank"
            rel="noreferrer"
            style={{
              flex:           1,
              textAlign:      "center",
              padding:        "9px 0",
              background:     `linear-gradient(135deg, ${project.color}28, ${project.color}0f)`,
              border:         `1px solid ${project.color}44`,
              borderRadius:   8,
              fontSize:       12,
              fontWeight:     700,
              color:          project.color,
              textDecoration: "none",
              transition:     "all 0.2s",
              fontFamily:     "'Syne', sans-serif",
              letterSpacing:  "0.04em",
            }}
          >
            ↗ Live Demo
          </a>
        </div>
      </div>
    </SectionReveal>
  );
}

export default function Projects() {
  const { dark } = useTheme();

  return (
    <section id="projects" style={{ position: "relative", zIndex: 1 }}>
      <div className="section-container">
        <SectionReveal>
          <SectionHeading title="Mission Deployments" subtitle="// ACTIVE PROJECTS" />
        </SectionReveal>

        <div
          style={{
            display:             "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
            gap:                 22,
          }}
        >
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.title} project={project} dark={dark} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
