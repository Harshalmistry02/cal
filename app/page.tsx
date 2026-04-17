import type { Metadata } from 'next';
import MarketingHomePage from '@/features/marketing/components/home-page';
import { appRoutes } from '@/lib/routes';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Student Portal Platform',
  description:
    'Discover the fast, SEO-ready EduCare student portal experience built for classes, tests, attendance, and academic workflows.',
  path: appRoutes.home,
  keywords: ['student portal', 'education SaaS', 'learning dashboard', 'attendance tracker', 'study platform'],
});

export default function RootPage() {
  return <MarketingHomePage />;
}
