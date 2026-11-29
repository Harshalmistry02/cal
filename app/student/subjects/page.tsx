import { BarChart3, BookOpenText, UserRound } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { studentSubjectsData, subjectMeta } from '@/features/student/data/student-resource-data';
import EmptyState from '@/features/student/components/empty-state';
import PageHeader from '@/features/student/components/page-header';
import SubjectPill from '@/features/student/components/subject-pill';
import { getStudentPageMetadata, getStudentResource } from '@/features/student/lib/student-content';

export const metadata = getStudentPageMetadata('subjects');

export default function StudentSubjectsPage() {
  const data = getStudentResource<typeof studentSubjectsData>('subjects');

  return (
    <div className='space-y-6 md:space-y-8'>
      <PageHeader
        kicker='Subject Matrix'
        title='My Subjects'
        description='A unified view of module completion, attendance health, and score trajectory for each subject stream.'
      />

      {data.cards.length === 0 ? (
        <EmptyState
          icon={BookOpenText}
          title='No subjects assigned yet'
          description='Your subject cards will appear here once your academic batch is assigned.'
        />
      ) : (
        <section className='grid gap-4 lg:grid-cols-2'>
          {data.cards.map((item) => (
          <Card key={item.subject} className='rc-card-clickable'>
            <CardHeader className='space-y-3'>
              <div className='flex items-center justify-between'>
                <SubjectPill subject={item.subject} />
                <p className='text-sm font-semibold text-[var(--rc-subheading)]'>
                  {item.completedModules}/{item.modules} modules
                </p>
              </div>
              <CardTitle>{subjectMeta[item.subject].label}</CardTitle>
            </CardHeader>
            <CardContent className='space-y-4'>
              <div className='grid gap-3 text-xs text-[var(--rc-meta)] md:grid-cols-3'>
                <div className='rounded-[8px] p-2 [box-shadow:var(--rc-ring)_0px_0px_0px_1px]'>
                  <p className='mb-1 inline-flex items-center gap-1 font-medium'>
                    <UserRound className='h-3.5 w-3.5' />
                    Mentor
                  </p>
                  <p className='text-[var(--rc-body)]'>{item.mentor}</p>
                </div>
                <div className='rounded-[8px] p-2 [box-shadow:var(--rc-ring)_0px_0px_0px_1px]'>
                  <p className='mb-1 inline-flex items-center gap-1 font-medium'>
                    <BookOpenText className='h-3.5 w-3.5' />
                    Attendance
                  </p>
                  <p className='text-[var(--rc-body)]'>{item.attendance}%</p>
                </div>
                <div className='rounded-[8px] p-2 [box-shadow:var(--rc-ring)_0px_0px_0px_1px]'>
                  <p className='mb-1 inline-flex items-center gap-1 font-medium'>
                    <BarChart3 className='h-3.5 w-3.5' />
                    Test Avg
                  </p>
                  <p className='text-[var(--rc-body)]'>{item.testsAverage}%</p>
                </div>
              </div>

              <div className='space-y-2'>
                <div className='flex items-center justify-between text-xs'>
                  <span className='text-[var(--rc-meta)]'>Completion</span>
                  <span className='font-semibold text-[var(--rc-subheading)]'>
                    {Math.round((item.completedModules / item.modules) * 100)}%
                  </span>
                </div>
                <Progress value={(item.completedModules / item.modules) * 100} />
              </div>
            </CardContent>
          </Card>
          ))}
        </section>
      )}
    </div>
  );
}
