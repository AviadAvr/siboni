import Link from 'next/link';
import { tinaField } from 'tinacms/dist/react';
import Logo from './Logo';

export default function Footer({ site }) {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div>
          <Logo name={site.title} className="logo--footer" />
          {site.tagline && <p className="site-footer__tag" data-tina-field={tinaField(site, 'tagline')}>{site.tagline}</p>}
        </div>
        <nav aria-label="ניווט תחתון">
          <ul className="site-footer__links">
            <li><Link href="/gallery">גלריה</Link></li>
            <li><Link href="/courses">סדנאות</Link></li>
            <li><Link href="/tattoos">קעקועים</Link></li>
            <li><Link href="/#contact">יצירת קשר</Link></li>
          </ul>
        </nav>
      </div>
      <div className="container">
        <p className="site-footer__copy">© {new Date().getFullYear()} {site.title}. כל הזכויות שמורות.</p>
      </div>
    </footer>
  );
}
