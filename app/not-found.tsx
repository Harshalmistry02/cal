import Link from 'next/link';
import { Compass } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { appRoutes } from '@/lib/routes';

export default function NotFound() {
  return (
    <main
      id='main-content'
      className='flex min-h-screen items-center justify-center bg-[var(--rc-page-bg)] px-4 py-10'
    >
      <div className='w-full max-w-md text-center'>
        {/* Icon */}
        <div
          className='mx-auto mb-8 grid h-16 w-16 place-items-center rounded-[16px] bg-[var(--rc-surface-muted)] text-[var(--rc-heading)]'
          aria-hidden='true'
        >
          <Compass className='h-7 w-7' />
        </div>

        {/* Heading */}
        <h1
          className='rc-feature-title mb-3'
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Page not found
        </h1>

        <p className='rc-body-text mx-auto mb-8 max-w-sm'>
          The page you requested is unavailable or may have been moved into a different part of the portal.
        </p>

        <div className='flex flex-wrap justify-center gap-3'>
          <Button asChild>
            <Link href={appRoutes.home}>Go to home</Link>
          </Button>
          <Button variant='ghost' asChild>
            <Link href={appRoutes.login}>Open login</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
