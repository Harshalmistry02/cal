import { CheckCircle2, Download, MinusCircle, XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { studentAttendanceData, type SubjectKey } from '@/features/student/data/student-resource-data';
import AttendanceCalendar from '@/features/student/components/attendance-calendar';
import CircularAttendance from '@/features/student/components/circular-attendance';
import PageHeader from '@/features/student/components/page-header';
import SubjectPill from '@/features/student/components/subject-pill';
import { getStudentPageMetadata, getStudentResource } from '@/features/student/lib/student-content';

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
              <Download className='h-4 w-4' aria-hidden='true' />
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
                  <p className='font-bold text-[var(--rc-heading)] rc-tabular'>{data.present}</p>
                  <p className='rc-micro mt-1 inline-flex items-center gap-1'>
                    <CheckCircle2 className='h-3 w-3' aria-hidden='true' />
                    Present
                  </p>
                </div>
                <div className='rounded-[8px] bg-[var(--rc-surface-soft)] p-2'>
                  <p className='font-bold text-[var(--rc-heading)] rc-tabular'>{data.absent}</p>
                  <p className='rc-micro mt-1 inline-flex items-center gap-1'>
                    <XCircle className='h-3 w-3' aria-hidden='true' />
                    Absent
                  </p>
                </div>
                <div className='rounded-[8px] bg-[var(--rc-surface-soft)] p-2'>
                  <p className='font-bold text-[var(--rc-heading)] rc-tabular'>{data.leave}</p>
                  <p className='rc-micro mt-1 inline-flex items-center gap-1'>
                    <MinusCircle className='h-3 w-3' aria-hidden='true' />
                    Leave
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Subject Breakdown</CardTitle>
            </CardHeader>
            <CardContent className='space-y-4'>
              {data.subjectBreakdown.map((item) => (
                <div key={item.subject} className='space-y-1.5'>
                  <div className='flex items-center justify-between gap-2'>
                    <SubjectPill subject={item.subject as SubjectKey} />
                    <span className='text-sm font-semibold text-[var(--rc-subheading)] rc-tabular'>
                      {item.percentage}%
                    </span>
                  </div>
                  <Progress
                    value={item.percentage}
                    label={`${item.subject} attendance`}
                  />
                  <p className='rc-micro'>{item.attended} sessions attended</p>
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
            <CardContent className='p-4 pt-0 sm:p-6 sm:pt-0'>
              <AttendanceCalendar month={data.month} weeks={data.calendar} dayState={data.dayState} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Attendance Activity</CardTitle>
            </CardHeader>
            <CardContent className='space-y-3'>
              {data.activity.map((item) => (
                <div
                  key={`${item.className}-${item.time}`}
                  className='flex items-start justify-between gap-3 rounded-[8px] bg-[var(--rc-surface-soft)] p-3 [box-shadow:var(--rc-ring)_0px_0px_0px_1px]'
                >
                  <div>
                    <SubjectPill subject={item.subject as SubjectKey} />
                    <p className='mt-1 text-sm font-semibold text-[var(--rc-subheading)]'>{item.className}</p>
                    <p className='rc-micro mt-0.5'>{item.time}</p>
                  </div>
                  {item.status === 'present' ? (
                    <span className='rc-badge rc-badge-muted gap-1.5'>
                      <CheckCircle2 className='h-3.5 w-3.5' aria-hidden='true' />
                      Present
                    </span>
                  ) : (
                    <span className='rc-badge rc-badge-muted gap-1.5'>
                      <XCircle className='h-3.5 w-3.5' aria-hidden='true' />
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
