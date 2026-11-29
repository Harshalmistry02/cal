import { FileUp, Paperclip } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { studentHomeworkData } from '@/features/student/data/student-resource-data';
import HomeworkList from '@/features/student/components/homework-list';
import PageHeader from '@/features/student/components/page-header';
import SubjectPill from '@/features/student/components/subject-pill';
import { getStudentPageMetadata, getStudentResource } from '@/features/student/lib/student-content';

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

      <div className='grid gap-4 xl:grid-cols-[360px_1fr]'>
        <HomeworkList cards={data.cards} filters={data.filters} />

        <Card>
          <CardHeader className='space-y-2 [box-shadow:0_1px_0_var(--rc-border)]'>
            <SubjectPill subject='math' />
            <CardTitle>{data.selected.title}</CardTitle>
            <div className='grid gap-2 md:grid-cols-3'>
              <span className='rounded-[8px] bg-[var(--rc-surface-soft)] p-2 rc-micro'>Due: {data.selected.dueDate}</span>
              <span className='rounded-[8px] bg-[var(--rc-surface-soft)] p-2 rc-micro'>
                Subject: {data.selected.subject}
              </span>
              <span className='rounded-[8px] bg-[var(--rc-surface-soft)] p-2 rc-micro'>
                Points: {data.selected.points}
              </span>
            </div>
          </CardHeader>
          <CardContent className='space-y-5 p-5'>
            <section className='space-y-2' aria-labelledby='homework-description'>
              <h2 id='homework-description' className='rc-card-title'>
                Description
              </h2>
              <p className='text-sm text-[var(--rc-body)]'>{data.selected.description}</p>
              <ul className='list-disc space-y-1 pl-5 text-sm text-[var(--rc-body)]'>
                {data.selected.checklist.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <section className='space-y-2' aria-labelledby='homework-references'>
              <h2 id='homework-references' className='rc-card-title'>
                Reference Material
              </h2>
              <div className='grid gap-2 md:grid-cols-2'>
                {data.selected.references.map((item) => (
                  <div
                    key={item.name}
                    className='flex items-center justify-between rounded-[8px] bg-[var(--rc-surface-soft)] p-3 [box-shadow:var(--rc-ring)_0px_0px_0px_1px]'
                  >
                    <div>
                      <p className='text-sm font-medium text-[var(--rc-subheading)]'>{item.name}</p>
                      <p className='rc-micro mt-0.5'>{item.type}</p>
                    </div>
                    <Paperclip className='h-4 w-4 text-[var(--rc-meta)]' aria-hidden='true' />
                  </div>
                ))}
              </div>
            </section>

            <section
              className='rounded-[10px] border border-dashed border-[var(--rc-border)] bg-[var(--rc-surface-soft)] p-6 text-center'
              aria-label='Upload assignment files'
            >
              <FileUp className='mx-auto h-6 w-6 text-[var(--rc-meta)]' aria-hidden='true' />
              <p className='mt-2 text-sm font-semibold text-[var(--rc-subheading)]'>
                Drag and drop assignment files here
              </p>
              <p className='rc-micro mt-1'>PDF, JPG, PNG accepted. Max size 25MB.</p>
              <Button className='mt-4'>Browse Files</Button>
            </section>

            <Button className='w-full'>Submit Assignment</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
