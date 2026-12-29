type ScreenshotProps = {
  src: string
  alt: string
  /** Load eagerly at high priority. Use for above-the-fold images only. */
  priority?: boolean
}

/** App screenshot. All captures in `public/` share the same 2880x1758 dimensions. */
export function Screenshot({ src, alt, priority = false }: ScreenshotProps) {
  return (
    <img
      src={src}
      alt={alt}
      width={2880}
      height={1758}
      loading={priority ? undefined : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
    />
  )
}
