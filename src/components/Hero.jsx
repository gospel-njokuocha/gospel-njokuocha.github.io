import { ArrowRight, Mail } from 'lucide-react'
import { SITE, TYPING_WORDS } from '../config'
import { useTyping } from '../hooks/useTyping'
import CvButton from './CvButton'

export default function Hero() {
  const typed = useTyping(TYPING_WORDS)

  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden pt-20"
    >
      <div
        className="grid-bg pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      <div
        className="scanline pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-electric/10 blur-[130px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-neon/10 blur-[130px]" />

      <div className="container-x relative py-20">
        <div className="grid items-center gap-16 lg:grid-cols-2">

          {/* Left: Introduction */}
          <div className="animate-fadeUp">

            <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-neon/20 bg-neon/5 px-4 py-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-neon opacity-50" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-neon" />
              </span>

              <span className="font-mono text-xs tracking-wide text-neon">
                OPEN TO CYBERSECURITY OPPORTUNITIES
              </span>
            </div>

            <p className="mb-4 font-mono text-sm tracking-[0.25em] text-electric">
              HELLO, WORLD. I'M
            </p>

            <h1 className="font-display text-4xl font-extrabold uppercase leading-tight tracking-wide text-white sm:text-5xl lg:text-6xl">
              {SITE.name}
            </h1>

            <p className="mt-3 font-display text-xl font-semibold text-neon sm:text-2xl">
              Cybersecurity Enthusiast
            </p>

            <h2 className="mt-3 font-display text-xl font-semibold text-slate-300 sm:text-2xl">
              Aspiring SOC Analyst
            </h2>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-400 sm:text-lg">
              Passionate about cybersecurity, threat detection and
              protecting digital environments. Building practical
              skills through security investigations, network
              analysis and hands-on cybersecurity projects.
            </p>

            <div className="mt-7 flex items-center gap-2 font-mono text-sm sm:text-base">
              <span className="text-electric">$</span>
              <span className="text-slate-400">whoami:</span>

              <span className="text-neon" aria-hidden="true">
                {typed}
                <span className="animate-blink">▌</span>
              </span>

              <span className="sr-only">
                Cybersecurity Enthusiast, Aspiring SOC Analyst
              </span>
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <a href="#projects" className="btn btn-primary group">
                Explore My Projects
                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>

              <CvButton className="btn btn-outline" />

              <a href="#contact" className="btn btn-ghost">
                <Mail size={18} aria-hidden="true" />
                Let's Connect
              </a>
            </div>

            <p className="mt-8 font-mono text-xs text-muted">
              LEARNING. BUILDING. INVESTIGATING. IMPROVING.
            </p>
          </div>

          {/* Right: Profile photograph */}
          <div className="relative mx-auto w-full max-w-sm animate-fadeUp">

            <div className="absolute inset-8 rounded-full bg-electric/20 blur-[100px]" />

            <div className="relative rounded-[2rem] border border-electric/30 bg-gradient-to-br from-electric/20 via-transparent to-neon/10 p-2 shadow-2xl shadow-electric/10">

              <div className="relative overflow-hidden rounded-[1.6rem] border border-white/10">

                <img
                  src="/images/profile.jpg"
                  alt="Gospel Njokuocha"
                  className="aspect-[4/5] w-full object-cover object-[70%_40%]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#080e18] via-transparent to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="font-mono text-xs tracking-[0.2em] text-neon">
                    CYBΞRGΞΞ
                  </p>

                  <h3 className="mt-2 font-display text-xl font-bold uppercase text-white">
                    {SITE.name}
                  </h3>

                  <p className="mt-1 text-sm text-slate-300">
                    Cybersecurity Enthusiast
                  </p>
                </div>

              </div>
            </div>

            <div className="absolute -bottom-5 -right-5 rounded-xl border border-neon/30 bg-[#080e18] px-4 py-3 shadow-xl">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-neon" />
                <span className="font-mono text-xs text-neon">
                  LEARNING & BUILDING
                </span>
              </div>
            </div>

            <div className="absolute -right-8 -top-8 -z-10 h-28 w-28 rounded-full border border-electric/20" />

          </div>

        </div>
      </div>
    </section>
  )
}
