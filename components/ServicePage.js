import Layout from './Layout';
import Photo from './Photo';
import ContactCta from './ContactCta';

// Shared layout for /tattoos and /courses: intro, banner image, alternating text/photo rows, contact band.
export default function ServicePage({ site, page, eyebrow }) {
  return (
    <Layout site={site} title={page.title} description={page.description}>
      <section className="page-head">
        <div className="container">
          {eyebrow && <p className="section__eyebrow">{eyebrow}</p>}
          <h1 className="page-head__title">{page.title}</h1>
          {page.intro && <p className="page-head__lead">{page.intro}</p>}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Photo image={page.image} alt={page.title} width={1120} aspect={21 / 9} className="page-photo" eager />
          {page.sections?.map((s, i) => (
            <div key={s._key} className={`row${i % 2 === 1 ? ' row--reverse' : ''}`}>
              <div className="row__text">
                {s.heading && <h2>{s.heading}</h2>}
                {s.body && <p>{s.body}</p>}
              </div>
              <Photo image={s.image} alt={s.heading} width={520} aspect={4 / 3} className="row__photo" />
            </div>
          ))}
        </div>
      </section>

      <ContactCta band={page.contactBand} />
    </Layout>
  );
}
