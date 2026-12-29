import { AppWindow } from '../ui/AppWindow'
import { CheckList } from '../ui/CheckList'
import { FeatureCard } from '../ui/FeatureCard'
import { FeatureSection } from '../ui/FeatureSection'
import { SectionIntro } from '../ui/SectionIntro'
import './Agentic.css'

const capabilities = [
  'Built-in support for Claude Code, Codex, and OpenCode',
  'See code appear in real time as agents work',
  'Review changes in context, without leaving your editor',
]

const highlights = [
  {
    title: 'Your provider, your call',
    description:
      'Bring the tools you already trust. Quark works with Claude Code, Codex, and OpenCode, so you can pick the right model for the job.',
    image: './agents-model-menu.png',
    alt: 'Quark agent panel showing model and provider selection menu',
  },
  {
    title: 'Changes you can see',
    description:
      'Watch files light up as agents work. Every edit is visible, reviewable, and right where you expect it.',
    image: './agents-changed-files-glow.png',
    alt: 'Quark editor showing changed files highlighted while an agent works',
  },
]

export function Agentic() {
  return (
    <FeatureSection id="agentic">
      <SectionIntro
        label="Agentic coding"
        heading={
          <>
            An editor that works
            <span className="text-accent"> with you.</span>
          </>
        }
        layout="split"
      >
        Other forks kept the editor. Quark kept the momentum. Bring modern agentic coding into the
        place you already write code &mdash; with support for Claude Code, Codex, and OpenCode out
        of the box.
      </SectionIntro>

      <AppWindow
        src="./agents-working-on-task.png"
        alt="Quark editor with an AI agent actively working on a coding task"
      />

      <div className="agent-grid">
        <div>
          <p className="agent-grid__kicker">Developer experience with personality</p>
          <h3 className="agent-grid__title">Watch it think. Watch it build.</h3>
          <p className="agent-grid__text">
            Quark doesn&apos;t hide the magic behind a spinner. You can watch agents write code in
            real time, follow along as they reason through a problem, and step in the moment you
            have a better idea. It&apos;s pair programming with a bit of spark.
          </p>
          <CheckList items={capabilities} />
        </div>

        <div className="agent-grid__cards">
          {highlights.map((item) => (
            <FeatureCard key={item.title} {...item} />
          ))}
        </div>
      </div>
    </FeatureSection>
  )
}
