import './globals.css';
import Header from '../components/Header';
import Footer from '../components/Footer';
import MotionEffects from '../components/MotionEffects';

const SITE_URL = 'https://rofiqulislamrimon.web.app';

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Rofiqul Islam Rimon',
  url: SITE_URL,
  email: 'mdrofiqulislam01516@gmail.com',
  jobTitle: 'WordPress Plugin Developer',
  description:
    'WordPress plugin and PHP developer building Zaplane, a workflow automation platform.',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Jhenaidah',
    addressCountry: 'BD',
  },
  sameAs: [
    'https://github.com/rofiqulislamrimon',
    'https://www.linkedin.com/in/rofiqul-islam-rimon-170051421/',
    'https://x.com/rimon44190',
    'https://www.facebook.com/mdrofiqul.islamrimon',
    'https://www.instagram.com/mdrofiqulislamrimon/',
  ],
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Rofiqul Islam Rimon',
  url: SITE_URL,
};

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Rofiqul Islam Rimon — WordPress Plugin & PHP Developer',
    template: '%s — Rofiqul Islam Rimon',
  },
  description:
    'WordPress plugin and PHP developer building Zaplane, a workflow automation platform. Integrations, OAuth, webhooks, and clean WPCS-compliant code.',
  keywords: [
    'WordPress plugin developer',
    'PHP developer',
    'Zaplane',
    'API integrations',
    'OAuth2',
    'webhooks',
    'WPCS',
    'Bangladesh',
  ],
  authors: [{ name: 'Rofiqul Islam Rimon' }],
  creator: 'Rofiqul Islam Rimon',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: SITE_URL,
    siteName: 'Rofiqul Islam Rimon',
    title: 'Rofiqul Islam Rimon — WordPress Plugin & PHP Developer',
    description:
      'WordPress plugin and PHP developer building Zaplane, a workflow automation platform. Integrations, OAuth, webhooks, and clean WPCS-compliant code.',
    locale: 'en_US',
    images: [
      {
        url: '/opengraph-image.png',
        width: 1200,
        height: 630,
        alt: 'Rofiqul Islam Rimon — WordPress Plugin & PHP Developer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Rofiqul Islam Rimon — WordPress Plugin & PHP Developer',
    description:
      'WordPress plugin and PHP developer building Zaplane, a workflow automation platform.',
    creator: '@rimon44190',
    images: ['/opengraph-image.png'],
  },
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: '32x32' },
    ],
  },
  manifest: '/manifest.webmanifest',
};

export const viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#0b100b' },
    { media: '(prefers-color-scheme: light)', color: '#f2f7f2' },
  ],
};

const themeInitScript = `
(function () {
  try {
    var stored = localStorage.getItem('theme');
    var theme = stored || (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
})();
`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&family=Space+Grotesk:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
        {/* Runs while the head is still parsing so the correct theme is on
            <html> before the first paint (no dark→light flash). */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify([personSchema, websiteSchema]) }}
        />
      </head>
      <body>
        <MotionEffects />
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
