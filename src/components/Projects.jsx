import { PROJECTS } from '../data/projects'
import GitHubRepos from './GitHubRepos'
import ProjectCard from './ProjectCard'
import SectionHeading from './SectionHeading'

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="projects --featured"
          title="Hands-on cybersecurity projects"
          subtitle="Practical labs and exercises that build real SOC and security skills. Links marked “coming soon” will go live as documentation and repositories are published."
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
        <GitHubRepos />
      </div>
    </section>
  )
}
