import * as React from 'react';
import { cn } from '@/lib/utils';

interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  indicatorClassName?: string;
  value?: number;
}

const Progress = React.forwardRef<HTMLDivElement, ProgressProps>(
  ({ className, indicatorClassName, value = 0, ...props }, ref) => {
    const numericValue = typeof value === 'number' ? value : 0;
    const normalized = Number.isFinite(numericValue) ? Math.max(0, Math.min(100, numericValue)) : 0;

    return (
      <div
        ref={ref}
        className={cn('h-1.5 w-full overflow-hidden rounded-full bg-[var(--rc-surface-muted)]', className)}
        role='progressbar'
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={normalized}
        {...props}
      >
        <div
          className={cn('h-full w-full rounded-full bg-[var(--rc-heading)] transition-transform duration-500', indicatorClassName)}
          style={{ transform: `translateX(-${100 - normalized}%)` }}
        />
      </div>
    );
  },
);
Progress.displayName = 'Progress';

export { Progress };
