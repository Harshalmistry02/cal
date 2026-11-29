export type SubjectKey = 'math' | 'physics' | 'chemistry' | 'biology' | 'english';

export const subjectMeta: Record<
  SubjectKey,
  {
    label: string;
    color: string;
    softColor: string;
  }
> = {
  math: { label: 'Mathematics', color: 'var(--rc-subject-math)', softColor: 'var(--rc-surface-muted)' },
  physics: { label: 'Physics', color: 'var(--rc-subject-physics)', softColor: 'var(--rc-surface-muted)' },
  chemistry: { label: 'Chemistry', color: 'var(--rc-subject-chemistry)', softColor: 'var(--rc-surface-muted)' },
  biology: { label: 'Biology', color: 'var(--rc-subject-biology)', softColor: 'var(--rc-surface-muted)' },
  english: { label: 'English', color: 'var(--rc-subject-english)', softColor: 'var(--rc-surface-muted)' },
};

export const studentDashboardData = {
  greeting: {
    kicker: 'Personalized Learning',
    title: 'Good Morning Arjun',
    description:
      'You are on a 12-day consistency streak and currently ranked in the top 5% of your batch in Physics.',
    cta: 'Resume Last Lesson',
    secondaryCta: 'View Goals',
  },
  aiCard: {
    title: 'Instant Clarity, Anytime',
    description:
      'Upload a problem snapshot and receive step-by-step guidance aligned to your active syllabus.',
    cta: 'Ask a Doubt Now',
  },
  stats: [
    {
      label: "Today's Classes",
      value: '04',
      tone: 'math' as SubjectKey,
      trend: { direction: 'up' as const, value: 1, label: 'vs yesterday' },
    },
    {
      label: 'Doubts Asked',
      value: '12',
      tone: 'physics' as SubjectKey,
      trend: { direction: 'down' as const, value: 3, label: 'vs last week' },
    },
    {
      label: 'Attendance',
      value: '94.2%',
      tone: 'chemistry' as SubjectKey,
      trend: { direction: 'up' as const, value: 1.8, label: 'vs last month' },
    },
    {
      label: 'Pending Homework',
      value: '02',
      tone: 'biology' as SubjectKey,
      trend: { direction: 'down' as const, value: 1, label: 'vs last week' },
    },
  ],
  todayClasses: [
    {
      time: '09:00 AM',
      subject: 'physics' as SubjectKey,
      title: 'Electromagnetism: Field Mapping',
      teacher: 'Dr. Vikram Rathore',
      location: 'Hall A',
      status: 'Live',
    },
    {
      time: '11:30 AM',
      subject: 'math' as SubjectKey,
      title: 'Complex Numbers Drill Set',
      teacher: 'Prof. Ananya Sen',
      location: 'Hall C',
      status: 'Upcoming',
    },
    {
      time: '01:45 PM',
      subject: 'chemistry' as SubjectKey,
      title: 'Organic Reactions: GOC Revision',
      teacher: 'Dr. S. Mukherjee',
      location: 'Online',
      status: 'Upcoming',
    },
    {
      time: '04:00 PM',
      subject: 'biology' as SubjectKey,
      title: 'Weekly Mock Test Discussion',
      teacher: 'Dr. Megha Seth',
      location: 'Lab 2',
      status: 'Upcoming',
    },
  ],
  deadlines: [
    {
      title: 'Integration Exercise Set',
      due: 'Due in 2h',
      progress: 76,
      subject: 'math' as SubjectKey,
      action: 'Complete Now',
    },
    {
      title: 'Modern Physics Quiz',
      due: 'Tomorrow',
      progress: 24,
      subject: 'physics' as SubjectKey,
      action: 'Review Notes',
    },
  ],
  performance: {
    title: 'Performance Analysis',
    labels: ['W1', 'W2', 'W3', 'W4'],
    scores: [62, 79, 71, 92],
    note: 'Accuracy in Wave Optics improved by 15%. Keep this week focused on Organic Chemistry refinement.',
  },
};

