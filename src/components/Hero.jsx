import profileImage from '../assets/profile.jpg'

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-[#f8f3ed] px-6 pt-28 pb-20 text-left transition-colors duration-300 dark:bg-transparent md:pt-36 md:pb-24">
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-12 md:flex-row">

        <div className="w-full md:w-1/2">
          {/* CCC AKGEC Badge - Clickable to open https://modified-ccc-website.vercel.app/Team */}
          <a
            href="https://modified-ccc-website.vercel.app/Team"
            target="_blank"
            rel="noreferrer"
            title="Visit Cloud Computing Cell - AKGEC Team"
            className="group mb-4 inline-flex items-center gap-2 rounded-full border border-[#eedfd0] bg-[#fffaf5] px-4 py-1.5 text-xs font-semibold text-[#8b5e52] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#b87572] hover:bg-[#b87572] hover:text-white hover:shadow-md dark:border-emerald-500/25 dark:bg-emerald-500/10 dark:text-emerald-400 dark:hover:border-emerald-400/50 dark:hover:bg-emerald-500/20 dark:hover:text-emerald-300">
            <span className="flex h-2 w-2 rounded-full bg-[#b87572] group-hover:bg-white dark:bg-emerald-400 dark:group-hover:bg-emerald-300" />
            <span>Member @ Cloud Computing Cell (CCC), AKGEC</span>
            <span className="opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:opacity-100">↗</span>
          </a>

          <p className="mb-1 text-lg font-medium text-[#8b5e52] dark:text-zinc-400">
            Hi, I'm
          </p>
          <h1 className="mb-4 text-5xl font-semibold text-[#1f1a17] dark:text-white md:text-6xl">
            Muskan <span className="text-[#b87572] dark:text-zinc-300">Gupta</span>
          </h1>

          <h2 className="mb-4 text-2xl font-medium text-[#8b5e52] dark:text-zinc-300">
            Frontend Developer <span className="text-base text-[#b87572] dark:text-zinc-400">| Next.js & React</span>
          </h2>
          <p className="mb-8 max-w-xl text-lg leading-8 text-[#5f5147] dark:text-zinc-400">
            I'm a Computer Science and Engineering student (Data Science) at AKGEC,
            passionate about building engaging, user-friendly web applications and learning new technology.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-block rounded-full bg-[#2b2521] px-7 py-3 text-sm font-medium text-white transition-all duration-300 hover:bg-[#4b3621] hover:shadow-md active:scale-95 dark:bg-white dark:font-semibold dark:text-black dark:hover:bg-zinc-200">
              View My Projects →
            </a>
            <a
              href="#contact"
              className="inline-block rounded-full border border-[#4b3621] px-7 py-3 text-sm font-medium text-[#4b3621] transition-all duration-300 hover:bg-[#4b3621] hover:text-white hover:shadow-md active:scale-95 dark:border-white/15 dark:bg-white/[0.04] dark:text-zinc-200 dark:hover:border-white/30 dark:hover:bg-white/10 dark:hover:text-white">
              Get in Touch
            </a>
          </div>
        </div>

        <div className="flex w-full items-center justify-center md:mt-4 md:w-1/2 md:justify-end">
          {/* Subtle hanging cord & swinging frame */}
          <div className="swinging-photo-wrapper relative flex flex-col items-center">
            {/* Hanging Pin & Cord */}
            <div className="flex flex-col items-center">
              <div className="h-3.5 w-3.5 rounded-full bg-[#8b5e52] shadow-sm ring-2 ring-[#e8ded3] dark:bg-zinc-300 dark:ring-white/20" />
              <div className="h-6 w-[2px] bg-gradient-to-b from-[#8b5e52] to-[#b87572] dark:from-zinc-400 dark:to-zinc-600" />
            </div>

            {/* Photo with soft frame & shadow */}
            <div className="relative rounded-[32px] bg-[#fffaf5] p-2 shadow-xl shadow-[#4b3621]/10 transition-all duration-300 hover:shadow-2xl dark:border dark:border-white/15 dark:bg-[#0c0c0f] dark:shadow-black/60 dark:hover:border-white/25">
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
