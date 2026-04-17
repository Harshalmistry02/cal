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
          aria-label={`Bar chart: ${title}`}
        >
          {values.map((value, index) => (
            <div key={`${labels[index]}-${index}`} className='group flex flex-col items-center gap-2'>
              <div className='relative flex h-full w-full items-end'>
                <div
                  className='w-full rounded-t-[6px] transition-[height] duration-300'
                  style={{
                    backgroundColor: color,
                    opacity: 0.15 + (value / max) * 0.85,
                    height: `${Math.max((value / max) * 100, 4)}%`,
                  }}
                  aria-label={`${labels[index]}: ${value}`}
                />
              </div>
              <p className='rc-micro truncate w-full text-center' aria-hidden='true'>
                {labels[index]}
              </p>
            </div>
          ))}
        </div>
        {footer ? (
          <div className='rounded-[8px] bg-[var(--rc-surface-muted)] p-3 rc-caption'>{footer}</div>
        ) : null}
      </CardContent>
    </Card>
  );
}