export const studentBatchData = {
  batch: {
    name: 'Elite JEE 2026',
    timing: '4:00 PM - 8:00 PM',
    format: 'Hybrid',
    room: 'Block A, Hall 4',
  },
  faculty: [
    { name: 'Dr. R. S. Verma', role: 'Chief Mentor · Physics Lead' },
    { name: 'Prof. Sneha Iyer', role: 'Organic Chemistry Specialist' },
    { name: 'Dr. Aman Khurana', role: 'Advanced Mathematics' },
  ],
  progressCards: [
    { subject: 'math' as SubjectKey, teacher: 'Dr. Aman Khurana', completion: 80, attendance: 94 },
    { subject: 'physics' as SubjectKey, teacher: 'Dr. R. S. Verma', completion: 65, attendance: 88 },
    { subject: 'chemistry' as SubjectKey, teacher: 'Prof. Sneha Iyer', completion: 45, attendance: 92 },
    { subject: 'biology' as SubjectKey, teacher: 'Dr. Megha Seth', completion: 90, attendance: 74 },
  ],
  subjectDistribution: [
    { subject: 'math' as SubjectKey, value: 80 },
    { subject: 'physics' as SubjectKey, value: 65 },
    { subject: 'chemistry' as SubjectKey, value: 45 },
    { subject: 'biology' as SubjectKey, value: 90 },
  ],
  milestone: {
    title: 'Next Milestone',
    detail: 'Full Syllabus Mock Test #04 is scheduled for next Sunday.',
    date: 'Oct 24, 2026',
    cta: 'View Syllabus',
  },
};

export const studentSubjectsData = {
  cards: [
    {
      subject: 'math' as SubjectKey,
      mentor: 'Dr. Aman Khurana',
      modules: 18,
      completedModules: 14,
      attendance: 94,
      testsAverage: 88,
    },
    {
      subject: 'physics' as SubjectKey,
      mentor: 'Dr. R. S. Verma',
      modules: 16,
      completedModules: 11,
      attendance: 88,
      testsAverage: 81,
    },
    {
      subject: 'chemistry' as SubjectKey,
      mentor: 'Prof. Sneha Iyer',
      modules: 20,
      completedModules: 8,
      attendance: 92,
      testsAverage: 76,
    },
    {
      subject: 'biology' as SubjectKey,
      mentor: 'Dr. Megha Seth',
      modules: 15,
      completedModules: 13,
      attendance: 74,
      testsAverage: 84,
    },
    {
      subject: 'english' as SubjectKey,
      mentor: 'Ms. Simran Kaur',
      modules: 12,
      completedModules: 7,
      attendance: 90,
      testsAverage: 86,
    },
  ],
};

export const studentSyllabusData = {
  overallProgress: 65,
  selectedSubject: 'physics' as SubjectKey,
  tabs: ['physics', 'math', 'chemistry', 'biology'] as SubjectKey[],
  units: [
    {
      id: 'u1',
      title: 'Unit 1: Units and Measurements',
      status: 'completed',
      summary: '8 Topics · 1.5 Hours total',
      topics: [],
    },
    {
      id: 'u2',
      title: 'Unit 2: Kinematics',
      status: 'in-progress',
      summary: '12 Topics · 4/12 finished',
      topics: [
        { title: 'Frame of Reference & Straight Line Motion', status: 'done' },
        { title: 'Position-Time Graph & Speed', status: 'done' },
        { title: 'Average Velocity & Instantaneous Velocity', status: 'learning' },
        { title: 'Uniform & Non-Uniform Acceleration', status: 'pending' },
      ],
    },
    {
      id: 'u3',
      title: 'Unit 3: Laws of Motion',
      status: 'not-started',
      summary: '15 Topics · Not yet unlocked',
      topics: [],
    },
    {
      id: 'u4',
      title: 'Unit 4: Work, Energy and Power',
      status: 'not-started',
      summary: '10 Topics · Upcoming',
      topics: [],
    },
  ],
  cardInsight: 'You excel in Units & Measurements but need stronger consistency in Kinematics graphs.',
  deadlines: [
    { title: 'Kinematics Quiz', when: 'Today, 4:00 PM' },
    { title: 'Unit 3 Reading', when: 'Tomorrow' },
  ],
};

