import { skills, skillsIntro } from '../data/content'
import './Skills.css'

function Skills() {
  return (
    <section className="section skills" id="skills">
      <div className="wrap">
        <p className="eyebrow">{skillsIntro.eyebrow}</p>
        <h2 className="section-title">
          {skillsIntro.title} <span className="skills-highlight">{skillsIntro.highlight}</span>
        </h2>

        <div className="skills-grid">
          {skills.map((s) => (
            <div className="skill-card" key={s.group}>
              <h3 className="skill-group">// {s.group}</h3>
              <ul>
                {s.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
