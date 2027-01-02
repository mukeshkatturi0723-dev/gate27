export type PaperType = 'DA' | 'CS' | 'BOTH';
export type QuestionType = 'MCQ' | 'MSQ' | 'NAT';
export type DifficultyLevel = 'Easy' | 'Medium' | 'GATE-Level';

export interface PracticeProblem {
  id: string;
  title: string;
  difficulty: DifficultyLevel;
  type: QuestionType;
  marks: number;
  q: string;
  opts?: string[];
  ans: string | string[];
  hints: string[];
  approach: string[];
  solution: string;
  tenglishTip?: string;
}

export interface TopicLesson {
  id: string;
  title: string;
  chapter: string;
  paper: PaperType;
  priority: string;
  difficulty: string;
  marks: string;
  intuition: string;
  tenglishTip: string;
  concepts: {
    heading: string;
    detail: string;
    quickCheck?: {
      q: string;
      opts: string[];
      ans: string;
      exp: string;
    };
  }[];
  diagramSvg: string;
  tricks: string[];
  mistakes: string[];
  problems: PracticeProblem[];
}

export interface MockQuestion {
  n: number;
  sec: string;
  type: QuestionType;
  m: number;
  q: string;
  opts?: string[];
  ans: string | string[];
  sol: string;
  hints?: string[];
  approach?: string[];
}

export interface MockTest {
  id: string;
  title: string;
  subtitle: string;
  paper: PaperType;
  difficulty: string;
  durationMin: number;
  questions: MockQuestion[];
}

export interface FormulaCategory {
  category: string;
  paper: string;
  items: string[];
}

// ==========================================
// VINSIOS PLATFORM TYPES
// ==========================================

export type WorkspaceId = 'gate' | 'placement';

export type SharedNavId =
  | 'overview'
  | 'calendar'
  | 'ai-mentor'
  | 'notes'
  | 'notifications'
  | 'analytics'
  | 'settings';

export type GateNavId =
  | 'gate-dashboard'
  | 'gate-mission'
  | 'gate-practice'
  | 'gate-mocks'
  | 'gate-resources'
  | 'gate-guruji'
  | 'gate-roadmap'
  | 'gate-revision'
  | 'gate-analytics';

export type PlacementNavId =
  | 'place-dashboard'
  | 'place-roadmap'
  | 'place-dsa'
  | 'place-aiml'
  | 'place-projects'
  | 'place-internships'
  | 'place-certifications'
  | 'place-prep'
  | 'place-career-ai'
  | 'place-analytics';

export type ActiveRoute = SharedNavId | GateNavId | PlacementNavId;

export interface ErrorItem {
  source: string;
  q: string;
  ans: string;
  sol: string;
  resolved?: boolean;
  createdAt?: string;
}

export interface MockStat {
  score: number;
  correct: number;
  wrong: number;
  neg?: number;
  gaScore?: number;
  techScore?: number;
  over3MinCount?: number;
  totalQuestions?: number;
  takenAt?: string;
}

export interface GateProgressState {
  missions: Record<string, boolean>;
  completedTopics: Record<string, boolean>;
  solvedProblems: Record<string, boolean>;
  difficultProblems: Record<string, boolean>;
  revisionMarkedProblems: Record<string, boolean>;
  topicStudiedDates: Record<string, string>;
  completedRevisions: Record<string, string>;
  dailyActivity: Record<string, number>;
  diagScores: Record<string, string>;
  mockResults: Record<string, MockStat>;
  errorLog: ErrorItem[];
  inlineQuizAns: Record<string, string>;
  bookmarkedResources: Record<string, boolean>;
  completedResources: Record<string, boolean>;
  recentResources: string[];
  resourceNotes: Record<string, string>;
  targetMarksDA: number;
  targetMarksCS: number;
  currentPlanDay?: number;
  lastPlanSyncDate?: string;
  completedPlanDays?: Record<number, boolean>;
}

