import { useEffect, useState } from "react"
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/about'
import Skills from './components/Skills'
import Projects from './components/Projects'
import TechTicker from './components/TechTicker'
import Contact from "./components/Contact"
import Footer from "./components/Footer"
import WelcomeScreen from "./components/WelcomeScreen"
import CustomCursor from "./components/CustomCursor"
import FallingStars from "./components/FallingStars"

function App() {
  const [showWelcome, setShowWelcome] = useState(true)
  const [isDark, setIsDark] = useState(() => {
    const saved = sessionStorage.getItem("portfolio-theme-session");
    return saved === "dark";
  });

  useEffect(() => {
    // Clean up any legacy localStorage theme so fresh opens always start in light theme
    localStorage.removeItem("portfolio-theme");
    localStorage.removeItem("portfolio-theme-pref");

    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [isDark]);

  const handleToggleTheme = () => {
    setIsDark((prev) => {
      const next = !prev;
      sessionStorage.setItem("portfolio-theme-session", next ? "dark" : "light");
      return next;
    });
  };

  return (
    <div className="relative min-h-screen bg-[#fffaf5] text-[#1f1a17] transition-colors duration-300 dark:bg-[#050507] dark:text-zinc-100">
      <FallingStars isDark={isDark} />
      <CustomCursor />
      {showWelcome && <WelcomeScreen onComplete={() => setShowWelcome(false)} />}
      <Navbar isDark={isDark} onToggleTheme={handleToggleTheme} />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <TechTicker />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
