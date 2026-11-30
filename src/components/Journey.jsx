import { CURRENTLY_LEARNING, JOURNEY } from '../data/journey'
import { getIcon } from '../icons'
import SectionHeading from './SectionHeading'

export default function Journey() {
  return (
    <section id="journey" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="journey --timeline"
          title="Learning journey"
          subtitle="How my cybersecurity skills have developed, step by step."
        />

        <ol className="relative ml-3 border-l border-white/15">
          {JOURNEY.map((step) => {
            const Icon = getIcon(step.icon)
            const current = step.status === 'current'
            return (
              <li key={step.title} className="mb-8 ml-8 last:mb-0">
                <span
                  className={`absolute -left-[17px] flex h-8 w-8 items-center justify-center rounded-full border ${
                    current
                      ? 'border-neon bg-neon text-ink'
                      : 'border-white/20 bg-navy text-electric'
                  }`}
                  aria-hidden="true"
                >
                  <Icon size={16} />
                </span>
                <div className="card p-5">
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="font-display font-semibold text-white">{step.title}</h3>
                    {current && (
                      <span className="rounded-full bg-neon/15 px-2.5 py-0.5 font-mono text-xs text-neon">
                        In progress
                      </span>
                    )}
                    {step.period && <span className="font-mono text-xs text-muted">{step.period}</span>}
                  </div>
                  <p className="mt-2 text-sm text-slate-300">{step.detail}</p>
                </div>
              </li>
            )
          })}
        </ol>

        <div id="learning" className="mt-20">
          <h3 className="mb-6 font-display text-2xl font-bold text-white">Currently Learning</h3>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CURRENTLY_LEARNING.map((item) => {
              const Icon = getIcon(item.icon)
              return (
                <li key={item.topic} className="card card-hover p-5">
                  <Icon className="mb-3 text-neon" size={22} aria-hidden="true" />
                  <p className="font-display font-semibold text-white">{item.topic}</p>
                  <p className="mt-1 text-sm text-muted">{item.note}</p>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
