import type { Metadata } from 'next';
import AppShell from '@/features/student/layout/app-shell';

import { privateRobots } from '@/lib/seo';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Student Portal',
  description: 'Private EduCare workspace for classes, notes, tests, attendance, fees, and academic performance.',
  robots: privateRobots,
};

export default function StudentLayout({ children }: { children: React.ReactNode }) {
  return <AppShell>{children}</AppShell>;
}
