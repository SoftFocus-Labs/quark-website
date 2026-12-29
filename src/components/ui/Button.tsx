import type { ReactNode } from 'react'
import { ExternalLink } from './ExternalLink'
import './Button.css'

type ButtonProps = {
  href: string
  variant?: 'primary' | 'secondary'
  /** Open the link in a new tab. */
  external?: boolean
  children: ReactNode
}

/** Link styled as a button. */
export function Button({ href, variant = 'primary', external = false, children }: ButtonProps) {
  const Anchor = external ? ExternalLink : 'a'

  return (
    <Anchor className={`button button--${variant}`} href={href}>
      {children}
    </Anchor>
  )
}
