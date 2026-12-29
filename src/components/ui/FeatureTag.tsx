import type { ReactNode } from 'react'
import './FeatureTag.css'

type FeatureTagProps = {
  children: ReactNode
}

export function FeatureTag({ children }: FeatureTagProps) {
  return <p className="feature-tag">{children}</p>
}
