'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BarChart3,
  Brain,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  GraduationCap,
  Menu,
  ShieldCheck,
  X,
} from 'lucide-react';
import CountUp from '@/components/count-up';
import { Button } from '@/components/ui/button';
import { appRoutes } from '@/lib/routes';
import { absoluteUrl, siteConfig } from '@/lib/site-config';
import { cn } from '@/lib/utils';
import Reveal from '@/features/marketing/components/reveal';

const featureCards = [
  {
    icon: CalendarDays,
    title: 'Operationally Fast',
    description:
      'Server-rendered dashboards, static marketing content, and cache-friendly routes keep the portal quick on every device.',
  },
  {
    icon: Brain,
    title: 'Learning-Centered',
    description:
      'Students move from doubt solving to notes, tests, attendance, and homework without digging through cluttered menus.',
  },
  {
    icon: ShieldCheck,
    title: 'Private by Default',
    description:
      'Authenticated student routes are intentionally excluded from indexing while public pages stay crawlable and share-ready.',
  },
] as const;

const impactStats = [
  { value: '11', label: 'student workflows covered' },
  { value: '0', label: 'marketing-page client JS required' },
  { value: '60m', label: 'default content revalidation window' },
] as const;

const faqItems = [
  {
    question: 'What can students manage inside EduCare?',
    answer:
      'Classes, attendance, tests, notes, homework, fees, syllabus progress, doubts, and notices from one workspace.',
  },
  {
    question: 'Is the portal optimized for mobile students?',
    answer:
      'Yes. The layout is responsive, keyboard-friendly, and designed to keep critical tasks visible on smaller screens.',
  },
  {
    question: 'How is SEO handled for private pages?',
    answer:
      'Public pages are discoverable, while login and student portal routes are marked noindex to protect private content.',
  },
] as const;

const checkItems = [
  'Accessible navigation with keyboard-visible focus styles',
  'Search-friendly metadata, sitemap, robots, and social previews',
  'Private portal sections intentionally excluded from indexing',
];

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'EducationalOrganization',
  name: siteConfig.name,
  description: siteConfig.description,
  url: siteConfig.url,
  sameAs: [],
  makesOffer: {
    '@type': 'Offer',
    category: 'Education platform',
    availability: 'https://schema.org/InStock',
    url: absoluteUrl(appRoutes.login),
  },
};

