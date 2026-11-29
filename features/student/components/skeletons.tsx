import * as React from 'react';

import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';

function SkeletonPage({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      role='status'
      aria-live='polite'
      aria-busy='true'
      className={cn('space-y-6 md:space-y-8', className)}
    >
      <span className='sr-only'>Loading page content…</span>
      {children}
    </div>
  );
}

export function PageHeaderSkeleton({ actions = false }: { actions?: boolean }) {
  return (
    <div className='mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between'>
      <div className='w-full space-y-2'>
        <Skeleton className='h-3 w-28' />
        <Skeleton className='h-7 w-56 max-w-full' />
        <Skeleton className='h-4 w-full max-w-xl' />
      </div>
      {actions ? (
        <div className='flex w-full gap-2 sm:w-auto'>
          <Skeleton className='h-11 w-full rounded-[8px] sm:h-10 sm:w-32' />
          <Skeleton className='h-11 w-full rounded-[8px] sm:h-10 sm:w-36' />
        </div>
      ) : null}
    </div>
  );
}

export function MetricGridSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div className='grid gap-4 md:grid-cols-2 xl:grid-cols-4'>
      {Array.from({ length: count }).map((_, index) => (
        <Skeleton key={index} className='h-[108px] w-full rounded-[12px]' />
      ))}
    </div>
  );
}

export function BarChartSkeleton() {
  const heights = [42, 68, 54, 88];

  return (
    <div className='rc-card p-6'>
      <Skeleton className='h-5 w-44' />
      <div className='mt-6 flex h-48 items-end gap-2'>
        {heights.map((height, index) => (
          <div key={index} className='flex h-full flex-1 flex-col justify-end gap-2'>
            <Skeleton className='h-3 w-6 self-center' />
            <Skeleton className='w-full rounded-t-[6px]' style={{ height: `${height}%` }} />
            <Skeleton className='h-3 w-8 self-center' />
          </div>
        ))}
      </div>
      <Skeleton className='mt-4 h-10 w-full rounded-[8px]' />
    </div>
  );
}

