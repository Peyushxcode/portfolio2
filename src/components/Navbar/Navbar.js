import { useState } from "react";
import { useTheme } from "../../context/ThemeContext";
import { useScrolled } from "../../hooks";
import { PERSONAL } from "../../data/config";

const NAV_LINKS = ["Home", "About", "Skills", "Projects", "Achievements", "Journey", "Contact"];

function scrollTo(id) {
  document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
}

export default function Navbar() {
  const { dark, toggleTheme } = useTheme();
  const scrolled = useScrolled(40);
  const [menuOpen, setMenuOpen] = useState(false);

  const bg = scrolled
    ? dark
      ? "rgba(2,8,23,0.88)"
      : "rgba(240,248,255,0.88)"
    : "transparent";

  const borderBottom = scrolled
    ? dark
      ? "1px solid rgba(255,255,255,0.07)"
      : "1px solid rgba(0,0,0,0.08)"
    : "none";

  return (
    <nav
      style={{
        position:       "fixed",
        top:            0,
        left:           0,
        right:          0,
        zIndex:         1000,
        height:         64,
        padding:        "0 clamp(16px, 4vw, 48px)",
        display:        "flex",
        alignItems:     "center",
        justifyContent: "space-between",
        background:     bg,
        backdropFilter: scrolled ? "blur(20px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom,
        transition:     "background 0.4s ease, border-bottom 0.4s ease",
      }}
    >
      {/* Logo */}
      <button
        onClick={() => scrollTo("home")}
        style={{
          background: "none",
          border:     "none",
          fontFamily: "'JetBrains Mono', monospace",
          fontWeight: 700,
          fontSize:   18,
          color:      "#00d9ff",
          letterSpacing: "0.08em",
        }}
      >
        PS
        <span style={{ color: dark ? "rgba(255,255,255,0.35)" : "rgba(0,0,0,0.3)" }}>.dev</span>
      </button>

      {/* Desktop links */}
      <div className="nav-links" style={{ display: "flex", gap: 28, alignItems: "center" }}>
        {NAV_LINKS.map((link) => (
          <button
            key={link}
            onClick={() => scrollTo(link)}
            style={{
              background:    "none",
              border:        "none",
              color:         dark ? "rgba(255,255,255,0.6)" : "rgba(0,0,0,0.6)",
              fontSize:      13,
              fontWeight:    600,
              letterSpacing: "0.04em",
              transition:    "color 0.2s",
              padding:       "4px 2px",
              fontFamily:    "'Syne', sans-serif",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#00d9ff")}
            onMouseLeave={(e) => (e.currentTarget.style.color = dark ? "rgba(255,255,255,0.6)" : "rgba(0,0,0,0.6)")}
          >
            {link}
          </button>
        ))}
      </div>

      {/* Right controls */}
      <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          style={{
            background:  dark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.07)",
            border:      `1px solid ${dark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)"}`,
            borderRadius: 20,
            padding:     "6px 14px",
            color:       dark ? "#f1f5f9" : "#1e293b",
            fontSize:    12,
            fontWeight:  600,
            fontFamily:  "'Syne', sans-serif",
            letterSpacing: "0.04em",
            transition:  "all 0.2s",
          }}
        >
          {dark ? "☀ Light" : "✦ Dark"}
        </button>

        {/* Resume download */}
        <a
          href={PERSONAL.resumeFile}
          download
          style={{
            background:  "linear-gradient(135deg, rgba(0,217,255,0.15), rgba(0,217,255,0.06))",
            border:      "1px solid rgba(0,217,255,0.4)",
            borderRadius: 20,
            padding:     "7px 18px",
            color:       "#00d9ff",
            fontSize:    12,
            fontWeight:  700,
            fontFamily:  "'Syne', sans-serif",
            letterSpacing: "0.06em",
            textDecoration: "none",
            boxShadow:   "0 0 16px rgba(0,217,255,0.12)",
            transition:  "all 0.3s",
            whiteSpace:  "nowrap",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.boxShadow = "0 0 25px rgba(0,217,255,0.35)";
            e.currentTarget.style.background = "linear-gradient(135deg, rgba(0,217,255,0.25), rgba(0,217,255,0.1))";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.boxShadow = "0 0 16px rgba(0,217,255,0.12)";
            e.currentTarget.style.background = "linear-gradient(135deg, rgba(0,217,255,0.15), rgba(0,217,255,0.06))";
          }}
        >
          ↓ Resume
        </a>

        {/* Mobile hamburger */}
        <button
          className="hamburger-btn"
          onClick={() => setMenuOpen((m) => !m)}
          style={{
            background: "none",
            border:     "none",
            color:      dark ? "#f1f5f9" : "#1e293b",
            fontSize:   22,
            display:    "none",
          }}
          aria-label="Toggle menu"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          style={{
            position:    "absolute",
            top:         64,
            left:        0,
            right:       0,
            background:  dark ? "rgba(2,8,23,0.97)" : "rgba(240,248,255,0.97)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            padding:     "20px 24px 28px",
            borderBottom: `1px solid ${dark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)"}`,
            display:     "flex",
            flexDirection: "column",
            gap:         8,
          }}
        >
          {NAV_LINKS.map((link) => (
            <button
              key={link}
              onClick={() => { scrollTo(link); setMenuOpen(false); }}
              style={{
                background:  "none",
                border:      "none",
                borderBottom: `1px solid ${dark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.06)"}`,
                color:       dark ? "rgba(255,255,255,0.7)" : "rgba(0,0,0,0.7)",
                fontSize:    15,
                fontWeight:  600,
                textAlign:   "left",
                padding:     "10px 0",
                fontFamily:  "'Syne', sans-serif",
              }}
            >
              {link}
            </button>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .nav-links    { display: none !important; }
          .hamburger-btn { display: block !important; }
        }
      `}</style>
    </nav>
  );
}
