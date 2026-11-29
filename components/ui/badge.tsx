// npx shadcn@latest add badge
import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/lib/utils';

const badgeVariants = cva('rc-badge px-3 py-1 min-h-[24px]', {
  variants: {
    variant: {
      default: 'rc-badge-info',
      success: 'rc-badge-success',
      warning: 'rc-badge-warning',
      destructive: 'rc-badge-danger',
      muted: 'rc-badge-muted',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
