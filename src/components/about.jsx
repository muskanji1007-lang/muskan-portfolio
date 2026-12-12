import aboutImage from "../assets/about-workspace.png";
import SpotlightCard from "./SpotlightCard";

function About() {
  return (
    <section id="about" className="bg-[#08090d] px-6 py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.1fr_1.1fr_0.8fr]">

        <div>
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-400">
            <span>About Me</span>
          </div>

          <h2 className="mb-4 text-4xl font-semibold text-white">
            A little about me
          </h2>

          <div className="mb-6 h-px w-16 bg-gradient-to-r from-cyan-400 to-violet-400"></div>

          <p className="mb-4 leading-7 text-zinc-400">
            I am <strong className="font-semibold text-white">Muskan Gupta</strong>, a Computer Science and Engineering student
            specializing in Data Science at Ajay Kumar Garg Engineering College (AKGEC).
          </p>

          <p className="mb-4 leading-7 text-zinc-400">
            I am currently contributing as a Frontend Developer at{" "}
            <a
              href="https://www.cccakgec.com"
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-cyan-400 underline decoration-cyan-400/40 underline-offset-4 transition hover:text-cyan-300 hover:decoration-cyan-300">
              Cloud Computing Cell (CCC) ↗
            </a>
            , AKGEC, where I work on dynamic web interfaces and learn modern development practices alongside passionate peers.
          </p>

          <p className="leading-7 text-zinc-400">
            I love learning by building — continuously exploring{" "}
            <span className="font-medium text-cyan-300">Next.js, React, JavaScript, and Tailwind CSS</span> to turn creative ideas into clean, accessible web experiences.
          </p>

          <div className="mt-6 flex items-center gap-4 text-sm font-serif italic text-cyan-400">
            <span>Always learning ♡</span>
            <span className="text-zinc-600">•</span>
            <span className="not-italic text-xs font-sans text-zinc-400">500+ Connections on LinkedIn</span>
          </div>
        </div>

        {/* Info Cards Grid with Cursor Spotlight Glow */}
        <div className="grid gap-4 sm:grid-cols-2">
          {/* Card 1: Society / Role - Clickable with ambient cyan/violet spotlight */}
          <SpotlightCard
            as="a"
            href="https://www.cccakgec.com"
            target="_blank"
            rel="noreferrer"
            title="Visit Cloud Computing Cell (CCC) website"
            defaultSpotlight
            className="group block p-5 hover:-translate-y-1.5 hover:shadow-[0_0_30px_rgba(56,189,248,0.12)]"
          >
            <div className="mb-3 flex items-center justify-between gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-lg">
                ⚡
              </div>
              <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-400">
                cccakgec.com ↗
              </span>
            </div>
            <h3 className="mb-1 text-base font-bold text-white transition-colors group-hover:text-cyan-300">
              Society Member
            </h3>
            <p className="text-sm font-semibold text-zinc-300">
              Cloud Computing Cell (CCC)
            </p>
            <p className="mt-1 text-xs text-zinc-400">
              Frontend Developer • AKGEC
            </p>
          </SpotlightCard>

          {/* Card 2: Education */}
          <SpotlightCard className="p-5 hover:-translate-y-1 hover:shadow-[0_0_25px_rgba(56,189,248,0.1)]">
            <div className="mb-3 flex items-center justify-between gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-lg">
                🎓
              </div>
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[11px] font-medium text-zinc-300">
                2025–2029
              </span>
            </div>
            <h3 className="mb-1 text-base font-bold text-white">
              Education
            </h3>
            <p className="text-sm font-semibold text-zinc-300">
              B.Tech CSE (Data Science)
            </p>
            <p className="mt-1 text-xs text-zinc-400">
              AKGEC, Ghaziabad
            </p>
          </SpotlightCard>

          {/* Card 3: Tech Focus */}
          <SpotlightCard className="p-5 hover:-translate-y-1 hover:shadow-[0_0_25px_rgba(56,189,248,0.1)]">
            <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-lg">
              💻
            </div>
            <h3 className="mb-1 text-base font-bold text-white">
              Tech Focus
            </h3>
            <p className="text-sm font-semibold text-zinc-300">
              React & Next.js
            </p>
            <p className="mt-1 text-xs text-zinc-400">
              JavaScript, Tailwind, C/C++
            </p>
          </SpotlightCard>

          {/* Card 4: Location */}
          <SpotlightCard className="p-5 hover:-translate-y-1 hover:shadow-[0_0_25px_rgba(56,189,248,0.1)]">
            <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-lg">
              📍
            </div>
            <h3 className="mb-1 text-base font-bold text-white">
              Location
            </h3>
            <p className="text-sm font-semibold text-zinc-300">
              Chandausi / Ghaziabad
            </p>
            <p className="mt-1 text-xs text-zinc-400">
              Uttar Pradesh, India
            </p>
          </SpotlightCard>
        </div>

        {/* Workspace image */}
        <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#0b0c10] p-1.5 shadow-xl shadow-black/50">
          <img
            src={aboutImage}
            alt="Laptop, coffee and notebook workspace"
            className="h-64 w-full rounded-[20px] object-cover transition duration-500 hover:scale-105" />
        </div>

      </div>
    </section>
  )
}

export default About
