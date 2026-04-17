import Link from 'next/link';
import { CalendarClock, MapPin, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { studentBatchData, subjectMeta } from '@/features/student/data/student-resource-data';
import BarChartCard from '@/features/student/components/bar-chart-card';
import PageHeader from '@/features/student/components/page-header';
import SubjectPill from '@/features/student/components/subject-pill';
import { getStudentPageMetadata, getStudentResource } from '@/features/student/lib/student-content';
import { appRoutes } from '@/lib/routes';

export const metadata = getStudentPageMetadata('batch');

export default function StudentBatchPage() {
  const data = getStudentResource<typeof studentBatchData>('batch');

  return (
    <div className='space-y-6 md:space-y-8'>
      <PageHeader
        kicker='Current Batch'
        title={data.batch.name}
        description='Track your live academic progress, attendance, and mentorship distribution in one place.'
      />

      <Card>
        <CardContent className='grid gap-6 p-5 md:grid-cols-2'>
          <div className='space-y-3'>
            <div className='flex flex-wrap items-center gap-2 text-xs text-[var(--rc-meta)]'>
              <span className='inline-flex items-center gap-1'>
                <CalendarClock className='h-3 w-3' />
                {data.batch.timing}
              </span>
              <span>-</span>
              <span>{data.batch.format}</span>
            </div>
            <p className='inline-flex items-center gap-2 text-sm font-medium text-[var(--rc-subheading)]'>
              <MapPin className='h-4 w-4 text-[var(--rc-primary)]' />
              {data.batch.room}
            </p>
            <div className='rounded-[10px] border border-[var(--rc-border)] bg-[var(--rc-surface-soft)] p-3'>
              <p className='mb-2 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--rc-meta)]'>Core Faculty Team</p>
              <div className='space-y-2'>
                {data.faculty.map((teacher) => (
                  <div key={teacher.name} className='rounded-[8px] border border-[var(--rc-border)] bg-[var(--rc-surface)] p-2'>
                    <p className='text-sm font-semibold text-[var(--rc-subheading)]'>{teacher.name}</p>
                    <p className='text-xs text-[var(--rc-meta)]'>{teacher.role}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <Card className='h-fit'>
            <CardHeader className='pb-2'>
              <CardTitle className='inline-flex items-center gap-2 text-[15px]'>
                <Users className='h-4 w-4 text-[var(--rc-primary)]' />
                {data.milestone.title}
              </CardTitle>
            </CardHeader>
            <CardContent className='space-y-3'>
              <p className='text-sm text-[var(--rc-body)]'>{data.milestone.detail}</p>
              <p className='text-xs font-semibold text-[var(--rc-meta)]'>{data.milestone.date}</p>
              <Button className='w-full' asChild>
                <Link href={appRoutes.student.syllabus}>{data.milestone.cta}</Link>
              </Button>
            </CardContent>
          </Card>
        </CardContent>
      </Card>

      <section className='grid gap-4 md:grid-cols-2'>
        {data.progressCards.map((item) => (
          <Card key={item.subject} className='rc-card-clickable'>
            <CardContent className='space-y-3 p-4'>
              <div className='flex items-center justify-between'>
                <SubjectPill subject={item.subject} />
                <p className='text-sm font-semibold text-[var(--rc-subheading)]'>{item.completion}%</p>
              </div>
              <div>
                <p className='text-sm font-semibold text-[var(--rc-subheading)]'>{subjectMeta[item.subject].label}</p>
                <p className='text-xs text-[var(--rc-meta)]'>Teacher: {item.teacher}</p>
              </div>
              <Progress value={item.completion} />
              <p className='text-xs font-medium text-[var(--rc-meta)]'>Attendance: {item.attendance}%</p>
            </CardContent>
          </Card>
        ))}
      </section>

      <BarChartCard
        title='Subject Distribution'
        labels={data.subjectDistribution.map((item) => subjectMeta[item.subject].label)}
        values={data.subjectDistribution.map((item) => item.value)}
        footer='Completion distribution across active modules for the current batch.'
      />
    </div>
  );
}
