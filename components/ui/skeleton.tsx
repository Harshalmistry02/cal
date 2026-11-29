// npx shadcn@latest add skeleton
import * as React from 'react';

import { cn } from '@/lib/utils';

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * When true the block becomes the single live-region announcement for a
   * loading view. All other skeletons stay hidden from assistive tech.
   */
  announce?: boolean;
}

function Skeleton({ className, announce = false, ...props }: SkeletonProps) {
  return (
    <div
      className={cn('rc-skeleton', className)}
      role={announce ? 'status' : undefined}
      aria-live={announce ? 'polite' : undefined}
      aria-busy={announce ? true : undefined}
      aria-hidden={announce ? undefined : true}
      {...props}
    >
      {announce ? <span className='sr-only'>Loading...</span> : null}
    </div>
  );
}

export { Skeleton };
