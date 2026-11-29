// npx shadcn@latest add button
import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'rc-btn max-md:!h-11 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--rc-focus)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--rc-page-bg)] disabled:pointer-events-none disabled:opacity-40 select-none',
  {
    variants: {
      variant: {
        default: 'rc-btn-primary',
        destructive: 'rc-btn-danger',
        ghost: 'rc-btn-ghost',
        outline:
          'bg-[var(--rc-surface)] text-[var(--rc-heading)] [box-shadow:var(--rc-ring)_0px_0px_0px_1px,var(--rc-shadow-ambient)] hover:bg-[var(--rc-surface-muted)]',
        secondary:
          'bg-[var(--rc-surface-muted)] text-[var(--rc-heading)] [box-shadow:var(--rc-ring)_0px_0px_0px_1px] hover:bg-[var(--rc-surface-soft)]',
        link: 'h-auto border-0 bg-transparent px-0 text-[var(--rc-link)] hover:underline',
      },
      size: {
        default: '',
        sm: '!h-8 !px-3 !text-xs max-md:!h-11',
        lg: '!h-11 !px-6 !text-sm',
        icon: '!h-9 !w-9 !px-0 max-md:!h-11 max-md:!w-11',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';

    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
  },
);
Button.displayName = 'Button';

export { Button, buttonVariants };
