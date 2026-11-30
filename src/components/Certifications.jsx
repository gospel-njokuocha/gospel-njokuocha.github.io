import { Award, ExternalLink, ImageIcon } from 'lucide-react'
import SectionHeading from './SectionHeading'

// Fill these in when you have them.
const CERTIFICATE_IMAGE = '' // e.g. '/certs/cisco-intro-cybersecurity.png' (place file in public/certs/)
const VERIFY_URL = '' // e.g. your Credly / Cisco verification link

export default function Certifications() {
  return (
    <section id="certifications" className="section bg-navy/40">
      <div className="container-x">
        <SectionHeading eyebrow="training --certs" title="Certifications and training" />

        <div className="grid gap-6 lg:grid-cols-2">
          <article className="card card-hover overflow-hidden">
            <div className="flex aspect-[16/9] items-center justify-center border-b border-white/10 bg-ink/70">
              {CERTIFICATE_IMAGE ? (
                <img
                  src={CERTIFICATE_IMAGE}
                  alt="Cisco Introduction to Cybersecurity certificate"
                  className="h-full w-full object-contain"
                  loading="lazy"
                />
              ) : (
                <div className="text-center text-muted">
                  <ImageIcon className="mx-auto mb-2" size={32} aria-hidden="true" />
                  <p className="font-mono text-xs">Certificate image placeholder</p>
                </div>
              )}
            </div>
            <div className="p-6">
              <div className="flex items-center gap-3">
                <span className="rounded-lg bg-neon/10 p-2 text-neon">
                  <Award size={22} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    Cisco Introduction to Cybersecurity
                  </h3>
                  <p className="text-sm text-muted">Cisco Networking Academy</p>
                </div>
              </div>
              <div className="mt-5">
                {VERIFY_URL ? (
                  <a href={VERIFY_URL} target="_blank" rel="noopener noreferrer" className="btn btn-outline text-xs">
                    <ExternalLink size={15} aria-hidden="true" /> Verify certificate
                  </a>
                ) : (
                  <span
                    className="btn cursor-not-allowed border border-dashed border-white/15 text-xs text-slate-500"
                    aria-disabled="true"
                  >
                    Verification link coming soon
                  </span>
                )}
              </div>
            </div>
          </article>

          <div className="card p-6">
            <h3 className="mb-4 font-display text-lg font-semibold text-white">Additional training and learning</h3>
            <ul className="space-y-3 text-slate-300">
              {[
                'Cybersecurity fundamentals',
                'SOC Analyst learning roadmap',
                'Linux and Ubuntu administration',
                'Network traffic analysis',
                'Security monitoring and incident investigation',
              ].map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-electric" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
