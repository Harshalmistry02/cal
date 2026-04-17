'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { appRoutes } from '@/lib/routes';

export default function StudentError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main id='main-content' className='flex min-h-[70vh] items-center justify-center py-10'>
      <div className='w-full max-w-md text-center'>
        <div
          className='mx-auto mb-8 grid h-14 w-14 place-items-center rounded-[14px] bg-[var(--rc-surface-muted)] text-[var(--rc-heading)]'
          aria-hidden='true'
        >
          <AlertTriangle className='h-6 w-6' />
        </div>

        <h1
          className='rc-feature-title mb-3'
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Unable to load the student workspace
        </h1>

        <p className='rc-body-text mx-auto mb-8 max-w-sm'>
          Something interrupted the current view. You can retry the route or return to the dashboard.
        </p>

        <div className='flex flex-wrap justify-center gap-3'>
          <Button type='button' onClick={reset}>
            Retry
          </Button>
          <Button variant='ghost' asChild>
            <Link href={appRoutes.student.dashboard}>Back to dashboard</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
