import { useState } from 'react'

export function ProjectImage({ src, alt, fallback, eager = false }: {
  src: string; alt: string; fallback: string; eager?: boolean
}) {
  const [failed, setFailed] = useState(false)
  if (failed) return <span className="image-fallback">{fallback}</span>
  return <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" onError={() => setFailed(true)}/>
}
