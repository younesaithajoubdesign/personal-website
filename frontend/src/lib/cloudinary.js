const CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME

/**
 * Construit une URL Cloudinary optimisée (format et qualité automatiques).
 * @param {string} publicId  identifiant Cloudinary de l'image
 * @param {{ width?: number, crop?: string }} options
 */
export function cloudinaryUrl(publicId, { width, crop = 'limit' } = {}) {
  if (!CLOUD_NAME || !publicId) return null
  const transforms = ['f_auto', 'q_auto', width && `w_${width}`, width && `c_${crop}`].filter(Boolean).join(',')
  return `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/${transforms}/${publicId}`
}

export function cloudinarySrcSet(publicId, widths = [480, 800, 1200, 1600]) {
  if (!CLOUD_NAME || !publicId) return undefined
  return widths.map((w) => `${cloudinaryUrl(publicId, { width: w })} ${w}w`).join(', ')
}