export type TaskStatus = 'not_started' | 'in_progress' | 'completed' | 'skipped';
export type ApplicationStatus =
  | 'Interested'
  | 'To apply'
  | 'Applied'
  | 'Assessment'
  | 'Interview'
  | 'Rejected'
  | 'Selected';

export interface PlacementProjectProgress {
  repoUrl: string;
  liveUrl: string;
  completedTasks: Record<string, boolean>;
  readmeChecks: Record<string, boolean>;
  testChecks: Record<string, boolean>;
  notes: string;
}

export interface InternshipApplication {
  id: string;
  company: string;
  role: string;
  location: string;
  stipend: string;
  eligibility: string;
  skills: string[];
  deadline: string;
  url: string;
  source: string;
  lastVerified: string;
  status: ApplicationStatus;
  notes?: string;
}

export interface CertificationProgress {
  status: 'not_started' | 'in_progress' | 'completed';
  progressPct: number;
  completionDate?: string;
  certificateUrl?: string;
}

export interface PlacementState {
  dsaLanguage: 'Java' | 'Python' | 'C++';
  currentDay: number;
  completedLessons: Record<string, boolean>;
  dailyTaskStatuses: Record<string, TaskStatus>;
  solvedDsaProblems: Record<string, boolean>;
  dsaRevisionList: Record<string, boolean>;
  dsaSubmissions: Record<string, { code: string; complexity: string; updatedAt: string }>;
  projects: Record<string, PlacementProjectProgress>;
  internships: InternshipApplication[];
  certifications: Record<string, CertificationProgress>;
  interviewScores: Record<string, { score: number; total: number; date: string }>;
  skillAssessment: Record<string, number>;
  dailyActivity: Record<string, number>;
  resumeSummary: string;
}

export interface NoteItem {
  id: string;
  workspace: WorkspaceId;
  topic: string;
  title: string;
  content: string;
  updatedAt: string;
}

export type AITutorMode =
  | 'Concept Teacher'
  | 'Problem Solver'
  | 'PYQ Expert'
  | 'Quiz Master'
  | 'Revision Mentor'
  | 'Doubt Solver'
  | 'Career & Code Coach';

export type AILevel = 'Beginner' | 'Intermediate' | 'Advanced';
export type AILang = 'tenglish' | 'english' | 'telugu';

export interface AIMessage {
  id: string;
  role: 'user' | 'bot';
  text: string;
  timestamp: string;
  mode?: AITutorMode;
  feedback?: 'up' | 'down';
  isConfiguredResponse?: boolean;
}

export interface AIConversation {
  id: string;
  workspace: WorkspaceId;
  title: string;
  topicContext?: string;
  mode: AITutorMode;
  updatedAt: string;
  messages: AIMessage[];
}

export interface AppNotification {
  id: string;
  workspace: WorkspaceId | 'shared';
  category: 'mock' | 'revision' | 'placement' | 'internship' | 'certification' | 'weekly';
  title: string;
  body: string;
  read: boolean;
  createdAt: string;
  targetRoute?: ActiveRoute;
}

export interface SharedSettingsState {
  profile: {
    name: string;
    college: string;
    degree: string;
    graduationYear: number;
    targetRoles: string[];
    targetCompanies: string[];
  };
  theme: 'dark' | 'light';
  aiLang: AILang;
  aiLevel: AILevel;
  dailyBudgetMin: number; // Default 180 min shared across GATE + Placement
  gateAllocationMin: number; // e.g. 90
  placementAllocationMin: number; // e.g. 90
  gatePrimaryPaper: 'DA' | 'CS';
  primaryCareerRole: 'AI/ML Engineer' | 'SDE';
  notificationsEnabled: boolean;
}

export interface SharedState {
  settings: SharedSettingsState;
  notes: NoteItem[];
  conversations: AIConversation[];
  notifications: AppNotification[];
  calendarEvents: {
    id: string;
    date: string;
    workspace: WorkspaceId;
    title: string;
    durationMin: number;
    completed: boolean;
  }[];
  weeklyReviews: {
    id: string;
    weekOf: string;
    summary: string;
    generatedAt: string;
  }[];
}
