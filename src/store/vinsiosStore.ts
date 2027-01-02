import {
  GateProgressState,
  PlacementState,
  SharedState,
  SharedSettingsState,
  AIConversation
} from '../types';
import { getDayPlanByISO } from '../data/roadmap';

export const LEGACY_GATE_KEY = 'gate2027_mukesh_react_v3';
export const GATE_EXT_KEY = 'vinsios_gate_ext_v1';
export const PLACEMENT_KEY = 'vinsios_placement_v1';
export const SHARED_KEY = 'vinsios_shared_v1';

export function getTodayISO(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function getExamCountdowns() {
  const now = new Date();
  const csDays = Math.max(0, Math.ceil((new Date('2027-02-06T09:00:00').getTime() - now.getTime()) / 86400000));
  const daDays = Math.max(0, Math.ceil((new Date('2027-02-14T09:00:00').getTime() - now.getTime()) / 86400000));
  return { csDays, daDays };
}

export const DEFAULT_GATE_STATE: GateProgressState = {
  missions: {},
  completedTopics: {},
  solvedProblems: {},
  difficultProblems: {},
  revisionMarkedProblems: {},
  topicStudiedDates: {},
  completedRevisions: {},
  dailyActivity: {},
  diagScores: {},
  mockResults: {},
  errorLog: [],
  inlineQuizAns: {},
  bookmarkedResources: {},
  completedResources: {},
  recentResources: [],
  resourceNotes: {},
  targetMarksDA: 55,
  targetMarksCS: 50,
  currentPlanDay: 1,
  completedPlanDays: {}
};

export const DEFAULT_PLACEMENT_STATE: PlacementState = {
  dsaLanguage: 'Java',
  currentDay: 1,
  completedLessons: {},
  dailyTaskStatuses: {},
  solvedDsaProblems: {},
  dsaRevisionList: {},
  dsaSubmissions: {},
  projects: {},
  internships: [],
  certifications: {},
  interviewScores: {},
  skillAssessment: {},
  dailyActivity: {},
  resumeSummary: ''
};

export const DEFAULT_SETTINGS: SharedSettingsState = {
  profile: {
    name: 'Katturi Mukesh',
    college: 'VIIT, Visakhapatnam',
    degree: 'B.Tech CSE (AI) — 3rd Year',
    graduationYear: 2028,
    targetRoles: ['AI/ML Engineer', 'Software Development Engineer (SDE)'],
    targetCompanies: ['Google', 'Microsoft', 'Amazon', 'AI Research Labs']
  },
  theme: (typeof localStorage !== 'undefined' && (localStorage.getItem('gate_theme') as 'dark' | 'light')) || 'dark',
  aiLang: 'tenglish',
  aiLevel: 'Beginner',
  dailyBudgetMin: 180,
  gateAllocationMin: 90,
  placementAllocationMin: 90,
  gatePrimaryPaper: 'DA',
  primaryCareerRole: 'AI/ML Engineer',
  notificationsEnabled: false
};

const DEFAULT_CONVERSATIONS: AIConversation[] = [
  {
    id: 'conv-guruji-welcome',
    workspace: 'gate',
    title: 'Welcome to Guruji AI (GATE 2027)',
    mode: 'Concept Teacher',
    updatedAt: new Date().toISOString(),
    messages: [
      {
        id: 'm-welcome-gate',
        role: 'bot',
        text: 'Namaskaram Mukesh! I am **Guruji AI**, your context-aware GATE 2027 CS & DA mentor.\n\nSelect any topic in Practice Arena or ask me a question here. I can explain concepts in **English**, **Telugu**, or **Tenglish**, generate GATE-style practice questions, and analyze your mistakes.',
        timestamp: new Date().toISOString(),
        mode: 'Concept Teacher'
      }
    ]
  },
  {
    id: 'conv-career-welcome',
    workspace: 'placement',
    title: 'Welcome to Career AI (Placement)',
    mode: 'Career & Code Coach',
    updatedAt: new Date().toISOString(),
    messages: [
      {
        id: 'm-welcome-place',
        role: 'bot',
        text: 'Welcome to **Career AI**! I track your 180-day AI/ML & SDE roadmap, DSA progress, portfolio projects, and interview readiness.\n\nAsk me to review your code, break down an ML algorithm, critique your project architecture, or run a mock interview.',
        timestamp: new Date().toISOString(),
        mode: 'Career & Code Coach'
      }
    ]
  }
];

export const DEFAULT_SHARED_STATE: SharedState = {
  settings: DEFAULT_SETTINGS,
  notes: [],
  conversations: DEFAULT_CONVERSATIONS,
  notifications: [
    {
      id: 'notif-init-1',
      workspace: 'gate',
      category: 'mock',
      title: 'Baseline DA Mock 1 Recommended',
      body: 'Take Full DA Mock 1 or a 15-min Mini Sprint to calibrate your diagnostic marks.',
      read: false,
      createdAt: new Date().toISOString(),
      targetRoute: 'gate-mocks'
    },
    {
      id: 'notif-init-2',
      workspace: 'placement',
      category: 'placement',
      title: '180-Day Placement Roadmap Ready',
      body: 'Start Phase 1 (Python & Programming Foundations) within your shared 180-min daily budget.',
      read: false,
      createdAt: new Date().toISOString(),
      targetRoute: 'place-roadmap'
    }
  ],
  calendarEvents: [],
  weeklyReviews: []
};

export function loadGateState(): GateProgressState {
  const todayISO = getTodayISO();
  const todayPlanDay = getDayPlanByISO(todayISO).dayNumber;
  try {
    const legacyRaw = localStorage.getItem(LEGACY_GATE_KEY);
    const extRaw = localStorage.getItem(GATE_EXT_KEY);
    const legacy = legacyRaw ? JSON.parse(legacyRaw) : {};
    const ext = extRaw ? JSON.parse(extRaw) : {};
    const syncedToday = ext.lastPlanSyncDate === todayISO;
    const resolvedDay = syncedToday && typeof ext.currentPlanDay === 'number'
      ? ext.currentPlanDay
      : Math.max(typeof ext.currentPlanDay === 'number' ? ext.currentPlanDay : 1, todayPlanDay);
    return {
      ...DEFAULT_GATE_STATE,
      ...legacy,
      ...ext,
      currentPlanDay: resolvedDay,
      lastPlanSyncDate: todayISO
    };
  } catch {
    return { ...DEFAULT_GATE_STATE, currentPlanDay: todayPlanDay, lastPlanSyncDate: todayISO };
  }
}

export function saveGateState(state: GateProgressState): void {
  try {
    // Keep legacy key intact with its exact fields for full backwards safety
    const legacyPayload = {
      missions: state.missions,
      completedTopics: state.completedTopics,
      solvedProblems: state.solvedProblems,
      topicStudiedDates: state.topicStudiedDates,
      dailyActivity: state.dailyActivity,
      diagScores: state.diagScores,
      mockResults: state.mockResults,
      errorLog: state.errorLog
    };
    localStorage.setItem(LEGACY_GATE_KEY, JSON.stringify(legacyPayload));
    localStorage.setItem(GATE_EXT_KEY, JSON.stringify({
      difficultProblems: state.difficultProblems,
      revisionMarkedProblems: state.revisionMarkedProblems,
      completedRevisions: state.completedRevisions,
      inlineQuizAns: state.inlineQuizAns,
      bookmarkedResources: state.bookmarkedResources,
      completedResources: state.completedResources,
      recentResources: state.recentResources,
      resourceNotes: state.resourceNotes,
      targetMarksDA: state.targetMarksDA,
      targetMarksCS: state.targetMarksCS,
      currentPlanDay: state.currentPlanDay,
      lastPlanSyncDate: state.lastPlanSyncDate || getTodayISO(),
      completedPlanDays: state.completedPlanDays || {}
    }));
  } catch {
    // ignore storage quota errors
  }
}

export function loadPlacementState(): PlacementState {
  try {
    const raw = localStorage.getItem(PLACEMENT_KEY);
    if (!raw) return { ...DEFAULT_PLACEMENT_STATE };
    return { ...DEFAULT_PLACEMENT_STATE, ...JSON.parse(raw) };
  } catch {
    return { ...DEFAULT_PLACEMENT_STATE };
  }
}

export function savePlacementState(state: PlacementState): void {
  try {
    localStorage.setItem(PLACEMENT_KEY, JSON.stringify(state));
  } catch {}
}

export function loadSharedState(): SharedState {
  try {
    const raw = localStorage.getItem(SHARED_KEY);
    if (!raw) return { ...DEFAULT_SHARED_STATE };
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_SHARED_STATE,
      ...parsed,
      settings: {
        ...DEFAULT_SETTINGS,
        ...(parsed.settings || {}),
        profile: {
          ...DEFAULT_SETTINGS.profile,
          ...(parsed.settings?.profile || {})
        }
      },
      conversations:
        Array.isArray(parsed.conversations) && parsed.conversations.length > 0
          ? parsed.conversations
          : DEFAULT_CONVERSATIONS
    };
  } catch {
    return { ...DEFAULT_SHARED_STATE };
  }
}

export function saveSharedState(state: SharedState): void {
  try {
    localStorage.setItem(SHARED_KEY, JSON.stringify(state));
    localStorage.setItem('gate_theme', state.settings.theme);
  } catch {}
}

export function exportVinsiosBackup(gate: GateProgressState, placement: PlacementState, shared: SharedState): string {
  return JSON.stringify(
    {
      version: 'vinsios-v1',
      exportedAt: new Date().toISOString(),
      gate,
      placement,
      shared
    },
    null,
    2
  );
}
