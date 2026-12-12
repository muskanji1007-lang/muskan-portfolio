import { useRef } from "react";

/**
 * Dual-theme card container with warm beige styling in light mode
 * and sleek black-shade styling with subtle cursor spotlight in dark mode.
 */
export default function SpotlightCard({
  as = "div",
  className = "",
  children,
  ...props
}) {
  const cardRef = useRef(null);
  const Component = as;

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty("--spotlight-x", `${x}px`);
    el.style.setProperty("--spotlight-y", `${y}px`);
  };

  return (
    <Component
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={`spotlight-card relative overflow-hidden rounded-2xl border border-[#eedfd0]/80 bg-[#f4e9df] transition-all duration-300 dark:border-white/10 dark:bg-[#0c0c0f]/90 dark:backdrop-blur-sm dark:hover:border-white/25 ${className}`}
      {...props}
    >
      <div className="spotlight-glow pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-500" />
      <div className="relative z-10 h-full">{children}</div>
    </Component>
  );
}
