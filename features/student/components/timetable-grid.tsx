'use client';

import * as React from 'react';
import { ArrowRight, CheckCircle2, Ellipsis, XCircle } from 'lucide-react';

import { Button } from '@/components/ui/button';
import SubjectPill from '@/features/student/components/subject-pill';
import { subjectMeta, type SubjectKey } from '@/features/student/data/student-resource-data';
import { cn } from '@/lib/utils';

export interface TimetableSlot {
  id: string;
  time: string;
  subject: SubjectKey;
  title: string;
  teacher: string;
  room: string;
  state: string;
}

interface TimetableGridProps {
  days: string[];
  slots: TimetableSlot[];
  activeDay: string;
}

function parseTimeToMinutes(value: string) {
  const match = value.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);

  if (!match) return null;

  const [, hoursText, minutesText, period] = match;
  let hours = Number.parseInt(hoursText, 10);
  const minutes = Number.parseInt(minutesText, 10);

  if (period.toUpperCase() === 'PM' && hours !== 12) hours += 12;
  if (period.toUpperCase() === 'AM' && hours === 12) hours = 0;

  return hours * 60 + minutes;
}

function stateIndicator(state: string) {
  if (state === 'completed') {
    return (
      <span className='inline-flex items-center gap-1 rc-micro font-semibold'>
        <CheckCircle2 className='h-3 w-3' aria-hidden='true' />
        Completed
      </span>
    );
  }

  if (state === 'cancelled') {
    return (
      <span className='inline-flex items-center gap-1 rc-micro font-semibold'>
        <XCircle className='h-3 w-3' aria-hidden='true' />
        Cancelled
      </span>
    );
  }

  if (state === 'live') {
    return (
      <span className='rc-badge rc-badge-info gap-1.5'>
        <span className='relative flex h-1.5 w-1.5' aria-hidden='true'>
          <span className='absolute inline-flex h-full w-full animate-pulse rounded-full bg-[var(--rc-heading)] opacity-60' />
          <span className='relative inline-flex h-1.5 w-1.5 rounded-full bg-[var(--rc-heading)]' />
        </span>
        Live
      </span>
    );
  }

  return (
    <span className='inline-flex items-center gap-1 rc-micro font-semibold'>
      <Ellipsis className='h-3 w-3' aria-hidden='true' />
      Upcoming
    </span>
  );
}

