import profileImage from '../assets/profile.jpg'

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-[#050507] px-6 pt-28 pb-20 text-left md:pt-36 md:pb-24">
      {/* Subtle Ambient Cyan / Violet Background Glow */}
      <div className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />
      <div className="pointer-events-none absolute right-1/4 bottom-0 h-80 w-80 rounded-full bg-violet-500/10 blur-[120px]" />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-12 md:flex-row">

        <div className="w-full md:w-1/2">
          {/* CCC AKGEC Badge - Clickable to open https://www.cccakgec.com */}
          <a
            href="https://www.cccakgec.com"
            target="_blank"
            rel="noreferrer"
            title="Visit Cloud Computing Cell official website"
            className="group mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-semibold text-emerald-300 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-400/60 hover:bg-emerald-500/20 hover:shadow-[0_0_20px_rgba(16,185,129,0.2)]">
            <span className="flex h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
            <span>Member @ Cloud Computing Cell (CCC), AKGEC</span>
            <span className="opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:opacity-100">↗</span>
          </a>

          <p className="mb-1 text-lg font-medium text-zinc-400">
            Hi, I'm
          </p>
          <h1 className="mb-4 text-5xl font-semibold tracking-tight text-white md:text-6xl">
            Muskan{" "}
            <span className="bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-400 bg-clip-text text-transparent">
              Gupta
            </span>
          </h1>

          <h2 className="mb-4 text-2xl font-medium text-zinc-300">
            Frontend Developer <span className="text-base text-cyan-400">| Next.js & React</span>
          </h2>
          <p className="mb-8 max-w-xl text-lg leading-8 text-zinc-400">
            I'm a Computer Science and Engineering student (Data Science) at AKGEC,
            passionate about building engaging, user-friendly web applications and learning new technology.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-block rounded-full bg-gradient-to-r from-cyan-500 to-sky-500 px-7 py-3 text-sm font-semibold text-slate-950 shadow-[0_0_25px_rgba(56,189,248,0.3)] transition-all duration-300 hover:brightness-110 hover:shadow-[0_0_32px_rgba(56,189,248,0.45)] active:scale-95">
              View My Projects →
            </a>
            <a
              href="#contact"
              className="inline-block rounded-full border border-white/15 bg-white/[0.04] px-7 py-3 text-sm font-medium text-zinc-200 transition-all duration-300 hover:border-cyan-400/50 hover:bg-white/10 hover:text-white active:scale-95">
              Get in Touch
            </a>
          </div>
        </div>

        <div className="flex w-full items-center justify-center md:mt-4 md:w-1/2 md:justify-end">
          {/* Subtle hanging cord & swinging frame */}
          <div className="swinging-photo-wrapper relative flex flex-col items-center">
            {/* Hanging Pin & Cord */}
            <div className="flex flex-col items-center">
              <div className="h-3.5 w-3.5 rounded-full bg-cyan-400 shadow-[0_0_12px_rgba(56,189,248,0.8)] ring-2 ring-white/20" />
              <div className="h-6 w-[2px] bg-gradient-to-b from-cyan-400 to-violet-400" />
            </div>

            {/* Photo with dark obsidian glass frame & subtle glow */}
            <div className="relative rounded-[32px] border border-white/15 bg-[#0b0c10] p-2 shadow-[0_0_50px_rgba(56,189,248,0.12)] transition-all duration-300 hover:border-cyan-400/40 hover:shadow-[0_0_60px_rgba(56,189,248,0.22)]">
              <img
                src={profileImage}
                alt="Muskan Gupta"
                className="h-[420px] w-[350px] shrink-0 rounded-[26px] object-cover" />
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
