export const siteConfig = {
  name: 'EduCare',
  title: 'EduCare Student Portal',
  description:
    'High-performance student portal for classes, attendance, tests, study notes, and academic workflows.',
  url: process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') ?? 'https://educare.example.com',
  ogImagePath: '/opengraph-image',
  locale: 'en_IN',
} as const;

export function absoluteUrl(path = '/') {
  return new URL(path, `${siteConfig.url}/`).toString();
}
