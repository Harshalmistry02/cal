import { ArrowRight, CalendarSync, CheckCircle2, Ellipsis, XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { studentTimetableData, subjectMeta, type SubjectKey } from '@/features/student/data/student-resource-data';
import PageHeader from '@/features/student/components/page-header';
import SubjectPill from '@/features/student/components/subject-pill';
import { getStudentPageMetadata, getStudentResource } from '@/features/student/lib/student-content';

function slotStateIndicator(state: string) {
  if (state === 'completed') return <CheckCircle2 className='h-4 w-4 text-[var(--rc-success)]' />;
  if (state === 'cancelled') return <XCircle className='h-4 w-4 text-[var(--rc-danger)]' />;
  if (state === 'live') return <span className='rc-badge rc-badge-success'>Live Now</span>;
  return <Ellipsis className='h-4 w-4 text-[var(--rc-meta)]' />;
}

export const metadata = getStudentPageMetadata('timetable');

export default function StudentTimetablePage() {
  const data = getStudentResource<typeof studentTimetableData>('timetable');

  return (
    <div className='space-y-6 md:space-y-8'>
      <PageHeader
        kicker='Academic Calendar'
        title='Weekly Timetable'
        actions={
          <Button variant='ghost'>
            <CalendarSync className='h-4 w-4' />
            Sync to Google Calendar
          </Button>
        }
      />

      <div className='flex flex-wrap gap-2'>
        {data.days.map((day) => (
          <Button key={day} variant={day === data.activeDay ? 'default' : 'ghost'}>
            {day}
          </Button>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{data.activeDay} Schedule</CardTitle>
        </CardHeader>
        <CardContent className='space-y-3'>
          {data.slots.map((slot) => {
            if (slot.state === 'break') {
              return (
                <div
                  key={slot.id}
                  className='rounded-[8px] border border-dashed border-[var(--rc-border)] bg-[var(--rc-surface-soft)] p-3 text-center text-xs font-semibold uppercase tracking-[0.1em] text-[var(--rc-meta)]'
                >
                  {slot.title}
                </div>
              );
            }

            const meta = subjectMeta[slot.subject as SubjectKey];

            return (
              <div
                key={slot.id}
                className='rc-transition flex flex-wrap items-start gap-3 rounded-[10px] border border-[var(--rc-border)] bg-[var(--rc-surface-muted)] p-3 hover:border-[var(--rc-primary)]'
              >
                <div className='min-w-[84px] text-xs font-semibold text-[var(--rc-meta)]'>{slot.time}</div>
                <div className='h-12 w-1 rounded-full' style={{ backgroundColor: meta.color }} />
                <div className='min-w-0 flex-1 space-y-1'>
                  <div className='flex flex-wrap items-center justify-between gap-2'>
                    <div className='flex flex-wrap items-center gap-2'>
                      <SubjectPill subject={slot.subject as SubjectKey} />
                      {slot.state === 'live' ? <span className='rc-badge rc-badge-success'>Live Session</span> : null}
                    </div>
                    {slotStateIndicator(slot.state)}
                  </div>
                  <p className='text-sm font-semibold text-[var(--rc-subheading)]'>{slot.title}</p>
                  <p className='text-xs text-[var(--rc-meta)]'>
                    {slot.teacher}
                    {slot.room ? ` - ${slot.room}` : ''}
                  </p>
                </div>
                {slot.state === 'live' ? (
                  <Button>
                    Join Class
                    <ArrowRight className='h-4 w-4' />
                  </Button>
                ) : null}
              </div>
            );
          })}
        </CardContent>
      </Card>
    </div>
  );
}
