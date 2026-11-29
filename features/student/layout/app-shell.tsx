'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Bell, ChevronLeft, ChevronRight, Menu, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import ThemeToggle from '@/components/theme-toggle';
import {
  platformBrand,
  studentBottomNavItems,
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

const pageLabels: Record<string, string> = {
  [appRoutes.student.doubtsHistory]: 'Doubt History',
};

function findActiveItem(pathname: string, items: NavItem[]) {
  return items
    .filter((item) => isActivePath(pathname, item.href))
    .sort((first, second) => second.href.length - first.href.length)[0];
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
        'rc-sidebar-edge flex h-full min-h-0 min-w-0 flex-col overflow-hidden bg-[var(--rc-surface)] px-3 py-4 text-[var(--rc-heading)]',
        className,
      )}
    >
      {/* Brand + collapse button */}
      <div
        className={cn(
          'relative flex',
          expanded ? 'items-center gap-2 px-1 py-2' : 'flex-col items-center gap-4 py-2',
        )}
      >
        <Link
          href={appRoutes.student.dashboard}
          onClick={onNavigate}
          className={cn(
            'flex min-w-0 items-center overflow-hidden rounded-[8px]',
            expanded ? 'flex-1 gap-2' : 'h-10 w-10 justify-center',
          )}
          aria-label={`${platformBrand.title} dashboard`}
        >
          <div
            className='flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-[var(--rc-brand-bg)] text-[var(--rc-brand-fg)]'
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
            className={cn('shrink-0 !h-8 !w-8 max-md:!h-11 max-md:!w-11', expanded ? 'ml-auto' : '')}
          >
            {expanded ? (
              <ChevronLeft className='h-3.5 w-3.5' aria-hidden='true' />
            ) : (
              <ChevronRight className='h-3.5 w-3.5' aria-hidden='true' />
            )}
          </Button>
        ) : null}
      </div>

      {/* Nav links */}
      <TooltipProvider delayDuration={180} skipDelayDuration={100}>
        <nav
          className='mt-6 min-h-0 min-w-0 flex-1 space-y-0.5 overflow-x-hidden overflow-y-auto pr-1'
          aria-label='Student portal navigation'
        >
          {items.map((item, index) => {
            const active = isActivePath(pathname, item.href);
            const Icon = item.icon;
            const link = (
              <Link
                href={item.href}
                onClick={onNavigate}
                aria-current={active ? 'page' : undefined}
                aria-label={expanded ? undefined : item.label}
                title={!expanded ? item.label : undefined}
                className={cn(
                  'relative flex items-center rounded-[8px] text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--rc-focus)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--rc-surface)]',
                  expanded ? 'h-9 justify-start gap-3 px-3' : 'mx-auto h-8 w-8 justify-center',
                  active
                    ? 'bg-[var(--rc-surface-muted)] text-[var(--rc-heading)]'
                    : 'text-[var(--rc-meta)] hover:bg-[var(--rc-surface-muted)] hover:text-[var(--rc-heading)]',
                  expanded && 'animate-[rc-fade-up_0.3s_ease_both]',
                )}
                style={expanded ? { animationDelay: `${index * 20}ms` } : undefined}
              >
                {active && (
                  <span
                    key={`indicator-${pathname}`}
                    className={cn(
                      'absolute left-0 top-1/2 -translate-y-1/2 animate-[rc-indicator-grow_0.35s_ease-out_both] rounded-r-full bg-[var(--rc-heading)]',
                      expanded ? 'h-4' : 'h-3',
                    )}
                    aria-hidden='true'
                  />
                )}
                <Icon className={cn('shrink-0', expanded ? 'h-4 w-4' : 'h-3.5 w-3.5')} aria-hidden='true' />
                <span className={cn(textRevealClass, !expanded && 'hidden')}>{item.label}</span>
              </Link>
            );

            return expanded ? (
              <React.Fragment key={item.href}>{link}</React.Fragment>
            ) : (
              <Tooltip key={item.href}>
                <TooltipTrigger asChild>{link}</TooltipTrigger>
                <TooltipContent side='right'>{item.label}</TooltipContent>
              </Tooltip>
            );
          })}
        </nav>
      </TooltipProvider>

      {/* User profile */}
      <div
        className={cn(
          'mt-4 rounded-[10px] transition-[padding,background] duration-300',
          expanded ? 'bg-[var(--rc-surface-muted)] px-3 py-2' : 'flex justify-center py-2',
        )}
      >
        <div className={cn('flex items-center', expanded ? 'gap-3' : 'justify-center')}>
          <div
            className='flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--rc-brand-bg)] text-xs font-semibold text-[var(--rc-brand-fg)]'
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
  const [isDesktopNavHovered, setIsDesktopNavHovered] = React.useState(false);
  const [isDesktopNavPinned, setIsDesktopNavPinned] = React.useState(false);
  const [isMobileSheetOpen, setIsMobileSheetOpen] = React.useState(false);

  const isDesktopNavExpanded = isDesktopNavHovered || isDesktopNavPinned;
  const desktopNavWidth = isDesktopNavExpanded ? 'w-[240px]' : 'w-[64px]';
  const desktopOffset = isDesktopNavExpanded ? 'md:left-[240px]' : 'md:left-[64px]';
  const desktopMargin = isDesktopNavExpanded ? 'md:ml-[240px]' : 'md:ml-[64px]';

  const activeItem =
    navItems.find((item) => isActivePath(pathname, item.href)) ??
    navItems.find((item) => pathname.includes(item.href.split('/').at(-1) ?? ''));

  return (
    <div className='min-h-screen bg-[var(--rc-page-bg)]'>
      {/* ── Desktop sidebar ──────────────────────────────────── */}
      <aside
        className={cn(
          'fixed left-0 top-0 z-50 hidden h-screen overflow-hidden transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:block',
          desktopNavWidth,
        )}
        onMouseEnter={() => setIsDesktopNavHovered(true)}
        onMouseLeave={() => setIsDesktopNavHovered(false)}
        aria-label='Sidebar navigation'
      >
        <SideNav
          items={navItems}
          pathname={pathname}
          expanded={isDesktopNavExpanded}
          onToggleExpanded={() => setIsDesktopNavPinned((previous) => !previous)}
        />
      </aside>

      {/* ── Top bar ──────────────────────────────────────────── */}
      <header
        className={cn(
          'rc-topbar-edge fixed left-0 right-0 top-0 z-40 h-[60px] bg-[var(--rc-topbar-bg)] backdrop-blur-md transition-[left] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
          desktopOffset,
        )}
      >
        <div className='mx-auto flex h-full max-w-[1400px] items-center justify-between gap-4 px-4 md:px-6'>
          <div className='flex min-w-0 flex-1 items-center gap-3'>
            {/* Mobile hamburger */}
            <Sheet open={isMobileSheetOpen} onOpenChange={setIsMobileSheetOpen}>
              <SheetTrigger asChild>
                <Button variant='ghost' size='icon' className='md:hidden' aria-label='Open navigation'>
                  <Menu className='h-5 w-5' aria-hidden='true' />
                </Button>
              </SheetTrigger>
              <SheetContent
                side='left'
                className='w-[280px] border-0 p-0 sm:max-w-[280px]'
                aria-describedby='mobile-navigation-description'
              >
                <SheetHeader className='sr-only'>
                  <SheetTitle>Navigation</SheetTitle>
                  <SheetDescription id='mobile-navigation-description'>
                    Navigate across the platform sections. Press Escape to close.
                  </SheetDescription>
                </SheetHeader>
                <SideNav
                  items={navItems}
                  pathname={pathname}
                  expanded
                  onNavigate={() => setIsMobileSheetOpen(false)}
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
                type='search'
              />
            </div>
          </div>

          {/* Right controls */}
          <div className='flex items-center gap-1 sm:gap-3'>
            <Button
              variant='ghost'
              size='icon'
              asChild
              className='rc-notification-dot'
              aria-label='View notices, 2 unread'
            >
              <Link href={appRoutes.student.notices}>
                <Bell className='h-4 w-4' aria-hidden='true' />
              </Link>
            </Button>

            <ThemeToggle />

            <div className='hidden h-5 w-px bg-[var(--rc-border)] md:block' aria-hidden='true' />
            <div className='hidden text-right md:block'>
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
          'px-4 pb-[calc(88px+env(safe-area-inset-bottom))] pt-[76px] transition-[margin-left] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:px-6 md:pb-8',
          desktopMargin,
        )}
      >
        <div className='mx-auto max-w-[1400px]'>{children}</div>
      </main>

      {/* ── Mobile quick navigation ──────────────────────────── */}
      <nav
        aria-label='Quick navigation'
        className='rc-topbar-edge fixed inset-x-0 bottom-0 z-40 bg-[var(--rc-topbar-bg)] pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden'
      >
        <ul className='mx-auto flex max-w-md items-stretch justify-around px-2'>
          {studentBottomNavItems.map((item) => {
            const active = isActivePath(pathname, item.href);
            const Icon = item.icon;

            return (
              <li key={item.href} className='flex-1'>
                <Link
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'flex min-h-[56px] flex-col items-center justify-center gap-1 rounded-[8px] px-1 py-1.5 text-[10px] font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--rc-focus)]',
                    active ? 'text-[var(--rc-heading)]' : 'text-[var(--rc-meta)] hover:text-[var(--rc-heading)]',
                  )}
                >
                  <Icon className='h-[18px] w-[18px]' aria-hidden='true' />
                  <span>{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
