import { defineQuery } from 'groq';
import { client } from './sanity';

const image = `{ asset, alt, crop, hotspot }`;

export const SITE_QUERY = defineQuery(`*[_id == "siteSettings"][0]{ title, tagline, description, contact }`);

export const HOME_QUERY = defineQuery(`*[_id == "homePage"][0]{
  description,
  hero{ eyebrow, title, text, primaryLabel, secondaryLabel, image${image} },
  about{ title, body, image${image} },
  services{
    title, intro,
    "courses": courses{ title, description, linkLabel, image${image} },
    "tattoos": tattoos{ title, description, linkLabel, image${image} },
    "paintings": paintings{ title, description, linkLabel, image${image} }
  },
  galleryPreview{ title, intro, linkLabel },
  contact{ title, intro }
}`);

export const SERVICE_PAGE_QUERY = defineQuery(`*[_id == $id][0]{
  title, intro, description, image${image},
  sections[]{ _key, heading, body, image${image} },
  contactBand
}`);

export const GALLERY_PAGE_QUERY = defineQuery(`*[_id == "galleryPage"][0]{ title, intro, note, description, contactBand }`);

export const ARTWORKS_QUERY = defineQuery(`*[_type == "artwork" && defined(title)] | order(order asc, _createdAt asc){
  _id, title, description, details, price, featured, "sold": status == "sold", image${image}
}`);

const fetch = (query, params = {}) => client.fetch(query, params);

export const getSite = () => fetch(SITE_QUERY);
export const getHome = () => fetch(HOME_QUERY);
export const getServicePage = (id) => fetch(SERVICE_PAGE_QUERY, { id });

// Props for /tattoos and /courses. `id` is the singleton document ID (tattoosPage / coursesPage).
export async function getServicePageProps(id) {
  const [site, page] = await Promise.all([getSite(), getServicePage(id)]);
  if (!site || !page) throw new Error(`Sanity: missing siteSettings or ${id} document`);
  return { site, page };
}
export const getGalleryPage = () => fetch(GALLERY_PAGE_QUERY);
export const getArtworks = () => fetch(ARTWORKS_QUERY);
