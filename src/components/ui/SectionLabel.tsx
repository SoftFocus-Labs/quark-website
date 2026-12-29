import type { ReactNode } from 'react'
import './SectionLabel.css'

type SectionLabelProps = {
  children: ReactNode
}

export function SectionLabel({ children }: SectionLabelProps) {
  return <p className="section-label">{children}</p>
}
