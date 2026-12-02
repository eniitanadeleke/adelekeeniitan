import { hero, profile } from '../data/content'
import './Hero.css'

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero-inner">
        <div className="hero-text">
          <p className="hero-badge">
            <span className="hero-badge-dot" aria-hidden="true" />
            {hero.badge}
          </p>
          <h1 className="hero-title">
            {hero.headline} <mark>{hero.highlight}</mark>
          </h1>
          <p className="hero-intro">{hero.intro}</p>
          <div className="hero-actions">
            <a href={hero.primary.href} className="btn btn-solid">
              {hero.primary.label}
              <span aria-hidden="true">→</span>
            </a>
            <a href={hero.secondary.href} className="btn btn-line">
              {hero.secondary.label}
            </a>
          </div>
        </div>

        <figure className="hero-photo">
          <img src={profile.photo} alt={`Portrait of ${profile.name}`} width="501" height="410" />
          <code className="hero-code">{hero.codeTag}</code>
          <figcaption className="hero-current">
            <span className="hero-current-label">{hero.current.label}</span>
            <strong>{hero.current.role}</strong>
            <span>{hero.current.company}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}

export default Hero
