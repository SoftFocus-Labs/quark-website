import type { ReactNode } from 'react'
import './ButtonGroup.css'

type ButtonGroupProps = {
  align?: 'start' | 'center'
  children: ReactNode
}

export function ButtonGroup({ align = 'start', children }: ButtonGroupProps) {
  const className = align === 'center' ? 'button-group button-group--center' : 'button-group'

  return <div className={className}>{children}</div>
}
