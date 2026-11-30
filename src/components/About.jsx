import { Briefcase, GraduationCap, MapPin, Target } from 'lucide-react'
import SectionHeading from './SectionHeading'

const FACTS = [
  {
    icon: GraduationCap,
    title: 'Education',
    lines: [
      'HND in Civil Engineering',
      'Federal Polytechnic Nekede, Owerri, Imo State',
      '2021–2023 · Lower Credit',
    ],
  },
  {
    icon: Briefcase,
    title: 'Experience',
    lines: ['Computer Operator', 'Faith Business Centre (a subsidiary of Botindays (Nig) Limited)'],
  },
  {
    icon: Target,
    title: 'Focus',
    lines: ['SOC analysis, threat detection, incident response, network security and security monitoring'],
  },
  { icon: MapPin, title: 'Location', lines: ['Nigeria'] },
]

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container-x">
        <SectionHeading eyebrow="about --me" title="From civil engineering to cybersecurity" />

        <div className="grid gap-10 lg:grid-cols-5">
          <div className="space-y-5 text-slate-300 lg:col-span-3">
            <p>
              I hold a Higher National Diploma in Civil Engineering, and my work as a Computer Operator
              introduced me to everyday IT support. That experience sparked a deeper curiosity about how
              systems are protected, monitored and defended, and I decided to build a career in
              cybersecurity.
            </p>
            <p>
              Since then I have learned by doing: completing the Cisco Introduction to Cybersecurity course,
              working through Linux challenges on OverTheWire Bandit, analysing traffic in Wireshark,
              configuring an Ubuntu firewall, and investigating security logs in Splunk.
            </p>
            <p>
              I am especially interested in Security Operations Centre work: watching for suspicious activity,
              investigating alerts, and communicating what was found. I am early in my career, committed to
              continuous learning, and ready to contribute and grow in an entry-level SOC Analyst or
              cybersecurity role.
            </p>
            <ul className="flex flex-wrap gap-2 pt-2">
              {['Aspiring Cybersecurity Analyst', 'SOC Analyst Enthusiast', 'Cybersecurity Practitioner', 'IT Support Enthusiast'].map(
                (t) => (
                  <li key={t} className="chip">
                    {t}
                  </li>
                ),
              )}
            </ul>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2 lg:grid-cols-1">
            {FACTS.map(({ icon: Icon, title, lines }) => (
              <div key={title} className="card flex gap-4 p-5">
                <Icon className="mt-0.5 shrink-0 text-electric" size={22} aria-hidden="true" />
                <div>
                  <h3 className="font-display font-semibold text-white">{title}</h3>
                  {lines.map((l) => (
                    <p key={l} className="text-sm text-muted">
                      {l}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
