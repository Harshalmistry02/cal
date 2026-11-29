// npx shadcn@latest add input
import * as React from 'react';

import { cn } from '@/lib/utils';

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<'input'>>(({ className, ...props }, ref) => {
  return (
    <input
      ref={ref}
      className={cn(
        'rc-input focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 max-md:!h-11',
        className,
      )}
      {...props}
    />
  );
});
Input.displayName = 'Input';

export { Input };
