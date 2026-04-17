import { Card, CardContent } from '@/components/ui/card';
import { subjectMeta, type SubjectKey } from '@/features/student/data/student-resource-data';

interface MetricCardProps {
  label: string;
  value: string;
  tone: SubjectKey;
}

export default function MetricCard({ label, value, tone }: MetricCardProps) {
  const meta = subjectMeta[tone];

  return (
    <Card
      className='rc-card-clickable overflow-hidden'
      style={{ borderTop: `3px solid ${meta.color}` }}
    >
      <CardContent className='p-5'>
        <p className='rc-micro uppercase tracking-[0.10em]'>{label}</p>
        <p className='mt-2 text-[28px] font-bold leading-none text-[var(--rc-heading)]'>{value}</p>
      </CardContent>
    </Card>
  );
}