export default function MarketingHomePage() {
  const [mobileNavOpen, setMobileNavOpen] = React.useState(false);
  const menuButtonRef = React.useRef<HTMLButtonElement>(null);

  React.useEffect(() => {
    if (!mobileNavOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileNavOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [mobileNavOpen]);

  const closeMobileNav = () => setMobileNavOpen(false);

  return (
    <>
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />

      <main id='main-content' className='min-h-screen bg-[var(--rc-page-bg)]'>
        {/* ── Nav ─────────────────────────────────────────────────── */}
        <header className='rc-topbar-edge sticky top-0 z-50 bg-[var(--rc-topbar-bg)] backdrop-blur-md'>
          <div className='rc-container flex h-[60px] items-center justify-between gap-4'>
            <Link href={appRoutes.home} className='inline-flex items-center gap-3' aria-label={`${siteConfig.name} home`}>
              <div
                className='grid h-9 w-9 place-items-center rounded-[10px] bg-[var(--rc-brand-bg)] text-[var(--rc-brand-fg)]'
                aria-hidden='true'
              >
                <GraduationCap className='h-4 w-4' />
              </div>
              <div>
                <p className='text-[15px] font-bold leading-none text-[var(--rc-heading)]'>{siteConfig.name}</p>
                <p className='rc-micro mt-0.5 uppercase tracking-[0.12em]'>Academic Atelier</p>
              </div>
            </Link>

            <nav aria-label='Primary' className='hidden items-center gap-6 sm:flex'>
              <Link href='#features' className='rc-nav-link'>
                Features
              </Link>
              <Link href='#faq' className='rc-nav-link'>
                FAQ
              </Link>
              <Button asChild size='sm'>
                <Link href={appRoutes.login}>
                  Student Login
                  <ArrowRight className='h-3.5 w-3.5' aria-hidden='true' />
                </Link>
              </Button>
            </nav>

            <div className='flex items-center gap-1 sm:hidden'>
              <Button asChild size='sm'>
                <Link href={appRoutes.login}>Login</Link>
              </Button>
              <button
                ref={menuButtonRef}
                type='button'
                className='grid h-11 w-11 place-items-center rounded-[8px] text-[var(--rc-heading)] transition-colors duration-150 hover:bg-[var(--rc-surface-muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--rc-focus)]'
                aria-expanded={mobileNavOpen}
                aria-controls='mobile-nav'
                aria-label={mobileNavOpen ? 'Close menu' : 'Open menu'}
                onClick={() => setMobileNavOpen((previous) => !previous)}
              >
                <span className='relative block h-5 w-5' aria-hidden='true'>
                  <Menu
                    className={cn(
                      'absolute inset-0 h-5 w-5 transition-[opacity,transform] duration-200',
                      mobileNavOpen ? 'rotate-90 scale-75 opacity-0' : 'rotate-0 scale-100 opacity-100',
                    )}
                  />
                  <X
                    className={cn(
                      'absolute inset-0 h-5 w-5 transition-[opacity,transform] duration-200',
                      mobileNavOpen ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-75 opacity-0',
                    )}
                  />
                </span>
              </button>
            </div>
          </div>

          <div
            id='mobile-nav'
            className={cn(
              'rc-topbar-edge bg-[var(--rc-surface)] px-6 pb-4 pt-2 sm:hidden',
              mobileNavOpen ? 'block animate-[rc-fade-up_0.2s_ease_both]' : 'hidden',
            )}
          >
            <nav aria-label='Mobile primary' className='flex flex-col'>
              <Link
                href='#features'
                onClick={closeMobileNav}
                className='flex min-h-[44px] items-center text-sm font-medium text-[var(--rc-heading)]'
              >
                Features
              </Link>
              <Link
                href='#faq'
                onClick={closeMobileNav}
                className='flex min-h-[44px] items-center text-sm font-medium text-[var(--rc-heading)]'
              >
                FAQ
              </Link>
              <Button asChild className='mt-2 w-full'>
                <Link href={appRoutes.login} onClick={closeMobileNav}>
                  Open Student Portal
                  <ArrowRight className='h-4 w-4' aria-hidden='true' />
                </Link>
              </Button>
            </nav>
          </div>
        </header>

        {/* ── Hero ─────────────────────────────────────────────────── */}
        <section className='rc-section rc-container'>
          <div className='mx-auto max-w-[720px] text-center'>
            <span className='rc-badge rc-badge-info mb-8 inline-flex'>
              Modern student experience · server-rendered by default
            </span>

            <h1 className='rc-display mb-6'>One portal for classes, progress, and academic momentum.</h1>

            <p className='rc-body-lg mx-auto mb-10 max-w-[520px]'>
              EduCare gives students a private, fast-loading workspace for learning workflows while keeping the public
              entry experience clean, indexable, and shareable.
            </p>

            <div className='flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center'>
              <Button size='lg' asChild>
                <Link href={appRoutes.login}>
                  Open Student Portal
                  <ArrowRight className='h-4 w-4' aria-hidden='true' />
                </Link>
              </Button>
              <Button size='lg' variant='ghost' asChild>
                <Link href='#features'>Explore Capabilities</Link>
              </Button>
            </div>
          </div>

          {/* ── Stats ─── */}
          <dl className='mx-auto mt-16 grid max-w-3xl gap-px overflow-hidden rounded-[12px] [box-shadow:var(--rc-shadow-card)] sm:mt-20 sm:grid-cols-3'>
            {impactStats.map((item) => (
              <div
                key={item.label}
                className='flex flex-col items-center gap-1 bg-[var(--rc-surface)] px-8 py-6 text-center'
              >
                <dt className='rc-micro uppercase tracking-[0.10em]'>{item.label}</dt>
                <dd className='rc-stat-value mt-1'>
                  <span aria-hidden='true'>
                    <CountUp value={item.value} />
                  </span>
                  <span className='sr-only'>{item.value}</span>
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* ── Divider ──────────────────────────────────────────────── */}
        <hr className='rc-divider rc-container' />

        {/* ── Features ─────────────────────────────────────────────── */}
        <section id='features' aria-labelledby='features-title' className='rc-section rc-container'>
          <div className='mb-12 text-center'>
            <p className='rc-kicker mb-3'>Why It Scales</p>
            <h2 id='features-title' className='rc-section-title mx-auto max-w-2xl'>
              Built for a SaaS-grade operating model
            </h2>
            <p className='rc-body-text mx-auto mt-4 max-w-xl'>
              The architecture separates public SEO content, auth flows, and private student experiences so each surface
              can be optimized independently.
            </p>
          </div>

          <div className='grid gap-6 lg:grid-cols-3'>
            {featureCards.map((item, index) => (
              <Reveal key={item.title} delay={index * 90} className='h-full'>
                <article className='rc-card rc-card-clickable flex h-full flex-col gap-5 p-6'>
                  <div
                    className='grid h-11 w-11 place-items-center rounded-[10px] bg-[var(--rc-surface-muted)] text-[var(--rc-heading)]'
                    aria-hidden='true'
                  >
                    <item.icon className='h-5 w-5' />
                  </div>
                  <div>
                    <h3 className='rc-feature-title mb-2'>{item.title}</h3>
                    <p className='rc-body-text'>{item.description}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ── Value Snapshot ───────────────────────────────────────── */}
        <section aria-labelledby='value-title' className='rc-section bg-[var(--rc-surface-muted)]'>
          <div className='rc-container'>
            <div className='grid gap-12 lg:grid-cols-2 lg:items-center'>
              <div>
                <p className='rc-kicker mb-4'>Student Value Snapshot</p>
                <h2 id='value-title' className='rc-section-title mb-4'>
                  Fast enough for daily study habits
                </h2>
                <p className='rc-body-text mb-8'>
                  Timetable, deadlines, notices, and performance insights render quickly without waiting for a
                  client-side API roundtrip.
                </p>

                <ul className='space-y-4' role='list'>
                  {checkItems.map((item) => (
                    <li key={item} className='flex items-start gap-3'>
                      <CheckCircle2 className='mt-0.5 h-5 w-5 shrink-0 text-[var(--rc-heading)]' aria-hidden='true' />
                      <p className='rc-body-text'>{item}</p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className='grid gap-4 sm:grid-cols-2'>
                <Reveal className='h-full'>
                  <div className='rc-card h-full p-6'>
                    <div
                      className='mb-4 grid h-10 w-10 place-items-center rounded-[8px] bg-[var(--rc-surface-muted)] text-[var(--rc-heading)]'
                      aria-hidden='true'
                    >
                      <BarChart3 className='h-5 w-5' />
                    </div>
                    <h3 className='rc-section-heading mb-2'>Smarter delivery</h3>
                    <p className='rc-caption'>
                      Server components reduce hydration overhead on content-heavy student routes.
                    </p>
                  </div>
                </Reveal>

                <Reveal delay={80} className='h-full'>
                  <div className='rc-card h-full p-6'>
                    <div
                      className='mb-4 grid h-10 w-10 place-items-center rounded-[8px] bg-[var(--rc-surface-muted)] text-[var(--rc-heading)]'
                      aria-hidden='true'
                    >
                      <ShieldCheck className='h-5 w-5' />
                    </div>
                    <h3 className='rc-section-heading mb-2'>Safer defaults</h3>
                    <p className='rc-caption'>
                      Security headers and noindex rules protect the private portal surface area.
                    </p>
                  </div>
                </Reveal>

                <Reveal delay={160} className='sm:col-span-2'>
                  <div className='rc-card p-6'>
                    <div className='flex items-center justify-between gap-4'>
                      <p className='rc-section-heading'>Dashboard overview</p>
                      <span className='rc-badge rc-badge-success'>Static + cacheable</span>
                    </div>
                    <p className='rc-caption mt-3'>
                      Dashboard renders are static-first and cached so repeat visits feel instant.
                    </p>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* ── FAQ ──────────────────────────────────────────────────── */}
        <section id='faq' aria-labelledby='faq-title' className='rc-section rc-container'>
          <div className='mb-12 text-center'>
            <p className='rc-kicker mb-3'>FAQ</p>
            <h2 id='faq-title' className='rc-section-title mx-auto max-w-2xl'>
              Common questions from teams launching student portals
            </h2>
          </div>

          <div className='mx-auto max-w-3xl space-y-3'>
            {faqItems.map((item) => (
              <details key={item.question} className='rc-card group overflow-hidden'>
                <summary className='flex min-h-[64px] cursor-pointer list-none items-center justify-between gap-4 p-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--rc-focus)] [&::-webkit-details-marker]:hidden'>
                  <h3 className='rc-section-heading pr-2'>{item.question}</h3>
                  <ChevronDown
                    className='h-4 w-4 shrink-0 text-[var(--rc-meta)] transition-transform duration-200 group-open:rotate-180'
                    aria-hidden='true'
                  />
                </summary>
                <div className='px-6 pb-6'>
                  <p className='rc-body-text'>{item.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </section>

        {/* ── Footer CTA ───────────────────────────────────────────── */}
        <section aria-labelledby='cta-title' className='rc-section [box-shadow:0_-1px_0_var(--rc-border)]'>
          <div className='rc-container text-center'>
            <h2 id='cta-title' className='rc-section-title mx-auto mb-6 max-w-lg'>
              Ready to give students a better workspace?
            </h2>
            <Button size='lg' asChild>
              <Link href={appRoutes.login}>
                Get Started Free
                <ArrowRight className='h-4 w-4' aria-hidden='true' />
              </Link>
            </Button>
          </div>
        </section>

        {/* ── Footer ───────────────────────────────────────────────── */}
        <footer className='py-8 [box-shadow:0_-1px_0_var(--rc-border)]'>
          <div className='rc-container flex flex-wrap items-center justify-between gap-4'>
            <div className='flex items-center gap-2'>
              <div
                className='grid h-7 w-7 place-items-center rounded-[6px] bg-[var(--rc-brand-bg)] text-[var(--rc-brand-fg)]'
                aria-hidden='true'
              >
                <GraduationCap className='h-3.5 w-3.5' />
              </div>
              <p className='rc-caption font-semibold text-[var(--rc-heading)]'>{siteConfig.name}</p>
            </div>
            <p className='rc-micro'>
              &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
            </p>
          </div>
        </footer>
      </main>
    </>
  );
}
