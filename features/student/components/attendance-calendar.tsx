'use client';

import * as React from 'react';
import { X } from 'lucide-react';

import { cn } from '@/lib/utils';

type DayState = 'present' | 'absent' | 'leave' | 'selected';

interface AttendanceCalendarProps {
  month: string;
  weeks: string[][];
  dayState: Record<string, DayState>;
}

const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const;

function getBaseState(state: DayState | undefined): Exclude<DayState, 'selected'> | undefined {
  if (!state) return undefined;
  return state === 'selected' ? 'present' : state;
}

const stateLabels: Record<Exclude<DayState, 'selected'>, string> = {
  present: 'present',
  absent: 'absent',
  leave: 'on leave',
};

export default function AttendanceCalendar({ month, weeks, dayState }: AttendanceCalendarProps) {
  const flatDays = React.useMemo(() => weeks.flat(), [weeks]);
  const initialSelectedIndex = React.useMemo(() => {
    const index = flatDays.findIndex((day) => dayState[day] === 'selected');
    return index >= 0 ? index : -1;
  }, [dayState, flatDays]);
  const [selectedDay, setSelectedDay] = React.useState<string | null>(
    initialSelectedIndex >= 0 ? flatDays[initialSelectedIndex] : null,
  );
  const [activeIndex, setActiveIndex] = React.useState(() => {
    if (initialSelectedIndex >= 0) return initialSelectedIndex;
    const firstRecorded = flatDays.findIndex((day) => Boolean(dayState[day]));
    return firstRecorded >= 0 ? firstRecorded : 0;
  });
  const cellRefs = React.useRef<Array<HTMLButtonElement | null>>([]);

  const moveFocus = (index: number) => {
    const clamped = Math.max(0, Math.min(index, flatDays.length - 1));
    setActiveIndex(clamped);
    cellRefs.current[clamped]?.focus();
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    const weekStart = Math.floor(index / 7) * 7;
    const weekEnd = Math.min(weekStart + 6, flatDays.length - 1);

    switch (event.key) {
      case 'ArrowRight':
        event.preventDefault();
        moveFocus(index + 1);
        break;
      case 'ArrowLeft':
        event.preventDefault();
        moveFocus(index - 1);
        break;
      case 'ArrowDown':
        event.preventDefault();
        moveFocus(index + 7);
        break;
      case 'ArrowUp':
        event.preventDefault();
        moveFocus(index - 7);
        break;
      case 'Home':
        event.preventDefault();
        moveFocus(weekStart);
        break;
      case 'End':
        event.preventDefault();
        moveFocus(weekEnd);
        break;
      default:
        break;
    }
  };

  return (
    <div>
      <div
        className='grid grid-cols-7 gap-1 sm:gap-2'
        role='grid'
        aria-label={`${month} attendance calendar`}
        aria-describedby='attendance-calendar-legend'
      >
        <div role='row' className='contents'>
          {weekDays.map((day) => (
            <span
              key={day}
              role='columnheader'
              className='pb-1 text-center text-[10px] font-semibold uppercase tracking-[0.06em] text-[var(--rc-meta)] sm:text-xs'
            >
              {day}
            </span>
          ))}
        </div>

        {weeks.map((week, weekIndex) => (
          <div key={`week-${weekIndex}`} role='row' className='contents'>
            {week.map((day, dayIndex) => {
              const index = weekIndex * 7 + dayIndex;
              const rawState = dayState[day];
              const baseState = getBaseState(rawState);
              const isSelected = selectedDay === day;
              const stateLabel = baseState ? stateLabels[baseState] : 'no record';

              return (
                <button
                  key={`${weekIndex}-${day}-${dayIndex}`}
                  ref={(node) => {
                    cellRefs.current[index] = node;
                  }}
                  type='button'
                  role='gridcell'
                  tabIndex={index === activeIndex ? 0 : -1}
                  aria-selected={isSelected}
                  aria-label={`${day} ${month}, ${stateLabel}${isSelected ? ', selected' : ''}`}
                  onFocus={() => setActiveIndex(index)}
                  onKeyDown={(event) => handleKeyDown(event, index)}
                  onClick={() => {
                    setSelectedDay(day);
                    setActiveIndex(index);
                  }}
                  className={cn(
                    'relative grid aspect-square min-h-9 w-full place-items-center rounded-[8px] text-sm font-semibold transition-[background-color,box-shadow,color] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--rc-focus)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--rc-surface)] sm:min-h-11',
                    baseState === 'present' && 'bg-[var(--rc-heading)] text-[var(--rc-primary-fg)]',
                    baseState === 'absent' && 'bg-[var(--rc-surface-muted)] text-[var(--rc-heading)]',
                    baseState === 'leave' && 'rc-hatch text-[var(--rc-heading)]',
                    !baseState && 'bg-[var(--rc-surface-soft)] text-[var(--rc-meta-muted)]',
                    isSelected &&
                      'ring-2 ring-[var(--rc-heading)] ring-offset-2 ring-offset-[var(--rc-surface)]',
                  )}
                >
                  {day}
                  {baseState === 'absent' ? (
                    <X
                      className='absolute right-1 top-1 h-2.5 w-2.5 opacity-70'
                      strokeWidth={3}
                      aria-hidden='true'
                    />
                  ) : null}
                </button>
              );
            })}
          </div>
        ))}
      </div>

      <div
        id='attendance-calendar-legend'
        className='mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 pt-4 [box-shadow:0_-1px_0_var(--rc-border)]'
      >
        <span className='inline-flex items-center gap-1.5 rc-micro'>
          <span className='h-3 w-3 rounded-[3px] bg-[var(--rc-heading)]' aria-hidden='true' />
          Present
        </span>
        <span className='inline-flex items-center gap-1.5 rc-micro'>
          <span className='relative grid h-3 w-3 place-items-center rounded-[3px] bg-[var(--rc-surface-muted)]' aria-hidden='true'>
            <X className='h-2 w-2' strokeWidth={3} />
          </span>
          Absent
        </span>
        <span className='inline-flex items-center gap-1.5 rc-micro'>
          <span className='rc-hatch h-3 w-3 rounded-[3px]' aria-hidden='true' />
          Leave
        </span>
        <span className='rc-micro text-[var(--rc-meta-muted)]'>Use arrow keys to move between days</span>
      </div>
    </div>
  );
}
