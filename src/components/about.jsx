import aboutImage from "../assets/about-workspace.png";
import SpotlightCard from "./SpotlightCard";

function About() {
  return (
    <section id="about" className="relative z-10 bg-[#fffaf5] px-6 py-20 transition-colors duration-300 dark:bg-transparent">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.1fr_1.1fr_0.8fr]">

        <div>
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#eedfd0] bg-[#f8f3ed] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#b87572] dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300">
            <span>About Me</span>
          </div>

          <h2 className="mb-4 text-4xl font-semibold text-[#4b3621] dark:text-white">
            A little about me
          </h2>

          <div className="mb-6 h-px w-16 bg-[#b87572] dark:bg-white/25"></div>

          <p className="mb-4 leading-7 text-[#5f5147] dark:text-zinc-400">
            I am <strong className="font-semibold text-[#1f1a17] dark:text-white">Muskan Gupta</strong>, a Computer Science and Engineering student
            specializing in Data Science at Ajay Kumar Garg Engineering College (AKGEC).
          </p>

          <p className="mb-4 leading-7 text-[#5f5147] dark:text-zinc-400">
            I am currently contributing as a Frontend Developer at{" "}
            <a
              href="https://modified-ccc-website.vercel.app/Team"
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-[#8b5e52] underline decoration-[#b87572]/40 underline-offset-4 transition hover:text-[#b87572] hover:decoration-[#b87572] dark:text-zinc-200 dark:decoration-white/30 dark:hover:text-white dark:hover:decoration-white">
              Cloud Computing Cell (CCC) ↗
            </a>
            , AKGEC, where I work on dynamic web interfaces and learn modern development practices alongside passionate peers.
          </p>

          <p className="leading-7 text-[#5f5147] dark:text-zinc-400">
            I love learning by building — continuously exploring{" "}
            <span className="font-medium text-[#b87572] dark:text-zinc-200">Next.js, React, JavaScript, and Tailwind CSS</span> to turn creative ideas into clean, accessible web experiences.
          </p>

          <div className="mt-6 flex items-center gap-4 text-sm font-serif italic text-[#b87572] dark:text-zinc-300">
            <span>Always learning ♡</span>
            <span className="dark:text-zinc-600">•</span>
            <span className="not-italic text-xs font-sans text-[#8b5e52] dark:text-zinc-400">500+ Connections on LinkedIn</span>
          </div>
        </div>

        {/* Info Cards Grid */}
        <div className="grid gap-4 sm:grid-cols-2">
          {/* Card 1: Society / Role - Clickable */}
          <SpotlightCard
            as="a"
            href="https://modified-ccc-website.vercel.app/Team"
            target="_blank"
            rel="noreferrer"
            title="Visit Cloud Computing Cell - AKGEC Team"
            className="group block p-5 shadow-sm hover:-translate-y-1.5 hover:border-[#b87572] hover:bg-[#fffaf5] hover:shadow-lg dark:shadow-black/50 dark:hover:bg-[#111115]"
          >
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className="text-xl">⚡</span>
              <span className="text-xs font-semibold text-[#b87572] opacity-0 transition-opacity group-hover:opacity-100 dark:rounded-full dark:border dark:border-emerald-500/25 dark:bg-emerald-500/10 dark:px-2.5 dark:py-0.5 dark:text-[11px] dark:font-medium dark:text-emerald-400 dark:opacity-100">
                CCC Team ↗
              </span>
            </div>
            <h3 className="mb-1 text-base font-bold text-[#4b3621] transition-colors group-hover:text-[#b87572] dark:text-white dark:group-hover:text-white">
              Society Member
            </h3>
            <p className="text-sm font-semibold text-[#8b5e52] dark:text-zinc-300">
              Cloud Computing Cell (CCC)
            </p>
            <p className="mt-1 text-xs text-[#5f5147] dark:text-zinc-400">
              Frontend Developer • AKGEC
            </p>
          </SpotlightCard>

          {/* Card 2: Education */}
          <SpotlightCard className="p-5 shadow-sm hover:-translate-y-1 hover:border-[#b87572]/40 hover:shadow-md dark:shadow-black/50 dark:hover:bg-[#111115]">
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className="text-xl">🎓</span>
              <span className="hidden rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[11px] font-medium text-zinc-400 dark:inline-block">
                2025–2029
              </span>
            </div>
            <h3 className="mb-1 text-base font-bold text-[#4b3621] dark:text-white">
              Education
            </h3>
            <p className="text-sm font-semibold text-[#8b5e52] dark:text-zinc-300">
              B.Tech CSE (Data Science)
            </p>
            <p className="mt-1 text-xs text-[#5f5147] dark:text-zinc-400">
              AKGEC, Ghaziabad (2025–2029)
            </p>
          </SpotlightCard>

          {/* Card 3: Tech Focus */}
          <SpotlightCard className="p-5 shadow-sm hover:-translate-y-1 hover:border-[#b87572]/40 hover:shadow-md dark:shadow-black/50 dark:hover:bg-[#111115]">
            <span className="mb-2 block text-xl">💻</span>
            <h3 className="mb-1 text-base font-bold text-[#4b3621] dark:text-white">
              Tech Focus
            </h3>
            <p className="text-sm font-semibold text-[#8b5e52] dark:text-zinc-300">
              React & Next.js
            </p>
            <p className="mt-1 text-xs text-[#5f5147] dark:text-zinc-400">
              JavaScript, Tailwind, C/C++
            </p>
          </SpotlightCard>

          {/* Card 4: Location */}
          <SpotlightCard className="p-5 shadow-sm hover:-translate-y-1 hover:border-[#b87572]/40 hover:shadow-md dark:shadow-black/50 dark:hover:bg-[#111115]">
            <span className="mb-2 block text-xl">📍</span>
            <h3 className="mb-1 text-base font-bold text-[#4b3621] dark:text-white">
              Location
            </h3>
            <p className="text-sm font-semibold text-[#8b5e52] dark:text-zinc-300">
              Chandausi / Ghaziabad
            </p>
            <p className="mt-1 text-xs text-[#5f5147] dark:text-zinc-400">
              Uttar Pradesh, India
            </p>
          </SpotlightCard>
        </div>

        {/* Workspace image */}
        <div className="overflow-hidden rounded-3xl border border-[#eedfd0]/80 shadow-md dark:border-white/10 dark:bg-[#0c0c0f] dark:p-1.5 dark:shadow-black/60">
          <img
            src={aboutImage}
            alt="Laptop, coffee and notebook workspace"
            className="h-64 w-full rounded-3xl object-cover transition duration-500 hover:scale-105 dark:rounded-[20px]" />
        </div>

      </div>
    </section>
  )
}

export default About
