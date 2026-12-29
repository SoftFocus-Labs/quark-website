import type { MouseEventHandler, ReactNode } from 'react'
import { ExternalLink } from './ExternalLink'
import './Button.css'

type ButtonProps = {
  href: string
  variant?: 'primary' | 'secondary'
  /** Open the link in a new tab. */
  external?: boolean
  onClick?: MouseEventHandler<HTMLAnchorElement>
  children: ReactNode
}

/** Link styled as a button. */
export function Button({
  href,
  variant = 'primary',
  external = false,
  onClick,
  children,
}: ButtonProps) {
  const Anchor = external ? ExternalLink : 'a'

  return (
    <Anchor className={`button button--${variant}`} href={href} onClick={onClick}>
      {children}
    </Anchor>
  )
}
