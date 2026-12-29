import { GITHUB_URL } from '../../constants'
import { Button } from '../ui/Button'
import { ButtonGroup } from '../ui/ButtonGroup'
import { GitHubIcon } from '../ui/GitHubIcon'
import { SectionLabel } from '../ui/SectionLabel'
import './Closing.css'

export function Closing() {
  return (
    <section className="closing">
      <div className="container closing__inner">
        <SectionLabel>Keep hacking</SectionLabel>
        <h2 className="closing__title">Some editors deserve a second act.</h2>
        <p className="closing__lead">
          Atom shaped how a generation of developers felt about their tools. Quark is here to keep
          that spirit alive &mdash; with the modern features you actually need.
        </p>
        <ButtonGroup align="center">
          <Button href={GITHUB_URL} external>
            <GitHubIcon />
            <span>GitHub</span>
          </Button>
          <Button href="#top" variant="secondary">
            Back to top
          </Button>
        </ButtonGroup>
      </div>
    </section>
  )
}
