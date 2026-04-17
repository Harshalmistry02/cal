import Link from 'next/link';
import {
  ArrowRight,
  BarChart3,
  Brain,
  CalendarDays,
  CheckCircle2,
  GraduationCap,
  ShieldCheck,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { appRoutes } from '@/lib/routes';
import { absoluteUrl, siteConfig } from '@/lib/site-config';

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
        <header className='sticky top-0 z-50 border-b border-[rgba(34,42,53,0.08)] bg-white/90 backdrop-blur-md'>
          <div className='rc-container flex h-[60px] items-center justify-between'>
            <Link href={appRoutes.home} className='inline-flex items-center gap-3'>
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

            <nav aria-label='Primary' className='flex items-center gap-2'>
              <Button variant='ghost' asChild size='sm'>
                <Link href='#faq'>FAQ</Link>
              </Button>
              <Button asChild size='sm'>
                <Link href={appRoutes.login}>
                  Student Login
                  <ArrowRight className='h-3.5 w-3.5' aria-hidden='true' />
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

            <h1
              className='rc-display mb-6'
              style={{ fontFamily: 'var(--font-display)' }}
            >
              One portal for classes, progress, and academic momentum.
            </h1>

            <p className='rc-body-lg mx-auto mb-10 max-w-[520px]'>
              EduCare gives students a private, fast-loading workspace for learning workflows while keeping the public
              entry experience clean, indexable, and shareable.
            </p>

            <div className='flex flex-wrap items-center justify-center gap-3'>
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
          <dl className='mx-auto mt-20 grid max-w-3xl gap-px overflow-hidden rounded-[12px] [box-shadow:var(--rc-shadow-card)] sm:grid-cols-3'>
            {impactStats.map((item) => (
              <div
                key={item.label}
                className='flex flex-col items-center gap-1 bg-[var(--rc-surface)] px-8 py-6 text-center'
              >
                <dt className='rc-micro uppercase tracking-[0.10em]'>{item.label}</dt>
                <dd
                  className='mt-1 text-[40px] font-bold leading-none text-[var(--rc-heading)]'
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* ── Divider ──────────────────────────────────────────────── */}
        <hr className='rc-divider rc-container' />

        {/* ── Features ─────────────────────────────────────────────── */}
        <section id='features' className='rc-section rc-container'>
          <div className='mb-12 text-center'>
            <p className='rc-kicker mb-3'>Why It Scales</p>
            <h2
              className='rc-section-title mx-auto max-w-2xl'
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Built for a SaaS-grade operating model
            </h2>
            <p className='rc-body-text mx-auto mt-4 max-w-xl'>
              The architecture separates public SEO content, auth flows, and private student experiences so each surface
              can be optimized independently.
            </p>
          </div>

          <div className='grid gap-6 lg:grid-cols-3'>
            {featureCards.map((item) => (
              <article
                key={item.title}
                className='rc-card rc-card-clickable flex flex-col gap-5 p-6'
              >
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
            ))}
          </div>
        </section>

        {/* ── Value Snapshot ───────────────────────────────────────── */}
        <section className='rc-section bg-[var(--rc-surface-muted)]'>
          <div className='rc-container'>
            <div className='grid gap-12 lg:grid-cols-2 lg:items-center'>
              <div>
                <p className='rc-kicker mb-4'>Student Value Snapshot</p>
                <h2
                  className='rc-section-title mb-4'
                  style={{ fontFamily: 'var(--font-display)', fontSize: '40px' }}
                >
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
                <div className='rc-card p-6'>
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

                <div className='rc-card p-6'>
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

                <div className='sm:col-span-2 rc-card p-6'>
                  <div className='flex items-center justify-between gap-4'>
                    <p className='rc-section-heading'>Dashboard overview</p>
                    <span className='rc-badge rc-badge-success'>Static + cacheable</span>
                  </div>
                  <p className='rc-caption mt-3'>
                    Dashboard renders are static-first and cached so repeat visits feel instant.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── FAQ ──────────────────────────────────────────────────── */}
        <section id='faq' className='rc-section rc-container'>
          <div className='mb-12 text-center'>
            <p className='rc-kicker mb-3'>FAQ</p>
            <h2
              className='rc-section-title mx-auto max-w-2xl'
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Common questions from teams launching student portals
            </h2>
          </div>

          <div className='grid gap-6 lg:grid-cols-3'>
            {faqItems.map((item) => (
              <article key={item.question} className='rc-card p-6'>
                <h3 className='rc-section-heading mb-3'>{item.question}</h3>
                <p className='rc-body-text'>{item.answer}</p>
              </article>
            ))}
          </div>
        </section>

        {/* ── Footer CTA ───────────────────────────────────────────── */}
        <section className='rc-section border-t border-[rgba(34,42,53,0.08)]'>
          <div className='rc-container text-center'>
            <h2
              className='rc-section-title mx-auto mb-6 max-w-lg'
              style={{ fontFamily: 'var(--font-display)', fontSize: '36px' }}
            >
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
        <footer className='border-t border-[rgba(34,42,53,0.08)] py-8'>
          <div className='rc-container flex flex-wrap items-center justify-between gap-4'>
            <div className='flex items-center gap-2'>
              <div
                className='grid h-7 w-7 place-items-center rounded-[6px] bg-[var(--rc-heading)] text-white'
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
