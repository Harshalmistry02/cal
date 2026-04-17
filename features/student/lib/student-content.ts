import { cache } from 'react';
import type { Metadata } from 'next';
import { studentResourceMap, type StudentResourceKey } from '@/features/student/data/student-resource-data';
import { appRoutes } from '@/lib/routes';
import { createPageMetadata, privateRobots } from '@/lib/seo';

export const STUDENT_REVALIDATE_SECONDS = 60 * 60;

export const getStudentResource = cache(<T,>(resource: StudentResourceKey): T => {
  return studentResourceMap[resource] as T;
});

const studentPageMetadata = {
  dashboard: {
    title: 'Student Dashboard',
    description: 'Review your classes, deadlines, notices, and current academic performance in one private dashboard.',
    path: appRoutes.student.dashboard,
  },
  batch: {
    title: 'My Batch',
    description: 'See your batch schedule, mentors, milestone timelines, and subject progress from one private overview.',
    path: appRoutes.student.batch,
  },
  subjects: {
    title: 'My Subjects',
    description: 'Track module completion, attendance, mentors, and score trends across every active subject.',
    path: appRoutes.student.subjects,
  },
  syllabus: {
    title: 'Syllabus Tracker',
    description: 'Follow topic-level syllabus completion, unit status, and upcoming study deadlines inside the private portal.',
    path: appRoutes.student.syllabus,
  },
  notes: {
    title: 'Study Notes',
    description: 'Access curated lecture notes, archives, and study resources from the EduCare student workspace.',
    path: appRoutes.student.notes,
  },
  doubts: {
    title: 'AI Doubt Solver',
    description: 'Open the private AI-assisted doubt workspace for academic questions, attachments, and study follow-ups.',
    path: appRoutes.student.doubts,
  },
  doubtsHistory: {
    title: 'Doubt History',
    description: 'Review previous academic questions, AI resolutions, and subject-specific doubt history.',
    path: appRoutes.student.doubtsHistory,
  },
  attendance: {
    title: 'Attendance Tracker',
    description: 'Monitor aggregate attendance, subject-level performance, and recent attendance activity.',
    path: appRoutes.student.attendance,
  },
  tests: {
    title: 'Tests And Performance',
    description: 'Check upcoming tests, recent results, and benchmark performance trends inside the private portal.',
    path: appRoutes.student.tests,
  },
  homework: {
    title: 'Homework',
    description: 'View pending assignments, references, progress, and submission workflows in one place.',
    path: appRoutes.student.homework,
  },
  fees: {
    title: 'Fee Collection',
    description: 'Track fee installments, due dates, transaction history, and payment progress securely.',
    path: appRoutes.student.fees,
  },
  timetable: {
    title: 'Weekly Timetable',
    description: 'Stay on top of your weekly class schedule, live sessions, and room information.',
    path: appRoutes.student.timetable,
  },
  notices: {
    title: 'Notices',
    description: 'Stay updated with academic, operational, and finance notices from the EduCare student workspace.',
    path: appRoutes.student.notices,
  },
} as const;

export type StudentPageMetadataKey = keyof typeof studentPageMetadata;

export function getStudentPageMetadata(page: StudentPageMetadataKey): Metadata {
  const config = studentPageMetadata[page];

  return createPageMetadata({
    ...config,
    robots: privateRobots,
  });
}
