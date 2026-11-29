import {
  Bell,
  BookOpen,
  Brain,
  CalendarCheck2,
  CalendarDays,
  CreditCard,
  FileText,
  GraduationCap,
  LayoutDashboard,
  NotebookPen,
  School,
  Users,
  UserSquare2,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { appRoutes } from '@/lib/routes';

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

export interface PlatformProfile {
  name: string;
  cohort: string;
}

export const studentNavItems: NavItem[] = [
  { label: 'Dashboard', href: appRoutes.student.dashboard, icon: LayoutDashboard },
  { label: 'My Batch', href: appRoutes.student.batch, icon: Users },
  { label: 'Subjects', href: appRoutes.student.subjects, icon: BookOpen },
  { label: 'Syllabus', href: appRoutes.student.syllabus, icon: GraduationCap },
  { label: 'Notes', href: appRoutes.student.notes, icon: NotebookPen },
  { label: 'AI Doubt Solver', href: appRoutes.student.doubts, icon: Brain },
  { label: 'Attendance', href: appRoutes.student.attendance, icon: CalendarCheck2 },
  { label: 'Tests', href: appRoutes.student.tests, icon: FileText },
  { label: 'Homework', href: appRoutes.student.homework, icon: UserSquare2 },
  { label: 'Fees', href: appRoutes.student.fees, icon: CreditCard },
  { label: 'Timetable', href: appRoutes.student.timetable, icon: CalendarDays },
  { label: 'Notices', href: appRoutes.student.notices, icon: Bell },
];

export const studentBottomNavItems: NavItem[] = [
  { label: 'Home', href: appRoutes.student.dashboard, icon: LayoutDashboard },
  { label: 'Doubts', href: appRoutes.student.doubts, icon: Brain },
  { label: 'Tests', href: appRoutes.student.tests, icon: FileText },
  { label: 'Fees', href: appRoutes.student.fees, icon: CreditCard },
  { label: 'Subjects', href: appRoutes.student.subjects, icon: BookOpen },
];

export const platformBrand = {
  title: 'EduCare',
  subtitle: 'Academic Atelier',
  icon: School,
};

export const studentProfile: PlatformProfile = {
  name: 'Arjun Sharma',
  cohort: 'JEE Advanced 2026',
};
