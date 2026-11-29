'use client';

import * as React from 'react';
import { Minus, TrendingDown, TrendingUp } from 'lucide-react';

import { Card, CardContent } from '@/components/ui/card';
import { formatNumericValue, parseNumericValue } from '@/lib/numeric-value';
import { cn } from '@/lib/utils';

export interface MetricTrend {
  direction: 'up' | 'down' | 'flat';
  value: number;
  label?: string;
}

interface MetricCardProps {
  label: string;
  value: string;
  trend?: MetricTrend;
  accentColor?: string;
}

const useIsomorphicLayoutEffect = typeof window === 'undefined' ? React.useEffect : React.useLayoutEffect;

function useCountUp(value: string) {
  const parsed = React.useMemo(() => parseNumericValue(value), [value]);
  const [display, setDisplay] = React.useState(value);

  useIsomorphicLayoutEffect(() => {
    if (!parsed || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(value);
      return;
    }

    let frame = 0;
    const duration = 700;
    const start = performance.now();

    setDisplay(formatNumericValue(parsed, 0));

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      setDisplay(formatNumericValue(parsed, parsed.numeric * eased));

      if (progress < 1) {
        frame = window.requestAnimationFrame(tick);
      }
    };

    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [parsed, value]);

  return display;
}

const trendIcons = {
  up: TrendingUp,
  down: TrendingDown,
  flat: Minus,
} as const;

export default function MetricCard({ label, value, trend, accentColor = 'var(--rc-heading)' }: MetricCardProps) {
  const display = useCountUp(value);
  const TrendIcon = trend ? trendIcons[trend.direction] : null;

  return (
    <Card
      className='rc-card-clickable rc-metric-card overflow-hidden'
      style={{ '--metric-accent': accentColor } as React.CSSProperties}
    >
      <CardContent className='p-5'>
        <div className='flex items-start justify-between gap-3'>
          <p className='rc-micro uppercase tracking-[0.10em]'>{label}</p>
          {trend && TrendIcon ? (
            <span
              className={cn(
                'inline-flex shrink-0 items-center gap-1 rc-micro font-semibold',
                trend.direction === 'flat' ? 'text-[var(--rc-meta)]' : 'text-[var(--rc-heading)]',
              )}
              aria-label={`${trend.direction === 'up' ? 'Up' : trend.direction === 'down' ? 'Down' : 'No change'} ${
                trend.value
              } percent${trend.label ? ` ${trend.label}` : ''}`}
            >
              <TrendIcon className='h-3.5 w-3.5' aria-hidden='true' />
              <span aria-hidden='true'>
                {trend.direction === 'up' ? '+' : trend.direction === 'down' ? '−' : ''}
                {trend.value}%
              </span>
            </span>
          ) : null}
        </div>

        <p className='mt-2 text-[28px] font-bold leading-none text-[var(--rc-heading)] rc-tabular' aria-hidden='true'>
          {display}
        </p>
        {trend?.label ? <p className='mt-2 rc-micro'>{trend.label}</p> : null}
        <span className='sr-only'>
          {label}: {value}
          {trend ? `, ${trend.direction} ${trend.value} percent${trend.label ? ` ${trend.label}` : ''}` : ''}
        </span>
      </CardContent>
    </Card>
  );
}