export default function TimetableGrid({ days, slots, activeDay }: TimetableGridProps) {
  const [nowIndex, setNowIndex] = React.useState<number | null>(null);

  React.useEffect(() => {
    const updateNow = () => {
      const now = new Date();
      const nowMinutes = now.getHours() * 60 + now.getMinutes();
      const slotMinutes = slots.map((slot) => parseTimeToMinutes(slot.time));
      const first = slotMinutes.find((minutes) => minutes !== null);
      const last = [...slotMinutes].reverse().find((minutes) => minutes !== null);

      if (first === null || first === undefined || last === null || last === undefined) {
        setNowIndex(null);
        return;
      }

      if (nowMinutes < first || nowMinutes > last + 90) {
        setNowIndex(null);
        return;
      }

      let index = 0;
      slotMinutes.forEach((minutes, slotIndex) => {
        if (minutes !== null && minutes <= nowMinutes) index = slotIndex;
      });

      setNowIndex(index);
    };

    updateNow();
    const interval = window.setInterval(updateNow, 60_000);
    return () => window.clearInterval(interval);
  }, [slots]);

  const gridTemplateColumns = `84px repeat(${days.length}, minmax(150px, 1fr))`;

  return (
    <div>
      <div
        className='max-h-[640px] overflow-auto overscroll-contain rounded-[10px] [box-shadow:var(--rc-ring)_0px_0px_0px_1px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--rc-focus)]'
        tabIndex={0}
        role='region'
        aria-label='Scrollable weekly timetable'
      >
        <div className='min-w-[980px]' role='table' aria-label='Weekly timetable'>
          {/* Sticky day headers */}
          <div
            className='sticky top-0 z-20 grid bg-[var(--rc-surface)] [box-shadow:0_1px_0_var(--rc-border)]'
            style={{ gridTemplateColumns }}
            role='row'
          >
            <div
              className='sticky left-0 z-30 flex items-center bg-[var(--rc-surface)] px-3 py-3 [box-shadow:1px_0_0_var(--rc-border)]'
              role='columnheader'
            >
              <span className='rc-micro uppercase tracking-[0.08em]'>Time</span>
            </div>
            {days.map((day) => (
              <div
                key={day}
                role='columnheader'
                className={cn(
                  'flex items-center justify-center px-3 py-3 text-center',
                  day === activeDay ? 'bg-[var(--rc-surface-soft)]' : undefined,
                )}
              >
                <span
                  className={cn(
                    'text-xs font-semibold uppercase tracking-[0.08em]',
                    day === activeDay ? 'text-[var(--rc-heading)]' : 'text-[var(--rc-meta)]',
                  )}
                >
                  {day}
                </span>
              </div>
            ))}
          </div>

          {/* Rows */}
          {slots.map((slot, slotIndex) => (
            <div
              key={slot.id}
              className='relative grid [box-shadow:0_1px_0_var(--rc-border)]'
              style={{ gridTemplateColumns }}
              role='row'
            >
              {nowIndex === slotIndex ? (
                <div className='pointer-events-none absolute inset-x-0 top-0 z-10 flex items-center' aria-hidden='true'>
                  <span className='h-px flex-1 bg-[var(--rc-heading)]' />
                  <span className='mr-2 rounded-full bg-[var(--rc-heading)] px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.08em] text-[var(--rc-primary-fg)]'>
                    Now
                  </span>
                </div>
              ) : null}

              <div
                className='sticky left-0 z-10 flex items-start bg-[var(--rc-surface)] px-3 py-3 [box-shadow:1px_0_0_var(--rc-border)]'
                role='rowheader'
              >
                <span className='rc-code text-[var(--rc-meta)]'>{slot.time}</span>
              </div>

              {days.map((day) => {
                const effectiveState = day === activeDay ? slot.state : slot.state === 'live' ? 'upcoming' : slot.state;
                const isEmpty = day === 'Sat' && slotIndex >= 3;
                const isBreak = slot.state === 'break';
                const meta = subjectMeta[slot.subject];
                const isActiveColumn = day === activeDay;

                if (isBreak) {
                  return (
                    <div
                      key={`${slot.id}-${day}`}
                      role='cell'
                      className='min-h-[88px] p-2'
                    >
                      <div className='rc-hatch flex h-full min-h-[72px] items-center justify-center rounded-[8px] px-2 text-center'>
                        <span className='rc-micro font-semibold uppercase tracking-[0.06em]'>Lunch break</span>
                      </div>
                    </div>
                  );
                }

                if (isEmpty) {
                  return (
                    <div key={`${slot.id}-${day}`} role='cell' className='min-h-[88px] p-2'>
                      <div className='rc-hatch flex h-full min-h-[72px] flex-col items-center justify-center gap-1 rounded-[8px] px-2 text-center'>
                        <span className='rc-micro font-semibold text-[var(--rc-meta)]'>Open slot</span>
                        <span className='rc-micro text-[var(--rc-meta-muted)]'>No session</span>
                      </div>
                    </div>
                  );
                }

                return (
                  <div
                    key={`${slot.id}-${day}`}
                    role='cell'
                    className={cn('min-h-[88px] p-2', isActiveColumn ? 'bg-[var(--rc-surface-soft)]' : undefined)}
                  >
                    <div
                      className={cn(
                        'group flex h-full flex-col gap-1.5 rounded-[8px] bg-[var(--rc-surface)] p-2.5 [box-shadow:var(--rc-ring)_0px_0px_0px_1px] transition-shadow duration-150 hover:[box-shadow:var(--rc-ring-strong)_0px_0px_0px_1px]',
                        effectiveState === 'cancelled' && 'opacity-70',
                      )}
                      style={{ borderTop: `2px solid ${meta.color}` }}
                    >
                      <div className='flex items-start justify-between gap-1.5'>
                        <SubjectPill subject={slot.subject} />
                        {stateIndicator(effectiveState)}
                      </div>
                      <p className='text-xs font-semibold leading-snug text-[var(--rc-subheading)]'>{slot.title}</p>
                      <p className='rc-micro mt-auto'>
                        {slot.teacher}
                        {slot.room ? ` · ${slot.room}` : ''}
                      </p>
                      {effectiveState === 'live' ? (
                        <Button size='sm' className='mt-1 w-full'>
                          Join Class
                          <ArrowRight className='h-3.5 w-3.5' aria-hidden='true' />
                        </Button>
                      ) : null}
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      <div className='mt-4 flex flex-wrap items-center gap-x-4 gap-y-2'>
        <span className='inline-flex items-center gap-1.5 rc-micro'>
          <span className='h-3 w-3 rounded-[3px] bg-[var(--rc-surface-muted)]' aria-hidden='true' />
          Scheduled
        </span>
        <span className='inline-flex items-center gap-1.5 rc-micro'>
          <span className='rc-hatch h-3 w-3 rounded-[3px]' aria-hidden='true' />
          Open / break
        </span>
        <span className='inline-flex items-center gap-1.5 rc-micro'>
          <span className='h-px w-4 bg-[var(--rc-heading)]' aria-hidden='true' />
          Current time
        </span>
      </div>
    </div>
  );
}
