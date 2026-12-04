import { Award, BookOpen, ShieldCheck, Terminal, Network, Search } from 'lucide-react'
import SectionHeading from './SectionHeading'

const CISCO_CERTIFICATE = '/certs/Cisco-Introduction-to-Cybersecurity.pdf'
const formalTraining = [
  {
    title: 'Introduction to Cybersecurity',
    provider: 'Cisco Networking Academy',
    status: 'Completed',
    description: 'Foundational cybersecurity concepts, threats, vulnerabilities and security practices.',
  },
  {
    title: 'Certified in Cybersecurity (CC)',
    provider: 'ISC2',
    status: 'Planned',
    description: 'Preparing to pursue the entry-level ISC2 cybersecurity certification.',
  },
]

const practicalTraining = [
  {
    icon: ShieldCheck,
    title: 'Splunk SIEM Investigation',
    description: 'Security event searches, failed login investigations, authentication timelines and SOC dashboard development.',
  },
  {
    icon: Network,
    title: 'Wireshark Network Traffic Analysis',
    description: 'Packet inspection, display filters, DNS queries and network traffic investigation.',
  },
  {
    icon: Terminal,
    title: 'OverTheWire Bandit Linux Challenges',
    description: 'Linux command-line practice, file permissions, SSH and basic system navigation.',
  },
  {
    icon: ShieldCheck,
    title: 'Ubuntu Firewall Configuration',
    description: 'Hands-on firewall configuration and network access control using UFW.',
  },
  {
    icon: Search,
    title: 'Ubuntu Apache Web Server',
    description: 'Web server installation, configuration and basic website hosting.',
  },
]

export default function Certifications() {
  return (
    <section id="certifications" className="section bg-navy/40">
      <div className="container-x">
        <SectionHeading
          eyebrow="training --certs"
          title="Certifications and professional development"
          subtitle="Formal cybersecurity training and practical exercises supporting my journey into cybersecurity."
        />

        <div className="mb-12">
          <h3 className="mb-5 flex items-center gap-3 font-display text-xl font-semibold text-white">
            <Award className="text-neon" size={22} />
            Formal training and certifications
          </h3>

          <div className="grid gap-6 md:grid-cols-2">
            {formalTraining.map((item) => (
              <article key={item.title} className="card card-hover p-6">
                <div className="mb-4 flex items-center justify-between gap-3">
                  <span className="rounded-lg bg-neon/10 p-3 text-neon">
                    <Award size={24} />
                  </span>
                  <span className="rounded-full border border-white/10 px-3 py-1 font-mono text-xs text-neon">
                    {item.status}
                  </span>
                </div>

                <h4 className="font-display text-lg font-semibold text-white">
                  {item.title}
                </h4>

                <p className="mt-1 text-sm text-electric">{item.provider}</p>

                <p className="mt-4 text-sm leading-6 text-slate-300">
                  {item.description}
                </p>
                {item.provider === 'Cisco Networking Academy' && (
                <a
                  href={CISCO_CERTIFICATE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline mt-5 inline-flex text-xs"
                >
                  View Cisco Certificate
                </a>
)}
              </article>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-5 flex items-center gap-3 font-display text-xl font-semibold text-white">
            <BookOpen className="text-neon" size={22} />
            Hands-on training and practical labs
          </h3>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {practicalTraining.map((item) => {
              const Icon = item.icon

              return (
                <article key={item.title} className="card card-hover p-6">
                  <span className="mb-4 inline-flex rounded-lg bg-neon/10 p-3 text-neon">
                    <Icon size={23} />
                  </span>

                  <h4 className="font-display text-base font-semibold text-white">
                    {item.title}
                  </h4>

                  <p className="mt-3 text-sm leading-6 text-slate-300">
                    {item.description}
                  </p>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
