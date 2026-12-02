import { footerNote, profile } from '../data/content'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <p className="footer-note">{footerNote}</p>
      </div>
    </footer>
  )
}

export default Footer
