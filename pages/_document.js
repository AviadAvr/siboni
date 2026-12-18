import { Html, Head, Main, NextScript } from 'next/document';
import { asset } from '../lib/site';

export default function Document() {
  return (
    <Html lang="he" dir="rtl">
      <Head>
        <link rel="icon" href={asset('/favicon/favicon.ico')} sizes="32x32" />
        <link rel="icon" type="image/svg+xml" href={asset('/favicon/favicon.svg')} />
        <link rel="apple-touch-icon" href={asset('/favicon/apple-touch-icon.png')} />
        <meta name="theme-color" content="#FFF9F3" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Frank+Ruhl+Libre:wght@400;500;700&family=Rubik:wght@300;400;500&display=swap"
        />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
