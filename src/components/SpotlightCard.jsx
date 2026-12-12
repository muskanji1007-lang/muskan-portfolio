import { useRef } from "react";

/**
 * Dark-themed card container with a smooth cursor-tracking cyan/violet radial spotlight glow.
 */
export default function SpotlightCard({
  as = "div",
  className = "",
  children,
  defaultSpotlight = false,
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
      className={`spotlight-card relative overflow-hidden rounded-2xl border border-white/10 bg-[#0b0c10] transition-all duration-300 hover:border-cyan-400/35 ${
        defaultSpotlight ? "spotlight-card-ambient" : ""
      } ${className}`}
      {...props}
    >
      <div className="spotlight-glow pointer-events-none absolute inset-0 z-0 transition-opacity duration-500" />
      <div className="relative z-10 h-full">{children}</div>
    </Component>
  );
}
