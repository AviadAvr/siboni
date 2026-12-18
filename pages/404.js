import { useEffect } from 'react';
import Head from 'next/head';
import { asset } from '../lib/site';

// GitHub Pages serves 404.html for any unknown URL; send the visitor to the home page.
// A plain link stays visible in case the redirect doesn't run (e.g. JavaScript disabled).
export default function NotFound() {
  useEffect(() => {
    const home = asset('/');
    // Guard against a loop if the home page itself were ever served as 404.
    if (window.location.pathname !== home) window.location.replace(home);
  }, []);

  return (
    <>
      <Head>
        <title>הדף לא נמצא</title>
        <meta name="robots" content="noindex" />
      </Head>
      <main className="section notfound">
        <div className="container center">
          <h1>הדף לא נמצא</h1>
          <p>מעבירים אתכם לדף הבית…</p>
          <a href={asset('/')} className="btn btn--primary">לדף הבית</a>
        </div>
      </main>
    </>
  );
}
