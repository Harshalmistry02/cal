import Link from 'next/link';
import { CheckCircle2, CircleDot, Clock3, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { studentSyllabusData, type SubjectKey } from '@/features/student/data/student-resource-data';
import PageHeader from '@/features/student/components/page-header';
import SubjectPill from '@/features/student/components/subject-pill';
import { getStudentPageMetadata, getStudentResource } from '@/features/student/lib/student-content';
import { appRoutes } from '@/lib/routes';

function UnitStatusBadge({ status }: { status: string }) {
  if (status === 'completed') {
    return (
      <span className='rc-badge rc-badge-success'>
        <CheckCircle2 className='h-3 w-3' aria-hidden='true' />
        Completed
      </span>
    );
  }

  if (status === 'in-progress') {
    return (
      <span className='rc-badge rc-badge-warning'>
        <Clock3 className='h-3 w-3' aria-hidden='true' />
        In Progress
      </span>
    );
  }

  return (
    <span className='rc-badge rc-badge-muted'>
      <CircleDot className='h-3 w-3' aria-hidden='true' />
      Not Started
    </span>
  );
}

export const metadata = getStudentPageMetadata('syllabus');

export default function StudentSyllabusPage() {
  const data = getStudentResource<typeof studentSyllabusData>('syllabus');

  return (
    <div className='space-y-6 md:space-y-8'>
      <PageHeader
        kicker='Curriculum Track'
        title='Syllabus Tracker'
        description='Follow your subject progress with topic-level completion markers and upcoming module deadlines.'
        actions={
          <Card className='w-full max-w-xs'>
            <CardContent className='space-y-2 p-4'>
              <div className='flex items-center justify-between'>
                <p className='text-sm font-semibold text-[var(--rc-subheading)]'>Overall Progress</p>
                <p className='text-sm font-bold text-[var(--rc-primary)]'>{data.overallProgress}%</p>
              </div>
              <Progress value={data.overallProgress} />
            </CardContent>
          </Card>
        }
      />

      <div className='flex flex-wrap gap-2'>
        {data.tabs.map((subject) => (
          <SubjectPill key={subject} subject={subject as SubjectKey} className={subject === data.selectedSubject ? 'ring-1 ring-[var(--rc-primary)]' : ''} />
        ))}
      </div>

      <section className='space-y-3'>
        {data.units.map((unit) => (
          <Card key={unit.id}>
            <CardHeader className='pb-3'>
              <div className='flex flex-wrap items-center justify-between gap-2'>
                <div>
                  <CardTitle>{unit.title}</CardTitle>
                  <p className='text-xs text-[var(--rc-meta)]'>{unit.summary}</p>
                </div>
                <UnitStatusBadge status={unit.status} />
              </div>
            </CardHeader>

            {unit.topics.length > 0 ? (
              <CardContent className='space-y-2'>
                {unit.topics.map((topic) => (
                  <div
                    key={topic.title}
                    className='flex items-center justify-between rounded-[8px] border border-[var(--rc-border)] bg-[var(--rc-surface-soft)] p-3'
                  >
                    <div className='flex items-center gap-2'>
                      {topic.status === 'done' ? (
                        <CheckCircle2 className='h-4 w-4 text-[var(--rc-success)]' />
                      ) : topic.status === 'learning' ? (
                        <Clock3 className='h-4 w-4 text-[var(--rc-warning)]' />
                      ) : (
                        <CircleDot className='h-4 w-4 text-[var(--rc-meta-muted)]' />
                      )}
                      <p className='text-sm text-[var(--rc-body)]'>{topic.title}</p>
                    </div>
                    <span
                      className={
                        topic.status === 'done'
                          ? 'text-xs font-semibold text-[var(--rc-heading)]'
                          : topic.status === 'learning'
                            ? 'text-xs font-semibold text-[var(--rc-subheading)]'
                            : 'text-xs font-semibold text-[var(--rc-meta)]'
                      }
                    >
                      {topic.status === 'done'
                        ? 'Done'
                        : topic.status === 'learning'
                          ? 'Learning'
                          : 'Pending'}
                    </span>
                  </div>
                ))}
              </CardContent>
            ) : (
              <CardContent>
                <div className='flex items-center gap-2 rounded-[8px] border border-dashed border-[var(--rc-border)] bg-[var(--rc-surface-soft)] p-3 text-sm text-[var(--rc-meta)]'>
                  <Lock className='h-4 w-4' />
                  This unit opens as soon as your previous milestone is marked complete.
                </div>
              </CardContent>
            )}
          </Card>
        ))}
      </section>

      <div className='grid gap-4 lg:grid-cols-[2fr_1fr]'>
        <Card>
          <CardHeader>
            <CardTitle>Subject Performance Insight</CardTitle>
          </CardHeader>
          <CardContent>
            <p className='text-sm text-[var(--rc-body)]'>{data.cardInsight}</p>
            <Button className='mt-4' asChild>
              <Link href={appRoutes.student.doubts}>Talk to AI Mentor</Link>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Deadlines</CardTitle>
          </CardHeader>
          <CardContent className='space-y-3'>
            {data.deadlines.map((deadline) => (
              <div key={deadline.title} className='rounded-[8px] border border-[var(--rc-border)] bg-[var(--rc-surface-soft)] p-3'>
                <p className='text-sm font-semibold text-[var(--rc-subheading)]'>{deadline.title}</p>
                <p className='text-xs text-[var(--rc-meta)]'>{deadline.when}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
