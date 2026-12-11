// ============================================================
// App.jsx — Menggabungkan semua komponen jadi satu halaman
// ============================================================
import { useEffect, useState } from "react";
import Header from "./Header";
import About from "./About";
import Learning from "./Learning";
import Projects from "./Projects";
import Contact from "./Contact";
import InteractionEffects from "./InteractionEffects";
import "./App.css"; // styling untuk semua komponen

function App() {
  const [theme, setTheme] = useState(() =>
    localStorage.getItem("portfolio-theme") === "light" ? "light" : "dark",
  );

  useEffect(() => {
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  const trackPointer = (event) => {
    document.documentElement.style.setProperty("--pointer-x", `${event.clientX}px`);
    document.documentElement.style.setProperty("--pointer-y", `${event.clientY}px`);
  };

  return (
    <>
      <div
        className={`site-shell theme-${theme}`}
        onPointerMove={trackPointer}
      >
        <div className="cursor-glow" aria-hidden="true" />
        <Header theme={theme} onToggleTheme={() => setTheme(theme === "dark" ? "light" : "dark")} />
        <main className="wrap main-content">
          <About />
          <Learning />
          <Projects />
          <Contact />
        </main>
        <footer className="wrap footer">
          <span><span className="footer-mark">●</span> Dibuat dengan semangat belajar.</span>
          <span>© {new Date().getFullYear()} Fadhilah Muhammad Firdaus</span>
        </footer>
      </div>
      <InteractionEffects theme={theme} />
    </>
  );
}

export default App;