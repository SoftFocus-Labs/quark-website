import { GITHUB_URL } from '../../constants'
import { AppWindow } from '../ui/AppWindow'
import { Button } from '../ui/Button'
import { ButtonGroup } from '../ui/ButtonGroup'
import { GitHubIcon } from '../ui/GitHubIcon'
import './Hero.css'

export function Hero() {
  return (
    <section className="hero">
      <div className="container hero__inner">
        <h1 className="hero__title">
          The hackable editor,
          <span className="hero__title-accent"> evolved.</span>
        </h1>
        <p className="hero__lead">
          Quark keeps the speed, craft, and hackability that made Atom a favorite &mdash; and
          brings it forward with built-in agentic tools, a real terminal, and a workflow that
          feels alive.
        </p>
        <ButtonGroup>
          <Button href="#agentic">See what&apos;s new</Button>
          <Button href={GITHUB_URL} variant="secondary" external>
            <GitHubIcon />
            <span>GitHub</span>
          </Button>
        </ButtonGroup>
        <p className="hero__note">Built for developers who never stopped loving Atom.</p>
      </div>

      <div className="container hero__media">
        <AppWindow
          src="./editor-overview.png"
          alt="Quark editor showing project files, code editor, and agent panel"
          variant="hero"
        />
      </div>
    </section>
  )
}
