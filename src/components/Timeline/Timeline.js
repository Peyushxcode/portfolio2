import { useTheme } from "../../context/ThemeContext";
import { TIMELINE } from "../../data/config";
import SectionHeading from "../UI/SectionHeading";
import SectionReveal from "../UI/SectionReveal";

function TimelineItem({ item, index, dark, isLast }) {
  return (
    <SectionReveal delay={index * 100}>
      <div
        style={{
          display: "flex",
          gap: 20,
          marginBottom: isLast ? 0 : 28,
          position: "relative",
        }}
      >
        {/* Icon node */}
        <div
          style={{
            width: 48,
            flexShrink: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 0,
          }}
        >
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: "50%",
              background: dark ? "rgba(0,217,255,0.08)" : "rgba(0,100,200,0.08)",
              border: "1px solid rgba(0,217,255,0.35)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 18,
              flexShrink: 0,
              zIndex: 1,
              boxShadow: "0 0 16px rgba(0,217,255,0.12)",
            }}
          >
            {item.icon}
          </div>
          {!isLast && (
            <div
              style={{
                width: 1,
                flexGrow: 1,
                minHeight: 28,
                background: "linear-gradient(to bottom, rgba(0,217,255,0.35), rgba(168,85,247,0.2))",
                marginTop: 4,
              }}
            />
          )}
        </div>

        {/* Content card */}
        <div
          style={{
            background: dark ? "rgba(255,255,255,0.03)" : "rgba(255,255,255,0.75)",
            border: `1px solid ${dark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.09)"}`,
            borderRadius: 12,
            padding: "14px 20px",
            flex: 1,
            backdropFilter: "blur(10px)",
            transition: "border-color 0.25s, box-shadow 0.25s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = "rgba(0,217,255,0.28)";
            e.currentTarget.style.boxShadow = "0 0 18px rgba(0,217,255,0.07)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = dark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.09)";
            e.currentTarget.style.boxShadow = "none";
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 6,
              flexWrap: "wrap",
              gap: 8,
            }}
          >
            <span
              className="font-syne"
              style={{
                fontWeight: 700,
                fontSize: 14.5,
                color: dark ? "#f1f5f9" : "#0f172a",
              }}
            >
              {item.title}
            </span>
            <span
              className="font-mono"
              style={{
                fontSize: 10,
                color: "#00d9ff",
                fontWeight: 700,
                background: "rgba(0,217,255,0.1)",
                padding: "2px 10px",
                borderRadius: 10,
                letterSpacing: "0.06em",
              }}
            >
              {item.year}
            </span>
          </div>
          <p
            style={{
              margin: 0,
              fontSize: 13,
              color: dark ? "rgba(255,255,255,0.48)" : "rgba(0,0,0,0.5)",
              lineHeight: 1.65,
            }}
          >
            {item.detail}
          </p>
        </div>
      </div>
    </SectionReveal>
  );
}

export default function Timeline() {
  const { dark } = useTheme();

  return (
    <section id="journey" style={{ position: "relative", zIndex: 1 }}>
      <div className="section-container">
        <SectionReveal>
          <SectionHeading title="Mission Timeline" subtitle="// THE JOURNEY SO FAR" />
        </SectionReveal>

        {/* Decorative quote */}
        <SectionReveal delay={50}>
          <blockquote
            style={{
              textAlign: "center",
              fontSize: "clamp(13px, 1.6vw, 15px)",
              color: dark ? "rgba(255,255,255,0.35)" : "rgba(0,0,0,0.35)",
              fontStyle: "italic",
              marginBottom: 48,
              fontFamily: "'JetBrains Mono', monospace",
              letterSpacing: "0.02em",
            }}
          >
            "The universe is under no obligation to make sense to you." — Neil deGrasse Tyson
          </blockquote>
        </SectionReveal>

        <div style={{ maxWidth: 680, margin: "0 auto" }}>
          {TIMELINE.map((item, i) => (
            <TimelineItem
              key={i}
              item={item}
              index={i}
              dark={dark}
              isLast={i === TIMELINE.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
