import { contact, profile } from '../data/content'
import './Contact.css'

function Contact() {
  return (
    <section className="section contact" id="contact">
      <div className="wrap">
        <div className="contact-card">
          <div className="contact-text">
            <p className="eyebrow">{contact.eyebrow}</p>
            <h2 className="contact-title">
              {contact.title[0]}
              <br />
              {contact.title[1]}
            </h2>
            <p className="contact-note">{contact.note}</p>
          </div>

          <div className="contact-actions">
            <a className="btn btn-solid contact-email" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <div className="contact-socials">
              <a className="btn btn-line" href={profile.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
              <a className="btn btn-line" href={profile.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
