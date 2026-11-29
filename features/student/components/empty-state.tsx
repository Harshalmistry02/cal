import type { LucideIcon } from 'lucide-react';

import { cn } from '@/lib/utils';

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  action?: React.ReactNode;
  className?: string;
}

export default function EmptyState({ icon: Icon, title, description, action, className }: EmptyStateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center rounded-[12px] bg-[var(--rc-surface-soft)] px-6 py-14 text-center [box-shadow:var(--rc-ring)_0px_0px_0px_1px]',
        className,
      )}
    >
      <div
        className='grid h-16 w-16 place-items-center rounded-full bg-[var(--rc-surface-muted)] text-[var(--rc-meta-muted)]'
        aria-hidden='true'
      >
        <Icon className='h-10 w-10' strokeWidth={1.5} />
      </div>
      <h2 className='rc-section-heading mt-5'>{title}</h2>
      <p className='rc-body-text mt-2 max-w-sm'>{description}</p>
      {action ? <div className='mt-6'>{action}</div> : null}
    </div>
  );
}
