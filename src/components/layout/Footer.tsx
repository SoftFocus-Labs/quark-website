import { GITHUB_URL } from '../../constants'
import { BrandMark } from '../ui/BrandMark'
import { ExternalLink } from '../ui/ExternalLink'
import './Footer.css'

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <BrandMark size="small" />
          <div>
            <p className="footer__name">Quark</p>
            <p className="footer__tagline">A modern fork of Atom.</p>
          </div>
        </div>
        <div className="footer__meta">
          <p>Built with care for the developers who loved Atom.</p>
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