export function TableSkeleton({ rows = 4, columns = 4 }: { rows?: number; columns?: number }) {
  return (
    <div className='rc-card overflow-hidden'>
      <div className='flex items-center justify-between p-5'>
        <Skeleton className='h-5 w-40' />
        <Skeleton className='h-8 w-24 rounded-[8px]' />
      </div>
      <div className='space-y-0'>
        <div className='grid gap-4 bg-[var(--rc-surface-muted)] px-4 py-3' style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}>
          {Array.from({ length: columns }).map((_, index) => (
            <Skeleton key={index} className='h-3 w-full' />
          ))}
        </div>
        {Array.from({ length: rows }).map((_, rowIndex) => (
          <div
            key={rowIndex}
            className='grid gap-4 border-t border-[var(--rc-border)] px-4 py-4'
            style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
          >
            {Array.from({ length: columns }).map((_, columnIndex) => (
              <Skeleton key={columnIndex} className='h-4 w-full' />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function DashboardSkeleton() {
  return (
    <SkeletonPage>
      <PageHeaderSkeleton actions />
      <div className='grid gap-4 lg:grid-cols-3'>
        <div className='rc-card space-y-5 p-5 lg:col-span-2'>
          <div className='space-y-2'>
            <Skeleton className='h-6 w-64' />
            <Skeleton className='h-4 w-full max-w-md' />
          </div>
          <div className='grid gap-3 md:grid-cols-2'>
            {Array.from({ length: 2 }).map((_, index) => (
              <div key={index} className='space-y-3 rounded-[12px] p-4 [box-shadow:var(--rc-ring)_0px_0px_0px_1px]'>
                <div className='flex items-center justify-between'>
                  <Skeleton className='h-6 w-28 rounded-full' />
                  <Skeleton className='h-3 w-16' />
                </div>
                <Skeleton className='h-5 w-48' />
                <Skeleton className='h-1.5 w-full rounded-full' />
                <Skeleton className='h-10 w-full rounded-[8px]' />
              </div>
            ))}
          </div>
        </div>
        <div className='rc-card space-y-4 p-5'>
          <Skeleton className='h-5 w-40' />
          <Skeleton className='h-4 w-full' />
          <Skeleton className='h-4 w-4/5' />
          <Skeleton className='h-10 w-full rounded-[8px]' />
        </div>
      </div>
      <MetricGridSkeleton />
      <div className='grid gap-4 xl:grid-cols-3'>
        <div className='rc-card space-y-4 p-5 xl:col-span-2'>
          <Skeleton className='h-5 w-40' />
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className='flex items-center gap-3'>
              <Skeleton className='h-4 w-16' />
              <Skeleton className='h-10 w-1 rounded-full' />
              <div className='flex-1 space-y-2'>
                <Skeleton className='h-4 w-2/3' />
                <Skeleton className='h-3 w-1/3' />
              </div>
              <Skeleton className='h-6 w-20 rounded-full' />
            </div>
          ))}
        </div>
        <div className='rc-card space-y-3 p-5'>
          <Skeleton className='h-5 w-36' />
          {Array.from({ length: 3 }).map((_, index) => (
            <Skeleton key={index} className='h-20 w-full rounded-[8px]' />
          ))}
        </div>
      </div>
      <BarChartSkeleton />
    </SkeletonPage>
  );
}

export function AttendanceSkeleton() {
  return (
    <SkeletonPage>
      <PageHeaderSkeleton actions />
      <div className='grid gap-4 xl:grid-cols-[320px_1fr]'>
        <div className='space-y-4'>
          <div className='rc-card flex flex-col items-center gap-4 p-5'>
            <Skeleton className='h-40 w-40 rounded-full' />
            <Skeleton className='h-4 w-4/5' />
            <div className='grid w-full grid-cols-3 gap-2'>
              {Array.from({ length: 3 }).map((_, index) => (
                <Skeleton key={index} className='h-16 w-full rounded-[8px]' />
              ))}
            </div>
          </div>
          <div className='rc-card space-y-3 p-5'>
            <Skeleton className='h-5 w-40' />
            {Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className='space-y-2'>
                <div className='flex justify-between'>
                  <Skeleton className='h-5 w-24 rounded-full' />
                  <Skeleton className='h-4 w-10' />
                </div>
                <Skeleton className='h-1.5 w-full rounded-full' />
                <Skeleton className='h-3 w-28' />
              </div>
            ))}
          </div>
        </div>
        <div className='space-y-4'>
          <div className='rc-card p-5'>
            <Skeleton className='h-5 w-36' />
            <div className='mt-5 grid grid-cols-7 gap-2'>
              {Array.from({ length: 35 }).map((_, index) => (
                <Skeleton key={index} className='h-10 w-full rounded-[8px]' />
              ))}
            </div>
          </div>
          <div className='rc-card space-y-3 p-5'>
            <Skeleton className='h-5 w-40' />
            {Array.from({ length: 4 }).map((_, index) => (
              <Skeleton key={index} className='h-20 w-full rounded-[8px]' />
            ))}
          </div>
        </div>
      </div>
    </SkeletonPage>
  );
}

export function FeesSkeleton() {
  return (
    <SkeletonPage>
      <PageHeaderSkeleton />
      <Skeleton className='h-16 w-full rounded-[12px]' />
      <div className='grid gap-4 xl:grid-cols-4'>
        <div className='rc-card space-y-4 p-5 xl:col-span-2'>
          <Skeleton className='h-5 w-36' />
          <Skeleton className='h-10 w-44' />
          <div className='grid gap-2 md:grid-cols-2'>
            <Skeleton className='h-20 w-full rounded-[8px]' />
            <Skeleton className='h-20 w-full rounded-[8px]' />
          </div>
        </div>
        <div className='rc-card space-y-4 p-5'>
          <Skeleton className='h-5 w-32' />
          <Skeleton className='h-8 w-40' />
          <Skeleton className='h-1.5 w-full rounded-full' />
          <Skeleton className='h-3 w-40' />
        </div>
        <div className='rc-card space-y-4 p-5'>
          <Skeleton className='h-5 w-32' />
          <Skeleton className='h-11 w-11 rounded-full' />
          <Skeleton className='h-4 w-full' />
          <Skeleton className='h-10 w-full rounded-[8px]' />
        </div>
      </div>
      <div className='grid gap-4 xl:grid-cols-[2fr_1fr]'>
        <div className='rc-card space-y-3 p-5'>
          <Skeleton className='h-5 w-44' />
          {Array.from({ length: 3 }).map((_, index) => (
            <Skeleton key={index} className='h-16 w-full rounded-[10px]' />
          ))}
          <Skeleton className='h-10 w-full rounded-[8px]' />
        </div>
        <TableSkeleton rows={4} columns={2} />
      </div>
    </SkeletonPage>
  );
}

export function HomeworkSkeleton() {
  return (
    <SkeletonPage>
      <PageHeaderSkeleton />
      <div className='flex flex-wrap gap-2'>
        {Array.from({ length: 4 }).map((_, index) => (
          <Skeleton key={index} className='h-10 w-20 rounded-[8px]' />
        ))}
      </div>
      <div className='grid gap-4 xl:grid-cols-[360px_1fr]'>
        <div className='space-y-3'>
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className='rc-card space-y-3 p-4'>
              <div className='flex justify-between'>
                <Skeleton className='h-5 w-28 rounded-full' />
                <Skeleton className='h-6 w-20 rounded-full' />
              </div>
              <Skeleton className='h-4 w-4/5' />
              <Skeleton className='h-3 w-32' />
              <Skeleton className='h-1.5 w-full rounded-full' />
            </div>
          ))}
        </div>
        <div className='rc-card space-y-5 p-5'>
          <Skeleton className='h-5 w-28 rounded-full' />
          <Skeleton className='h-7 w-3/4' />
          <div className='grid gap-2 md:grid-cols-3'>
            {Array.from({ length: 3 }).map((_, index) => (
              <Skeleton key={index} className='h-9 w-full rounded-[8px]' />
            ))}
          </div>
          <Skeleton className='h-4 w-full' />
          <Skeleton className='h-4 w-5/6' />
          <Skeleton className='h-4 w-2/3' />
          <Skeleton className='h-28 w-full rounded-[10px]' />
          <Skeleton className='h-10 w-full rounded-[8px]' />
        </div>
      </div>
    </SkeletonPage>
  );
}

