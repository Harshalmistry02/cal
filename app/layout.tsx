import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import { WebVitals } from '@/components/analytics/web-vitals';
import { absoluteUrl, siteConfig } from '@/lib/site-config';
import './globals.css';
import { Toaster } from '@/components/ui/sonner';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  preload: true,
  adjustFontFallback: true,
});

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
  colorScheme: 'light',
  themeColor: '#ffffff',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang='en-IN'>
      <body className={`${inter.variable} font-body`}>
        <a
          href='#main-content'
          className='sr-only fixed left-4 top-4 z-[100] rounded-[8px] bg-[var(--rc-heading)] px-4 py-2 text-sm font-semibold text-white focus:not-sr-only'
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
