import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        {/* Favicon integration using the circular icon mark */}
        <link rel="icon" type="image/png" sizes="32x32" href="/assets/logo/smartmess-ai-logo.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/assets/logo/smartmess-ai-logo.png" />
        <link rel="apple-touch-icon" href="/assets/logo/smartmess-ai-logo.png" />
        
        {/* Modern font loading */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Inter:wght@400;600;800&family=Playfair+Display:wght@700;900&display=swap" rel="stylesheet" />
        
        {/* Meta tags for premium SEO */}
        <meta name="theme-color" content="#F5F0E8" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
      </Head>
      <body className="antialiased">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
