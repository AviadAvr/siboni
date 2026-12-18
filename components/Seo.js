import Head from 'next/head';
import { useRouter } from 'next/router';
import { absoluteUrl, asset } from '../lib/site';

export default function Seo({ site, title, description }) {
  const router = useRouter();
  const fullTitle = title ? `${title} | ${site.title}` : site.title;
  const desc = description || site.description;
  const canonical = absoluteUrl(router.asPath.split(/[?#]/)[0]);
  const ogImage = absoluteUrl('/brand/og-image.jpg') || asset('/brand/og-image.jpg');
  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      {canonical && <link rel="canonical" href={canonical} />}
      {canonical && <meta property="og:url" content={canonical} />}
      <meta property="og:site_name" content={site.title} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="he_IL" />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta name="twitter:card" content="summary_large_image" />
    </Head>
  );
}