export const studentNotesData = {
  featured: [
    {
      id: 'n1',
      subject: 'math' as SubjectKey,
      title: 'Definite Integrals & Area Under Curves',
      week: 'Week 12',
      size: '12.4 MB',
      summary: 'Comprehensive integration walkthrough with formula map and geometric interpretation.',
    },
    {
      id: 'n2',
      subject: 'physics' as SubjectKey,
      title: 'Rotational Dynamics · Part II',
      week: 'Week 12',
      size: '8.1 MB',
      summary: 'Moment of inertia for composite bodies and angular momentum application drills.',
    },
    {
      id: 'n3',
      subject: 'chemistry' as SubjectKey,
      title: 'Carbonyl Compounds: Nucleophilic Addition',
      week: 'Week 12',
      size: '15.2 MB',
      summary: 'Mechanism-based understanding with reagent comparison charts.',
    },
  ],
  archive: [
    {
      id: 'a1',
      title: "Complex Numbers - Euler Form & De Moivre's Theorem",
      subject: 'math' as SubjectKey,
      chapter: '04',
      date: 'Oct 24, 2026',
      type: 'PDF',
    },
    {
      id: 'a2',
      title: 'Work, Energy and Power - Solved Exemplars',
      subject: 'physics' as SubjectKey,
      chapter: 'Revision',
      date: 'Oct 22, 2026',
      type: 'PDF',
    },
    {
      id: 'a3',
      title: 'Periodic Properties & Trends - Block Elements',
      subject: 'chemistry' as SubjectKey,
      chapter: '02',
      date: 'Oct 20, 2026',
      type: 'PDF',
    },
    {
      id: 'a4',
      title: 'Quadratic Equations: Root Relationships',
      subject: 'math' as SubjectKey,
      chapter: '01',
      date: 'Oct 18, 2026',
      type: 'PDF',
    },
  ],
};

export const studentAttendanceData = {
  aggregate: 82,
  present: 42,
  absent: 8,
  leave: 2,
  subjectBreakdown: [
    { subject: 'physics' as SubjectKey, attended: '14/16', percentage: 88 },
    { subject: 'math' as SubjectKey, attended: '15/18', percentage: 83 },
    { subject: 'chemistry' as SubjectKey, attended: '11/15', percentage: 73 },
  ],
  month: 'September 2026',
  calendar: [
    ['27', '28', '29', '30', '1', '2', '3'],
    ['4', '5', '6', '7', '8', '9', '10'],
    ['11', '12', '13', '14', '15', '16', '17'],
    ['18', '19', '20', '21', '22', '23', '24'],
    ['25', '26', '27', '28', '29', '30', '1'],
  ],
  dayState: {
    '1': 'present',
    '2': 'present',
    '4': 'present',
    '5': 'present',
    '6': 'present',
    '7': 'absent',
    '8': 'present',
    '9': 'present',
    '11': 'present',
    '12': 'present',
    '13': 'leave',
    '14': 'present',
    '15': 'present',
    '16': 'present',
    '18': 'present',
    '19': 'present',
    '20': 'present',
    '21': 'selected',
  } as Record<string, 'present' | 'absent' | 'leave' | 'selected'>,
  activity: [
    {
      subject: 'math' as SubjectKey,
      className: 'Advanced Calculus',
      time: 'Sep 20 · 09:00 AM - 10:30 AM',
      status: 'present',
    },
    {
      subject: 'physics' as SubjectKey,
      className: 'Electromagnetic Induction',
      time: 'Sep 19 · 11:00 AM - 12:30 PM',
      status: 'present',
    },
    {
      subject: 'chemistry' as SubjectKey,
      className: 'Organic Compounds II',
      time: 'Sep 18 · 02:00 PM - 03:30 PM',
      status: 'absent',
    },
    {
      subject: 'physics' as SubjectKey,
      className: 'Laboratory Session 04',
      time: 'Sep 18 · 10:00 AM - 11:00 AM',
      status: 'present',
    },
  ],
};

export const studentTestsData = {
  upcoming: [
    {
      id: 't1',
      subject: 'math' as SubjectKey,
      title: 'Weekly Assessment: Integral Calculus',
      date: 'Oct 24, Thursday',
      startIn: 'Starts in 2d 4h',
      duration: '60 min',
      questions: '30 MCQ',
      tags: ['Definite Integrals', 'Area Under Curves', 'Differential Equations'],
    },
    {
      id: 't2',
      subject: 'physics' as SubjectKey,
      title: 'Monthly Grand Mock: JEE Mains Pattern',
      date: 'Oct 27, Sunday',
      startIn: 'Starts in 5 days',
      duration: '180 min',
      questions: '90 Questions',
      tags: ['Electromagnetism', 'Optics', 'Modern Physics'],
    },
  ],
  recentResults: [
    {
      id: 'r1',
      subject: 'chemistry' as SubjectKey,
      title: 'Organic: Aldehydes & Ketones',
      score: 54,
      total: 60,
      rank: '3/45',
      average: 38,
    },
    {
      id: 'r2',
      subject: 'physics' as SubjectKey,
      title: 'Thermodynamics Unit',
      score: 42,
      total: 60,
      rank: '12/45',
      average: 41,
    },
  ],
  performanceCard: {
    title: 'Top 5% in Physics Batch',
    detail: '+12% from last week',
  },
};

