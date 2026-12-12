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
    <div className="relative z-10 overflow-hidden border-y border-[#eedfd0]/80 bg-[#fffaf5] py-5 transition-colors duration-300 dark:border-white/10 dark:bg-[#050507]/70">
      {/* Edge Blur Gradients */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#fffaf5] to-transparent dark:from-[#050507]" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#fffaf5] to-transparent dark:from-[#050507]" />

      <div className="animate-marquee items-center gap-4">
        {[...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems].map((item, idx) => (
          <div
            key={idx}
            className="flex items-center gap-2 rounded-full border border-[#eedfd0] bg-[#f4e9df]/70 px-5 py-2 text-sm font-semibold text-[#4b3621] shadow-xs transition hover:border-[#b87572] hover:bg-[#fffaf5] dark:border-white/10 dark:bg-[#0c0c0f] dark:text-zinc-200 dark:hover:border-white/25 dark:hover:bg-white/10">
            <span className="h-2 w-2 rounded-full bg-[#b87572] dark:bg-white/70" />
            <span>{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
