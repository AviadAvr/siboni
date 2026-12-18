import { tinaField } from 'tinacms/dist/react';
import Layout from './Layout';
import Photo from './Photo';
import ContactCta from './ContactCta';
import { useDoc } from '../lib/useDoc';
import { getCommonDocs, getDoc } from '../lib/tina';

// Shared layout for /tattoos and /courses: intro, banner image, alternating text/photo rows, contact band.
export default function ServicePage({ site, page: pageDoc, collection, eyebrow }) {
  const page = useDoc(pageDoc, collection);
  return (
    <Layout site={site} title={page.title} description={page.description}>
      <section className="page-head">
        <div className="container">
          {eyebrow && <p className="section__eyebrow">{eyebrow}</p>}
          <h1 className="page-head__title" data-tina-field={tinaField(page, 'title')}>{page.title}</h1>
          {page.intro && <p className="page-head__lead" data-tina-field={tinaField(page, 'intro')}>{page.intro}</p>}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div data-tina-field={tinaField(page, 'image')}>
            <Photo src={page.image} alt={page.imageAlt} className="page-photo" eager />
          </div>
          {page.sections?.map((s, i) => (
            <div key={i} className={`row${i % 2 === 1 ? ' row--reverse' : ''}`} data-tina-field={tinaField(s)}>
              <div className="row__text">
                {s.heading && <h2 data-tina-field={tinaField(s, 'heading')}>{s.heading}</h2>}
                {s.body && <p data-tina-field={tinaField(s, 'body')}>{s.body}</p>}
              </div>
              <div data-tina-field={tinaField(s, 'image')}>
                <Photo src={s.image} alt={s.imageAlt} className="row__photo" />
              </div>
            </div>
          ))}
        </div>
      </section>

      <ContactCta page={page} />
    </Layout>
  );
}

export const serviceStaticProps = (collection, file, extra = {}) => async () => ({
  props: {
    ...(await getCommonDocs()),
    page: await getDoc(collection, file),
    collection,
    ...extra,
  },
});
