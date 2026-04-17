import type { Metadata } from 'next';
import { absoluteUrl, siteConfig } from '@/lib/site-config';

export const privateRobots: NonNullable<Metadata['robots']> = {
  index: false,
  follow: false,
  nocache: true,
  googleBot: {
    index: false,
    follow: false,
    noimageindex: true,
    'max-snippet': 0,
    'max-image-preview': 'none',
    'max-video-preview': 0,
  },
};

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  robots?: Metadata['robots'];
  keywords?: string[];
}

export function createPageMetadata({
  title,
  description,
  path,
  robots,
  keywords,
}: PageMetadataOptions): Metadata {
  const canonical = absoluteUrl(path);
  const socialImage = absoluteUrl(siteConfig.ogImagePath);

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical,
    },
    openGraph: {
      title,
      description,
      url: canonical,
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
      title,
      description,
      images: [socialImage],
    },
    robots,
  };
}
