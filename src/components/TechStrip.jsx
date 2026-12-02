import { techStrip } from '../data/content'
import './TechStrip.css'

function TechStrip() {
  return (
    <div className="tech-strip">
      <ul className="wrap tech-strip-list" aria-label="Core technologies">
        {techStrip.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </div>
  )
}

export default TechStrip