export const studentHomeworkData = {
  filters: ['All', 'Pending', 'Submitted', 'Graded'],
  cards: [
    {
      id: 'h1',
      subject: 'physics' as SubjectKey,
      title: 'Projectile Motion - Advanced Problems',
      due: 'Due: Oct 24, 2026',
      status: 'Overdue',
      progress: 0,
    },
    {
      id: 'h2',
      subject: 'math' as SubjectKey,
      title: "Complex Numbers & De Moivre's Theorem",
      due: 'Due: Oct 28, 2026',
      status: 'Pending',
      progress: 36,
    },
    {
      id: 'h3',
      subject: 'chemistry' as SubjectKey,
      title: 'Organic Synthesis & Mechanisms',
      due: 'Submitted: Oct 22, 2026',
      status: 'Graded A+',
      progress: 100,
    },
    {
      id: 'h4',
      subject: 'biology' as SubjectKey,
      title: 'Cellular Respiration Pathways',
      due: '1 attachment',
      status: 'Under Review',
      progress: 100,
    },
  ],
  selected: {
    title: "Complex Numbers & De Moivre's Theorem",
    dueDate: 'Oct 28, 05:00 PM',
    subject: 'Mathematics',
    points: '100 Marks',
    description:
      'Complete Module 4 problem set with detailed geometric interpretation and all intermediate steps.',
    checklist: [
      'Question Set A: Problems 14 through 28',
      'Advanced Exercise: Problem 2.1 (Roots of Unity)',
      'Submit two real-world phasor applications in AC circuits',
    ],
    references: [
      { name: 'Module_04_Exercises.pdf', type: 'PDF · 1.2 MB' },
      { name: 'Geometric_Proof_Visual.mp4', type: 'MP4 · 15.8 MB' },
    ],
  },
};

export const studentFeeData = {
  totalFee: 125000,
  paidAmount: 75000,
  remaining: 50000,
  overdueAmount: 12500,
  nextDueDate: 'Mar 15, 2026',
  completionPercent: 60,
  installments: [
    { id: 'i3', label: 'Installment #3', dueDate: 'Feb 15, 2026', amount: 12500, status: 'overdue' },
    { id: 'i4', label: 'Installment #4', dueDate: 'Mar 15, 2026', amount: 12500, status: 'pending' },
    { id: 'i5', label: 'Installment #5', dueDate: 'Apr 15, 2026', amount: 12500, status: 'pending' },
  ],
  history: [
    { ref: 'RZP_902318', date: 'Jan 12, 2026', amount: 12500 },
    { ref: 'RZP_881294', date: 'Dec 14, 2025', amount: 12500 },
    { ref: 'RZP_854122', date: 'Nov 15, 2025', amount: 12500 },
    { ref: 'RZP_821330', date: 'Oct 10, 2025', amount: 12500 },
  ],
};

export const studentTimetableData = {
  days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
  activeDay: 'Wed',
  slots: [
    {
      id: 'tt1',
      time: '08:00 AM',
      subject: 'physics' as SubjectKey,
      title: 'Electromagnetism III',
      teacher: 'Dr. Vikram Sethi',
      room: 'Room 402',
      state: 'completed',
    },
    {
      id: 'tt2',
      time: '10:30 AM',
      subject: 'math' as SubjectKey,
      title: 'Advanced Calculus & Integration',
      teacher: 'Prof. Sarah Jenkins',
      room: 'Virtual Classroom A',
      state: 'live',
    },
    {
      id: 'break',
      time: '12:15 PM',
      subject: 'english' as SubjectKey,
      title: 'Lunch Break · 45 Minutes',
      teacher: '',
      room: '',
      state: 'break',
    },
    {
      id: 'tt3',
      time: '01:30 PM',
      subject: 'chemistry' as SubjectKey,
      title: 'Organic Mechanisms & Synthesis',
      teacher: 'Dr. Ramesh Kumar',
      room: 'Lab 204',
      state: 'upcoming',
    },
    {
      id: 'tt4',
      time: '03:45 PM',
      subject: 'english' as SubjectKey,
      title: 'Revision Session: Optics',
      teacher: 'No mentor assigned',
      room: '',
      state: 'cancelled',
    },
    {
      id: 'tt5',
      time: '05:00 PM',
      subject: 'biology' as SubjectKey,
      title: 'Cellular Architecture',
      teacher: 'Ms. Anjali Gupta',
      room: 'Room 102',
      state: 'upcoming',
    },
  ],
};

