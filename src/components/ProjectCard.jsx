import { ExternalLink, FileText, Github } from 'lucide-react'
import { getIcon } from '../icons'

function LinkButton({ href, icon: Icon, label, variant }) {
  if (!href) {
    return (
      <span
        className="btn cursor-not-allowed border border-dashed border-white/15 text-xs text-slate-500"
        aria-disabled="true"
        title="Link coming soon"
      >
        <Icon size={15} aria-hidden="true" />
        {label}
        <span className="sr-only"> (coming soon)</span>
      </span>
    )
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn text-xs ${variant}`}
    >
      <Icon size={15} aria-hidden="true" />
      {label}
    </a>
  )
}

const splunkScreenshots = [
  {
    name: 'Splunk Search Interface',
    file: 'Splunk search interface.png',
  },
  {
    name: 'Failed Login Investigation',
    file: 'Failed Login Investigation.png',
  },
  {
    name: 'Targeted User Account',
    file: 'Targeted User Account.png',
  },
  {
    name: 'SOC Monitoring Dashboard',
    file: 'SOC Monitoring dashboard.png',
  },
  {
    name: 'Authentication Timeline',
    file: 'Authentication Timeline.png',
  },
  {
    name: 'Event Distribution',
    file: 'Event Distribution.png',
  },
]

function ProjectScreenshots() {
  return (
    <div className="mt-6">
      <h4 className="mb-3 font-mono text-xs uppercase tracking-wider text-muted">
        Practical evidence & screenshots
      </h4>

      <div className="grid grid-cols-2 gap-3">
        {splunkScreenshots.map((screenshot) => (
          <a
            key={screenshot.file}
            href={`/images/projects/splunk/${screenshot.file}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group overflow-hidden rounded-lg border border-white/10 bg-ink/70"
          >
            <img
              src={`/images/projects/splunk/${screenshot.file}`}
              alt={screenshot.name}
              loading="lazy"
              className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />

            <span className="block p-2 text-xs text-slate-300">
              {screenshot.name}
            </span>
          </a>
        ))}
      </div>
    </div>
  )
}

export default function ProjectCard({ project }) {
  const Icon = getIcon(project.icon)
  const accentText = project.accent === 'electric' ? 'text-electric' : 'text-neon'
  const accentBg = project.accent === 'electric' ? 'bg-electric/10' : 'bg-neon/10'

  const status = project.status || 'In Progress'
  const completed = status === 'Completed'

  return (
    <article className="card card-hover flex flex-col overflow-hidden">
      <div className="relative border-b border-white/10 bg-ink/70 p-4">
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-neon/70" />
          </div>

          <span
            className={`rounded-full px-3 py-1 text-xs font-medium ${
              completed
                ? 'bg-neon/10 text-neon'
                : 'bg-electric/10 text-electric'
            }`}
          >
            {status}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <span className={`rounded-lg p-3 ${accentBg} ${accentText}`}>
            <Icon size={26} aria-hidden="true" />
          </span>

          <p
            className="overflow-hidden text-ellipsis whitespace-nowrap font-mono text-xs text-slate-400"
            aria-hidden="true"
          >
            <span className={accentText}>$ </span>
            {project.command}
          </p>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl font-semibold text-white">
          {project.title}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-slate-300">
          {project.description}
        </p>

        <div className="mt-5">
          <h4 className="mb-2 font-mono text-xs uppercase tracking-wider text-muted">
            Tools used
          </h4>

          <ul className="flex flex-wrap gap-2">
            {project.tools.map((tool) => (
              <li key={tool} className="chip">
                {tool}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-4">
          <h4 className="mb-2 font-mono text-xs uppercase tracking-wider text-muted">
            Skills demonstrated
          </h4>

          <ul className="space-y-1 text-sm text-slate-300">
            {project.skills.map((skill) => (
              <li key={skill} className="flex items-center gap-2">
                <span
                  className={`h-1 w-1 rounded-full ${
                    project.accent === 'electric' ? 'bg-electric' : 'bg-neon'
                  }`}
                  aria-hidden="true"
                />
                {skill}
              </li>
            ))}
          </ul>
        </div>

        {project.id === 'splunk-siem' && <ProjectScreenshots />}

        <div className="mt-auto flex flex-wrap gap-2 pt-6">
          <LinkButton
            href={project.links.project}
            icon={ExternalLink}
            label="View Project"
            variant="btn-primary"
          />

          <LinkButton
            href={project.links.docs}
            icon={FileText}
            label="Documentation"
            variant="btn-outline"
          />

          <LinkButton
            href={project.links.github}
            icon={Github}
            label="GitHub"
            variant="btn-outline"
          />
        </div>
      </div>
    </article>
  )
}