// npx shadcn@latest add sonner
'use client';

import * as React from 'react';
import { Toaster as Sonner } from 'sonner';

type ToasterProps = React.ComponentProps<typeof Sonner>;

function Toaster({ ...props }: ToasterProps) {
  return <Sonner closeButton position='bottom-right' theme='dark' {...props} />;
}

export { Toaster };
