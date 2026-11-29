'use client';

import * as React from 'react';
import { AlertCircle, CheckCircle2, Clock3, FileCheck2, Inbox } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import EmptyState from '@/features/student/components/empty-state';
import SubjectPill from '@/features/student/components/subject-pill';
import type { SubjectKey } from '@/features/student/data/student-resource-data';
import { cn } from '@/lib/utils';

export interface HomeworkCard {
  id: string;
  subject: SubjectKey;
  title: string;
  due: string;
  status: string;
  progress: number;
}

interface HomeworkListProps {
  cards: HomeworkCard[];
  filters: string[];
}

function statusBadge(status: string) {
  const normalized = status.toLowerCase();

  if (normalized.includes('overdue')) {
    return (
      <span className='rc-badge rc-badge-danger gap-1.5'>
        <AlertCircle className='h-3 w-3' aria-hidden='true' />
        Overdue
      </span>
    );
  }

  if (normalized.includes('pending')) {
    return (
      <span className='rc-badge rc-badge-warning gap-1.5'>
        <Clock3 className='h-3 w-3' aria-hidden='true' />
        {status}
      </span>
    );
  }

  if (normalized.includes('graded')) {
    return (
      <span className='rc-badge rc-badge-success gap-1.5'>
        <CheckCircle2 className='h-3 w-3' aria-hidden='true' />
        {status}
      </span>
    );
  }

  return (
    <span className='rc-badge rc-badge-muted gap-1.5'>
      <FileCheck2 className='h-3 w-3' aria-hidden='true' />
      {status}
    </span>
  );
}

function matchesFilter(status: string, filter: string) {
  const normalized = status.toLowerCase();

  if (filter === 'All') return true;
  if (filter === 'Pending') return normalized.includes('pending') || normalized.includes('overdue');
  if (filter === 'Submitted') return normalized.includes('submitted') || normalized.includes('review');
  if (filter === 'Graded') return normalized.includes('graded');

  return true;
}

export default function HomeworkList({ cards, filters }: HomeworkListProps) {
  const [activeFilter, setActiveFilter] = React.useState('All');
  const filteredCards = cards.filter((card) => matchesFilter(card.status, activeFilter));

  return (
    <section className='space-y-4' aria-label='Assignment list'>
      <div className='flex flex-wrap gap-2' role='group' aria-label='Filter assignments'>
        {filters.map((filter) => {
          const active = filter === activeFilter;

          return (
            <Button
              key={filter}
              type='button'
              variant={active ? 'default' : 'ghost'}
              aria-pressed={active}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </Button>
          );
        })}
      </div>

      <p className='sr-only' role='status' aria-live='polite'>
        {filteredCards.length} {filteredCards.length === 1 ? 'assignment' : 'assignments'} shown
      </p>

      {filteredCards.length === 0 ? (
        <EmptyState
          icon={Inbox}
          title='No assignments here'
          description='Nothing matches this filter right now. Switch back to all assignments to see your full workload.'
          action={
            <Button type='button' variant='ghost' onClick={() => setActiveFilter('All')}>
              Show all assignments
            </Button>
          }
        />
      ) : (
        <div className='space-y-3'>
          {filteredCards.map((item) => (
            <Card key={item.id} className='rc-card-clickable'>
              <CardContent className='space-y-3 p-4'>
                <div className='flex flex-wrap items-center justify-between gap-2'>
                  <SubjectPill subject={item.subject} />
                  {statusBadge(item.status)}
                </div>
                <p className='text-sm font-semibold text-[var(--rc-subheading)]'>{item.title}</p>
                <p className='rc-micro'>{item.due}</p>
                <Progress value={item.progress} label={`${item.title} completion`} />
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </section>
  );
}
