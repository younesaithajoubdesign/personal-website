import { cloudinarySrcSet, cloudinaryUrl } from '@/lib/cloudinary.js'

/**
 * Image du contenu. Accepte `{ publicId }` (Cloudinary), `{ src }` (URL directe),
 * ou rien : affiche alors un emplacement neutre (utile tant que le contenu est en cours).
 */
export default function Media({ image, sizes = '100vw', className = '', ratio = 'aspect-video', eager = false }) {
  const src = image?.publicId ? cloudinaryUrl(image.publicId, { width: 1200 }) : image?.src

  if (!src) {
    return (
      <div className={`${ratio} ${className} grid place-items-center rounded-card bg-black/5 text-sm text-black/40`}>
        {image?.alt || 'Image'}
      </div>
    )
  }

  return (
    <img
      src={src}
      srcSet={image?.publicId ? cloudinarySrcSet(image.publicId) : undefined}
      sizes={sizes}
      alt={image?.alt ?? ''}
      width={image?.width}
      height={image?.height}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className={`${ratio} ${className} rounded-card object-cover`}
    />
  )
}
