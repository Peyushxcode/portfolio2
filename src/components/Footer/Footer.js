import { useTheme } from "../../context/ThemeContext";
import { PERSONAL, SOCIALS } from "../../data/config";

const FOOTER_LINKS = [
  { label: "GitHub",   href: SOCIALS.github   },
  { label: "LinkedIn", href: SOCIALS.linkedin  },
  { label: "LeetCode", href: SOCIALS.leetcode  },
  { label: "CodeChef", href: SOCIALS.codechef  },
  { label: "Email",    href: SOCIALS.email     },
];

const scrollTo = (id) =>
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

export default function Footer() {
  const { dark } = useTheme();
  const year     = new Date().getFullYear();

  return (
    <footer
      style={{
        position: "relative",
        zIndex: 1,
        borderTop: `1px solid ${dark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.08)"}`,
        padding: "40px clamp(16px,5vw,48px) 32px",
      }}
    >
      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 24,
        }}
      >
        {/* Logo */}
        <button
          onClick={() => scrollTo("home")}
          style={{
            background: "none",
            border: "none",
            fontFamily: "'JetBrains Mono', monospace",
            fontWeight: 700,
            fontSize: 20,
            color: "#00d9ff",
            letterSpacing: "0.08em",
          }}
        >
          PS<span style={{ color: dark ? "rgba(255,255,255,0.3)" : "rgba(0,0,0,0.25)" }}>.dev</span>
        </button>

        {/* Social links */}
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap", justifyContent: "center" }}>
          {FOOTER_LINKS.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              style={{
                fontSize: 12,
                color: dark ? "rgba(255,255,255,0.4)" : "rgba(0,0,0,0.4)",
                textDecoration: "none",
                fontWeight: 600,
                letterSpacing: "0.06em",
                fontFamily: "'JetBrains Mono', monospace",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#00d9ff")}
              onMouseLeave={(e) => (e.currentTarget.style.color = dark ? "rgba(255,255,255,0.4)" : "rgba(0,0,0,0.4)")}
            >
              {s.label}
            </a>
          ))}
        </div>

        {/* Divider */}
        <div
          style={{
            width: "100%",
            maxWidth: 400,
            height: 1,
            background: dark
              ? "linear-gradient(to right, transparent, rgba(0,217,255,0.2), transparent)"
              : "linear-gradient(to right, transparent, rgba(0,100,200,0.15), transparent)",
          }}
        />

        {/* Copyright */}
        <div style={{ textAlign: "center" }}>
          <p
            className="font-mono"
            style={{ fontSize: 12, color: dark ? "rgba(255,255,255,0.28)" : "rgba(0,0,0,0.3)", marginBottom: 8 }}
          >
            <span style={{ color: "#00d9ff" }}>{PERSONAL.name}</span> · Built with ⚡ React &amp; Tailwind · {year}
          </p>
          <p
            className="font-mono"
            style={{
              fontSize: 11,
              color: dark ? "rgba(255,255,255,0.15)" : "rgba(0,0,0,0.2)",
              fontStyle: "italic",
            }}
          >
            "The cosmos is within us. We are made of star-stuff." — Carl Sagan
          </p>
        </div>

        {/* Back to top */}
        <button
          onClick={() => scrollTo("home")}
          style={{
            background: dark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.05)",
            border: `1px solid ${dark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)"}`,
            borderRadius: 20,
            padding: "7px 20px",
            fontSize: 11,
            color: dark ? "rgba(255,255,255,0.45)" : "rgba(0,0,0,0.45)",
            fontWeight: 700,
            fontFamily: "'Syne', sans-serif",
            letterSpacing: "0.07em",
            transition: "all 0.2s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = "rgba(0,217,255,0.35)";
            e.currentTarget.style.color = "#00d9ff";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = dark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)";
            e.currentTarget.style.color = dark ? "rgba(255,255,255,0.45)" : "rgba(0,0,0,0.45)";
          }}
        >
          ↑ Back to orbit
        </button>
      </div>
    </footer>
  );
}