export function NotesSkeleton() {
  return (
    <SkeletonPage>
      <PageHeaderSkeleton actions />
      <div className='grid gap-4 lg:grid-cols-3'>
        {Array.from({ length: 3 }).map((_, index) => (
          <div key={index} className='rc-card space-y-4 p-5'>
            <div className='flex justify-between'>
              <Skeleton className='h-5 w-28 rounded-full' />
              <Skeleton className='h-3 w-14' />
            </div>
            <Skeleton className='h-6 w-full' />
            <Skeleton className='h-4 w-full' />
            <Skeleton className='h-4 w-4/5' />
            <div className='flex justify-between'>
              <Skeleton className='h-3 w-16' />
              <Skeleton className='h-8 w-24 rounded-[8px]' />
            </div>
          </div>
        ))}
      </div>
      <div className='space-y-3'>
        <Skeleton className='h-6 w-36' />
        <TableSkeleton rows={4} columns={5} />
      </div>
    </SkeletonPage>
  );
}

export function SubjectsSkeleton() {
  return (
    <SkeletonPage>
      <PageHeaderSkeleton />
      <div className='grid gap-4 lg:grid-cols-2'>
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className='rc-card space-y-4 p-5'>
            <div className='flex justify-between'>
              <Skeleton className='h-5 w-28 rounded-full' />
              <Skeleton className='h-4 w-24' />
            </div>
            <Skeleton className='h-6 w-40' />
            <div className='grid gap-3 md:grid-cols-3'>
              {Array.from({ length: 3 }).map((_, inner) => (
                <Skeleton key={inner} className='h-16 w-full rounded-[8px]' />
              ))}
            </div>
            <div className='space-y-2'>
              <div className='flex justify-between'>
                <Skeleton className='h-3 w-20' />
                <Skeleton className='h-3 w-10' />
              </div>
              <Skeleton className='h-1.5 w-full rounded-full' />
            </div>
          </div>
        ))}
      </div>
    </SkeletonPage>
  );
}

