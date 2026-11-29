'use client';

import * as React from 'react';

interface CircularAttendanceProps {
  value: number;
}

export default function CircularAttendance({ value }: CircularAttendanceProps) {
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setMounted(true);
      return;
    }

    const frame = window.requestAnimationFrame(() => setMounted(true));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  return (
    <div
      className='relative mx-auto h-40 w-40'
      role='img'
      aria-label={`Aggregate attendance ${value} percent`}
    >
      <svg className='h-40 w-40 -rotate-90' viewBox='0 0 160 160' aria-hidden='true'>
        <circle cx='80' cy='80' r={radius} fill='none' stroke='var(--rc-surface-muted)' strokeWidth='10' />
        <circle
          cx='80'
          cy='80'
          r={radius}
          fill='none'
          stroke='var(--rc-heading)'
          strokeWidth='10'
          strokeLinecap='round'
          strokeDasharray={circumference}
          strokeDashoffset={mounted ? offset : circumference}
          className='transition-[stroke-dashoffset] duration-[900ms] ease-out motion-reduce:transition-none'
        />
      </svg>
      <div className='absolute inset-0 flex flex-col items-center justify-center text-center' aria-hidden='true'>
        <p className='text-4xl font-bold text-[var(--rc-subheading)] rc-tabular'>{value}%</p>
        <p className='mt-1 text-[11px] uppercase tracking-[0.1em] text-[var(--rc-meta)]'>Aggregate</p>
      </div>
    </div>
  );
}
