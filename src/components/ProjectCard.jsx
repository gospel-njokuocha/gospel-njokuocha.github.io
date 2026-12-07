import { useState } from 'react'
import { ExternalLink, FileText, Github, X } from 'lucide-react'
import { getIcon } from '../icons'

const PROJECT_SCREENSHOTS = {
  'splunk-siem': [
    'authentication-timeline.png',
    'event-distribution.png',
    'failed-logins.png',
    'powershell-investigation.png',
    'soc-monitoring-dashboard.png',
    'targeted-accounts.png',
  ],

  wireshark: [
    'wireshark-interface.png',
    'dns-query-analysis.png',
    'network-traffic.png',
    'packet-analysis.png',
    'source-ip-analysis.png',
  ],

  bandit: [
    'ssh-connection.png',
    'linux-command.png',
    'file-discovery.png',
    'file-permissions.png',
    'bandit-level-completion.png',
  ],

  ufw: [
    'ufw-installation.png',
    'firewall-status.png',
    'firewall-enabled.png',
    'firewall-rules.png',
    'firewall-configuration.png',
  ],

  apache: [
    'apache-installation.png',
    'apache-service-status.png',
    'website-html-code.png',
  ],
}

function ProjectGallery({ project, onClose }) {
  const screenshots = PROJECT_SCREENSHOTS[project.id] || []

  return (
    <div
      className="fixed inset-0 z-[100] overflow-y-auto bg-[#050914]/95 p-4 backdrop-blur-md sm:p-8"
      onClick={onClose}
    >
      <div className="mx-auto max-w-6xl" onClick={(e) => e.stopPropagation()}>
        <div className="mb-6 flex justify-end">
          <button
            onClick={onClose}
            className="rounded-full border border-white/20 bg-white/5 p-3 text-white transition hover:border-neon hover:text-neon"
            aria-label="Close project gallery"
          >
            <X size={22} />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {screenshots.map((file) => {
            const folder = project.id === 'splunk-siem' ? 'splunk' : project.id

            const imagePath = `/images/projects/${folder}/${file}`

            return (
              <a
                key={file}
                href={imagePath}
                target="_blank"
                rel="noopener noreferrer"
                className="block overflow-hidden rounded-xl border border-white/10 bg-white/5 transition hover:border-neon/50"
              >
                <img
                  src={imagePath}
                  alt="Project screenshot"
                  loading="lazy"
                  className="w-full object-contain"
                />
              </a>
            )
          })}
        </div>
      </div>
    </div>
  )
}

function LinkButton({ href, icon: Icon, label, variant }) {
  if (!href) {
    return (
      <span className="btn cursor-not-allowed border border-dashed border-white/15 text-xs text-slate-500">
        <Icon size={15} />
        {label}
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
      <Icon size={15} />
      {label}
    </a>
  )
}

export default function ProjectCard({ project }) {
  const [galleryOpen, setGalleryOpen] = useState(false)

  const Icon = getIcon(project.icon)

  const accentText =
    project.accent === 'electric' ? 'text-electric' : 'text-neon'

  const accentBg =
    project.accent === 'electric' ? 'bg-electric/10' : 'bg-neon/10'

  const status = project.status || 'In Progress'
  const completed = status === 'Completed'

  const hasScreenshots =
    (PROJECT_SCREENSHOTS[project.id] || []).length > 0

  return (
    <>
      <article className="card card-hover flex flex-col overflow-hidden">
        <div className="relative border-b border-white/10 bg-ink/70 p-4">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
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
              <Icon size={26} />
            </span>

            <p className="overflow-hidden text-ellipsis whitespace-nowrap font-mono text-xs text-slate-400">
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
                      project.accent === 'electric'
                        ? 'bg-electric'
                        : 'bg-neon'
                    }`}
                  />
                  {skill}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-auto flex flex-wrap gap-2 pt-6">
            <button
              onClick={() => setGalleryOpen(true)}
              disabled={!hasScreenshots}
              className={`btn btn-primary text-xs ${
                !hasScreenshots ? 'cursor-not-allowed opacity-50' : ''
              }`}
            >
              <ExternalLink size={15} />
              View Project
            </button>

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

      {galleryOpen && (
        <ProjectGallery
          project={project}
          onClose={() => setGalleryOpen(false)}
        />
      )}
    </>
  )
}