export function TestsSkeleton() {
  return (
    <SkeletonPage>
      <PageHeaderSkeleton />
      <div className='grid gap-4 xl:grid-cols-[2fr_1fr]'>
        <div className='space-y-4'>
          {Array.from({ length: 2 }).map((_, index) => (
            <div key={index} className='rc-card space-y-4 p-5'>
              <div className='flex justify-between'>
                <div className='space-y-2'>
                  <Skeleton className='h-5 w-28 rounded-full' />
                  <Skeleton className='h-6 w-64' />
                  <Skeleton className='h-4 w-32' />
                </div>
                <Skeleton className='h-6 w-28 rounded-full' />
              </div>
              <div className='flex gap-2'>
                {Array.from({ length: 3 }).map((_, inner) => (
                  <Skeleton key={inner} className='h-6 w-24 rounded-full' />
                ))}
              </div>
              <div className='flex justify-between border-t border-[var(--rc-border)] pt-3'>
                <Skeleton className='h-4 w-40' />
                <Skeleton className='h-10 w-28 rounded-[8px]' />
              </div>
            </div>
          ))}
        </div>
        <div className='space-y-4'>
          <div className='rc-card space-y-4 p-5'>
            <Skeleton className='h-5 w-36' />
            {Array.from({ length: 2 }).map((_, index) => (
              <Skeleton key={index} className='h-44 w-full rounded-[10px]' />
            ))}
          </div>
          <Skeleton className='h-24 w-full rounded-[12px]' />
        </div>
      </div>
    </SkeletonPage>
  );
}

export function TimetableSkeleton() {
  return (
    <SkeletonPage>
      <PageHeaderSkeleton actions />
      <div className='flex flex-wrap gap-2'>
        {Array.from({ length: 6 }).map((_, index) => (
          <Skeleton key={index} className='h-10 w-16 rounded-[8px]' />
        ))}
      </div>
      <div className='rc-card space-y-3 p-5'>
        <Skeleton className='h-5 w-40' />
        {Array.from({ length: 5 }).map((_, index) => (
          <Skeleton key={index} className='h-24 w-full rounded-[10px]' />
        ))}
      </div>
    </SkeletonPage>
  );
}

export function SyllabusSkeleton() {
  return (
    <SkeletonPage>
      <PageHeaderSkeleton actions />
      <div className='flex flex-wrap gap-2'>
        {Array.from({ length: 4 }).map((_, index) => (
          <Skeleton key={index} className='h-7 w-24 rounded-full' />
        ))}
      </div>
      <div className='space-y-3'>
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className='rc-card space-y-3 p-5'>
            <div className='flex justify-between'>
              <div className='space-y-2'>
                <Skeleton className='h-6 w-64' />
                <Skeleton className='h-3 w-40' />
              </div>
              <Skeleton className='h-6 w-24 rounded-full' />
            </div>
            <Skeleton className='h-12 w-full rounded-[8px]' />
          </div>
        ))}
      </div>
    </SkeletonPage>
  );
}

export function BatchSkeleton() {
  return (
    <SkeletonPage>
      <PageHeaderSkeleton />
      <div className='rc-card grid gap-6 p-5 md:grid-cols-2'>
        <div className='space-y-3'>
          <Skeleton className='h-4 w-48' />
          <Skeleton className='h-5 w-40' />
          <Skeleton className='h-32 w-full rounded-[10px]' />
        </div>
        <div className='rc-card space-y-3 p-5'>
          <Skeleton className='h-5 w-40' />
          <Skeleton className='h-4 w-full' />
          <Skeleton className='h-3 w-28' />
          <Skeleton className='h-10 w-full rounded-[8px]' />
        </div>
      </div>
      <div className='grid gap-4 md:grid-cols-2'>
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className='rc-card space-y-3 p-4'>
            <div className='flex justify-between'>
              <Skeleton className='h-5 w-28 rounded-full' />
              <Skeleton className='h-4 w-10' />
            </div>
            <Skeleton className='h-5 w-40' />
            <Skeleton className='h-1.5 w-full rounded-full' />
            <Skeleton className='h-3 w-32' />
          </div>
        ))}
      </div>
      <BarChartSkeleton />
    </SkeletonPage>
  );
}

