import { useState } from "react";

function Navbar({ isDark, onToggleTheme }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header className="fixed top-4 left-1/2 z-50 w-[94%] max-w-5xl -translate-x-1/2">
      <nav className="flex items-center justify-between rounded-full border border-[#eedfd0]/90 bg-[#fffaf5]/85 px-6 py-2.5 shadow-lg shadow-[#4b3621]/5 backdrop-blur-md transition-all dark:border-white/10 dark:bg-[#0c0c0f]/80 dark:shadow-black/60 dark:backdrop-blur-xl">
        {/* Brand Logo */}
        <a href="#home" className="flex items-center gap-2 text-xl font-bold tracking-tight text-[#1f1a17] dark:text-white">
          <span className="flex h-2.5 w-2.5 rounded-full bg-[#b87572] dark:bg-white" />
          <span>
            Muskan <span className="text-[#b87572] dark:text-zinc-400">Gupta</span>
          </span>
        </a>

        {/* Desktop Nav Items */}
        <div className="hidden items-center gap-1 rounded-full border border-[#eedfd0]/50 bg-[#f8f3ed]/80 p-1 dark:border-white/10 dark:bg-white/[0.04] md:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="rounded-full px-4 py-1.5 text-xs font-semibold text-[#4b3621] transition-all hover:bg-[#fffaf5] hover:text-[#b87572] hover:shadow-xs dark:text-zinc-400 dark:hover:bg-white/10 dark:hover:text-white">
              {link.label}
            </a>
          ))}
        </div>

        {/* Right Controls: Theme Toggle + CTA */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#eedfd0] bg-[#f8f3ed] text-[#4b3621] transition hover:border-[#b87572] hover:bg-[#fffaf5] active:scale-95 dark:border-white/10 dark:bg-white/[0.05] dark:text-zinc-200 dark:hover:border-white/25 dark:hover:bg-white/10">
            {isDark ? (
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2" />
                <path d="M12 20v2" />
                <path d="m4.93 4.93 1.41 1.41" />
                <path d="m17.66 17.66 1.41 1.41" />
                <path d="M2 12h2" />
                <path d="M20 12h2" />
                <path d="m6.34 17.66-1.41 1.41" />
                <path d="m19.07 4.93-1.41 1.41" />
              </svg>
            ) : (
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
              </svg>
            )}
          </button>

          <a
            href="#contact"
            className="hidden items-center gap-1.5 rounded-full bg-[#2b2521] px-4 py-2 text-xs font-semibold text-white shadow-xs transition-all hover:bg-[#4b3621] hover:shadow-md active:scale-95 dark:bg-white dark:text-black dark:hover:bg-zinc-200 md:flex">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400 dark:bg-emerald-500" />
            <span>Let's Talk ↗</span>
          </a>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle navigation menu"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f4e9df] text-lg text-[#4b3621] transition hover:bg-[#eedfd0] dark:border dark:border-white/10 dark:bg-white/[0.05] dark:text-zinc-200 dark:hover:bg-white/10 md:hidden">
            {isMenuOpen ? "✕" : "☰"}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Menu */}
      {isMenuOpen && (
        <div className="mt-2 flex flex-col gap-2 rounded-2xl border border-[#eedfd0] bg-[#fffaf5]/95 p-4 shadow-xl backdrop-blur-md dark:border-white/10 dark:bg-[#0c0c0f]/95 dark:backdrop-blur-xl md:hidden">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setIsMenuOpen(false)}
              className="rounded-xl px-4 py-2 text-sm font-semibold text-[#4b3621] transition hover:bg-[#f4e9df] hover:text-[#b87572] dark:text-zinc-300 dark:hover:bg-white/10 dark:hover:text-white">
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setIsMenuOpen(false)}
            className="mt-1 rounded-xl bg-[#2b2521] px-4 py-2.5 text-center text-xs font-semibold text-white dark:bg-white dark:text-black">
            Let's Talk ↗
          </a>
        </div>
      )}
    </header>
  );
}

export default Navbar;
