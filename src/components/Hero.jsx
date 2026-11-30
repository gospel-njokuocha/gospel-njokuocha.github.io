import { ArrowRight, Mail } from 'lucide-react'
import { SITE, TYPING_WORDS } from '../config'
import { useTyping } from '../hooks/useTyping'
import CvButton from './CvButton'

export default function Hero() {
  const typed = useTyping(TYPING_WORDS)

  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden pt-16">
      <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="scanline pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -right-40 top-1/4 h-96 w-96 rounded-full bg-electric/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-x relative py-16">
        <div className="max-w-3xl animate-fadeUp">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-neon/30 bg-neon/5 px-3 py-1 font-mono text-xs text-neon">
            <span className="h-2 w-2 rounded-full bg-neon" aria-hidden="true" />
            Open to entry-level SOC &amp; cybersecurity roles
          </p>

          <h1 className="font-display text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            Securing the Digital World, <span className="text-neon">One Investigation at a Time.</span>
          </h1>

          <p className="mt-6 text-lg text-slate-300">
            I&apos;m {SITE.name}, an aspiring Cybersecurity Analyst passionate about SOC operations, threat
            detection, security monitoring, and incident response.
          </p>

          <p className="mt-6 font-mono text-lg text-electric" aria-live="off">
            <span aria-hidden="true">$ whoami → </span>
            <span className="sr-only">Aspiring SOC Analyst, Cybersecurity Enthusiast, Security Operations Learner</span>
            <span aria-hidden="true">
              {typed}
              <span className="animate-blink text-neon">▌</span>
            </span>
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <a href="#projects" className="btn btn-primary">
              View My Projects <ArrowRight size={18} aria-hidden="true" />
            </a>
            <CvButton className="btn btn-outline" />
            <a href="#contact" className="btn btn-ghost">
              <Mail size={18} aria-hidden="true" /> Contact Me
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
