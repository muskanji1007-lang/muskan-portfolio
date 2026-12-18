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
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-between overflow-hidden bg-[#fffaf5] px-6 py-12 transition-all duration-700 ease-in-out dark:bg-[#050507] ${
        isFadingOut ? "-translate-y-full opacity-0 pointer-events-none" : "translate-y-0 opacity-100"
      }`}>
      {/* Top Tagline */}
      <div className="relative z-10 flex items-center gap-2 rounded-full border border-[#eedfd0] bg-[#f8f3ed] px-4 py-1.5 text-xs font-semibold tracking-wider text-[#8b5e52] dark:border-white/10 dark:bg-[#0c0c0f] dark:text-zinc-300">
        <span className="inline-block h-2 w-2 animate-ping rounded-full bg-[#b87572] dark:bg-white" />
        <span>PORTFOLIO 2026</span>
      </div>

      {/* Center Animated Greeting & Title */}
      <div className="relative z-10 flex flex-col items-center text-center">
        <h1 className="h-20 text-5xl font-bold tracking-tight text-[#1f1a17] transition-all duration-300 dark:text-white md:text-7xl">
          <span className="text-[#b87572] dark:text-white">
            {greetings[greetingIndex].text}
          </span>
        </h1>

        <div className="mt-4 flex flex-col items-center gap-2.5">
          <p className="text-xl font-medium text-[#4b3621] dark:text-zinc-400 md:text-2xl">
            I'm <span className="font-semibold text-[#1f1a17] dark:text-white">Muskan Gupta</span>
          </p>
          <a
            href="https://modified-ccc-website.vercel.app/Team"
            target="_blank"
            rel="noreferrer"
            title="Visit Cloud Computing Cell - AKGEC Team"
            className="group inline-flex items-center gap-2 rounded-full bg-[#f4e9df] px-4 py-1.5 text-xs font-medium text-[#8b5e52] transition hover:bg-[#eedfd0] hover:text-[#1f1a17] dark:border dark:border-white/10 dark:bg-[#0c0c0f] dark:text-zinc-300 dark:hover:border-white/25 dark:hover:text-white">
            <span>⚡ Member @ Cloud Computing Cell (CCC)</span>
            <span className="opacity-60 transition-opacity group-hover:opacity-100">↗</span>
            <span>•</span>
            <span>Frontend Developer</span>
          </a>
        </div>

        {/* Minimal Progress Bar */}
        <div className="mt-8 w-48 overflow-hidden rounded-full bg-[#eedfd0] p-0.5 dark:border dark:border-white/10 dark:bg-white/5">
          <div
            className="h-1.5 rounded-full bg-gradient-to-r from-[#b87572] to-[#4b3621] transition-all duration-150 ease-out dark:from-zinc-400 dark:to-white"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Bottom Skip button */}
      <button
        onClick={handleSkip}
        className="relative z-10 text-xs font-medium text-[#8b5e52] underline underline-offset-4 transition hover:text-[#1f1a17] dark:text-zinc-400 dark:hover:text-white">
        Skip Intro →
      </button>
    </div>
  );
}
