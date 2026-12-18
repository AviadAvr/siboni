import Link from 'next/link';
import { asset } from '../lib/site';

// Temporary text-based logo: a watercolour mark next to the name.
export default function Logo({ name, tagline, className = '' }) {
  return (
    <Link href="/" className={`logo ${className}`} aria-label={`${name}, דף הבית`}>
      <img src={asset('/brand/logo-mark.svg')} alt="" width="44" height="44" className="logo__mark" />
      <span className="logo__text">
        <span className="logo__name">{name}</span>
        {tagline && <span className="logo__tagline">{tagline}</span>}
      </span>
    </Link>
  );
}
