import { createImageUrlBuilder } from '@sanity/image-url';
import { dataset, projectId } from './sanityConfig';

const builder = createImageUrlBuilder({ projectId, dataset });

// URL for a Sanity image field, resized on Sanity's image CDN (respects the editor's crop/hotspot).
export function imageUrl(image, width, aspect) {
  if (!image?.asset) return null;
  let b = builder.image(image).width(width).auto('format').quality(80);
  if (aspect) b = b.height(Math.round(width / aspect)).fit('crop');
  return b.url();
}
