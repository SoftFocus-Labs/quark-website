import { Screenshot } from './Screenshot'
import './AppWindow.css'

type AppWindowProps = {
  src: string
  alt: string
  variant?: 'hero' | 'feature'
}

/** Screenshot framed as a floating app window. */
export function AppWindow({ src, alt, variant = 'feature' }: AppWindowProps) {
  return (
    <div className={`app-window app-window--${variant}`}>
      <Screenshot src={src} alt={alt} priority={variant === 'hero'} />
    </div>
  )
}