export function DoubtsSkeleton() {
  return (
    <SkeletonPage>
      <PageHeaderSkeleton actions />
      <div className='rc-card space-y-4 p-5'>
        <Skeleton className='h-5 w-32' />
        <div className='grid gap-2 md:grid-cols-3'>
          {Array.from({ length: 3 }).map((_, index) => (
            <Skeleton key={index} className='h-10 w-full rounded-[8px]' />
          ))}
        </div>
        <div className='space-y-3 pt-2'>
          <Skeleton className='ml-auto h-20 w-3/5 rounded-[10px]' />
          <Skeleton className='h-24 w-4/5 rounded-[10px]' />
        </div>
        <Skeleton className='h-28 w-full rounded-[10px]' />
        <div className='flex justify-between'>
          <div className='flex gap-2'>
            <Skeleton className='h-10 w-10 rounded-[8px]' />
            <Skeleton className='h-10 w-10 rounded-[8px]' />
          </div>
          <Skeleton className='h-10 w-24 rounded-[8px]' />
        </div>
      </div>
    </SkeletonPage>
  );
}

export function NoticesSkeleton() {
  return (
    <SkeletonPage>
      <PageHeaderSkeleton />
      <div className='grid gap-4 lg:grid-cols-2'>
        {Array.from({ length: 2 }).map((_, index) => (
          <div key={index} className='rc-card space-y-3 p-4'>
            <div className='flex justify-between'>
              <Skeleton className='h-5 w-20 rounded-full' />
              <Skeleton className='h-3 w-24' />
            </div>
            <Skeleton className='h-5 w-3/4' />
            <Skeleton className='h-4 w-full' />
          </div>
        ))}
      </div>
      <div className='rc-card space-y-3 p-5'>
        <div className='flex justify-between'>
          <Skeleton className='h-5 w-36' />
          <Skeleton className='h-9 w-32 rounded-[8px]' />
        </div>
        {Array.from({ length: 4 }).map((_, index) => (
          <Skeleton key={index} className='h-16 w-full rounded-[10px]' />
        ))}
      </div>
    </SkeletonPage>
  );
}

export function HistorySkeleton() {
  return (
    <SkeletonPage>
      <PageHeaderSkeleton actions />
      <div className='rc-card grid gap-2 p-4 md:grid-cols-[1fr_1fr_auto]'>
        <Skeleton className='h-10 w-full rounded-[8px]' />
        <Skeleton className='h-10 w-full rounded-[8px]' />
        <Skeleton className='h-10 w-full rounded-[8px] md:w-36' />
      </div>
      <div className='space-y-3'>
        {Array.from({ length: 3 }).map((_, index) => (
          <div key={index} className='rc-card space-y-3 p-4'>
            <div className='flex justify-between'>
              <div className='flex items-center gap-2'>
                <Skeleton className='h-5 w-28 rounded-full' />
                <Skeleton className='h-4 w-48' />
              </div>
              <Skeleton className='h-3 w-24' />
            </div>
            <Skeleton className='h-4 w-full' />
            <Skeleton className='h-16 w-full rounded-[8px]' />
            <div className='flex justify-between'>
              <div className='flex gap-2'>
                <Skeleton className='h-10 w-24 rounded-[8px]' />
                <Skeleton className='h-10 w-28 rounded-[8px]' />
              </div>
              <Skeleton className='h-10 w-36 rounded-[8px]' />
            </div>
          </div>
        ))}
      </div>
      <div className='flex justify-center gap-2'>
        {Array.from({ length: 5 }).map((_, index) => (
          <Skeleton key={index} className='h-9 w-9 rounded-[8px]' />
        ))}
      </div>
    </SkeletonPage>
  );
}

export { SkeletonPage };
