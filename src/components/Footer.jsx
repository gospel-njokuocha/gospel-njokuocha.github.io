import { Linkedin, Mail, ShieldCheck } from 'lucide-react'
import { SITE } from '../config'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink py-10">
      <div className="container-x flex flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="text-center sm:text-left">
          <p className="flex items-center justify-center gap-2 font-display font-semibold text-white sm:justify-start">
            <ShieldCheck size={18} className="text-neon" aria-hidden="true" /> {SITE.name}
          </p>
          <p className="mt-1 text-sm text-muted">
            © {new Date().getFullYear()} {SITE.name}. Aspiring Cybersecurity Analyst · {SITE.location}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <a
            href={SITE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="rounded-lg border border-white/15 p-3 text-slate-300 transition hover:border-neon hover:text-neon"
          >
            <Linkedin size={18} />
          </a>
          <a
            href={`mailto:${SITE.email}`}
            aria-label="Send an email"
            className="rounded-lg border border-white/15 p-3 text-slate-300 transition hover:border-neon hover:text-neon"
          >
            <Mail size={18} />
          </a>
        </div>
      </div>
    </footer>
  )
}
