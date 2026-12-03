import { Download, FileText } from 'lucide-react'
import { CV_URL } from '../config'
import { useCvAvailable } from '../hooks/useCvAvailable'
import SectionHeading from './SectionHeading'

export default function Resume() {
  const available = useCvAvailable()

  return (
    <section id="resume" className="section bg-navy/40">
      <div className="container-x">
        <SectionHeading eyebrow="resume --download" title="Curriculum vitae" />

        <div className="card flex flex-col items-start gap-6 p-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-4">
            <span className="rounded-xl bg-electric/10 p-3 text-electric">
              <FileText size={28} aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-display text-xl font-semibold text-white">Gospel Njokuocha: CV</h3>
              <p className="mt-1 text-sm text-muted">
                {available
                  ? 'PDF · Education, experience, certification and technical skills.'
                  : 'My CV is being finalised and will be available here shortly. In the meantime, feel free to reach out by email or LinkedIn.'}
              </p>
            </div>
          </div>

          {available ? (
            <a 
            href="/cv/Gospel_Njokuocha_Cybersecurity_CV.pdf"
            download="Gospel_Njokuocha_Cybersecurity_CV.pdf"
            className="btn btn-primary shrink-0"
            >
              <Download size={18} aria-hidden="true" /> Download CV (PDF)
            </a>
          ) : (
            <span
              className="btn shrink-0 cursor-not-allowed border border-dashed border-white/20 text-slate-400"
              aria-disabled="true"
            >
              <Download size={18} aria-hidden="true" /> CV coming soon
            </span>
          )}
        </div>
      </div>
    </section>
  )
}
