import Link from 'next/link';
import { useRouter } from 'next/router';
import { useEffect, useRef, useState } from 'react';
import { tinaField } from 'tinacms/dist/react';
import Logo from './Logo';
import { services } from '../lib/site';

export default function Header({ site }) {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close menus after navigating (including hash links on the same page).
  useEffect(() => {
    const close = () => { setMenuOpen(false); setServicesOpen(false); };
    router.events.on('routeChangeComplete', close);
    router.events.on('hashChangeComplete', close);
    return () => {
      router.events.off('routeChangeComplete', close);
      router.events.off('hashChangeComplete', close);
    };
  }, [router.events]);

  // Escape closes the dropdown / menu; clicking outside closes the dropdown.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      if (servicesOpen) {
        setServicesOpen(false);
        dropdownRef.current?.querySelector('.dropdown__toggle')?.focus();
      } else setMenuOpen(false);
    };
    const onClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setServicesOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('click', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('click', onClick);
    };
  }, [servicesOpen]);

  const linkClass = (href, base = 'nav__link') => `${base}${router.pathname === href ? ' is-active' : ''}`;
  const current = (href) => (router.pathname === href ? 'page' : undefined);

  return (
    <header className="site-header">
      <div className="container nav">
        <span data-tina-field={tinaField(site, 'title')}>
          <Logo name={site.title} />
        </span>

        <button
          type="button"
          className={`nav__toggle${menuOpen ? ' is-open' : ''}`}
          aria-label={menuOpen ? 'סגירת התפריט' : 'פתיחת התפריט'}
          aria-expanded={menuOpen}
          aria-controls="main-menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span /><span /><span />
        </button>

        <nav aria-label="ניווט ראשי">
          <ul id="main-menu" className={`nav__menu${menuOpen ? ' is-open' : ''}`}>
            <li><Link href="/" className={linkClass('/')} aria-current={current('/')}>בית</Link></li>
            <li className={`dropdown${servicesOpen ? ' is-open' : ''}`} ref={dropdownRef}>
              <div className="dropdown__head">
                <Link href="/#services" className="nav__link">שירותים</Link>
                <button
                  type="button"
                  className="dropdown__toggle"
                  aria-label="תפריט שירותים"
                  aria-expanded={servicesOpen}
                  aria-controls="services-menu"
                  onClick={() => setServicesOpen(!servicesOpen)}
                >
                  <svg viewBox="0 0 12 8" width="12" height="8" aria-hidden="true">
                    <path d="M1 1.5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
                </button>
              </div>
              <ul id="services-menu" className="dropdown__menu">
                {services.map((s) => (
                  <li key={s.key}>
                    <Link href={s.href} className={linkClass(s.href, 'dropdown__link')} aria-current={current(s.href)}>{s.label}</Link>
                  </li>
                ))}
              </ul>
            </li>
            <li><Link href="/gallery" className={linkClass('/gallery')} aria-current={current('/gallery')}>גלריה</Link></li>
            <li><Link href="/courses" className={linkClass('/courses')} aria-current={current('/courses')}>סדנאות</Link></li>
            <li><Link href="/tattoos" className={linkClass('/tattoos')} aria-current={current('/tattoos')}>קעקועים</Link></li>
            <li><Link href="/#contact" className="nav__link nav__link--cta">יצירת קשר</Link></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
