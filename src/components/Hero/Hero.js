import { useTheme } from "../../context/ThemeContext";
import { useTypewriter } from "../../hooks";
import { PERSONAL, SOCIALS, TYPEWRITER_TEXTS } from "../../data/config";

const SOCIAL_LINKS = [
  { label: "GitHub",   href: SOCIALS.github   },
  { label: "LinkedIn", href: SOCIALS.linkedin  },
  { label: "LeetCode", href: SOCIALS.leetcode  },
  { label: "CodeChef", href: SOCIALS.codechef  },
];

// Floating planets decoration
function FloatingPlanet({ size, color, shadow, style }) {
  return (
    <div
      aria-hidden="true"
      style={{
        position:     "absolute",
        width:        size,
        height:       size,
        borderRadius: "50%",
        background:   color,
        boxShadow:    shadow,
        animation:    "float 8s ease-in-out infinite",
        zIndex:       1,
        ...style,
      }}
    />
  );
}

export default function Hero() {
  const { dark }   = useTheme();
  const typeText   = useTypewriter(TYPEWRITER_TEXTS, 80);

  const scrollToProjects = () =>
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  const scrollToContact = () =>
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="home"
      style={{
        minHeight:      "100vh",
        display:        "flex",
        alignItems:     "center",
        justifyContent: "center",
        position:       "relative",
        padding:        "80px clamp(16px, 5vw, 48px) 40px",
        overflow:       "hidden",
        zIndex:         1,
      }}
    >
      {/* Decorative planets */}
      <FloatingPlanet
        size={80}
        color="radial-gradient(circle at 35% 35%, #3b82f6, #1e3a5f)"
        shadow="0 0 30px rgba(59,130,246,0.4)"
        style={{ top: "15%", right: "8%", animationDuration: "9s" }}
      />
      <FloatingPlanet
        size={50}
        color="radial-gradient(circle at 35% 35%, #a855f7, #4c1d95)"
        shadow="0 0 22px rgba(168,85,247,0.4)"
        style={{ bottom: "22%", left: "6%", animationDuration: "11s", animationDelay: "2s" }}
      />
      <FloatingPlanet
        size={32}
        color="radial-gradient(circle at 35% 35%, #f97316, #7c2d12)"
        shadow="0 0 16px rgba(249,115,22,0.4)"
        style={{ top: "58%", right: "14%", animationDuration: "7s", animationDelay: "1s" }}
      />
      <FloatingPlanet
        size={20}
        color="radial-gradient(circle at 35% 35%, #10b981, #064e3b)"
        shadow="0 0 12px rgba(16,185,129,0.4)"
        style={{ top: "30%", left: "12%", animationDuration: "13s", animationDelay: "3s" }}
      />

      {/* Nebula glow */}
      <div
        aria-hidden="true"
        style={{
          position:  "absolute",
          inset:     0,
          background: dark
            ? "radial-gradient(ellipse 60% 50% at 50% 40%, rgba(0,217,255,0.04) 0%, transparent 70%)"
            : "radial-gradient(ellipse 60% 50% at 50% 40%, rgba(0,100,200,0.05) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      {/* Hero content */}
      <div style={{ zIndex: 2, textAlign: "center", maxWidth: 900, width: "100%" }}>
        {/* Status badge */}
        <div
          style={{
            display:       "inline-block",
            fontSize:      11,
            letterSpacing: "0.22em",
            color:         "#00d9ff",
            fontWeight:    700,
            marginBottom:  24,
            fontFamily:    "monospace",
            background:    "rgba(0,217,255,0.07)",
            padding:       "6px 20px",
            borderRadius:  20,
            border:        "1px solid rgba(0,217,255,0.2)",
          }}
        >
          MISSION CONTROL — ACTIVE
        </div>

        {/* Astronaut */}
        <div
          aria-hidden="true"
          style={{
            fontSize:  "clamp(72px, 11vw, 130px)",
            animation: "float 6s ease-in-out infinite",
            filter:    "drop-shadow(0 0 28px rgba(100,200,255,0.4))",
            lineHeight: 1.2,
            marginBottom: 16,
            userSelect: "none",
          }}
        >
          👨‍🚀
        </div>

        {/* Name */}
        <h1
          className="font-syne"
          style={{
            fontSize:      "clamp(38px, 8vw, 76px)",
            fontWeight:    800,
            lineHeight:    1.05,
            marginBottom:  16,
            letterSpacing: "-0.03em",
          }}
        >
          <span style={{ color: dark ? "#f1f5f9" : "#0f172a" }}>Peyush </span>
          <span className="gradient-text">Sharma</span>
        </h1>

        {/* Typewriter line */}
        <div
          style={{
            fontSize:    "clamp(15px, 2.8vw, 22px)",
            marginBottom: 20,
            minHeight:   36,
            fontFamily:  "'JetBrains Mono', monospace",
          }}
        >
          <span style={{ color: dark ? "rgba(255,255,255,0.35)" : "rgba(0,0,0,0.3)" }}>{"//"} </span>
          <span style={{ color: "#00d9ff" }}>
            {typeText}
            <span style={{ animation: "blink 1s step-end infinite" }}>|</span>
          </span>
        </div>

        {/* Role */}
        <div
          style={{
            fontSize:  "clamp(13px, 1.8vw, 16px)",
            color:     dark ? "rgba(255,255,255,0.5)" : "rgba(0,0,0,0.5)",
            marginBottom: 10,
            fontWeight: 600,
            letterSpacing: "0.04em",
          }}
        >
          {PERSONAL.role} &nbsp;·&nbsp; {PERSONAL.subrole}
        </div>

        {/* Intro */}
        <p
          style={{
            fontSize:    "clamp(13px, 1.6vw, 15px)",
            color:       dark ? "rgba(255,255,255,0.42)" : "rgba(0,0,0,0.42)",
            maxWidth:    520,
            margin:      "0 auto 40px",
            lineHeight:  1.85,
          }}
        >
          Exploring the infinite possibilities of software engineering — from deep-space algorithms
          to orbital-grade DevOps pipelines.
        </p>

        {/* CTA buttons */}
        <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap", marginBottom: 36 }}>
          <button
            onClick={scrollToProjects}
            className="animate-glow-pulse"
            style={{
              padding:       "13px 30px",
              background:    "linear-gradient(135deg, #00d9ff, #0ea5e9)",
              border:        "none",
              borderRadius:  30,
              color:         "#020817",
              fontSize:      13,
              fontWeight:    800,
              letterSpacing: "0.07em",
              fontFamily:    "'Syne', sans-serif",
              transition:    "transform 0.2s, box-shadow 0.2s",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.transform = "scale(1.04)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = "scale(1)"; }}
          >
            ◈ VIEW PROJECTS
          </button>

          <button
            onClick={scrollToContact}
            style={{
              padding:       "13px 30px",
              background:    "transparent",
              border:        "1px solid rgba(0,217,255,0.45)",
              borderRadius:  30,
              color:         "#00d9ff",
              fontSize:      13,
              fontWeight:    800,
              letterSpacing: "0.07em",
              fontFamily:    "'Syne', sans-serif",
              transition:    "all 0.2s",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(0,217,255,0.08)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
          >
            ↗ CONTACT MISSION CONTROL
          </button>

          <a
            href={PERSONAL.resumeFile}
            download
            style={{
              padding:       "13px 30px",
              background:    dark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.05)",
              border:        `1px solid ${dark ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.12)"}`,
              borderRadius:  30,
              color:         dark ? "#f1f5f9" : "#0f172a",
              fontSize:      13,
              fontWeight:    800,
              letterSpacing: "0.07em",
              fontFamily:    "'Syne', sans-serif",
              textDecoration: "none",
              transition:    "all 0.2s",
              display:       "inline-flex",
              alignItems:    "center",
              gap:           8,
            }}
          >
            ↓ DOWNLOAD RESUME
          </a>
        </div>

        {/* Social links */}
        <div style={{ display: "flex", gap: 20, justifyContent: "center", flexWrap: "wrap" }}>
          {SOCIAL_LINKS.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              style={{
                fontSize:      12,
                color:         dark ? "rgba(255,255,255,0.38)" : "rgba(0,0,0,0.38)",
                textDecoration: "none",
                fontWeight:    600,
                letterSpacing: "0.07em",
                fontFamily:    "'JetBrains Mono', monospace",
                transition:    "color 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#00d9ff")}
              onMouseLeave={(e) => (e.currentTarget.style.color = dark ? "rgba(255,255,255,0.38)" : "rgba(0,0,0,0.38)")}
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        aria-hidden="true"
        style={{
          position:   "absolute",
          bottom:     28,
          left:       "50%",
          transform:  "translateX(-50%)",
          display:    "flex",
          flexDirection: "column",
          alignItems: "center",
          gap:        8,
          animation:  "pulseSlow 2.5s ease-in-out infinite",
        }}
      >
        <div
          style={{
            width:      1,
            height:     50,
            background: "linear-gradient(to bottom, rgba(0,217,255,0.6), transparent)",
          }}
        />
        <span
          className="font-mono"
          style={{ fontSize: 9, letterSpacing: "0.18em", color: "rgba(0,217,255,0.45)" }}
        >
          SCROLL
        </span>
      </div>
    </section>
  );
}
