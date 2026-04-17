import { CheckCircle2, Download, XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { studentAttendanceData, subjectMeta, type SubjectKey } from '@/features/student/data/student-resource-data';
import PageHeader from '@/features/student/components/page-header';
import SubjectPill from '@/features/student/components/subject-pill';
import { getStudentPageMetadata, getStudentResource } from '@/features/student/lib/student-content';

function CircularAttendance({ value }: { value: number }) {
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div className='relative mx-auto h-40 w-40'>
      <svg className='h-40 w-40 -rotate-90'>
        <circle cx='80' cy='80' r={radius} fill='none' stroke='var(--rc-border)' strokeWidth='10' />
        <circle
          cx='80'
          cy='80'
          r={radius}
          fill='none'
          stroke='var(--rc-success)'
          strokeWidth='10'
          strokeLinecap='round'
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      <div className='absolute inset-0 flex flex-col items-center justify-center text-center'>
        <p className='text-4xl font-bold text-[var(--rc-subheading)]'>{value}%</p>
        <p className='mt-1 text-[11px] uppercase tracking-[0.1em] text-[var(--rc-meta)]'>Aggregate</p>
      </div>
    </div>
  );
}

function dayStateClass(state?: string) {
  if (state === 'present') return 'bg-[var(--rc-success-soft)] text-[var(--rc-success)]';
  if (state === 'absent') return 'bg-[var(--rc-danger-soft)] text-[var(--rc-danger)]';
  if (state === 'leave') return 'bg-[var(--rc-warning-soft)] text-[var(--rc-warning)]';
  if (state === 'selected') return 'border border-[var(--rc-primary)] bg-[var(--rc-primary-soft)] text-[var(--rc-heading)]';
  return 'bg-[var(--rc-surface-soft)] text-[var(--rc-meta)]';
}

export const metadata = getStudentPageMetadata('attendance');

export default function StudentAttendancePage() {
  const data = getStudentResource<typeof studentAttendanceData>('attendance');

  return (
    <div className='space-y-6 md:space-y-8'>
      <PageHeader
        kicker='Academic Presence'
        title='Attendance Tracker'
        description='Monitor subject-wise attendance and activity records to maintain exam eligibility.'
        actions={
          <>
            <Button>Apply Leave</Button>
            <Button variant='ghost'>
              <Download className='h-4 w-4' />
              Download Report
            </Button>
          </>
        }
      />

      <div className='grid gap-4 xl:grid-cols-[320px_1fr]'>
        <div className='space-y-4'>
          <Card>
            <CardContent className='space-y-4 p-5 text-center'>
              <CircularAttendance value={data.aggregate} />
              <p className='text-sm text-[var(--rc-meta)]'>
                You are in the safe zone. Keep maintaining above 75% attendance.
              </p>
              <div className='grid grid-cols-3 gap-2 text-sm'>
                <div className='rounded-[8px] bg-[var(--rc-surface-soft)] p-2'>
                  <p className='font-bold text-[var(--rc-success)]'>{data.present}</p>
                  <p className='text-xs text-[var(--rc-meta)]'>Present</p>
                </div>
                <div className='rounded-[8px] bg-[var(--rc-surface-soft)] p-2'>
                  <p className='font-bold text-[var(--rc-danger)]'>{data.absent}</p>
                  <p className='text-xs text-[var(--rc-meta)]'>Absent</p>
                </div>
                <div className='rounded-[8px] bg-[var(--rc-surface-soft)] p-2'>
                  <p className='font-bold text-[var(--rc-warning)]'>{data.leave}</p>
                  <p className='text-xs text-[var(--rc-meta)]'>Leave</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Subject Breakdown</CardTitle>
            </CardHeader>
            <CardContent className='space-y-3'>
              {data.subjectBreakdown.map((item) => (
                <div key={item.subject} className='space-y-1'>
                  <div className='flex items-center justify-between'>
                    <SubjectPill subject={item.subject as SubjectKey} />
                    <span className='text-sm font-semibold text-[var(--rc-subheading)]'>{item.percentage}%</span>
                  </div>
                  <Progress value={item.percentage} indicatorClassName='bg-[var(--rc-success)]' />
                  <p className='text-xs text-[var(--rc-meta)]'>{item.attended} sessions attended</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className='space-y-4'>
          <Card>
            <CardHeader>
              <CardTitle>{data.month}</CardTitle>
            </CardHeader>
            <CardContent className='space-y-3'>
              <div className='grid grid-cols-7 gap-2 text-center text-xs font-semibold uppercase tracking-[0.08em] text-[var(--rc-meta)]'>
                <span>Sun</span>
                <span>Mon</span>
                <span>Tue</span>
                <span>Wed</span>
                <span>Thu</span>
                <span>Fri</span>
                <span>Sat</span>
              </div>
              <div className='space-y-2'>
                {data.calendar.map((week, weekIndex) => (
                  <div key={`week-${weekIndex}`} className='grid grid-cols-7 gap-2'>
                    {week.map((day) => (
                      <div
                        key={`${weekIndex}-${day}`}
                        className={`grid h-10 place-items-center rounded-[8px] text-sm font-semibold ${dayStateClass(data.dayState[day])}`}
                      >
                        {day}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Attendance Activity</CardTitle>
            </CardHeader>
            <CardContent className='space-y-3'>
              {data.activity.map((item) => (
                <div key={`${item.className}-${item.time}`} className='flex items-start justify-between gap-3 rounded-[8px] border border-[var(--rc-border)] bg-[var(--rc-surface-soft)] p-3'>
                  <div>
                    <SubjectPill subject={item.subject as SubjectKey} />
                    <p className='mt-1 text-sm font-semibold text-[var(--rc-subheading)]'>{item.className}</p>
                    <p className='text-xs text-[var(--rc-meta)]'>{item.time}</p>
                  </div>
                  {item.status === 'present' ? (
                    <span className='inline-flex items-center gap-1 text-xs font-semibold text-[var(--rc-success)]'>
                      <CheckCircle2 className='h-3.5 w-3.5' />
                      Present
                    </span>
                  ) : (
                    <span className='inline-flex items-center gap-1 text-xs font-semibold text-[var(--rc-danger)]'>
                      <XCircle className='h-3.5 w-3.5' />
                      Absent
                    </span>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
