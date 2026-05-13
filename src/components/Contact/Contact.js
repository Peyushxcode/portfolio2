import { useState } from "react";
import { useTheme } from "../../context/ThemeContext";
import { useIsMobile } from "../../hooks";
import { PERSONAL, SOCIALS } from "../../data/config";
import SectionHeading from "../UI/SectionHeading";
import SectionReveal from "../UI/SectionReveal";

const SOCIAL_ITEMS = [
  { label: "GitHub",   href: SOCIALS.github,   color: "#e2e8f0" },
  { label: "LinkedIn", href: SOCIALS.linkedin,  color: "#0ea5e9" },
  { label: "LeetCode", href: SOCIALS.leetcode,  color: "#f59e0b" },
  { label: "CodeChef", href: SOCIALS.codechef,  color: "#f97316" },
  { label: "Email",    href: SOCIALS.email,     color: "#10b981" },
];

function RadarDecoration() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: "relative",
        width: 88,
        height: 88,
        margin: "0 auto 44px",
      }}
    >
      {[88, 66, 44].map((s, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            inset: (88 - s) / 2,
            borderRadius: "50%",
            border: "1px solid rgba(0,217,255,0.2)",
            animation: `pulseSlow ${2 + i * 0.7}s ease-in-out infinite`,
            animationDelay: `${i * 0.35}s`,
          }}
        />
      ))}
      {/* Sweep line */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "50%",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            width: "50%",
            height: 1,
            transformOrigin: "left center",
            background: "linear-gradient(to right, rgba(0,217,255,0.7), transparent)",
            animation: "radarSweep 3s linear infinite",
          }}
        />
      </div>
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 22,
        }}
      >
        📡
      </div>
    </div>
  );
}

function ContactInfo({ dark }) {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(PERSONAL.email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    });
  };

  return (
    <div>
      <h3
        className="font-syne"
        style={{ fontSize: 20, fontWeight: 700, color: dark ? "#f1f5f9" : "#0f172a", marginBottom: 8 }}
      >
        📡 Open Channel
      </h3>
      <p
        style={{
          fontSize: 14,
          color: dark ? "rgba(255,255,255,0.48)" : "rgba(0,0,0,0.5)",
          lineHeight: 1.75,
          marginBottom: 28,
        }}
      >
        Ready to collaborate on the next mission? Send a transmission and I'll
        respond within 24 Earth hours.
      </p>

      {/* Email row */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          background: dark ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.04)",
          border: `1px solid ${dark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)"}`,
          borderRadius: 10,
          padding: "12px 16px",
          marginBottom: 24,
        }}
      >
        <span style={{ fontSize: 18 }}>📧</span>
        <a
          href={SOCIALS.email}
          style={{
            flex: 1,
            color: "#00d9ff",
            textDecoration: "none",
            fontSize: 14,
            fontFamily: "'JetBrains Mono', monospace",
          }}
        >
          {PERSONAL.email}
        </a>
        <button
          onClick={copyEmail}
          style={{
            fontSize: 11,
            color: copied ? "#10b981" : (dark ? "rgba(255,255,255,0.45)" : "rgba(0,0,0,0.45)"),
            background: "transparent",
            border: "none",
            fontWeight: 700,
            fontFamily: "'Syne', sans-serif",
            transition: "color 0.2s",
            whiteSpace: "nowrap",
          }}
        >
          {copied ? "✓ Copied!" : "Copy"}
        </button>
      </div>

      {/* Social links */}
      <p
        className="font-mono"
        style={{
          fontSize: 10,
          letterSpacing: "0.14em",
          color: dark ? "rgba(255,255,255,0.3)" : "rgba(0,0,0,0.3)",
          marginBottom: 12,
        }}
      >
        FIND ME ON
      </p>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
        {SOCIAL_ITEMS.map((s) => (
          <a
            key={s.label}
            href={s.href}
            target="_blank"
            rel="noreferrer"
            style={{
              fontSize: 12,
              color: s.color,
              textDecoration: "none",
              padding: "6px 14px",
              border: `1px solid ${s.color}40`,
              borderRadius: 20,
              fontWeight: 700,
              fontFamily: "'Syne', sans-serif",
              letterSpacing: "0.04em",
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = `${s.color}15`;
              e.currentTarget.style.boxShadow = `0 0 14px ${s.color}28`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            {s.label}
          </a>
        ))}
      </div>
    </div>
  );
}

function ContactForm({ dark }) {
  const [form, setForm]   = useState({ name: "", email: "", message: "" });
  const [sent, setSent]   = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setError("All fields are required.");
      return;
    }
    setError("");
    setSent(true);
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setSent(false), 4000);
  };

  if (sent) {
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 12,
          minHeight: 280,
          border: "1px solid rgba(16,185,129,0.35)",
          borderRadius: 16,
          background: "rgba(16,185,129,0.06)",
          padding: 32,
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: 44 }}>✅</div>
        <div
          className="font-syne"
          style={{ fontSize: 18, fontWeight: 700, color: "#10b981" }}
        >
          Transmission Received!
        </div>
        <p style={{ fontSize: 13, color: dark ? "rgba(255,255,255,0.45)" : "rgba(0,0,0,0.45)" }}>
          I'll get back to you within 24 Earth hours.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{ display: "flex", flexDirection: "column", gap: 14 }}
      noValidate
    >
      {error && (
        <p style={{ fontSize: 13, color: "#ef4444", margin: 0 }}>{error}</p>
      )}

      <input
        className="space-input"
        type="text"
        placeholder="Your Name"
        value={form.name}
        onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
      />
      <input
        className="space-input"
        type="email"
        placeholder="your@email.com"
        value={form.email}
        onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
      />
      <textarea
        className="space-input"
        placeholder="Your message to mission control..."
        rows={5}
        value={form.message}
        onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
        style={{ resize: "vertical" }}
      />

      <button
        type="submit"
        style={{
          padding: "14px 0",
          background: "linear-gradient(135deg, rgba(0,217,255,0.15), rgba(0,217,255,0.06))",
          border: "1px solid rgba(0,217,255,0.45)",
          borderRadius: 10,
          color: "#00d9ff",
          fontSize: 14,
          fontWeight: 800,
          fontFamily: "'Syne', sans-serif",
          letterSpacing: "0.06em",
          transition: "all 0.3s",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = "rgba(0,217,255,0.18)";
          e.currentTarget.style.boxShadow = "0 0 22px rgba(0,217,255,0.25)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = "linear-gradient(135deg, rgba(0,217,255,0.15), rgba(0,217,255,0.06))";
          e.currentTarget.style.boxShadow = "none";
        }}
      >
        ↗ Send Transmission
      </button>
    </form>
  );
}

export default function Contact() {
  const { dark }  = useTheme();
  const isMobile  = useIsMobile();

  return (
    <section
      id="contact"
      style={{
        position: "relative",
        zIndex: 1,
        background: dark ? "rgba(255,255,255,0.012)" : "rgba(0,0,0,0.018)",
      }}
    >
      <div className="section-container">
        <SectionReveal>
          <SectionHeading title="Mission Control" subtitle="// INITIATE CONTACT SEQUENCE" />
        </SectionReveal>

        <SectionReveal delay={80}>
          <RadarDecoration />
        </SectionReveal>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
            gap: isMobile ? 36 : 48,
            alignItems: "start",
          }}
        >
          <SectionReveal delay={120}>
            <ContactInfo dark={dark} />
          </SectionReveal>

          <SectionReveal delay={200}>
            <ContactForm dark={dark} />
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
