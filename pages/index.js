import Link from 'next/link';
import Layout from '../components/Layout';
import Photo from '../components/Photo';
import SectionHeading from '../components/SectionHeading';
import ServiceCard from '../components/ServiceCard';
import ArtworkGrid from '../components/ArtworkGrid';
import ContactSection from '../components/ContactSection';
import { getArtworks, getHome, getSite } from '../lib/queries';
import { REVALIDATE_SECONDS } from '../lib/revalidate';
import { services } from '../lib/site';

const PREVIEW_COUNT = 3;

export default function Home({ site, page, artworks }) {
  const featured = artworks.filter((a) => a.featured);
  const preview = (featured.length ? featured : artworks).slice(0, PREVIEW_COUNT);
  const { hero = {}, about = {}, services: svc = {}, galleryPreview = {} } = page;

  return (
    <Layout site={site} description={page.description}>
      <section className="hero">
        <div className="container hero__grid">
          <div className="hero__text">
            {hero.eyebrow && <p className="section__eyebrow">{hero.eyebrow}</p>}
            <h1 className="hero__title">{hero.title}</h1>
            {hero.text && <p className="hero__lead">{hero.text}</p>}
            <div className="hero__actions">
              <Link href="/gallery" className="btn btn--primary">{hero.primaryLabel || 'לגלריה'}</Link>
              <Link href="/#contact" className="btn btn--outline">{hero.secondaryLabel || 'יצירת קשר'}</Link>
            </div>
          </div>
          <div className="hero__media">
            <Photo image={hero.image} alt={hero.title} width={480} aspect={4 / 5} className="hero__photo" eager />
          </div>
        </div>
      </section>

      <section className="section about" aria-labelledby="about-title">
        <div className="container row">
          <div className="row__text">
            <p className="section__eyebrow">נעים להכיר</p>
            <h2 id="about-title">{about.title}</h2>
            {(about.body || '').split(/\n\s*\n/).filter(Boolean).map((p, i) => <p key={i}>{p}</p>)}
          </div>
          <Photo image={about.image} alt={about.title} width={400} aspect={3 / 4} className="row__photo row__photo--portrait" />
        </div>
      </section>

      <section id="services" className="section services" aria-labelledby="services-title">
        <div className="container">
          <SectionHeading eyebrow="מה אני מציעה" title={svc.title} intro={svc.intro} id="services-title" />
          <div className="cards">
            {services.map((s) => <ServiceCard key={s.key} card={svc[s.key]} href={s.href} />)}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="gallery-preview-title">
        <div className="container">
          <SectionHeading eyebrow="מהסטודיו" title={galleryPreview.title} intro={galleryPreview.intro} id="gallery-preview-title" />
          <ArtworkGrid artworks={preview} />
          <p className="center more-link">
            <Link href="/gallery" className="btn btn--outline">{galleryPreview.linkLabel || 'לגלריה המלאה'}</Link>
          </p>
        </div>
      </section>

      <ContactSection section={page.contact} contact={site.contact || {}} />
    </Layout>
  );
}

export async function getStaticProps() {
  const [site, page, artworks] = await Promise.all([getSite(), getHome(), getArtworks()]);
  if (!site || !page) throw new Error('Sanity: missing siteSettings or homePage document');
  return { props: { site, page, artworks }, revalidate: REVALIDATE_SECONDS };
}
