import { FeatureTag } from './FeatureTag'
import { Screenshot } from './Screenshot'
import './FeatureCard.css'

type FeatureCardProps = {
  title: string
  description: string
  image: string
  alt: string
  tag?: string
  /**
   * - `standard`: full screenshot with compact text
   * - `cropped`: flat card with the screenshot cropped to 16:9
   * - `prominent`: full screenshot with larger text
   * - `showcase`: `prominent`, with a screenshot that fills the available height
   */
  variant?: 'standard' | 'cropped' | 'prominent' | 'showcase'
}

export function FeatureCard({
  title,
  description,
  image,
  alt,
  tag,
  variant = 'standard',
}: FeatureCardProps) {
  return (
    <article className={`feature-card feature-card--${variant}`}>
      <div className="feature-card__media">
        <Screenshot src={image} alt={alt} />
      </div>
      <div className="feature-card__body">
        {tag && <FeatureTag>{tag}</FeatureTag>}
        <h3 className="feature-card__title">{title}</h3>
        <p className="feature-card__text">{description}</p>
      </div>
    </article>
  )
}
