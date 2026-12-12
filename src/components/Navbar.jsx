import { useState } from "react";

function Navbar() {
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
      <nav className="flex items-center justify-between rounded-full border border-white/10 bg-[#0b0c10]/80 px-6 py-2.5 shadow-2xl shadow-black/60 backdrop-blur-xl transition-all">
        {/* Brand Logo */}
        <a href="#home" className="flex items-center gap-2 text-xl font-bold tracking-tight text-white">
          <span className="flex h-2.5 w-2.5 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(56,189,248,0.8)]" />
          <span>
            Muskan <span className="bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">Gupta</span>
          </span>
        </a>

        {/* Desktop Nav Items */}
        <div className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="rounded-full px-4 py-1.5 text-xs font-semibold text-zinc-400 transition-all hover:bg-white/10 hover:text-white">
              {link.label}
            </a>
          ))}
        </div>

        {/* Right CTA */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href="#contact"
            className="flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-white/10 px-4 py-2 text-xs font-semibold text-white shadow-sm transition-all hover:border-cyan-400/60 hover:bg-cyan-500/20 hover:shadow-[0_0_20px_rgba(56,189,248,0.25)] active:scale-95">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            <span>Let's Talk ↗</span>
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle navigation menu"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-lg text-zinc-200 transition hover:bg-white/10 md:hidden">
          {isMenuOpen ? "✕" : "☰"}
        </button>
      </nav>

      {/* Mobile Dropdown Menu */}
      {isMenuOpen && (
        <div className="mt-2 flex flex-col gap-2 rounded-2xl border border-white/10 bg-[#0b0c10]/95 p-4 shadow-2xl backdrop-blur-xl md:hidden">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setIsMenuOpen(false)}
              className="rounded-xl px-4 py-2 text-sm font-semibold text-zinc-300 transition hover:bg-white/10 hover:text-cyan-300">
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setIsMenuOpen(false)}
            className="mt-1 rounded-xl border border-cyan-400/30 bg-cyan-500/20 px-4 py-2.5 text-center text-xs font-semibold text-cyan-200">
            Let's Talk ↗
          </a>
        </div>
      )}
    </header>
  );
}

export default Navbar;
