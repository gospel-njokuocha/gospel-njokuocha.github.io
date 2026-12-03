import { Download, FileText } from 'lucide-react'
import SectionHeading from './SectionHeading'

export default function Resume() {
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
              <h3 className="font-display text-xl font-semibold text-white">
                Gospel Njokuocha: CV
              </h3>

              <p className="mt-1 text-sm text-muted">
                PDF · Education, experience, certifications and technical skills.
              </p>
            </div>
          </div>


          <a
            href="/cv/Gospel_Njokuocha_Cybersecurity_CV.pdf"
            download="Gospel_Njokuocha_Cybersecurity_CV.pdf"
            className="btn btn-primary shrink-0"
          >
            <Download size={18} aria-hidden="true" />
            Download CV (PDF)
          </a>
        </div>
      </div>
    </section>
  )
}