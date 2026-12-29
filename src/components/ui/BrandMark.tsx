import './BrandMark.css'

type BrandMarkProps = {
  size?: 'default' | 'small'
}

export function BrandMark({ size = 'default' }: BrandMarkProps) {
  const className = size === 'small' ? 'brand-mark brand-mark--small' : 'brand-mark'

  return (
    <span className={className} aria-hidden="true">
      Q
    </span>
  )
}
