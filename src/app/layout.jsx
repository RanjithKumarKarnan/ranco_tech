import Script from 'next/script';
import Layout from '../components/Layout';
import '../index.css';

export const metadata = {
  authors: [{ name: 'RanCoTech' }],
  icons: { icon: { url: '/favicon.png', type: 'image/png' }, apple: '/favicon.png' },
};

export const viewport = { themeColor: '#0D5F53' };

// Re-render the static pages daily so the footer year stays current
export const revalidate = 86400;

export default function RootLayout({ children }) {
  return (
    // The inline script adds the `js` class before hydration
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,700&family=DM+Mono:wght@400;500&family=Instrument+Sans:wght@400;500;600;700&display=swap"
        />
      </head>
      <body>
        <Layout>{children}</Layout>

        {/* Google Analytics */}
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-BPB2WP2DN5" strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag() { dataLayer.push(arguments); }
gtag('js', new Date());
gtag('config', 'G-BPB2WP2DN5');
gtag('config', 'G-0VG2CHH8ZM');`}
        </Script>
      </body>
    </html>
  );
}
