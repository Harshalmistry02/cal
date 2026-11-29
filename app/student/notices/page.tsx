import { BellRing, Megaphone, TriangleAlert } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { studentNoticesData } from '@/features/student/data/student-resource-data';
import PageHeader from '@/features/student/components/page-header';
import EmptyState from '@/features/student/components/empty-state';
import { getStudentPageMetadata, getStudentResource } from '@/features/student/lib/student-content';

function priorityPill(priority: string) {
  if (priority === 'high') {
    return (
      <span className='rc-badge rc-badge-warning'>
        <TriangleAlert className='h-3 w-3' aria-hidden='true' />
        High Priority
      </span>
    );
  }

  return (
    <span className='rc-badge rc-badge-muted'>
      <BellRing className='h-3 w-3' aria-hidden='true' />
      Normal
    </span>
  );
}

export const metadata = getStudentPageMetadata('notices');

export default function StudentNoticesPage() {
  const data = getStudentResource<typeof studentNoticesData>('notices');

  return (
    <div className='space-y-6 md:space-y-8'>
      <PageHeader
        kicker='Announcements'
        title='Notices'
        description='Stay updated with academic, operational, and resource announcements.'
      />

      {data.highlights.length === 0 ? (
        <EmptyState
          icon={Megaphone}
          title='No highlighted notices'
          description='Important announcements will appear here when your institution publishes them.'
        />
      ) : (
        <section className='grid gap-4 lg:grid-cols-2'>
          {data.highlights.map((item) => (
          <Card key={item.id} className='rc-card-clickable'>
            <CardContent className='space-y-2 p-4'>
              <div className='flex items-center justify-between'>
                <span className='rc-badge rc-badge-info'>{item.tag}</span>
                <p className='text-xs text-[var(--rc-meta)]'>{item.date}</p>
              </div>
              <p className='text-sm font-semibold text-[var(--rc-subheading)]'>{item.title}</p>
              <p className='text-sm text-[var(--rc-body)]'>{item.summary}</p>
            </CardContent>
          </Card>
          ))}
        </section>
      )}

      <Card>
        <CardHeader className='flex flex-row items-center justify-between'>
          <CardTitle className='inline-flex items-center gap-2'>
            <BellRing className='h-4 w-4 text-[var(--rc-primary)]' />
            Notice Feed
          </CardTitle>
          <Button variant='ghost'>Mark All as Read</Button>
        </CardHeader>
        <CardContent className='space-y-3'>
          {data.all.length === 0 ? (
            <EmptyState
              icon={BellRing}
              title='Your notice feed is clear'
              description='New announcements will be collected here for quick review.'
            />
          ) : data.all.map((item) => (
            <div
              key={item.id}
              className='flex flex-wrap items-start justify-between gap-3 rounded-[10px] border border-[var(--rc-border)] bg-[var(--rc-surface-soft)] p-3'
            >
              <div className='min-w-0 flex-1'>
                <p className='text-sm font-semibold text-[var(--rc-subheading)]'>{item.title}</p>
                <p className='text-xs text-[var(--rc-meta)]'>
                  {item.category} - {item.date}
                </p>
              </div>
              <div className='flex items-center gap-2'>
                {priorityPill(item.priority)}
                <Button variant='ghost' size='icon' aria-label={`Open notice: ${item.title}`}>
                  <Megaphone className='h-4 w-4' aria-hidden='true' />
                  <span className='sr-only'>Open notice</span>
                </Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
