import type { Metadata } from 'next';
import Link from 'next/link';
import { BarChart3, Clock3, GraduationCap, ShieldCheck } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import LoginForm from '@/features/auth/components/login-form';
import { appRoutes } from '@/lib/routes';
import { createPageMetadata, privateRobots } from '@/lib/seo';
import { siteConfig } from '@/lib/site-config';

const loginBenefits = [
  {
    icon: Clock3,
    title: 'Fast access',
    description: 'Open the student workspace quickly with server-rendered routes and lighter page hydration.',
  },
  {
    icon: BarChart3,
    title: 'Clear progress tracking',
    description: 'Review attendance, tests, notes, and academic performance from one organized dashboard.',
  },
  {
    icon: ShieldCheck,
    title: 'Private by default',
    description: 'Authenticated areas are excluded from search indexing to protect student-facing content.',
  },
] as const;

export const metadata: Metadata = createPageMetadata({
  title: 'Student Login',
  description:
    'Securely sign in to the EduCare student portal to access classes, notes, tests, attendance, and academic workflows.',
  path: appRoutes.login,
  robots: privateRobots,
});

export default function LoginPage() {
  return (
    <main id='main-content' className='min-h-screen bg-[var(--rc-page-bg)]'>
      {/* ── Top bar ──────────────────────────────────────── */}
      <header className='border-b border-[rgba(34,42,53,0.08)]'>
        <div className='rc-container flex h-[60px] items-center'>
          <Link href={appRoutes.home} className='inline-flex items-center gap-3' aria-label='Back to home'>
            <div
              className='grid h-9 w-9 place-items-center rounded-[10px] bg-[var(--rc-heading)] text-white'
              aria-hidden='true'
            >
              <GraduationCap className='h-4 w-4' />
            </div>
            <div>
              <p className='text-[15px] font-bold leading-none text-[var(--rc-heading)]'>{siteConfig.name}</p>
              <p className='rc-micro mt-0.5 uppercase tracking-[0.12em]'>Academic Atelier</p>
            </div>
          </Link>
        </div>
      </header>

      {/* ── Content ──────────────────────────────────────── */}
      <div className='rc-container py-16 lg:py-24'>
        <div className='grid gap-16 lg:grid-cols-[1fr_420px] lg:items-start'>
          {/* Left: value prop */}
          <section className='space-y-10'>
            <div className='space-y-5'>
              <span className='rc-badge rc-badge-info'>Private student workspace</span>
              <h1
                className='rc-display'
                style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(36px, 5vw, 64px)' }}
              >
                One login for the full academic operating system.
              </h1>
              <p className='rc-body-lg max-w-xl'>
                Students can jump into classes, doubts, homework, fees, and performance tracking without waiting on a
                heavy client-side app shell.
              </p>
            </div>

            <div className='grid gap-4 sm:grid-cols-3'>
              {loginBenefits.map((item) => (
                <article key={item.title} className='rc-card p-5'>
                  <div
                    className='mb-4 grid h-10 w-10 place-items-center rounded-[10px] bg-[var(--rc-surface-muted)] text-[var(--rc-heading)]'
                    aria-hidden='true'
                  >
                    <item.icon className='h-5 w-5' />
                  </div>
                  <h2 className='rc-section-heading mb-2'>{item.title}</h2>
                  <p className='rc-caption'>{item.description}</p>
                </article>
              ))}
            </div>
          </section>

          {/* Right: login card */}
          <Card className='sticky top-24'>
            <CardHeader>
              <CardTitle className='rc-feature-title'>Welcome back</CardTitle>
              <CardDescription>Sign in to continue to your dashboard and learning tools.</CardDescription>
            </CardHeader>
            <CardContent className='space-y-5'>
              <LoginForm />
              <p className='rc-micro text-center'>Optimized for secure, mobile-first student access.</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}
