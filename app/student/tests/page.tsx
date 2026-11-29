import Link from 'next/link';
import { BarChart3, Download, ListChecks, Timer } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { studentTestsData, subjectMeta, type SubjectKey } from '@/features/student/data/student-resource-data';
import PageHeader from '@/features/student/components/page-header';
import EmptyState from '@/features/student/components/empty-state';
import SubjectPill from '@/features/student/components/subject-pill';
import { getStudentPageMetadata, getStudentResource } from '@/features/student/lib/student-content';
import { appRoutes } from '@/lib/routes';

export const metadata = getStudentPageMetadata('tests');

export default function StudentTestsPage() {
  const data = getStudentResource<typeof studentTestsData>('tests');

  return (
    <div className='space-y-6 md:space-y-8'>
      <PageHeader
        kicker='Module 08 / Evaluation'
        title='Tests & Performance'
        description='Track upcoming evaluations and benchmark your scores against class averages.'
      />

      <div className='grid gap-4 xl:grid-cols-[2fr_1fr]'>
        <section className='space-y-4' aria-label='Upcoming tests'>
          {data.upcoming.length === 0 ? (
            <EmptyState
              icon={ListChecks}
              title='No upcoming tests'
              description='Upcoming evaluations will appear here once your faculty publishes the next schedule.'
            />
          ) : data.upcoming.map((test) => (
            <Card key={test.id} className='rc-card-clickable'>
              <CardContent className='space-y-4 p-5'>
                <div className='flex flex-wrap items-start justify-between gap-3'>
                  <div>
                    <SubjectPill subject={test.subject as SubjectKey} />
                    <p className='mt-2 text-lg font-semibold text-[var(--rc-subheading)]'>{test.title}</p>
                    <p className='text-sm text-[var(--rc-meta)]'>{test.date}</p>
                  </div>
                  <span className='rc-badge rc-badge-success'>
                    <Timer className='h-3 w-3' aria-hidden='true' />
                    {test.startIn}
                  </span>
                </div>

                <div className='flex flex-wrap gap-2'>
                  {test.tags.map((tag) => (
                    <span key={`${test.id}-${tag}`} className='rounded-full bg-[var(--rc-surface-soft)] px-2 py-1 text-xs text-[var(--rc-meta)]'>
                      {tag}
                    </span>
                  ))}
                </div>

                <div className='flex flex-wrap items-center justify-between gap-3 border-t border-[var(--rc-border)] pt-3 text-xs text-[var(--rc-meta)]'>
                  <div className='flex items-center gap-4'>
                    <span className='inline-flex items-center gap-1'>
                      <Timer className='h-3.5 w-3.5' />
                      {test.duration}
                    </span>
                    <span className='inline-flex items-center gap-1'>
                      <ListChecks className='h-3.5 w-3.5' />
                      {test.questions}
                    </span>
                  </div>
                  <Button asChild>
                    <Link href={appRoutes.student.syllabus}>Syllabus & Info</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </section>

        <section className='space-y-4'>
          <Card>
            <CardHeader className='pb-2'>
              <CardTitle>Recent Results</CardTitle>
            </CardHeader>
            <CardContent className='space-y-4'>
              {data.recentResults.length === 0 ? (
                <EmptyState
                  icon={BarChart3}
                  title='No results yet'
                  description='Completed test results and score comparisons will appear here.'
                />
              ) : data.recentResults.map((result) => {
                const percent = Math.round((result.score / result.total) * 100);
                const avgPercent = Math.round((result.average / result.total) * 100);

                return (
                  <div key={result.id} className='space-y-2 rounded-[10px] border border-[var(--rc-border)] p-3'>
                    <div className='flex items-start justify-between gap-3'>
                      <div>
                        <SubjectPill subject={result.subject as SubjectKey} />
                        <p className='mt-1 text-sm font-semibold text-[var(--rc-subheading)]'>{result.title}</p>
                      </div>
                      <div className='text-right'>
                        <p className='text-xl font-bold text-[var(--rc-subheading)]'>
                          {result.score}
                          <span className='text-xs text-[var(--rc-meta)]'>/{result.total}</span>
                        </p>
                        <p className='text-xs font-medium text-[var(--rc-meta)]'>Rank {result.rank}</p>
                      </div>
                    </div>

                    <div className='space-y-1'>
                      <div className='flex items-center justify-between text-[11px] text-[var(--rc-meta)]'>
                        <span>Student</span>
                        <span>{percent}%</span>
                      </div>
                      <Progress value={percent} indicatorClassName='bg-[var(--rc-primary)]' />
                    </div>
                    <div className='space-y-1'>
                      <div className='flex items-center justify-between text-[11px] text-[var(--rc-meta)]'>
                        <span>Class Average</span>
                        <span>{avgPercent}%</span>
                      </div>
                      <Progress value={avgPercent} indicatorClassName='bg-[var(--rc-meta-muted)]' />
                    </div>
                    <Button variant='ghost' className='w-full'>
                      <Download className='h-3.5 w-3.5' />
                      Download Marksheet
                    </Button>
                  </div>
                );
              })}
            </CardContent>
          </Card>

          <Card className='border-[var(--rc-primary)] bg-[var(--rc-primary-soft)]'>
            <CardContent className='p-4'>
              <p className='text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--rc-primary)]'>Weekly Performance</p>
              <p className='mt-1 text-lg font-semibold text-[var(--rc-subheading)]'>{data.performanceCard.title}</p>
              <p className='text-xs text-[var(--rc-body)]'>{data.performanceCard.detail}</p>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
}
