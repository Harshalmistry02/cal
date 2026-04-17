// npx shadcn@latest add skeleton
import * as React from 'react';

import { cn } from '@/lib/utils';

function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('rc-skeleton', className)} {...props} />;
}

export { Skeleton };
