import { projects, work } from '../data/content'
import './Work.css'

function ProjectCard({ project }) {
  return (
    <article className="project" aria-labelledby={`${project.id}-title`}>
      <div className={`project-media ${project.phone ? 'is-phone' : ''}`}>
        <img
          src={project.image}
          alt={`Screenshot of the ${project.name} website`}
          loading="lazy"
        />
      </div>

      <div className="project-body">
        <div className="project-meta">
          <span className="project-category">{project.category}</span>
          <span className="project-status">{project.status}</span>
        </div>
        <h3 className="project-name" id={`${project.id}-title`}>{project.name}</h3>
        <p className="project-summary">{project.summary}</p>

        <div className="project-foot">
          <p className="project-stack">
            <span className="visually-hidden">Built with </span>
            {project.stack.join(' · ')}
          </p>
          <a className="project-link" href={project.href} target="_blank" rel="noreferrer">
            View project<span className="visually-hidden">: {project.name} (opens in a new tab)</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </article>
  )
}

function Work() {
  return (
    <section className="section work" id="work">
      <div className="wrap">
        <p className="eyebrow">{work.eyebrow}</p>
        <h2 className="section-title">{work.title}</h2>
        <p className="section-lede">{work.lede}</p>

        <div className="work-grid">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Work
