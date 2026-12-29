import type { ReactNode } from 'react'
import './FeatureSection.css'

type FeatureSectionProps = {
  /** Anchor target used by in-page navigation. */
  id: string
  tone?: 'default' | 'dark'
  children: ReactNode
}

export function FeatureSection({ id, tone = 'default', children }: FeatureSectionProps) {
  return (
    <section className={`feature-section feature-section--${tone}`} id={id}>
      <div className="container">{children}</div>
    </section>
  )
}
