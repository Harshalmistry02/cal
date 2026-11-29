import type { Metadata, Viewport } from 'next';
import { WebVitals } from '@/components/analytics/web-vitals';
import { absoluteUrl, siteConfig } from '@/lib/site-config';
import './globals.css';
import { Toaster } from '@/components/ui/sonner';

const socialImage = absoluteUrl(siteConfig.ogImagePath);

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  category: 'education',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    siteName: siteConfig.title,
    locale: siteConfig.locale,
    type: 'website',
    images: [
      {
        url: socialImage,
        width: 1200,
        height: 630,
        alt: `${siteConfig.title} preview`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.title,
    description: siteConfig.description,
    images: [socialImage],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0a' },
  ],
};

const themeInitScript = `(function(){try{var k='educare-theme';var t=window.localStorage.getItem(k);if(t==='dark'||t==='light'){document.documentElement.setAttribute('data-theme',t);}}catch(e){}})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang='en-IN' suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className='font-body'>
        <a
          href='#main-content'
          className='sr-only fixed left-4 top-4 z-[100] rounded-[8px] bg-[var(--rc-brand-bg)] px-4 py-3 text-sm font-semibold text-[var(--rc-brand-fg)] shadow-[var(--rc-shadow-card)] focus:not-sr-only focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--rc-focus)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--rc-page-bg)]'
        >
          Skip to content
        </a>
        {children}
        <Toaster
          duration={4000}
          toastOptions={{
            className:
              '!rounded-[10px] !bg-[var(--rc-surface)] !text-[var(--rc-body)]',
            style: {
              boxShadow: 'var(--rc-shadow-card)',
            },
          }}
        />
        <WebVitals />
      </body>
    </html>
  );
}
