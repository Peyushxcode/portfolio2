/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        syne: ["'Syne'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      colors: {
        space: {
          50:  "#f0f8ff",
          100: "#e0f0ff",
          900: "#020817",
          800: "#040f24",
          700: "#071830",
        },
        cyan: {
          glow: "#00d9ff",
        },
      },
      animation: {
        float:      "float 6s ease-in-out infinite",
        blink:      "blink 1s step-end infinite",
        pulse_slow: "pulseSlow 3s ease-in-out infinite",
        orbit:      "orbit 12s linear infinite",
        radar:      "radar 4s linear infinite",
        shimmer:    "shimmer 2.5s linear infinite",
        fadeInUp:   "fadeInUp 0.6s ease forwards",
        rocket:     "rocketFloat 3s ease-in-out infinite",
      },
      keyframes: {
        float:       { "0%,100%": { transform: "translateY(0) rotate(-3deg)" }, "50%": { transform: "translateY(-22px) rotate(3deg)" } },
        blink:       { "0%,100%": { opacity: 1 }, "50%": { opacity: 0 } },
        pulseSlow:   { "0%,100%": { opacity: 0.4, transform: "scale(1)" }, "50%": { opacity: 1, transform: "scale(1.05)" } },
        orbit:       { from: { transform: "rotate(0deg) translateX(100px) rotate(0deg)" }, to: { transform: "rotate(360deg) translateX(100px) rotate(-360deg)" } },
        radar:       { from: { transform: "rotate(0deg)" }, to: { transform: "rotate(360deg)" } },
        shimmer:     { "0%": { backgroundPosition: "200% center" }, "100%": { backgroundPosition: "-200% center" } },
        fadeInUp:    { from: { opacity: 0, transform: "translateY(30px)" }, to: { opacity: 1, transform: "translateY(0)" } },
        rocketFloat: { "0%,100%": { transform: "translateY(0) rotate(-5deg)" }, "50%": { transform: "translateY(-15px) rotate(5deg)" } },
      },
      backdropBlur: { xs: "2px" },
      boxShadow: {
        glow:      "0 0 20px rgba(0,217,255,0.3)",
        "glow-lg": "0 0 40px rgba(0,217,255,0.4)",
        purple:    "0 0 20px rgba(168,85,247,0.3)",
      },
    },
  },
  plugins: [],
};
