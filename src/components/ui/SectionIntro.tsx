import type { ReactNode } from 'react'
import { SectionLabel } from './SectionLabel'
import './SectionIntro.css'

type SectionIntroProps = {
  label: string
  heading: ReactNode
  /** `split` places the lead beside the heading on wide screens. */
  layout?: 'stacked' | 'split'
  /** Lead paragraph content. */
  children: ReactNode
}

export function SectionIntro({ label, heading, layout = 'stacked', children }: SectionIntroProps) {
  const title = (
    <>
      <SectionLabel>{label}</SectionLabel>
      <h2 className="section-intro__heading">{heading}</h2>
    </>
  )

  return (
    <div className={`section-intro section-intro--${layout}`}>
      {layout === 'split' ? <div>{title}</div> : title}
      <p className="section-intro__lead">{children}</p>
    </div>
  )
}
