import { Download, FileText, Filter, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { studentNotesData, type SubjectKey } from '@/features/student/data/student-resource-data';
import PageHeader from '@/features/student/components/page-header';
import SubjectPill from '@/features/student/components/subject-pill';
import { getStudentPageMetadata, getStudentResource } from '@/features/student/lib/student-content';

export const metadata = getStudentPageMetadata('notes');

export default function StudentNotesPage() {
  const data = getStudentResource<typeof studentNotesData>('notes');

  return (
    <div className='space-y-6 md:space-y-8'>
      <PageHeader
        kicker='Resource Library'
        title='Weekly Study Notes'
        description='Access curated lecture notes and chapter deep-dives crafted by expert faculty.'
        actions={
          <Button variant='ghost'>
            <Filter className='h-4 w-4' />
            Filter by Subject
          </Button>
        }
      />

      <section className='grid gap-4 lg:grid-cols-3'>
        {data.featured.map((item) => (
          <Card key={item.id} className='rc-card-clickable'>
            <CardHeader className='space-y-2'>
              <div className='flex items-center justify-between'>
                <SubjectPill subject={item.subject} />
                <span className='text-xs font-medium text-[var(--rc-meta)]'>{item.week}</span>
              </div>
              <CardTitle>{item.title}</CardTitle>
            </CardHeader>
            <CardContent className='space-y-3'>
              <p className='text-sm text-[var(--rc-body)]'>{item.summary}</p>
              <div className='flex items-center justify-between text-xs text-[var(--rc-meta)]'>
                <span className='inline-flex items-center gap-1'>
                  <FileText className='h-3.5 w-3.5' />
                  {item.size}
                </span>
                <Button variant='ghost' className='h-8 px-0 text-xs'>
                  Open Notes
                  <ArrowUpRight className='h-3.5 w-3.5' />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </section>

      <section className='space-y-3'>
        <h2 className='rc-section-heading'>Full Archive</h2>

        <Card className='hidden md:block'>
          <Table>
            <TableHeader className='sticky top-0 z-10 bg-[var(--rc-surface)]'>
              <TableRow>
                <TableHead>Document</TableHead>
                <TableHead>Subject</TableHead>
                <TableHead>Chapter</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className='text-right'>Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.archive.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className='font-medium text-[var(--rc-subheading)]'>{item.title}</TableCell>
                  <TableCell>
                    <SubjectPill subject={item.subject as SubjectKey} />
                  </TableCell>
                  <TableCell>{item.chapter}</TableCell>
                  <TableCell>{item.date}</TableCell>
                  <TableCell className='text-right'>
                    <Button variant='ghost' className='h-8'>
                      <Download className='h-3.5 w-3.5' />
                      {item.type}
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>

        <div className='space-y-3 md:hidden'>
          {data.archive.map((item) => (
            <Card key={item.id}>
              <CardContent className='space-y-2 p-4'>
                <p className='text-sm font-semibold text-[var(--rc-subheading)]'>{item.title}</p>
                <div className='flex flex-wrap gap-2 text-xs text-[var(--rc-meta)]'>
                  <SubjectPill subject={item.subject as SubjectKey} />
                  <span className='rounded-full bg-[var(--rc-surface-soft)] px-2 py-1'>Chapter {item.chapter}</span>
                  <span className='rounded-full bg-[var(--rc-surface-soft)] px-2 py-1'>{item.date}</span>
                </div>
                <Button variant='ghost' className='w-full'>
                  <Download className='h-3.5 w-3.5' />
                  Download {item.type}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
