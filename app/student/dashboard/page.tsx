import Link from 'next/link';
import { ArrowRight, Bot, Clock3, MapPin, Megaphone, Sparkles, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import {
  studentDashboardData,
  studentNoticesData,
  subjectMeta,
  type SubjectKey,
} from '@/features/student/data/student-resource-data';
import BarChartCard from '@/features/student/components/bar-chart-card';
import MetricCard from '@/features/student/components/metric-card';
import PageHeader from '@/features/student/components/page-header';
import SubjectPill from '@/features/student/components/subject-pill';
import { getStudentPageMetadata, getStudentResource } from '@/features/student/lib/student-content';
import { appRoutes } from '@/lib/routes';

function ClassStatusBadge({ status }: { status: string }) {
  if (status.toLowerCase() === 'live') {
    return (
      <span className='rc-badge rc-badge-info gap-2'>
        <span className='relative flex h-1.5 w-1.5' aria-hidden='true'>
          <span className='absolute inline-flex h-full w-full animate-pulse rounded-full bg-[var(--rc-heading)] opacity-60' />
          <span className='relative inline-flex h-1.5 w-1.5 rounded-full bg-[var(--rc-heading)]' />
        </span>
        Live
      </span>
    );
  }

  return (
    <span className='rc-badge rc-badge-muted gap-1.5'>
      <Clock3 className='h-3 w-3' aria-hidden='true' />
      Upcoming
    </span>
  );
}

function getDeadlineHref(action: string) {
  return action === 'Review Notes' ? appRoutes.student.notes : appRoutes.student.homework;
}

export const metadata = getStudentPageMetadata('dashboard');

export default function StudentDashboardPage() {
  const data = getStudentResource<typeof studentDashboardData>('dashboard');

  return (
    <div className='space-y-6 md:space-y-8'>
      <PageHeader
        kicker={data.greeting.kicker}
        title={data.greeting.title}
        description={data.greeting.description}
        actions={
          <>
            <Button asChild>
              <Link href={appRoutes.student.notes}>{data.greeting.cta}</Link>
            </Button>
            <Button variant='ghost' asChild>
              <Link href={appRoutes.student.syllabus}>{data.greeting.secondaryCta}</Link>
            </Button>
          </>
        }
      />

      {/* ── Deadlines + AI card ───────────────────────────── */}
      <div className='grid gap-4 lg:grid-cols-3'>
        <Card className='lg:col-span-2'>
          <CardContent className='flex flex-col gap-6 p-5'>
            <div className='flex items-start justify-between gap-4'>
              <div>
                <h2 className='rc-section-heading'>Upcoming deadlines</h2>
                <p className='rc-body-text mt-1 max-w-xl'>
                  {data.deadlines.length} {data.deadlines.length === 1 ? 'assignment needs' : 'assignments need'} attention.
                  Clear the closest one first to keep your streak intact.
                </p>
              </div>
              <Sparkles className='h-5 w-5 shrink-0 text-[var(--rc-meta-muted)]' aria-hidden='true' />
            </div>

            <div className='grid gap-3 md:grid-cols-2'>
              {data.deadlines.map((item) => (
                <Card key={item.title}>
                  <CardContent className='space-y-3 p-4'>
                    <div className='flex items-center justify-between gap-2'>
                      <SubjectPill subject={item.subject} />
                      <span className='rc-micro font-medium'>{item.due}</span>
                    </div>
                    <p className='rc-section-heading'>{item.title}</p>
                    <div className='space-y-1.5'>
                      <Progress value={item.progress} label={`${item.title} completion`} />
                      <p className='rc-micro text-right rc-tabular'>{item.progress}% complete</p>
                    </div>
                    <Button variant='ghost' className='w-full justify-between' asChild>
                      <Link href={getDeadlineHref(item.action)}>
                        {item.action}
                        <ArrowRight className='h-4 w-4' aria-hidden='true' />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* AI doubt card */}
        <Card>
          <CardHeader className='pb-1'>
            <CardTitle className='flex items-center gap-2'>
              <Bot className='h-4 w-4 shrink-0' aria-hidden='true' />
              {data.aiCard.title}
            </CardTitle>
          </CardHeader>
          <CardContent className='space-y-4'>
            <p className='rc-body-text'>{data.aiCard.description}</p>
            <Button className='w-full' asChild>
              <Link href={appRoutes.student.doubts}>{data.aiCard.cta}</Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* ── Metric cards ──────────────────────────────────── */}
      <div className='grid gap-4 md:grid-cols-2 xl:grid-cols-4'>
        {data.stats.map((stat) => (
          <MetricCard
            key={stat.label}
            label={stat.label}
            value={stat.value}
            trend={stat.trend}
            accentColor={subjectMeta[stat.tone].color}
          />
        ))}
      </div>

      {/* ── Timetable + Notices ───────────────────────────── */}
      <div className='grid gap-4 xl:grid-cols-3'>
        <Card className='xl:col-span-2'>
          <CardHeader>
            <CardTitle>Today&apos;s Timetable</CardTitle>
          </CardHeader>
          <CardContent className='space-y-2'>
            {data.todayClasses.map((classItem) => {
              const subject = subjectMeta[classItem.subject as SubjectKey];

              return (
                <div
                  key={`${classItem.time}-${classItem.title}`}
                  className='flex flex-wrap items-start gap-3 rounded-[8px] p-3 transition-colors duration-150 hover:bg-[var(--rc-surface-muted)]'
                >
                  <div className='min-w-[80px] pt-1 rc-code text-[var(--rc-meta)]'>{classItem.time}</div>
                  <div
                    className='h-10 w-0.5 flex-shrink-0 rounded-full'
                    style={{ backgroundColor: subject.color }}
                    aria-hidden='true'
                  />
                  <div className='min-w-0 flex-1 space-y-1'>
                    <div className='flex flex-wrap items-center justify-between gap-2'>
                      <p className='rc-section-heading'>{classItem.title}</p>
                      <ClassStatusBadge status={classItem.status} />
                    </div>
                    <div className='flex flex-wrap items-center gap-3 rc-micro'>
                      <span className='inline-flex items-center gap-1'>
                        <User className='h-3 w-3' aria-hidden='true' />
                        {classItem.teacher}
                      </span>
                      <span className='inline-flex items-center gap-1'>
                        <MapPin className='h-3 w-3' aria-hidden='true' />
                        {classItem.location}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>

        {/* Notices */}
        <Card>
          <CardHeader>
            <CardTitle className='inline-flex items-center gap-2'>
              <Megaphone className='h-4 w-4 shrink-0 text-[var(--rc-meta)]' aria-hidden='true' />
              Recent Notices
            </CardTitle>
          </CardHeader>
          <CardContent className='space-y-3'>
            {studentNoticesData.highlights.map((item) => (
              <Link
                key={item.id}
                href={appRoutes.student.notices}
                className='block rounded-[8px] bg-[var(--rc-surface-muted)] p-3 transition-colors duration-150 hover:bg-[var(--rc-surface-soft)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--rc-focus)]'
              >
                <p className='text-sm font-semibold text-[var(--rc-subheading)]'>{item.title}</p>
                <p className='rc-caption mt-1 line-clamp-2'>{item.summary}</p>
                <p className='rc-micro mt-2 font-medium'>{item.date}</p>
              </Link>
            ))}
            <Button variant='ghost' className='w-full' asChild>
              <Link href={appRoutes.student.notices}>View All Notices</Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* ── Performance chart ─────────────────────────────── */}
      <BarChartCard
        title={data.performance.title}
        labels={data.performance.labels}
        values={data.performance.scores}
        footer={data.performance.note}
      />
    </div>
  );
}
