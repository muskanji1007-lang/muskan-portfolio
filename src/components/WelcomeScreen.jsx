import { useEffect, useState } from "react";

export default function WelcomeScreen({ onComplete }) {
  const [greetingIndex, setGreetingIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isFadingOut, setIsFadingOut] = useState(false);

  const greetings = [
    { text: "Hello", lang: "English" },
    { text: "नमस्ते", lang: "Hindi" },
    { text: "Hola", lang: "Spanish" },
    { text: "Welcome", lang: "English" },
  ];

  useEffect(() => {
    // Cycle greeting words
    const greetingInterval = setInterval(() => {
      setGreetingIndex((prev) => (prev < greetings.length - 1 ? prev + 1 : prev));
    }, 450);

    // Progress bar animation
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 5;
      });
    }, 80);

    // Fade out and finish
    const exitTimer = setTimeout(() => {
      setIsFadingOut(true);
      setTimeout(() => {
        if (onComplete) onComplete();
      }, 700);
    }, 2100);

    return () => {
      clearInterval(greetingInterval);
      clearInterval(progressInterval);
      clearTimeout(exitTimer);
    };
  }, [onComplete]);

  const handleSkip = () => {
    setIsFadingOut(true);
    setTimeout(() => {
      if (onComplete) onComplete();
    }, 400);
  };

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-between overflow-hidden bg-[#050507] px-6 py-12 transition-all duration-700 ease-in-out ${
        isFadingOut ? "-translate-y-full opacity-0 pointer-events-none" : "translate-y-0 opacity-100"
      }`}>
      {/* Ambient Radial Glow */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-cyan-500/20 via-sky-500/10 to-purple-500/20 blur-3xl" />

      {/* Top Tagline */}
      <div className="relative z-10 flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-xs font-semibold tracking-wider text-zinc-300 backdrop-blur-md">
        <span className="inline-block h-2 w-2 animate-ping rounded-full bg-cyan-400" />
        <span>PORTFOLIO 2026</span>
      </div>

      {/* Center Animated Greeting & Title */}
      <div className="relative z-10 flex flex-col items-center text-center">
        <h1 className="h-20 text-5xl font-bold tracking-tight transition-all duration-300 md:text-7xl">
          <span className="bg-gradient-to-r from-cyan-300 via-sky-400 to-violet-400 bg-clip-text text-transparent">
            {greetings[greetingIndex].text}
          </span>
        </h1>

        <div className="mt-4 flex flex-col items-center gap-2.5">
          <p className="text-xl font-medium text-zinc-400 md:text-2xl">
            I'm <span className="font-semibold text-white">Muskan Gupta</span>
          </p>
          <a
            href="https://www.cccakgec.com"
            target="_blank"
            rel="noreferrer"
            title="Visit Cloud Computing Cell official website"
            className="group inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-medium text-emerald-300 transition hover:border-emerald-400/60 hover:bg-emerald-500/20">
            <span>⚡ Member @ Cloud Computing Cell (CCC)</span>
            <span className="opacity-70 transition-opacity group-hover:opacity-100">↗</span>
            <span className="text-emerald-500/60">•</span>
            <span className="text-zinc-200">Frontend Developer</span>
          </a>
        </div>

        {/* Minimal Progress Bar */}
        <div className="mt-8 w-48 overflow-hidden rounded-full border border-white/10 bg-white/5 p-0.5">
          <div
            className="h-1.5 rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-400 transition-all duration-150 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Bottom Skip button */}
      <button
        onClick={handleSkip}
        className="relative z-10 text-xs font-medium text-zinc-400 underline underline-offset-4 transition hover:text-cyan-300">
        Skip Intro →
      </button>
    </div>
  );
}
