import { FeatureCard } from '../ui/FeatureCard'
import { FeatureSection } from '../ui/FeatureSection'
import { SectionIntro } from '../ui/SectionIntro'
import './Customize.css'

export function Customize() {
  return (
    <FeatureSection id="customize">
      <SectionIntro label="Make it yours" heading="Your editor. Your rules." layout="split">
        Quark is built to be shaped by the people who use it. Tweak shortcuts, tune the feel, and
        make the editor fit your hands &mdash; not the other way around.
      </SectionIntro>

      <div className="customize-grid">
        <FeatureCard
          variant="showcase"
          tag="Custom shortcuts"
          title="Shortcuts that match your muscle memory."
          description="Remap commands, build your own flow, and keep your hands moving. Quark makes it easy to shape the editor around the way you work."
          image="./shortcuts-menu.png"
          alt="Quark shortcuts menu showing customizable keyboard shortcuts"
        />
        <FeatureCard
          variant="prominent"
          title="Add your own, in seconds."
          description="A simple shortcut editor means less setup and more building."
          image="./shortcuts-add-dialog.png"
          alt="Quark dialog for adding a custom keyboard shortcut"
        />
        <FeatureCard
          variant="prominent"
          title="Dark, light, or somewhere in between."
          description="Quark feels at home in any mood. Pick a look that fits your day."
          image="./light-theme.png"
          alt="Quark editor shown in a light theme"
        />
      </div>
    </FeatureSection>
  )
}
