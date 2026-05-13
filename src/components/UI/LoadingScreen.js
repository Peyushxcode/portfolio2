import { useState, useEffect } from "react";

const PHASES = [
  "Initializing Mission Systems...",
  "Calibrating Deep Space Sensors...",
  "Launching to Orbit... 🚀",
];

export default function LoadingScreen({ onDone }) {
  const [progress, setProgress] = useState(0);
  const [phase,    setPhase]    = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        const next = p + Math.random() * 7 + 2;
        if (next >= 33 && phase === 0) setPhase(1);
        if (next >= 66 && phase === 1) setPhase(2);
        if (next >= 100) {
          clearInterval(interval);
          setTimeout(onDone, 700);
          return 100;
        }
        return Math.min(next, 100);
      });
    }, 75);
    return () => clearInterval(interval);
  }, [phase, onDone]);

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "#020817",
        zIndex: 99999,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 32,
      }}
    >
      {/* Stars backdrop */}
      <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
        {Array.from({ length: 60 }).map((_, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              width:  Math.random() * 2 + 1,
              height: Math.random() * 2 + 1,
              left:   `${Math.random() * 100}%`,
              top:    `${Math.random() * 100}%`,
              borderRadius: "50%",
              background: "rgba(180,215,255,0.7)",
              animation: `pulseSlow ${2 + Math.random() * 2}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      <div style={{ fontSize: "clamp(60px,10vw,90px)", animation: "rocketFloat 2.5s ease-in-out infinite", zIndex: 1 }}>
        🚀
      </div>

      <div style={{ textAlign: "center", zIndex: 1 }}>
        <div
          className="font-mono font-bold tracking-widest"
          style={{ fontSize: "clamp(18px,4vw,28px)", color: "#f1f5f9", marginBottom: 10 }}
        >
          PEYUSH SHARMA
        </div>
        <div className="font-mono" style={{ fontSize: 13, color: "#00d9ff", letterSpacing: "0.1em" }}>
          {PHASES[phase]}
        </div>
      </div>

      {/* Progress bar */}
      <div
        style={{
          width: "clamp(200px, 40vw, 320px)",
          height: 4,
          background: "rgba(255,255,255,0.08)",
          borderRadius: 2,
          overflow: "hidden",
          zIndex: 1,
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${progress}%`,
            background: "linear-gradient(90deg, #00d9ff, #a855f7)",
            transition: "width 0.15s ease",
            boxShadow: "0 0 10px #00d9ff",
          }}
        />
      </div>

      <div className="font-mono" style={{ fontSize: 13, color: "rgba(255,255,255,0.3)", zIndex: 1 }}>
        {Math.round(progress)}%
      </div>
    </div>
  );
}
