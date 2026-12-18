import { asset } from '../lib/site';

// Image slot with a fixed aspect ratio (set by className) so layout doesn't shift.
// Shows a labelled placeholder while no image is set in TinaCMS.
export default function Photo({ src, alt, className = '', eager = false }) {
  if (src) {
    return (
      <img
        src={asset(src)}
        alt={alt || ''}
        className={`photo ${className}`}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
      />
    );
  }
  return (
    <div className={`photo photo--placeholder ${className}`} role="img" aria-label={alt || 'תמונה'}>
      <span>{alt || 'מקום לתמונה'}</span>
    </div>
  );
}
