import { AppWindow } from '../ui/AppWindow'
import { FeatureCard } from '../ui/FeatureCard'
import { FeatureSection } from '../ui/FeatureSection'
import { FeatureTag } from '../ui/FeatureTag'
import { SectionIntro } from '../ui/SectionIntro'
import './Workflow.css'

const features = [
  {
    title: 'Command palette',
    description: 'Every action, one keystroke away. Just type and go.',
    image: './command-palette.png',
    alt: 'Quark command palette showing available commands and shortcuts',
  },
  {
    title: 'Fuzzy file finder',
    description: 'Jump to any file in your project without taking your hands off the keyboard.',
    image: './fuzzy-file-finder.png',
    alt: 'Quark fuzzy file finder filtering project files',
  },
  {
    title: 'Find in project',
    description: 'Search across your whole codebase with fast, readable results.',
    image: './find-in-project.png',
    alt: 'Quark find in project panel showing search results across files',
  },
  {
    title: 'Split panes & multiple cursors',
    description: 'Work the way your brain works — side by side, with edits in all the right places.',
    image: './split-panes-multiple-cursors.png',
    alt: 'Quark editor with split panes and multiple cursors active',
  },
]

export function Workflow() {
  return (
    <FeatureSection id="workflow" tone="dark">
      <SectionIntro label="Workflow" heading="Everything you need. Right where you need it.">
        A great editor gets out of the way. Quark brings the tools that matter into one focused
        space &mdash; so you can stay in the flow instead of hunting for it.
      </SectionIntro>

      <div className="workflow-terminal">
        <div>
          <FeatureTag>Built-in terminal</FeatureTag>
          <h3 className="workflow-terminal__title">Your shell, at home in your editor.</h3>
          <p className="workflow-terminal__text">
            Run commands, ship changes, and keep your context. Quark&apos;s integrated terminal
            sits right alongside your code, so there&apos;s no window-juggling and no lost
            momentum.
          </p>
        </div>
        <AppWindow
          src="./integrated-terminal.png"
          alt="Quark editor with an integrated terminal panel open"
        />
      </div>

      <div className="workflow-grid">
        {features.map((item) => (
          <FeatureCard key={item.title} variant="cropped" {...item} />
        ))}
      </div>
    </FeatureSection>
  )
}
