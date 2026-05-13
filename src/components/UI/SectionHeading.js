import { useTheme } from "../../context/ThemeContext";

export default function SectionHeading({ title, subtitle }) {
  const { dark } = useTheme();
  return (
    <div className="text-center mb-14">
      <p className="font-mono text-xs tracking-widest text-cyan-400 font-semibold mb-3 uppercase">
        {subtitle}
      </p>
      <h2
        className="font-syne font-extrabold tracking-tight"
        style={{
          fontSize: "clamp(28px, 5vw, 42px)",
          color: dark ? "#f1f5f9" : "#0f172a",
        }}
      >
        {title}
      </h2>
      <div
        className="mx-auto mt-4 rounded-full"
        style={{
          width: 48,
          height: 3,
          background: "linear-gradient(90deg, #00d9ff, #a855f7)",
        }}
      />
    </div>
  );
}
