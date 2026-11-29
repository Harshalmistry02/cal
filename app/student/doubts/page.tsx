import Link from 'next/link';
import { Eraser, History, Mic, SendHorizontal, Upload } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { studentDoubtChatData } from '@/features/student/data/student-resource-data';
import PageHeader from '@/features/student/components/page-header';
import { getStudentPageMetadata, getStudentResource } from '@/features/student/lib/student-content';
import { appRoutes } from '@/lib/routes';

export const metadata = getStudentPageMetadata('doubts');

export default function StudentDoubtsPage() {
  const data = getStudentResource<typeof studentDoubtChatData>('doubts');

  return (
    <div className='space-y-6'>
      <PageHeader
        kicker='AI Assistance'
        title='AI Doubt Solver'
        actions={
          <>
            <Button variant='ghost' asChild>
              <Link href={appRoutes.student.doubtsHistory}>
                <History className='h-4 w-4' />
                History
              </Link>
            </Button>
            <Button variant='ghost'>
              <Eraser className='h-4 w-4' />
              Clear
            </Button>
          </>
        }
      />

      <Card>
        <CardHeader className='space-y-3 border-b border-[var(--rc-border)]'>
          <CardTitle>Topic Filters</CardTitle>
          <div className='grid gap-2 md:grid-cols-3'>
            <Input readOnly value={data.filters.subject} aria-label='Selected subject filter' />
            <Input readOnly value={data.filters.chapter} aria-label='Selected chapter filter' />
            <Input readOnly value={data.filters.topic} aria-label='Selected topic filter' />
          </div>
        </CardHeader>
        <CardContent className='space-y-4 p-5'>
          <div className='space-y-3'>
            {data.messages.map((message) => {
              const isStudent = message.role === 'student';

              return (
                <div key={message.id} className={`flex ${isStudent ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[780px] rounded-[10px] border p-3 text-sm ${
                      isStudent
                        ? 'border-[var(--rc-primary)] bg-[var(--rc-primary)] text-[var(--rc-on-accent)]'
                        : 'border-[var(--rc-border)] bg-[var(--rc-surface-muted)] text-[var(--rc-body)]'
                    }`}
                  >
                    <p>{message.text}</p>
                    <p className={`mt-2 text-xs ${isStudent ? 'text-[var(--rc-on-accent-muted)]' : 'text-[var(--rc-meta)]'}`}>
                      {message.time}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className='flex flex-wrap gap-2'>
            {data.quickActions.map((action) => (
              <Button key={action} variant='ghost'>
                {action}
              </Button>
            ))}
          </div>

          <div className='rounded-[10px] border border-[var(--rc-border)] bg-[var(--rc-surface-soft)] p-3 focus-within:border-[var(--rc-primary)] focus-within:ring-2 focus-within:ring-[var(--rc-primary-soft)]'>
            <Textarea
              aria-label='Academic doubt'
              placeholder='Type your academic doubt here...'
              className='min-h-[90px] border-0 bg-transparent p-0 focus:bg-transparent focus:shadow-none'
            />
            <div className='mt-3 flex flex-wrap items-center justify-between gap-2'>
              <div className='flex items-center gap-2'>
                <Button variant='ghost' size='icon'>
                  <Upload className='h-4 w-4' />
                  <span className='sr-only'>Attach image</span>
                </Button>
                <Button variant='ghost' size='icon'>
                  <Mic className='h-4 w-4' />
                  <span className='sr-only'>Record voice</span>
                </Button>
              </div>
              <Button>
                Send
                <SendHorizontal className='h-4 w-4' />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

