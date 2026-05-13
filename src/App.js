import { useState } from "react";
import { ThemeProvider } from "./context/ThemeContext";
import { useTheme } from "./context/ThemeContext";

// Layout / global UI
import StarCanvas      from "./components/UI/StarCanvas";
import CustomCursor    from "./components/UI/CustomCursor";
import ScrollProgress  from "./components/UI/ScrollProgress";
import LoadingScreen   from "./components/UI/LoadingScreen";

// Sections
import Navbar          from "./components/Navbar/Navbar";
import Hero            from "./components/Hero/Hero";
import About           from "./components/About/About";
import Skills          from "./components/Skills/Skills";
import Projects        from "./components/Projects/Projects";
import Achievements    from "./components/Achievements/Achievements";
import Timeline        from "./components/Timeline/Timeline";
import Contact         from "./components/Contact/Contact";
import Footer          from "./components/Footer/Footer";

import "./styles/globals.css";

// ─── Inner app — reads theme context ────────────────────────────────────────
function AppInner() {
  const { dark } = useTheme();

  return (
    <div
      style={{
        background:  dark ? "#020817" : "#f0f8ff",
        color:       dark ? "#e2e8f0" : "#1e293b",
        minHeight:   "100vh",
        transition:  "background 0.45s ease, color 0.45s ease",
        overflowX:   "hidden",
        fontFamily:  "'Syne', sans-serif",
      }}
    >
      {/* Fixed global layers */}
      <StarCanvas count={200} />
      <CustomCursor />
      <ScrollProgress />

      {/* Navigation */}
      <Navbar />

      {/* Main content */}
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Achievements />
        <Timeline />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

// ─── Root — loading gate + theme provider ───────────────────────────────────
export default function App() {
  const [loaded, setLoaded] = useState(false);

  return (
    <ThemeProvider>
      {!loaded && <LoadingScreen onDone={() => setLoaded(true)} />}
      {/* Render but hide until loaded so fonts/hooks initialise */}
      <div style={{ visibility: loaded ? "visible" : "hidden" }}>
        <AppInner />
      </div>
    </ThemeProvider>
  );
}
