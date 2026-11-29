// npx shadcn@latest add sheet
'use client';

import * as React from 'react';
import * as SheetPrimitive from '@radix-ui/react-dialog';
import { cva, type VariantProps } from 'class-variance-authority';
import { X } from 'lucide-react';

import { cn } from '@/lib/utils';

const Sheet = SheetPrimitive.Root;
const SheetTrigger = SheetPrimitive.Trigger;
const SheetPortal = SheetPrimitive.Portal;

const SheetOverlay = React.forwardRef<
  React.ElementRef<typeof SheetPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof SheetPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <SheetPrimitive.Overlay
    className={cn(
      'fixed inset-0 z-50 bg-[var(--rc-overlay)] data-[state=open]:animate-[rc-overlay-in_0.2s_ease-out] data-[state=closed]:animate-[rc-overlay-out_0.2s_ease-in]',
      className,
    )}
    {...props}
    ref={ref}
  />
));
SheetOverlay.displayName = SheetPrimitive.Overlay.displayName;

const sheetVariants = cva(
  'fixed z-50 border-0 bg-[var(--rc-surface)] p-6 text-[var(--rc-body)] shadow-[var(--rc-shadow-card-hover)]',
  {
    variants: {
      side: {
        top: 'inset-x-0 top-0 data-[state=open]:animate-[rc-fade-in_0.2s_ease-out] data-[state=closed]:animate-[rc-fade-in_0.2s_ease-in_reverse]',
        bottom:
          'inset-x-0 bottom-0 data-[state=open]:animate-[rc-fade-in_0.2s_ease-out] data-[state=closed]:animate-[rc-fade-in_0.2s_ease-in_reverse]',
        left: 'inset-y-0 left-0 h-full w-3/4 sm:max-w-sm data-[state=open]:animate-[rc-sheet-in-left_0.3s_cubic-bezier(0.22,1,0.36,1)] data-[state=closed]:animate-[rc-sheet-out-left_0.2s_ease-in]',
        right:
          'inset-y-0 right-0 h-full w-3/4 sm:max-w-sm data-[state=open]:animate-[rc-sheet-in-right_0.3s_cubic-bezier(0.22,1,0.36,1)] data-[state=closed]:animate-[rc-sheet-out-right_0.2s_ease-in]',
      },
    },
    defaultVariants: {
      side: 'right',
    },
  },
);

interface SheetContentProps
  extends React.ComponentPropsWithoutRef<typeof SheetPrimitive.Content>,
    VariantProps<typeof sheetVariants> {}

const SheetContent = React.forwardRef<React.ElementRef<typeof SheetPrimitive.Content>, SheetContentProps>(
  ({ side = 'right', className, children, ...props }, ref) => (
    <SheetPortal>
      <SheetOverlay />
      <SheetPrimitive.Content ref={ref} className={cn(sheetVariants({ side }), className)} {...props}>
        {children}
        <SheetPrimitive.Close className='absolute right-3 top-3 grid h-11 w-11 place-items-center rounded-[8px] opacity-70 transition-opacity hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--rc-focus)] disabled:pointer-events-none md:h-9 md:w-9'>
          <X className='h-4 w-4' aria-hidden='true' />
          <span className='sr-only'>Close navigation</span>
        </SheetPrimitive.Close>
      </SheetPrimitive.Content>
    </SheetPortal>
  ),
);
SheetContent.displayName = SheetPrimitive.Content.displayName;

const SheetHeader = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn('flex flex-col space-y-2 text-center sm:text-left', className)} {...props} />
);
SheetHeader.displayName = 'SheetHeader';

const SheetTitle = React.forwardRef<
  React.ElementRef<typeof SheetPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof SheetPrimitive.Title>
>(({ className, ...props }, ref) => (
  <SheetPrimitive.Title ref={ref} className={cn('text-lg font-semibold text-[var(--rc-heading)]', className)} {...props} />
));
SheetTitle.displayName = SheetPrimitive.Title.displayName;

const SheetDescription = React.forwardRef<
  React.ElementRef<typeof SheetPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof SheetPrimitive.Description>
>(({ className, ...props }, ref) => (
  <SheetPrimitive.Description ref={ref} className={cn('text-sm text-[var(--rc-meta)]', className)} {...props} />
));
SheetDescription.displayName = SheetPrimitive.Description.displayName;

export {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
};
