import { LEVELS, SKILL_GROUPS } from '../data/skills'
import { getIcon } from '../icons'
import SectionHeading from './SectionHeading'

function SkillRow({ name, level }) {
  const pct = LEVELS[level] ?? 30
  return (
    <li>
      <div className="mb-1 flex items-center justify-between text-sm">
        <span className="text-slate-200">{name}</span>
        <span className={`font-mono text-xs ${level === 'Developing' ? 'text-neon' : 'text-electric'}`}>
          {level}
        </span>
      </div>
      <div
        className="h-1.5 overflow-hidden rounded-full bg-white/10"
        role="progressbar"
        aria-label={`${name} proficiency: ${level}`}
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className={`h-full rounded-full ${level === 'Developing' ? 'bg-neon' : 'bg-electric'}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </li>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="section bg-navy/40">
      <div className="container-x">
        <SectionHeading
          eyebrow="skills --list"
          title="Technical skills"
          subtitle="Proficiency is shown honestly: Beginner means I understand the fundamentals; Developing means I have used it in hands-on practice and am still growing."
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group) => {
            const Icon = getIcon(group.icon)
            return (
              <div key={group.title} className="card card-hover p-6">
                <div className="mb-5 flex items-center gap-3">
                  <span className="rounded-lg bg-neon/10 p-2 text-neon">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-lg font-semibold text-white">{group.title}</h3>
                </div>
                <ul className="space-y-4">
                  {group.skills.map((s) => (
                    <SkillRow key={s.name} {...s} />
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
