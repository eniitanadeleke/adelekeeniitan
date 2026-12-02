import { experience, experienceIntro } from '../data/content'
import './Experience.css'

function Experience() {
  return (
    <section className="section experience" id="experience">
      <div className="wrap experience-grid">
        <div className="experience-intro">
          <p className="eyebrow">{experienceIntro.eyebrow}</p>
          <h2 className="section-title experience-title">{experienceIntro.title}</h2>
          <p className="section-lede">{experienceIntro.note}</p>
        </div>

        <ol className="timeline">
          {experience.map((job) => (
            <li className="timeline-item" key={job.company}>
              <p className="timeline-period">{job.period}</p>
              <div>
                <h3 className="timeline-company">{job.company}</h3>
                <p className="timeline-role">{job.role}</p>
                <p className="timeline-summary">{job.summary}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default Experience
