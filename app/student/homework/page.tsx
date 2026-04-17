import { FileUp, Paperclip } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { studentHomeworkData, subjectMeta, type SubjectKey } from '@/features/student/data/student-resource-data';
import PageHeader from '@/features/student/components/page-header';
import SubjectPill from '@/features/student/components/subject-pill';
import { getStudentPageMetadata, getStudentResource } from '@/features/student/lib/student-content';

function statusBadge(status: string) {
  const normalized = status.toLowerCase();
  if (normalized.includes('overdue')) return <span className='rc-badge rc-badge-danger'>Overdue</span>;
  if (normalized.includes('pending')) return <span className='rc-badge rc-badge-warning'>Pending</span>;
  if (normalized.includes('graded')) return <span className='rc-badge rc-badge-success'>{status}</span>;
  return <span className='rc-badge rc-badge-muted'>{status}</span>;
}

export const metadata = getStudentPageMetadata('homework');

export default function StudentHomeworkPage() {
  const data = getStudentResource<typeof studentHomeworkData>('homework');

  return (
    <div className='space-y-6 md:space-y-8'>
      <PageHeader
        kicker='Academic Modules'
        title='Homework Atelier'
        description='Review pending assignments, submission windows, and reference materials from one streamlined workspace.'
      />

      <div className='flex flex-wrap gap-2'>
        {data.filters.map((filter) => (
          <Button key={filter} variant={filter === 'All' ? 'default' : 'ghost'}>
            {filter}
          </Button>
        ))}
      </div>

      <div className='grid gap-4 xl:grid-cols-[360px_1fr]'>
        <section className='space-y-3'>
          {data.cards.map((item) => (
            <Card key={item.id} className='rc-card-clickable'>
              <CardContent className='space-y-3 p-4'>
                <div className='flex items-center justify-between'>
                  <SubjectPill subject={item.subject as SubjectKey} />
                  {statusBadge(item.status)}
                </div>
                <p className='text-sm font-semibold text-[var(--rc-subheading)]'>{item.title}</p>
                <p className='text-xs text-[var(--rc-meta)]'>{item.due}</p>
                <Progress
                  value={item.progress}
                  indicatorClassName={
                    item.status.toLowerCase().includes('overdue')
                      ? 'bg-[var(--rc-danger)]'
                      : item.status.toLowerCase().includes('graded')
                        ? 'bg-[var(--rc-success)]'
                        : 'bg-[var(--rc-primary)]'
                  }
                />
              </CardContent>
            </Card>
          ))}
        </section>

        <Card>
          <CardHeader className='space-y-2 border-b border-[var(--rc-border)]'>
            <SubjectPill subject='math' />
            <CardTitle>{data.selected.title}</CardTitle>
            <div className='grid gap-2 text-xs text-[var(--rc-meta)] md:grid-cols-3'>
              <span className='rounded-[8px] bg-[var(--rc-surface-soft)] p-2'>Due: {data.selected.dueDate}</span>
              <span className='rounded-[8px] bg-[var(--rc-surface-soft)] p-2'>Subject: {data.selected.subject}</span>
              <span className='rounded-[8px] bg-[var(--rc-surface-soft)] p-2'>Points: {data.selected.points}</span>
            </div>
          </CardHeader>
          <CardContent className='space-y-5 p-5'>
            <section className='space-y-2'>
              <h2 className='text-[15px] font-semibold text-[var(--rc-card-title)]'>Description</h2>
              <p className='text-sm text-[var(--rc-body)]'>{data.selected.description}</p>
              <ul className='list-disc space-y-1 pl-5 text-sm text-[var(--rc-body)]'>
                {data.selected.checklist.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <section className='space-y-2'>
              <h2 className='text-[15px] font-semibold text-[var(--rc-card-title)]'>Reference Material</h2>
              <div className='grid gap-2 md:grid-cols-2'>
                {data.selected.references.map((item) => (
                  <div key={item.name} className='flex items-center justify-between rounded-[8px] border border-[var(--rc-border)] bg-[var(--rc-surface-soft)] p-3'>
                    <div>
                      <p className='text-sm font-medium text-[var(--rc-subheading)]'>{item.name}</p>
                      <p className='text-xs text-[var(--rc-meta)]'>{item.type}</p>
                    </div>
                    <Paperclip className='h-4 w-4 text-[var(--rc-meta)]' />
                  </div>
                ))}
              </div>
            </section>

            <section className='rounded-[10px] border border-dashed border-[var(--rc-border)] bg-[var(--rc-surface-soft)] p-6 text-center'>
              <FileUp className='mx-auto h-6 w-6 text-[var(--rc-meta)]' />
              <p className='mt-2 text-sm font-semibold text-[var(--rc-subheading)]'>Drag and drop assignment files here</p>
              <p className='text-xs text-[var(--rc-meta)]'>PDF, JPG, PNG accepted. Max size 25MB.</p>
              <Button className='mt-4'>Browse Files</Button>
            </section>

            <Button className='w-full'>Submit Assignment</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

