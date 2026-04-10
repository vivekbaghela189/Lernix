
export type Role = 'student' | 'instructor' | 'admin';

export const DEPARTMENTS = [
  "School of Computing",
  "School of Electrical Engineering",
  "School of Mechanical Engineering",
  "School of Civil Engineering",
  "School of Management"
];

export const BRANCHES: Record<string, string[]> = {
  "School of Computing": ["Computer Science & Engineering", "Information Technology", "Artificial Intelligence & Data Science"],
  "School of Electrical Engineering": ["Electrical Engineering", "Electronics & Communication"],
  "School of Mechanical Engineering": ["Mechanical Engineering", "Aerospace Engineering"],
  "School of Civil Engineering": ["Civil Engineering", "Structural Engineering"],
  "School of Management": ["Business Administration", "Data Analytics"]
};

export const SEMESTERS = [1, 2, 3, 4, 5, 6, 7, 8];

export interface Subject {
  name: string;
  code: string;
  progress: number;
  credits: number;
  units: {
    title: string;
    topics: string[];
  }[];
}

export const SUBJECTS_BY_SEM: Record<number, Subject[]> = {
  1: [
    { name: "Engineering Physics", code: "PH101", progress: 90, credits: 4, units: [{ title: "Optics", topics: ["Interference", "Diffraction", "Polarization"] }, { title: "Electromagnetism", topics: ["Gauss Law", "Faraday Law"] }] },
    { name: "Mathematics I", code: "MA101", progress: 85, credits: 4, units: [{ title: "Calculus", topics: ["Limits", "Continuity", "Derivatives"] }] },
    { name: "Basic Electrical Engg", code: "EE101", progress: 70, credits: 3, units: [{ title: "DC Circuits", topics: ["KVL", "KCL", "Thevenin's Theorem"] }] }
  ],
  2: [
    { name: "Engineering Chemistry", code: "CH201", progress: 40, credits: 4, units: [{ title: "Water Tech", topics: ["Hardness", "Softening Methods"] }] },
    { name: "Mathematics II", code: "MA201", progress: 30, credits: 4, units: [{ title: "Differential Eq", topics: ["First Order", "Higher Order"] }] },
    { name: "Programming in C", code: "CS201", progress: 55, credits: 3, units: [{ title: "Pointers", topics: ["Basics", "Arrays and Pointers"] }] }
  ],
  3: [
    { name: "Data Structures & Algorithms", code: "CS301", progress: 65, credits: 4, units: [{ title: "Trees", topics: ["BST", "AVL", "B-Trees"] }, { title: "Graphs", topics: ["BFS", "DFS", "Dijkstra"] }] },
    { name: "Operating Systems", code: "CS302", progress: 50, credits: 4, units: [{ title: "Scheduling", topics: ["CPU Scheduling", "Deadlocks"] }] },
    { name: "Mathematics III", code: "MA301", progress: 45, credits: 4, units: [{ title: "Linear Algebra", topics: ["Matrices", "Eigenvalues"] }] }
  ],
  4: [
    { name: "Database Management Systems", code: "CS401", progress: 20, credits: 4, units: [{ title: "SQL", topics: ["DDL", "DML", "Joins"] }] },
    { name: "Computer Organization", code: "CS402", progress: 15, credits: 4, units: [{ title: "Memory", topics: ["Cache", "Virtual Memory"] }] },
    { name: "Theory of Computation", code: "CS403", progress: 10, credits: 3, units: [{ title: "Automata", topics: ["DFA", "NFA"] }] }
  ]
};

// Default generator for missing semesters
SEMESTERS.forEach(s => {
  if (!SUBJECTS_BY_SEM[s]) {
    SUBJECTS_BY_SEM[s] = [
      { name: `Advanced Course ${s}.1`, code: `AC${s}01`, progress: 0, credits: 4, units: [{ title: "Introduction", topics: ["Overview", "Concepts"] }] },
      { name: `Elective ${s}.2`, code: `EL${s}02`, progress: 0, credits: 3, units: [{ title: "Basics", topics: ["History", "Impact"] }] }
    ];
  }
});

export interface Resource {
  id: string;
  title: string;
  type: 'pdf' | 'video' | 'question_bank';
  semester: number;
  subject: string;
  url: string;
  source: string;
}

