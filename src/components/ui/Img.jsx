import { useEffect, useRef, useState } from 'react'
import { img } from '../../data/site'

const DEFAULT_WIDTHS = [480, 800, 1200, 1600]

/**
 * Responsive, lazy-loaded Unsplash image that fades in once decoded.
 * Pass `id` (Unsplash photo id) and a `sizes` hint for the layout.
 */
export default function Img({
  id,
  alt,
  className = '',
  sizes = '100vw',
  widths = DEFAULT_WIDTHS,
  priority = false,
  extra = '',
  ...rest
}) {
  const ref = useRef(null)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    if (ref.current?.complete && ref.current.naturalWidth > 0) setLoaded(true)
  }, [])

  return (
    <img
      ref={ref}
      src={img(id, widths[Math.min(2, widths.length - 1)], extra)}
      srcSet={widths.map((w) => `${img(id, w, extra)} ${w}w`).join(', ')}
      sizes={sizes}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : undefined}
      onLoad={() => setLoaded(true)}
      draggable={false}
      className={`${className} transition-opacity duration-700 ${loaded ? 'opacity-100' : 'opacity-0'}`}
      {...rest}
    />
  )
}
