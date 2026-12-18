import { imageUrl } from '../lib/sanityImage';

// Image slot with a fixed aspect ratio (set by className) so the layout doesn't shift.
// `image` is a Sanity image field; `width` is the largest display width in CSS pixels.
// Shows a labelled placeholder while no image is set.
export default function Photo({ image, alt, width = 800, aspect, className = '', eager = false }) {
  const label = image?.alt || alt;
  const src = imageUrl(image, width, aspect);
  if (src) {
    return (
      <img
        src={src}
        srcSet={`${src} 1x, ${imageUrl(image, width * 2, aspect)} 2x`}
        alt={label || ''}
        className={`photo ${className}`}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
      />
    );
  }
  return (
    <div className={`photo photo--placeholder ${className}`} role="img" aria-label={label || 'תמונה'}>
      <span>{label || 'מקום לתמונה'}</span>
    </div>
  );
}
