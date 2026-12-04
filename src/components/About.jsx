import {
  ShieldCheck,
  GraduationCap,
  BriefcaseBusiness,
  MapPin,
  Target,
  Terminal,
  Network,
  Search,
  ArrowUpRight,
  Fingerprint,
} from 'lucide-react'
import SectionHeading from './SectionHeading'

const FACTS = [
  {
    icon: GraduationCap,
    title: 'Education',
    value: 'HND Civil Engineering',
    detail: 'Federal Polytechnic Nekede · 2021–2023',
  },
  {
    icon: BriefcaseBusiness,
    title: 'Experience',
    value: 'Computer Operator',
    detail: 'Faith Business Centre',
  },
  {
    icon: ShieldCheck,
    title: 'Certification',
    value: 'Introduction to Cybersecurity',
    detail: 'Cisco Networking Academy · Completed',
  },
  {
    icon: MapPin,
    title: 'Location',
    value: 'Nigeria',
    detail: 'Open to career opportunities',
  },
]

const INTERESTS = [
  { icon: ShieldCheck, name: 'SOC Operations' },
  { icon: Search, name: 'Threat Detection' },
  { icon: Terminal, name: 'Linux Security' },
  { icon: Network, name: 'Network Analysis' },
  { icon: Fingerprint, name: 'Digital Security' },
  { icon: Target, name: 'Incident Response' },
]

const TOOLS = ['Splunk', 'Wireshark', 'Linux', 'Ubuntu', 'SIEM']

export default function About() {
  return (
    <section id="about" className="section relative overflow-hidden">
      {/* Background effects */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-electric/10 blur-[130px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-neon/5 blur-[130px]" />

      <div className="container-x relative">
        <SectionHeading
          eyebrow="about --me"
          title="Driven by curiosity. Focused on security."
          subtitle="Getting to know the person behind the cybersecurity journey."
        />

        <div className="grid gap-8 lg:grid-cols-5">

          {/* Main profile */}
          <div className="space-y-6 lg:col-span-3">
            <div className="card relative overflow-hidden p-6 sm:p-8">
              <div className="absolute right-0 top-0 p-6 opacity-10">
                <ShieldCheck size={100} />
              </div>

              <div className="relative">
                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-neon/20 bg-neon/5 px-4 py-2">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-neon" />
                  <span className="font-mono text-xs tracking-wider text-neon">
                    CYBERSECURITY ENTHUSIAST
                  </span>
                </div>

                <h3 className="mb-5 font-display text-2xl font-bold leading-tight text-white sm:text-3xl">
                  Hello, I'm a cybersecurity enthusiast passionate about
                  <span className="text-neon"> securing the digital world.</span>
                </h3>

                <div className="space-y-5 text-sm leading-8 text-slate-300 sm:text-base">
                  <p>
                    I am passionate about cybersecurity, technology and
                    understanding how digital systems can be protected
                    against evolving security threats. I enjoy exploring
                    security concepts, learning new tools and developing
                    practical skills through hands-on exercises.
                  </p>

                  <p>
                    My primary interest is Security Operations Centre (SOC)
                    operations, particularly security monitoring, threat
                    detection, log analysis and incident response. I am
                    fascinated by how security professionals investigate
                    suspicious activities and help protect organisations
                    from cyber threats.
                  </p>

                  <p>
                    Through practical learning, I have worked with Splunk
                    for SIEM investigations, Wireshark for network traffic
                    analysis, Linux through OverTheWire Bandit, and Ubuntu
                    for firewall and web server configuration.
                  </p>

                  <p>
                    I have completed Cisco Networking Academy's Introduction
                    to Cybersecurity and continue to strengthen my knowledge
                    through practical projects, continuous learning and
                    experimentation.
                  </p>

                  <p>
                    My ambition is to grow into a skilled cybersecurity
                    professional, contribute to a security-focused team
                    and make a meaningful impact in protecting digital
                    environments.
                  </p>
                </div>
              </div>
            </div>

            {/* Areas of interest */}
            <div className="card p-6 sm:p-8">
              <div className="mb-6">
                <p className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-neon">
                  What drives me
                </p>
                <h3 className="font-display text-xl font-bold text-white">
                  Areas of Interest
                </h3>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {INTERESTS.map(({ icon: Icon, name }) => (
                  <div
                    key={name}
                    className="group flex flex-col gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-electric/40 hover:bg-electric/5"
                  >
                    <Icon
                      size={22}
                      className="text-electric transition-colors group-hover:text-neon"
                    />
                    <span className="text-sm font-medium text-slate-200">
                      {name}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tools */}
            <div className="card p-6 sm:p-8">
              <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-neon">
                Currently exploring
              </p>

              <div className="flex flex-wrap gap-3">
                {TOOLS.map((tool) => (
                  <span key={tool} className="chip">
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Profile information */}
          <div className="space-y-4 lg:col-span-2">
            <div className="mb-5">
              <p className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-neon">
                Profile overview
              </p>
              <h3 className="font-display text-xl font-bold text-white">
                A little more about me
              </h3>
            </div>

            {FACTS.map(({ icon: Icon, title, value, detail }) => (
              <div
                key={title}
                className="card group flex gap-4 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-electric/40"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-electric/20 bg-electric/10 transition-colors group-hover:bg-electric/20">
                  <Icon
                    size={22}
                    className="text-electric"
                    aria-hidden="true"
                  />
                </div>

                <div className="min-w-0">
                  <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                    {title}
                  </p>
                  <h4 className="font-display font-semibold text-white">
                    {value}
                  </h4>
                  <p className="mt-1 text-xs leading-5 text-muted">
                    {detail}
                  </p>
                </div>
              </div>
            ))}

            {/* Career objective */}
            <div className="relative overflow-hidden rounded-xl border border-neon/20 bg-gradient-to-br from-neon/10 to-transparent p-6">
              <div className="absolute -right-5 -top-5 opacity-10">
                <Target size={100} className="text-neon" />
              </div>

              <div className="relative">
                <div className="mb-4 flex items-center gap-2 text-neon">
                  <Target size={20} />
                  <h3 className="font-display font-bold">
                    Career Objective
                  </h3>
                </div>

                <p className="text-sm leading-7 text-slate-300">
                  Seeking an entry-level cybersecurity or SOC Analyst
                  opportunity where I can apply my developing technical
                  skills, gain industry experience and contribute to
                  protecting digital environments.
                </p>

                <a
                  href="#contact"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-neon transition-colors hover:text-white"
                >
                  Let's connect
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
