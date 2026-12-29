import { GITHUB_URL } from '../../constants'
import { ExternalLink } from '../ui/ExternalLink'
import './Footer.css'

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <img
            className="footer__logo"
            src="./quark-lockup.svg"
            alt="Quark"
            width={1339}
            height={301}
          />
          <p className="footer__tagline">A modern fork of Atom.</p>
        </div>
        <div className="footer__meta">
          <p>Built for the developers who loved Atom.</p>
          <p className="footer__links">
            <ExternalLink href={GITHUB_URL}>GitHub</ExternalLink>
            <span aria-hidden="true" className="footer__sep">/</span>
            <span className="footer__note">Not affiliated with GitHub or Atom.</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
