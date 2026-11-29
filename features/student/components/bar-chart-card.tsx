import * as React from 'react';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface BarChartCardProps {
  title: string;
  labels: string[];
  values: number[];
  color?: string;
  footer?: React.ReactNode;
}

export default function BarChartCard({
  title,
  labels,
  values,
  color = 'var(--rc-heading)',
  footer,
}: BarChartCardProps) {
  const max = Math.max(...values, 1);

  const chartDescription = `Bar chart: ${title}. ${labels
    .map((label, index) => `${label}: ${values[index]}`)
    .join(', ')}.`;

  return (
    <Card>
      <CardHeader className='pb-2'>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent className='space-y-4'>
        <div
          className='grid h-48 items-end gap-2'
          style={{ gridTemplateColumns: `repeat(${values.length}, 1fr)` }}
          role='img'
          aria-label={chartDescription}
        >
          {values.map((value, index) => {
            const percentage = Math.max((value / max) * 100, 4);
            const baseOpacity = 0.15 + (value / max) * 0.85;

            return (
              <div
                key={`${labels[index]}-${index}`}
                className='group flex h-full w-full flex-col items-center justify-end'
              >
                <span className='rc-micro mb-1 font-semibold text-[var(--rc-heading)] rc-tabular' aria-hidden='true'>
                  {value}
                </span>
                <div className='relative flex w-full flex-1 items-end justify-center'>
                  <div
                    className='rc-chart-bar relative w-full rounded-t-[6px] opacity-[var(--bar-opacity)] transition-[opacity,box-shadow] duration-200 ease-out group-hover:opacity-100 group-hover:[box-shadow:var(--rc-ring-strong)_0px_0px_0px_1px] motion-reduce:transition-none'
                    title={`${labels[index]}: ${value}`}
                    style={
                      {
                        backgroundColor: color,
                        height: `${percentage}%`,
                        animationDelay: `${index * 60}ms`,
                        '--bar-opacity': baseOpacity,
                      } as React.CSSProperties
                    }
                  >
                    <span
                      className='pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-[6px] bg-[var(--rc-surface)] px-2 py-1 rc-micro font-semibold text-[var(--rc-heading)] opacity-0 shadow-[var(--rc-shadow-tooltip)] transition-[opacity,transform] duration-150 group-hover:translate-y-0 group-hover:opacity-100'
                      role='tooltip'
                    >
                      {labels[index]} · {value}
                    </span>
                  </div>
                </div>
                <p className='rc-micro mt-2 w-full truncate text-center' aria-hidden='true'>
                  {labels[index]}
                </p>
              </div>
            );
          })}
        </div>
        {footer ? (
          <div className='rounded-[8px] bg-[var(--rc-surface-muted)] p-3 rc-caption'>{footer}</div>
        ) : null}
      </CardContent>
    </Card>
  );
}
