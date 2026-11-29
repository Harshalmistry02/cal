import { Badge } from '@/components/ui/badge';
import { subjectMeta, type SubjectKey } from '@/features/student/data/student-resource-data';
import { cn } from '@/lib/utils';

interface SubjectPillProps {
  subject: SubjectKey;
  className?: string;
}

export default function SubjectPill({ subject, className }: SubjectPillProps) {
  const meta = subjectMeta[subject];

  return (
    <Badge
      className={cn(
        'rounded-[6px] bg-[var(--rc-surface-muted)] px-2.5 py-0.5 text-[var(--rc-heading)] [box-shadow:var(--rc-ring)_0px_0px_0px_1px]',
        className,
      )}
      title={`${meta.label} subject`}
      style={{
        borderLeft: `3px solid ${meta.color}`,
      }}
    >
      {meta.label}
    </Badge>
  );
}
