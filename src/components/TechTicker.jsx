export default function TechTicker() {
  const marqueeItems = [
    "React.js",
    "Next.js",
    "JavaScript",
    "Tailwind CSS",
    "HTML5",
    "CSS3",
    "C++",
    "Git",
    "REST APIs",
    "Responsive Design",
  ];

  return (
    <div className="relative overflow-hidden border-y border-white/10 bg-[#050507] py-5">
      {/* Edge Blur Gradients */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#050507] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#050507] to-transparent" />

      <div className="animate-marquee items-center gap-4">
        {[...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems].map((item, idx) => (
          <div
            key={idx}
            className="flex items-center gap-2 rounded-full border border-white/10 bg-[#0b0c10] px-5 py-2 text-sm font-semibold text-zinc-200 transition hover:border-cyan-400/50 hover:text-cyan-300">
            <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(56,189,248,0.8)]" />
            <span>{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
