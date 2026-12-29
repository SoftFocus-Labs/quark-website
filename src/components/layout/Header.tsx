import { GITHUB_URL } from '../../constants'
import { ExternalLink } from '../ui/ExternalLink'
import { GitHubIcon } from '../ui/GitHubIcon'
import './Header.css'

const navLinks = [
  { label: 'AI Features', href: '#agentic' },
  { label: 'Workflow', href: '#workflow' },
  { label: 'Customize', href: '#customize' },
]

export function Header() {
  return (
    <header className="nav">
      <div className="container nav__inner">
        <a className="nav__brand" href="#top" aria-label="Quark home">
          <img
            className="nav__logo"
            src="./quark-lockup.svg"
            alt="Quark"
            width={1339}
            height={301}
          />
        </a>
        <nav className="nav__links" aria-label="Primary">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
          <ExternalLink className="nav__cta" href={GITHUB_URL}>
            <GitHubIcon />
            <span>GitHub</span>
          </ExternalLink>
        </nav>
      </div>
    </header>
  )
}
