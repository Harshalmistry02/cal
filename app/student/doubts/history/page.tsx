import Link from 'next/link';
import { ChevronLeft, ChevronRight, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { studentDoubtHistoryData, type SubjectKey } from '@/features/student/data/student-resource-data';
import PageHeader from '@/features/student/components/page-header';
import SubjectPill from '@/features/student/components/subject-pill';
import { getStudentPageMetadata, getStudentResource } from '@/features/student/lib/student-content';
import { appRoutes } from '@/lib/routes';

export const metadata = getStudentPageMetadata('doubtsHistory');

export default function StudentDoubtHistoryPage() {
  const data = getStudentResource<typeof studentDoubtHistoryData>('doubts/history');

  return (
    <div className='space-y-6'>
      <PageHeader
        kicker='Academic Archive'
        title='Doubt History'
        description='Review your previous queries and AI clarifications with subject and date filters.'
        actions={
          <Button asChild>
            <Link href={appRoutes.student.doubts}>Ask New Doubt</Link>
          </Button>
        }
      />

      <Card>
        <CardContent className='grid gap-2 p-4 md:grid-cols-[1fr_1fr_auto]'>
          <Input readOnly value='All Subjects' aria-label='Subject filter' />
          <Input readOnly value='Date Range: Last 30 Days' aria-label='Date range filter' />
          <Button className='md:w-auto'>
            <Filter className='h-4 w-4' />
            Apply Filters
          </Button>
        </CardContent>
      </Card>

      <section className='space-y-3'>
        {data.entries.map((entry) => (
          <Card key={entry.id}>
            <CardContent className='space-y-3 p-4'>
              <div className='flex flex-wrap items-center justify-between gap-2'>
                <div className='flex flex-wrap items-center gap-2'>
                  <SubjectPill subject={entry.subject as SubjectKey} />
                  <p className='text-sm font-semibold text-[var(--rc-subheading)]'>{entry.topic}</p>
                </div>
                <p className='text-xs text-[var(--rc-meta)]'>{entry.date}</p>
              </div>

              <p className='text-sm text-[var(--rc-body)]'>{entry.question}</p>

              <div className='rounded-[8px] border-l-2 border-[var(--rc-heading)] bg-[var(--rc-surface-soft)] p-3 text-sm text-[var(--rc-body)]'>
                {entry.aiSnippet}
              </div>

              <div className='flex flex-wrap items-center justify-between gap-2'>
                <div className='flex gap-2'>
                  <Button variant='ghost'>Helpful</Button>
                  <Button variant='ghost'>Not Helpful</Button>
                </div>
                <Button variant='ghost'>View Full Resolution</Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </section>

      <div className='flex items-center justify-center gap-2'>
        <Button variant='ghost' size='icon'>
          <ChevronLeft className='h-4 w-4' aria-hidden='true' />
          <span className='sr-only'>Previous page</span>
        </Button>
        <Button size='icon'>1</Button>
        <Button variant='ghost' size='icon'>2</Button>
        <Button variant='ghost' size='icon'>3</Button>
        <Button variant='ghost' size='icon'>
          <ChevronRight className='h-4 w-4' aria-hidden='true' />
          <span className='sr-only'>Next page</span>
        </Button>
      </div>
    </div>
  );
}
