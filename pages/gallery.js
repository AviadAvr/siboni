import Layout from '../components/Layout';
import ArtworkGrid from '../components/ArtworkGrid';
import ContactCta from '../components/ContactCta';
import { getArtworks, getGalleryPage, getSite } from '../lib/queries';
import { REVALIDATE_SECONDS } from '../lib/revalidate';

// Gallery of paintings. Informational only for now: no cart / checkout.
export default function Gallery({ site, page, artworks }) {
  return (
    <Layout site={site} title={page.title} description={page.description}>
      <section className="page-head">
        <div className="container">
          <p className="section__eyebrow">ציורים</p>
          <h1 className="page-head__title">{page.title}</h1>
          {page.intro && <p className="page-head__lead">{page.intro}</p>}
        </div>
      </section>

      <section className="section" aria-label="יצירות">
        <div className="container">
          <ArtworkGrid artworks={artworks} />
          {page.note && <p className="gallery__note muted center">{page.note}</p>}
        </div>
      </section>

      <ContactCta band={page.contactBand} />
    </Layout>
  );
}

export async function getStaticProps() {
  const [site, page, artworks] = await Promise.all([getSite(), getGalleryPage(), getArtworks()]);
  if (!site || !page) throw new Error('Sanity: missing siteSettings or galleryPage document');
  return { props: { site, page, artworks }, revalidate: REVALIDATE_SECONDS };
}
