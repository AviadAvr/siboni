import Header from './Header';
import Footer from './Footer';
import Seo from './Seo';

// `site` is the Sanity "siteSettings" document (see lib/queries.js).
export default function Layout({ site, title, description, children }) {
  return (
    <>
      <a href="#main" className="skip-link">דלגו לתוכן</a>
      <Seo site={site} title={title} description={description} />
      <Header site={site} />
      <main id="main">{children}</main>
      <Footer site={site} />
    </>
  );
}