export const MOCK_RESOURCES: Resource[] = [
  { id: '1', title: 'Data Structures Manual', type: 'pdf', semester: 3, subject: 'CS301', url: '#', source: 'Department Notes' },
  { id: '2', title: 'Calculus Cheat Sheet', type: 'pdf', semester: 1, subject: 'MA101', url: '#', source: 'Math Club' },
  { id: '3', title: 'DBMS Full Course', type: 'video', semester: 4, subject: 'CS401', url: '#', source: 'LerniX Studio' },
  { id: '4', title: 'OS Previous Papers', type: 'question_bank', semester: 3, subject: 'CS302', url: '#', source: 'Exam Cell' },
  { id: '5', title: 'React Hooks Guide', type: 'video', semester: 5, subject: 'Web Dev', url: '#', source: 'Career Sprint' },
  { id: '6', title: 'Physics Lab Manual', type: 'pdf', semester: 1, subject: 'PH101', url: '#', source: 'Lab Faculty' },
  { id: '7', title: 'Sem 2 Maths PYQs', type: 'question_bank', semester: 2, subject: 'MA201', url: '#', source: 'Archive Bank' },
  { id: '8', title: 'Graph Theory Visual Revision', type: 'video', semester: 3, subject: 'CS301', url: '#', source: 'Lerni Mentor Hub' },
  { id: '9', title: 'Resume Review Checklist', type: 'pdf', semester: 3, subject: 'Placement', url: '#', source: 'Placement Office' },
  { id: '10', title: 'System Design Warmup Set', type: 'question_bank', semester: 6, subject: 'Interview Prep', url: '#', source: 'Alumni Circle' },
];

export const CAMPUS_METRICS = [
  { label: 'Active learners', value: '12k+' },
  { label: 'Faculty-curated resources', value: '850+' },
  { label: 'Placement tracks', value: '42' },
  { label: 'Peer mentor sessions', value: '1.8k' },
];

export const LEARNING_PATHWAYS = [
  {
    title: 'Academic Clarity',
    description: 'Semester-wise syllabi, unit-level coverage, and exam planning in one place.',
  },
  {
    title: 'Resource Depth',
    description: 'Notes, PYQs, and guided videos mapped directly to subjects and goals.',
  },
  {
    title: 'Career Momentum',
    description: 'Placement readiness dashboards, roadmap generation, and target-company prep.',
  },
];

export const WEEKLY_FOCUS = [
  { title: 'Complete DSA graph unit', type: 'Academic', due: 'Tue' },
  { title: 'Review OS previous papers', type: 'Exam Prep', due: 'Thu' },
  { title: 'Finish resume polish checklist', type: 'Career', due: 'Sat' },
];

export const COMMUNITY_HIGHLIGHTS = [
  { title: 'Microsoft interview circle', members: 48, category: 'Placement' },
  { title: '3rd sem DBMS sprint', members: 73, category: 'Study Group' },
  { title: 'AI mock interview clinic', members: 31, category: 'Mentorship' },
];

export const HOMEPAGE_CATEGORIES = [
  { title: 'Development', learners: '4.8M learners', highlight: 'Web, DSA, backend' },
  { title: 'Business', learners: '1.7M learners', highlight: 'Analytics, finance, ops' },
  { title: 'IT & Software', learners: '2.4M learners', highlight: 'Cloud, OS, security' },
  { title: 'Design', learners: '960k learners', highlight: 'UI systems, Figma, UX' },
];

export const FEATURED_COURSES = [
  {
    id: 'course-fullstack',
    title: 'Full-Stack Placement Accelerator',
    instructor: 'Aarav Mehta',
    rating: 4.8,
    reviews: '12,430',
    learners: '48,200',
    duration: '28.5 total hours',
    level: 'Beginner to Intermediate',
    price: '₹799',
    badge: 'Bestseller',
    outcome: 'Projects, DSA, resume and interview prep in one guided path.',
  },
  {
    id: 'course-dsa',
    title: 'DSA for Semester and Interview Success',
    instructor: 'Riya Sharma',
    rating: 4.7,
    reviews: '8,910',
    learners: '31,500',
    duration: '22.0 total hours',
    level: 'Intermediate',
    price: '₹699',
    badge: 'Top rated',
    outcome: 'Graphs, trees, recursion and contest-style practice with mock tests.',
  },
  {
    id: 'course-dbms',
    title: 'DBMS, SQL and System Design Foundations',
    instructor: 'Kunal Verma',
    rating: 4.6,
    reviews: '5,380',
    learners: '18,900',
    duration: '16.5 total hours',
    level: 'All levels',
    price: '₹599',
    badge: 'New',
    outcome: 'Semester-aligned DBMS coverage with industry-style case walkthroughs.',
  },
  {
    id: 'course-career',
    title: 'Career Launch Toolkit for Final Year Students',
    instructor: 'Placement Office Team',
    rating: 4.9,
    reviews: '3,250',
    learners: '11,400',
    duration: '11.0 total hours',
    level: 'Final year',
    price: '₹499',
    badge: 'Career track',
    outcome: 'A practical playbook for resumes, LinkedIn, aptitude and HR rounds.',
  },
];

export const TRUSTED_BY = ['Google', 'Microsoft', 'Infosys', 'TCS', 'Amazon', 'Accenture'];

export const STUDENT_STORIES = [
  {
    name: 'Sneha Patel',
    role: '3rd year CSE student',
    quote: 'The roadmap stopped me from randomly collecting resources. I finally knew what to study this week and why.',
  },
  {
    name: 'Harsh Dubey',
    role: 'Placement mentor',
    quote: 'What works well is the flow. Students can move from syllabus progress to a curated prep plan without context switching.',
  },
  {
    name: 'Nikita Rao',
    role: 'Instructor',
    quote: 'Uploading notes, videos, and semester priorities in one place makes the teaching side feel much more organized.',
  },
];