export const studentDoubtChatData = {
  filters: {
    subject: 'Physics',
    chapter: 'Chapter 04: Thermodynamics',
    topic: 'Entropy & Second Law',
  },
  messages: [
    {
      id: 'm1',
      role: 'student',
      text:
        'Can you explain why work done in adiabatic expansion is equal to the negative change in internal energy?',
      time: '10:42 AM',
    },
    {
      id: 'm2',
      role: 'assistant',
      text:
        'In an adiabatic process, heat exchange is zero. Applying the first law gives Delta U = Q - W. Since Q = 0, Delta U = -W. Expansion means system does positive work, so internal energy decreases.',
      time: '10:43 AM',
    },
  ],
  quickActions: ['Solve a practice problem', 'Summarize previous chat'],
};

export const studentDoubtHistoryData = {
  entries: [
    {
      id: 'd1',
      subject: 'physics' as SubjectKey,
      topic: 'Laws of Motion & Friction',
      question:
        'Why does normal force on an inclined plane change with angle? Is it related to the cosine component?',
      aiSnippet:
        'Yes. Normal force is N = mg cos(theta). As theta increases, cos(theta) decreases, reducing normal reaction.',
      date: '14 Oct, 11:45 AM',
    },
    {
      id: 'd2',
      subject: 'chemistry' as SubjectKey,
      topic: 'Atomic Structure & Quantum Numbers',
      question:
        'Difference between azimuthal and magnetic quantum numbers in terms of orbital orientation?',
      aiSnippet:
        'Azimuthal quantum number defines orbital shape while magnetic quantum number defines orientation in space.',
      date: '12 Oct, 09:20 PM',
    },
    {
      id: 'd3',
      subject: 'math' as SubjectKey,
      topic: "Complex Numbers & De Moivre's Theorem",
      question:
        'How to find nth roots of unity and plot them on Argand plane? Are they always equally spaced?',
      aiSnippet:
        'The roots form a regular n-gon on unit circle and are equally spaced by 2pi/n radians.',
      date: '10 Oct, 04:10 PM',
    },
  ],
};

export const studentNoticesData = {
  highlights: [
    {
      id: 'n-1',
      title: 'Grand Mock Schedule Updated',
      tag: 'Academic',
      date: 'Today · 09:00 AM',
      summary: 'Sunday grand mock moved to 10:00 AM with same reporting time.',
    },
    {
      id: 'n-2',
      title: 'Fee Reminder for Installment #4',
      tag: 'Finance',
      date: 'Yesterday · 06:30 PM',
      summary: 'Kindly clear pending dues before Mar 15 to avoid late fees.',
    },
  ],
  all: [
    {
      id: 'na1',
      title: 'Physics Lab Session Extended by 30 Minutes',
      category: 'Academic',
      date: 'Oct 23, 2026',
      priority: 'normal',
    },
    {
      id: 'na2',
      title: 'New Notes Uploaded for Organic Chemistry',
      category: 'Resources',
      date: 'Oct 22, 2026',
      priority: 'high',
    },
    {
      id: 'na3',
      title: 'Institute Closed on Festival Day',
      category: 'General',
      date: 'Oct 21, 2026',
      priority: 'normal',
    },
    {
      id: 'na4',
      title: 'AI Doubt Solver Maintenance Window',
      category: 'Platform',
      date: 'Oct 20, 2026',
      priority: 'normal',
    },
  ],
};

export const studentResourceMap = {
  dashboard: studentDashboardData,
  batch: studentBatchData,
  subjects: studentSubjectsData,
  syllabus: studentSyllabusData,
  notes: studentNotesData,
  attendance: studentAttendanceData,
  tests: studentTestsData,
  homework: studentHomeworkData,
  fees: studentFeeData,
  timetable: studentTimetableData,
  doubts: studentDoubtChatData,
  'doubts/history': studentDoubtHistoryData,
  notices: studentNoticesData,
} as const;

export type StudentResourceKey = keyof typeof studentResourceMap;
