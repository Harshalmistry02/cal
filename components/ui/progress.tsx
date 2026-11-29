import * as React from 'react';

import { cn } from '@/lib/utils';

interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  indicatorClassName?: string;
  value?: number;
  label?: string;
}

const Progress = React.forwardRef<HTMLDivElement, ProgressProps>(
  ({ className, indicatorClassName, value = 0, label, ...props }, ref) => {
    const normalized = Number.isFinite(value) ? Math.max(0, Math.min(100, value)) : 0;

    return (
      <div
        ref={ref}
        className={cn('h-1.5 w-full overflow-hidden rounded-full bg-[var(--rc-surface-muted)]', className)}
        role='progressbar'
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={normalized}
        aria-valuetext={`${Math.round(normalized)}%`}
        {...props}
      >
        <div
          className={cn(
            'rc-progress-fill h-full rounded-full bg-[var(--rc-heading)]',
            indicatorClassName,
          )}
          style={{ width: `${normalized}%` }}
        />
      </div>
    );
  },
);
Progress.displayName = 'Progress';

export { Progress };
