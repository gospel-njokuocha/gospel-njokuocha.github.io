import {
  ArrowRight,
  Mail,
  ShieldCheck,
  Terminal,
  Activity,
  LockKeyhole,
  Network,
} from 'lucide-react'

import { SITE, TYPING_WORDS } from '../config'
import { useTyping } from '../hooks/useTyping'
import CvButton from './CvButton'

const FOCUS_AREAS = [
  { icon: Activity, label: 'SOC Operations' },
  { icon: ShieldCheck, label: 'Threat Detection' },
  { icon: Network, label: 'Network Security' },
  { icon: LockKeyhole, label: 'Security Monitoring' },
]

export default function Hero() {
  const typed = useTyping(TYPING_WORDS)

  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden pt-20"
    >
      {/* Background effects */}
      <div
        className="grid-bg pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      <div
        className="scanline pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-electric/10 blur-[130px]"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-neon/10 blur-[130px]"
        aria-hidden="true"
      />

      <div className="container-x relative py-20">
        <div className="grid items-center gap-16 lg:grid-cols-2">

          {/* Left: Introduction */}
          <div className="animate-fadeUp">

            {/* Availability */}
            <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-neon/20 bg-neon/5 px-4 py-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-neon opacity-50" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-neon" />
              </span>

              <span className="font-mono text-xs tracking-wide text-neon">
                OPEN TO CYBERSECURITY OPPORTUNITIES
              </span>
            </div>

            {/* Main heading */}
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

            {/* Introduction */}
            <p className="mt-6 max-w-xl text-base leading-8 text-slate-400 sm:text-lg">
              Passionate about cybersecurity, threat detection and
              protecting digital environments. Building practical
              skills through security investigations, network
              analysis and hands-on cybersecurity projects.
            </p>

            {/* Typing animation */}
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

            {/* Buttons */}
            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="btn btn-primary group"
              >
                Explore My Projects
                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>

              <CvButton className="btn btn-outline" />

              <a
                href="#contact"
                className="btn btn-ghost"
              >
                <Mail size={18} aria-hidden="true" />
                Let's Connect
              </a>
            </div>

            <p className="mt-8 font-mono text-xs text-muted">
              LEARNING. BUILDING. INVESTIGATING. IMPROVING.
            </p>
          </div>

          {/* Right: Cybersecurity terminal */}
          <div className="relative mx-auto w-full max-w-lg">

            {/* Glow */}
            <div
              className="absolute inset-10 rounded-full bg-electric/20 blur-[100px]"
              aria-hidden="true"
            />

            <div className="card relative overflow-hidden border-white/10 bg-[#080e18]/90 shadow-2xl shadow-electric/5">

              {/* Terminal header */}
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-red-400" />
                  <span className="h-3 w-3 rounded-full bg-yellow-400" />
                  <span className="h-3 w-3 rounded-full bg-green-400" />
                </div>

                <div className="flex items-center gap-2 font-mono text-xs text-muted">
                  <Terminal size={14} />
                  cybergee@security:~
                </div>

                <ShieldCheck size={18} className="text-neon" />
              </div>

              {/* Terminal content */}
              <div className="space-y-7 p-6 sm:p-8">

                <div>
                  <p className="font-mono text-xs text-electric">
                    // USER PROFILE
                  </p>

                  <h3 className="mt-3 font-display text-2xl font-bold text-white">
                    Security Learner
                  </h3>

                  <p className="mt-2 text-sm text-slate-400">
                    Developing practical cybersecurity and
                    security operations skills.
                  </p>
                </div>

                {/* Terminal commands */}
                <div className="space-y-4 rounded-lg border border-white/10 bg-black/30 p-4 font-mono text-xs sm:text-sm">

                  <div>
                    <p className="text-muted">
                      <span className="text-neon">$</span> profile.status
                    </p>
                    <p className="mt-2 text-green-400">
                      {'>'} Cybersecurity Enthusiast
                    </p>
                  </div>

                  <div>
                    <p className="text-muted">
                      <span className="text-neon">$</span> profile.focus
                    </p>
                    <p className="mt-2 text-slate-200">
                      {'>'} SOC Analysis & Security Monitoring
                    </p>
                  </div>

                  <div>
                    <p className="text-muted">
                      <span className="text-neon">$</span> profile.mission
                    </p>
                    <p className="mt-2 text-electric">
                      {'>'} Learn. Analyse. Protect.
                    </p>
                  </div>
                </div>

                {/* Focus areas */}
                <div>
                  <p className="mb-4 font-mono text-xs uppercase tracking-widest text-muted">
                    Areas of Focus
                  </p>

                  <div className="grid grid-cols-2 gap-3">
                    {FOCUS_AREAS.map(({ icon: Icon, label }) => (
                      <div
                        key={label}
                        className="group flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.02] p-3 transition-all duration-300 hover:border-electric/40 hover:bg-electric/5"
                      >
                        <Icon
                          size={18}
                          className="shrink-0 text-electric transition-colors group-hover:text-neon"
                        />

                        <span className="text-xs text-slate-300">
                          {label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between border-t border-white/10 pt-5">
                  <span className="font-mono text-[10px] text-muted">
                    CYBΞRGΞΞ // TIMELESS INNOVATION
                  </span>

                  <span className="flex items-center gap-2 font-mono text-[10px] text-neon">
                    <span className="h-1.5 w-1.5 rounded-full bg-neon" />
                    ACTIVE
                  </span>
                </div>
              </div>
            </div>

            {/* Decorative element */}
            <div className="absolute -bottom-5 -right-4 -z-10 h-32 w-32 rounded-full border border-electric/20" />
          </div>
        </div>
      </div>
    </section>
  )
}
