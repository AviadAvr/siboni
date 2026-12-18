import { tinaField } from 'tinacms/dist/react';
import Layout from '../components/Layout';
import ArtworkGrid from '../components/ArtworkGrid';
import ContactCta from '../components/ContactCta';
import { useArtworks, useDoc } from '../lib/useDoc';
import { getArtworks, getCommonDocs, getDoc } from '../lib/tina';

// Gallery of paintings. Informational only for now: no cart / checkout.
// Later the artworks can come from a product source (e.g. Supabase) in the same shape.
export default function Gallery({ site, page: pageDoc, artworks: artworksDoc }) {
  const page = useDoc(pageDoc, 'gallery');
  const artworks = useArtworks(artworksDoc);
  return (
    <Layout site={site} title={page.title} description={page.description}>
      <section className="page-head">
        <div className="container">
          <p className="section__eyebrow">ציורים</p>
          <h1 className="page-head__title" data-tina-field={tinaField(page, 'title')}>{page.title}</h1>
          {page.intro && <p className="page-head__lead" data-tina-field={tinaField(page, 'intro')}>{page.intro}</p>}
        </div>
      </section>

      <section className="section" aria-label="יצירות">
        <div className="container">
          <ArtworkGrid artworks={artworks} />
          {page.note && <p className="gallery__note muted center" data-tina-field={tinaField(page, 'note')}>{page.note}</p>}
        </div>
      </section>

      <ContactCta page={page} />
    </Layout>
  );
}

export async function getStaticProps() {
  return {
    props: {
      ...(await getCommonDocs()),
      page: await getDoc('gallery', 'gallery.json'),
      artworks: await getArtworks(),
    },
  };
}
