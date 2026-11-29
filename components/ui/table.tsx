'use client';

// npx shadcn@latest add table
import * as React from 'react';

import { cn } from '@/lib/utils';

const TableKeyboardContext = React.createContext(false);

interface TableProps extends React.HTMLAttributes<HTMLTableElement> {
  containerClassName?: string;
  ariaLabel?: string;
  keyboardNavigation?: boolean;
}

const Table = React.forwardRef<HTMLTableElement, TableProps>(
  ({ className, containerClassName, ariaLabel = 'Data table', keyboardNavigation = false, onKeyDown, ...props }, ref) => {
    const handleKeyDown = (event: React.KeyboardEvent<HTMLTableElement>) => {
      onKeyDown?.(event);
      if (event.defaultPrevented || !keyboardNavigation) return;

      const table = event.currentTarget;
      const activeCell = (document.activeElement as HTMLElement | null)?.closest<HTMLElement>('[data-table-cell]');
      const rows = Array.from(table.querySelectorAll('tr'));
      const currentRow = activeCell?.closest('tr');
      const rowIndex = currentRow ? rows.indexOf(currentRow) : 0;
      const currentColumn = activeCell ? Array.from(currentRow?.children ?? []).indexOf(activeCell) : 0;

      let nextRow = rowIndex;
      let nextColumn = currentColumn;

      switch (event.key) {
        case 'ArrowDown':
          nextRow += 1;
          break;
        case 'ArrowUp':
          nextRow -= 1;
          break;
        case 'ArrowRight':
          nextColumn += 1;
          break;
        case 'ArrowLeft':
          nextColumn -= 1;
          break;
        case 'Home':
          nextColumn = 0;
          break;
        case 'End':
          nextColumn = Math.max(0, (currentRow?.children.length ?? 1) - 1);
          break;
        default:
          return;
      }

      const targetRow = rows[Math.max(0, Math.min(nextRow, rows.length - 1))];
      const targetCell = targetRow?.children[Math.max(0, Math.min(nextColumn, (targetRow.children.length || 1) - 1))] as HTMLElement | undefined;

      if (targetCell?.matches('[data-table-cell]')) {
        event.preventDefault();
        targetCell.focus();
      }
    };

    return (
      <TableKeyboardContext.Provider value={keyboardNavigation}>
        <div
          className={cn(
            'relative w-full max-w-full overflow-auto rounded-[10px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--rc-focus)]',
            containerClassName,
          )}
          role='region'
          aria-label={ariaLabel}
          tabIndex={0}
        >
          <table
            ref={ref}
            className={cn('w-full caption-bottom text-sm', className)}
            role={keyboardNavigation ? 'grid' : undefined}
            onKeyDown={handleKeyDown}
            {...props}
          />
        </div>
      </TableKeyboardContext.Provider>
    );
  },
);
Table.displayName = 'Table';

const TableHeader = React.forwardRef<HTMLTableSectionElement, React.HTMLAttributes<HTMLTableSectionElement>>(
  ({ className, ...props }, ref) => (
    <thead ref={ref} className={cn('[&_tr]:border-b [&_tr]:border-[var(--rc-border)]', className)} {...props} />
  ),
);
TableHeader.displayName = 'TableHeader';

const TableBody = React.forwardRef<HTMLTableSectionElement, React.HTMLAttributes<HTMLTableSectionElement>>(
  ({ className, ...props }, ref) => (
    <tbody ref={ref} className={cn('[&_tr:last-child]:border-0', className)} {...props} />
  ),
);
TableBody.displayName = 'TableBody';

const TableRow = React.forwardRef<HTMLTableRowElement, React.HTMLAttributes<HTMLTableRowElement>>(
  ({ className, ...props }, ref) => (
    <tr
      ref={ref}
      className={cn(
        'border-b border-[var(--rc-border)] transition-colors duration-150 hover:bg-[var(--rc-surface-muted)] data-[state=selected]:bg-[var(--rc-surface-muted)]',
        className,
      )}
      {...props}
    />
  ),
);
TableRow.displayName = 'TableRow';

const TableHead = React.forwardRef<HTMLTableCellElement, React.ThHTMLAttributes<HTMLTableCellElement>>(
  ({ className, tabIndex, ...props }, ref) => {
    const keyboardNavigation = React.useContext(TableKeyboardContext);

    return (
    <th
      ref={ref}
      scope='col'
      role={keyboardNavigation ? 'columnheader' : undefined}
      data-table-cell={keyboardNavigation ? true : undefined}
      tabIndex={keyboardNavigation ? (tabIndex ?? -1) : tabIndex}
      className={cn(
        'h-10 px-4 text-left align-middle text-xs font-semibold uppercase tracking-[0.06em] text-[var(--rc-meta)]',
        className,
      )}
      {...props}
    />
    );
  },
);
TableHead.displayName = 'TableHead';

const TableCell = React.forwardRef<HTMLTableCellElement, React.TdHTMLAttributes<HTMLTableCellElement>>(
  ({ className, tabIndex, ...props }, ref) => {
    const keyboardNavigation = React.useContext(TableKeyboardContext);

    return (
      <td
        ref={ref}
        role={keyboardNavigation ? 'gridcell' : undefined}
        data-table-cell={keyboardNavigation ? true : undefined}
        tabIndex={keyboardNavigation ? (tabIndex ?? -1) : tabIndex}
        className={cn('px-4 py-3 align-middle text-[var(--rc-body)]', className)}
        {...props}
      />
    );
  },
);
TableCell.displayName = 'TableCell';

export {
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
};
