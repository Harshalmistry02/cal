// npx shadcn@latest add textarea
import * as React from 'react';

import { cn } from '@/lib/utils';

const Textarea = React.forwardRef<HTMLTextAreaElement, React.ComponentProps<'textarea'>>(
  ({ className, ...props }, ref) => {
    return <textarea ref={ref} className={cn('rc-input min-h-[120px] resize-y py-3', className)} {...props} />;
  },
);
Textarea.displayName = 'Textarea';

export { Textarea };
