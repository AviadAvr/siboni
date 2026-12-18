import Link from 'next/link';
import { tinaField } from 'tinacms/dist/react';
import Layout from '../components/Layout';
import Photo from '../components/Photo';
import SectionHeading from '../components/SectionHeading';
import ServiceCard from '../components/ServiceCard';
import ArtworkGrid from '../components/ArtworkGrid';
import ContactSection from '../components/ContactSection';
import { useArtworks, useDoc } from '../lib/useDoc';
import { getArtworks, getCommonDocs, getDoc } from '../lib/tina';
import { services } from '../lib/site';

const PREVIEW_COUNT = 3;

export default function Home({ site: siteDoc, page: pageDoc, artworks: artworksDoc }) {
  const page = useDoc(pageDoc, 'home');
  const site = useDoc(siteDoc, 'site');
  const artworks = useArtworks(artworksDoc);
  const featured = artworks.filter((a) => a.featured);
  const preview = (featured.length ? featured : artworks).slice(0, PREVIEW_COUNT);
  const { hero = {}, about = {}, services: svc = {}, galleryPreview = {} } = page;

  return (
    <Layout site={siteDoc} description={page.description}>
      <section className="hero" data-tina-field={tinaField(page, 'hero')}>
        <div className="container hero__grid">
          <div className="hero__text">
            {hero.eyebrow && <p className="section__eyebrow" data-tina-field={tinaField(hero, 'eyebrow')}>{hero.eyebrow}</p>}
            <h1 className="hero__title" data-tina-field={tinaField(hero, 'title')}>{hero.title}</h1>
            {hero.text && <p className="hero__lead" data-tina-field={tinaField(hero, 'text')}>{hero.text}</p>}
            <div className="hero__actions">
              <Link href="/gallery" className="btn btn--primary" data-tina-field={tinaField(hero, 'primaryLabel')}>
                {hero.primaryLabel || 'לגלריה'}
              </Link>
              <Link href="/#contact" className="btn btn--outline" data-tina-field={tinaField(hero, 'secondaryLabel')}>
                {hero.secondaryLabel || 'יצירת קשר'}
              </Link>
            </div>
          </div>
          <div className="hero__media" data-tina-field={tinaField(hero, 'image')}>
            <Photo src={hero.image} alt={hero.imageAlt} className="hero__photo" eager />
          </div>
        </div>
      </section>

      <section className="section about" aria-labelledby="about-title">
        <div className="container row">
          <div className="row__text">
            <p className="section__eyebrow">נעים להכיר</p>
            <h2 id="about-title" data-tina-field={tinaField(about, 'title')}>{about.title}</h2>
            <div data-tina-field={tinaField(about, 'body')}>
              {(about.body || '').split(/\n\s*\n/).filter(Boolean).map((p, i) => <p key={i}>{p}</p>)}
            </div>
          </div>
          <div data-tina-field={tinaField(about, 'image')}>
            <Photo src={about.image} alt={about.imageAlt} className="row__photo row__photo--portrait" />
          </div>
        </div>
      </section>

      <section id="services" className="section services" aria-labelledby="services-title">
        <div className="container">
          <SectionHeading eyebrow="מה אני מציעה" doc={svc} id="services-title" />
          <div className="cards">
            {services.map((s) => <ServiceCard key={s.key} card={svc[s.key]} href={s.href} />)}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="gallery-preview-title">
        <div className="container">
          <SectionHeading eyebrow="מהסטודיו" doc={galleryPreview} id="gallery-preview-title" />
          <ArtworkGrid artworks={preview} />
          <p className="center more-link">
            <Link href="/gallery" className="btn btn--outline" data-tina-field={tinaField(galleryPreview, 'linkLabel')}>
              {galleryPreview.linkLabel || 'לגלריה המלאה'}
            </Link>
          </p>
        </div>
      </section>

      <ContactSection section={page.contact} contact={site.contact || {}} />
    </Layout>
  );
}

export async function getStaticProps() {
  return {
    props: {
      ...(await getCommonDocs()),
      page: await getDoc('home', 'home.json'),
      artworks: await getArtworks(),
    },
  };
}
