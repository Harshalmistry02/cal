import { CalendarSync } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { studentTimetableData } from '@/features/student/data/student-resource-data';
import EmptyState from '@/features/student/components/empty-state';
import PageHeader from '@/features/student/components/page-header';
import TimetableGrid, { type TimetableSlot } from '@/features/student/components/timetable-grid';
import { getStudentPageMetadata, getStudentResource } from '@/features/student/lib/student-content';

export const metadata = getStudentPageMetadata('timetable');

export default function StudentTimetablePage() {
  const data = getStudentResource<typeof studentTimetableData>('timetable');

  return (
    <div className='space-y-6 md:space-y-8'>
      <PageHeader
        kicker='Academic Calendar'
        title='Weekly Timetable'
        description='Review the full week at a glance. Sticky day headers and a live time marker keep the current session in view.'
        actions={
          <Button variant='ghost'>
            <CalendarSync className='h-4 w-4' aria-hidden='true' />
            Sync to Google Calendar
          </Button>
        }
      />

      <Card>
        <CardHeader className='flex flex-row flex-wrap items-center justify-between gap-2'>
          <CardTitle>Weekly Schedule</CardTitle>
          <span className='rc-badge rc-badge-info'>{data.activeDay} · Active day</span>
        </CardHeader>
        <CardContent className='p-4 pt-0 sm:p-5 sm:pt-0'>
          {data.slots.length === 0 ? (
            <EmptyState
              icon={CalendarSync}
              title='No timetable published'
              description='Your weekly schedule will appear here once the academic office publishes the next timetable.'
            />
          ) : (
            <TimetableGrid days={data.days} slots={data.slots as TimetableSlot[]} activeDay={data.activeDay} />
          )}
        </CardContent>
      </Card>
    </div>
  );
}
