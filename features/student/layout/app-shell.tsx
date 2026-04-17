'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Bell, ChevronLeft, ChevronRight, Menu, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import {
  platformBrand,
  studentNavItems,
  studentProfile,
  type NavItem,
} from '@/features/student/layout/navigation';
import { appRoutes } from '@/lib/routes';
import { cn } from '@/lib/utils';

interface AppShellProps {
  children: React.ReactNode;
}

function isActivePath(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

function getInitials(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('');
}

/* ── Side navigation component ─────────────────────────────────────────── */

function SideNav({
  items,
  pathname,
  expanded,
  className,
  onNavigate,
  onToggleExpanded,
}: {
  items: NavItem[];
  pathname: string;
  expanded: boolean;
  className?: string;
  onNavigate?: () => void;
  onToggleExpanded?: () => void;
}) {
  const textRevealClass = cn(
    'overflow-hidden whitespace-nowrap transition-[max-width,opacity,transform] duration-300 ease-out',
    expanded ? 'max-w-[170px] translate-x-0 opacity-100' : 'max-w-0 -translate-x-2 opacity-0',
  );

  return (
    <aside
      className={cn(
        'flex h-full flex-col border-r border-[rgba(34,42,53,0.08)] bg-[var(--rc-page-bg)] px-3 py-4 text-[var(--rc-heading)]',
        className,
      )}
    >
      {/* Brand + collapse button */}
      <div className={cn('relative flex', expanded ? 'items-center gap-2 px-1 py-2' : 'flex-col items-center gap-4 py-2')}>
        <Link
          href={appRoutes.student.dashboard}
          onClick={onNavigate}
          className={cn('flex min-w-0 items-center overflow-hidden', expanded ? 'flex-1 gap-2' : 'w-10 justify-center')}
          aria-label={platformBrand.title}
        >
          <div
            className='flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-[var(--rc-heading)] text-white'
            aria-hidden='true'
          >
            <platformBrand.icon className='h-4 w-4' />
          </div>

          <div className={cn(textRevealClass, !expanded && 'hidden')}>
            <p className='text-[15px] font-bold leading-tight text-[var(--rc-heading)]'>{platformBrand.title}</p>
            <p className='rc-micro uppercase tracking-[0.12em]'>{platformBrand.subtitle}</p>
          </div>
        </Link>

        {onToggleExpanded ? (
          <Button
            type='button'
            variant='outline'
            size='icon'
            onClick={onToggleExpanded}
            aria-expanded={expanded}
            aria-label={expanded ? 'Collapse navigation' : 'Expand navigation'}
            className={cn('shrink-0 !h-8 !w-8', expanded ? 'ml-auto' : '')}
          >
            {expanded ? <ChevronLeft className='h-3.5 w-3.5' /> : <ChevronRight className='h-3.5 w-3.5' />}
          </Button>
        ) : null}
      </div>

      {/* Nav links */}
      <nav className='mt-6 flex-1 space-y-0.5 overflow-y-auto pr-1' aria-label='Student portal navigation'>
        {items.map((item) => {
          const active = isActivePath(pathname, item.href);
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              aria-current={active ? 'page' : undefined}
              title={!expanded ? item.label : undefined}
              className={cn(
                'relative flex h-9 items-center rounded-[8px] text-sm font-medium transition-colors duration-150',
                expanded ? 'justify-start px-3 gap-3' : 'justify-center w-9 mx-auto',
                active
                  ? 'bg-[var(--rc-surface-muted)] text-[var(--rc-heading)]'
                  : 'text-[var(--rc-meta)] hover:bg-[var(--rc-surface-muted)] hover:text-[var(--rc-heading)]',
              )}
            >
              {active && (
                <span
                  className='absolute left-0 top-1/2 h-4 w-0.5 -translate-y-1/2 rounded-r-full bg-[var(--rc-heading)]'
                  aria-hidden='true'
                />
              )}
              <Icon className='h-4 w-4 shrink-0' aria-hidden='true' />
              <span className={cn(textRevealClass, !expanded && 'hidden')}>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* User profile */}
      <div
        className={cn(
          'mt-4 rounded-[10px] transition-[padding,background] duration-300',
          expanded
            ? 'bg-[var(--rc-surface-muted)] px-3 py-2'
            : 'flex justify-center py-2',
        )}
      >
        <div className={cn('flex items-center', expanded ? 'gap-3' : 'justify-center')}>
          <div
            className='flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--rc-heading)] text-xs font-semibold text-white'
            aria-hidden='true'
          >
            {getInitials(studentProfile.name)}
          </div>
          <div className={cn(textRevealClass, !expanded && 'hidden')}>
            <p className='rc-caption font-semibold text-[var(--rc-heading)]'>{studentProfile.name}</p>
            <p className='rc-micro'>{studentProfile.cohort}</p>
          </div>
        </div>
      </div>
    </aside>
  );
}

/* ── Root AppShell ──────────────────────────────────────────────────────── */

export default function AppShell({ children }: AppShellProps) {
  const pathname = usePathname();
  const navItems = studentNavItems;
  const [isDesktopNavExpanded, setIsDesktopNavExpanded] = React.useState(false);
  const [isMobileSheetOpen, setIsMobileSheetOpen] = React.useState(false);
  const [isMobileNavExpanded, setIsMobileNavExpanded] = React.useState(false);

  const desktopNavWidth = isDesktopNavExpanded ? 'w-[240px]' : 'w-[64px]';
  const desktopOffset = isDesktopNavExpanded ? 'md:left-[240px]' : 'md:left-[64px]';
  const desktopMargin = isDesktopNavExpanded ? 'md:ml-[240px]' : 'md:ml-[64px]';
  const mobileSheetWidth = isMobileNavExpanded ? 'w-[240px]' : 'w-[76px]';

  const activeItem =
    navItems.find((item) => isActivePath(pathname, item.href)) ??
    navItems.find((item) => pathname.includes(item.href.split('/').at(-1) ?? ''));

  return (
    <div className='min-h-screen bg-[var(--rc-page-bg)]'>
      {/* ── Desktop sidebar ──────────────────────────────────── */}
      <aside
        className={cn(
          'fixed left-0 top-0 z-50 hidden h-screen transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:block',
          desktopNavWidth,
        )}
        onMouseEnter={() => setIsDesktopNavExpanded(true)}
        onMouseLeave={() => setIsDesktopNavExpanded(false)}
        aria-label='Sidebar navigation'
      >
        <SideNav items={navItems} pathname={pathname} expanded={isDesktopNavExpanded} />
      </aside>

      {/* ── Top bar ──────────────────────────────────────────── */}
      <header
        className={cn(
          'fixed left-0 right-0 top-0 z-40 h-[60px] border-b border-[rgba(34,42,53,0.08)] bg-white/95 backdrop-blur-sm transition-[left] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
          desktopOffset,
        )}
      >
        <div className='mx-auto flex h-full max-w-[1400px] items-center justify-between gap-4 px-4 md:px-6'>
          <div className='flex min-w-0 flex-1 items-center gap-3'>
            {/* Mobile hamburger */}
            <Sheet
              open={isMobileSheetOpen}
              onOpenChange={(open) => {
                setIsMobileSheetOpen(open);
                if (!open) setIsMobileNavExpanded(false);
              }}
            >
              <SheetTrigger asChild>
                <Button variant='ghost' size='icon' className='md:hidden' aria-label='Open navigation'>
                  <Menu className='h-5 w-5' />
                </Button>
              </SheetTrigger>
              <SheetContent
                side='left'
                className={cn(
                  'border-0 p-0 transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] [&>button]:hidden',
                  mobileSheetWidth,
                )}
              >
                <SheetHeader className='sr-only'>
                  <SheetTitle>Navigation</SheetTitle>
                  <SheetDescription>Navigate across the platform sections.</SheetDescription>
                </SheetHeader>
                <SideNav
                  items={navItems}
                  pathname={pathname}
                  expanded={isMobileNavExpanded}
                  onToggleExpanded={() => setIsMobileNavExpanded((prev) => !prev)}
                  onNavigate={() => {
                    setIsMobileSheetOpen(false);
                    setIsMobileNavExpanded(false);
                  }}
                />
              </SheetContent>
            </Sheet>

            {/* Page label */}
            <div className='min-w-0'>
              <p className='rc-micro truncate uppercase tracking-[0.10em]'>Student Portal</p>
              <p className='truncate text-sm font-semibold text-[var(--rc-heading)]'>
                {activeItem?.label ?? 'Dashboard'}
              </p>
            </div>

            {/* Desktop search */}
            <div className='relative hidden w-full max-w-sm md:block' role='search'>
              <Search
                className='pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--rc-meta-muted)]'
                aria-hidden='true'
              />
              <Input
                className='pl-10'
                placeholder='Search classes, notes, students…'
                aria-label='Search classes, students, and notes'
              />
            </div>
          </div>

          {/* Right controls */}
          <div className='flex items-center gap-3'>
            <Button variant='ghost' size='icon' asChild aria-label='View notices'>
              <Link href={appRoutes.student.notices}>
                <Bell className='h-4 w-4' />
              </Link>
            </Button>
            <div className='hidden h-5 w-px bg-[rgba(34,42,53,0.12)] md:block' aria-hidden='true' />
            <div className='hidden md:block text-right'>
              <p className='rc-caption font-semibold text-[var(--rc-heading)]'>{studentProfile.name}</p>
              <p className='rc-micro'>{studentProfile.cohort}</p>
            </div>
          </div>
        </div>
      </header>

      {/* ── Main content ─────────────────────────────────────── */}
      <main
        id='main-content'
        className={cn(
          'rc-mobile-safe px-4 pb-8 pt-[76px] transition-[margin-left] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:px-6',
          desktopMargin,
        )}
      >
        <div className='mx-auto max-w-[1400px]'>{children}</div>
      </main>
    </div>
  );
}
