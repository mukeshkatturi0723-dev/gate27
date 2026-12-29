import React, { useEffect, useState } from 'react';
import {
  Target, Code2, FileText, BookOpen, Trophy, Bot, Calculator, Sun, Moon,
  Play, CheckCircle2, Sparkles, Sliders, X, Send, Download, Upload, Smartphone, Printer, Bell
} from 'lucide-react';
import { TOPICS } from './data/topics';
import { FORMULAS } from './data/formulas';
import { ALL_INDIA_RESOURCES } from './data/resources';
import { GATE_SYLLABUS_CATALOG } from './data/syllabusCatalog';
import { ALL_MOCKS, PYQ_BANK, buildCustomMock } from './data/mocks';
import {
  MARKS_PLAN, DAILY_MISSION, WEEKLY_TIMELINE, DA_ROADMAP, CS_ROADMAP,
  SC_ADMISSION, SIX_STEP_FRAMEWORK, PATTERN_TABLE
} from './data/roadmap';
import { MockTest, PracticeProblem } from './types';
import { PracticeArena } from './components/PracticeArena';
import { ExamSimulator } from './components/ExamSimulator';
import { VirtualCalculator } from './components/VirtualCalculator';
import { InteractiveVisualizers } from './components/InteractiveVisualizers';
import { StudyCalendar } from './components/StudyCalendar';
import { askGurujiAI, generateAIPracticeQuestion, getEffectiveGeminiKey, AILang } from './aiMentor';

type MainTab = 'mission' | 'studio' | 'mocks' | 'resources' | 'ranker';

interface ErrorItem {
  source: string;
  q: string;
  ans: string;
  sol: string;
  resolved?: boolean;
}

interface MockStat {
  score: number;
  correct: number;
  wrong: number;
  neg?: number;
  gaScore?: number;
  techScore?: number;
  over3MinCount?: number;
}

const STORAGE_KEY = 'gate2027_mukesh_react_v3';

export function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => (localStorage.getItem('gate_theme') as 'dark' | 'light') || 'dark');
  const [tab, setTab] = useState<MainTab>('mission');
  const [topicId, setTopicId] = useState(TOPICS[0].id);
  const [studioSubtab, setStudioSubtab] = useState<'practice' | 'theory' | 'visual' | 'tricks'>('practice');
  const [topicFilter, setTopicFilter] = useState<'ALL' | 'DA' | 'CS' | 'EASY'>('ALL');
  const [topicSort, setTopicSort] = useState<'PRIORITY' | 'EASY_FIRST'>('PRIORITY');
  const [topicSearch, setTopicSearch] = useState('');
  const [roadPaper, setRoadPaper] = useState<'DA' | 'CS'>('DA');
  const [openAcc, setOpenAcc] = useState<number>(0);

  // Auto-tracker & persisted state
  const [missions, setMissions] = useState<Record<string, boolean>>({});
  const [completedTopics, setCompletedTopics] = useState<Record<string, boolean>>({});
  const [solvedProblems, setSolvedProblems] = useState<Record<string, boolean>>({});
  const [topicStudiedDates, setTopicStudiedDates] = useState<Record<string, string>>({});
  const [dailyActivity, setDailyActivity] = useState<Record<string, number>>({});
  const [diagScores, setDiagScores] = useState<Record<string, string>>({});
  const [mockResults, setMockResults] = useState<Record<string, MockStat>>({});
  const [errorLog, setErrorLog] = useState<ErrorItem[]>([]);
  const [inlineQuizAns, setInlineQuizAns] = useState<Record<string, string>>({});

  // Study timer
  const [timerSec, setTimerSec] = useState(0);
  const [timerOn, setTimerOn] = useState(false);

  // Exam & Mocks
  const [activeMock, setActiveMock] = useState<MockTest | null>(null);
  const [tutorMode, setTutorMode] = useState(true);
  const [customMode, setCustomMode] = useState<'MIXED' | 'EASY_GA' | 'HARD_2M'>('MIXED');
  const [customCount, setCustomCount] = useState(15);
  const [pyqFilter, setPyqFilter] = useState<'ALL' | 'DA' | 'CS' | 'EXPECTED'>('ALL');
  const [formulaSearch, setFormulaSearch] = useState('');
  const [syllabusFilter, setSyllabusFilter] = useState<'ALL' | 'DA' | 'CS' | 'EASY-GAIN'>('ALL');
  const [openSubjectId, setOpenSubjectId] = useState<string>('subj-ga');

  // PWA Install & Modals
  const [deferredPrompt, setDeferredPrompt] = useState<{ prompt: () => Promise<void> } | null>(null);
  const [isInstalled, setIsInstalled] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return (
      window.matchMedia('(display-mode: standalone)').matches ||
      Boolean((window.navigator as { standalone?: boolean }).standalone) ||
      localStorage.getItem('gate_app_installed') === '1'
    );
  });
  const [installModalOpen, setInstallModalOpen] = useState(false);
  const [calcOpen, setCalcOpen] = useState(false);
  const [aiOpen, setAiOpen] = useState(false);
  const [aiLang, setAiLang] = useState<AILang>('tenglish');
  const [aiInput, setAiInput] = useState('');
  const [aiMsgs, setAiMsgs] = useState<{ role: 'user' | 'bot'; text: string }[]>([
    { role: 'bot', text: 'నమస్కారం ముఖేష్! (Hello Mukesh!) 👋 I am Guruji AI, your GATE 2027 Mentor. Ask any doubt in Telugu-English, English, or తెలుగు!' }
  ]);
  const [geminiKey, setGeminiKey] = useState(() => localStorage.getItem('gate_gemini_key') || '');
  const [aiSettingsOpen, setAiSettingsOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifPerm, setNotifPerm] = useState<string>(() => (typeof Notification !== 'undefined' ? Notification.permission : 'unsupported'));
  const [swUpdateWaiting, setSwUpdateWaiting] = useState<ServiceWorker | null>(null);
  const [aiExtraProblems, setAiExtraProblems] = useState<Record<string, PracticeProblem[]>>(() => {
    try { return JSON.parse(localStorage.getItem('gate_ai_extra_q') || '{}'); } catch { return {}; }
  });
  const [aiGenerating, setAiGenerating] = useState(false);

  const sendAppNotification = async (title: string, body: string) => {
    if (typeof Notification === 'undefined' || Notification.permission !== 'granted') return;
    try {
      if ('serviceWorker' in navigator) {
        const reg = await navigator.serviceWorker.ready;
        await reg.showNotification(title, { body, icon: '/icon.svg', badge: '/icon.svg', tag: 'gate-2027-studio' });
        return;
      }
      new Notification(title, { body, icon: '/icon.svg' });
    } catch {}
  };

  const handleEnableNotifications = async () => {
    if (typeof Notification === 'undefined') {
      alert('Notifications are not supported in this browser.');
      return;
    }
    const perm = await Notification.requestPermission();
    setNotifPerm(perm);
    if (perm === 'granted') {
      await sendAppNotification('GATE 2027 Studio Alerts Enabled 🔔', 'Mukesh, you will now get study reminders, 1-4-12 revision alerts & timer notifications!');
    }
  };

  useEffect(() => {
    if (!('serviceWorker' in navigator)) return;
    navigator.serviceWorker.getRegistration().then(reg => {
      if (!reg) return;
      reg.update().catch(() => {});
      if (reg.waiting) setSwUpdateWaiting(reg.waiting);
      reg.addEventListener('updatefound', () => {
        const nw = reg.installing;
        if (!nw) return;
        nw.addEventListener('statechange', () => {
          if (nw.state === 'installed' && navigator.serviceWorker.controller) {
            setSwUpdateWaiting(nw);
          }
        });
      });
    }).catch(() => {});
  }, []);

  useEffect(() => {
    try { localStorage.setItem('gate_ai_extra_q', JSON.stringify(aiExtraProblems)); } catch {}
  }, [aiExtraProblems]);

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as unknown as { prompt: () => Promise<void> });
    };
    window.addEventListener('beforeinstallprompt', handler);
    const onInstalled = () => {
      setIsInstalled(true);
      localStorage.setItem('gate_app_installed', '1');
      setDeferredPrompt(null);
      setInstallModalOpen(false);
    };
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', handler);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const s = JSON.parse(raw);
        if (s.missions) setMissions(s.missions);
        if (s.completedTopics) setCompletedTopics(s.completedTopics);
        if (s.solvedProblems) setSolvedProblems(s.solvedProblems);
        if (s.topicStudiedDates) setTopicStudiedDates(s.topicStudiedDates);
        if (s.dailyActivity) setDailyActivity(s.dailyActivity);
        if (s.diagScores) setDiagScores(s.diagScores);
        if (s.mockResults) setMockResults(s.mockResults);
        if (s.errorLog) setErrorLog(s.errorLog);
      }
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ missions, completedTopics, solvedProblems, topicStudiedDates, dailyActivity, diagScores, mockResults, errorLog })
      );
    } catch {}
  }, [missions, completedTopics, solvedProblems, topicStudiedDates, dailyActivity, diagScores, mockResults, errorLog]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('gate_theme', theme);
  }, [theme]);

  useEffect(() => {
    if (!timerOn) return;
    const t = setInterval(() => setTimerSec(s => s + 1), 1000);
    return () => clearInterval(t);
  }, [timerOn]);

  const currentTopic = TOPICS.find(t => t.id === topicId) || TOPICS[0];
  const doneCount = Object.values(completedTopics).filter(Boolean).length;
  const readinessPct = Math.round((doneCount / TOPICS.length) * 100);
  const totalSolvedCount = Object.values(solvedProblems).filter(Boolean).length;

  const refDate = new Date();
  const todayISO = `${refDate.getFullYear()}-${String(refDate.getMonth() + 1).padStart(2, '0')}-${String(refDate.getDate()).padStart(2, '0')}`;
  const csDays = Math.max(0, Math.ceil((new Date('2027-02-06T09:00:00').getTime() - refDate.getTime()) / 86400000));
  const daDays = Math.max(0, Math.ceil((new Date('2027-02-14T09:00:00').getTime() - refDate.getTime()) / 86400000));

  const diagTotal = MARKS_PLAN.reduce((sum, r) => sum + (Number(diagScores[r.id]) || 0), 0);
  const stillNeededTotal = MARKS_PLAN.reduce((sum, r) => sum + Math.max(0, r.aim - (Number(diagScores[r.id]) || 0)), 0);

  // 1-4-12 Spaced Repetition Queue
  const dueRevisions = TOPICS.filter(t => {
    const dt = topicStudiedDates[t.id];
    if (!dt) return false;
    const days = Math.floor((new Date(todayISO).getTime() - new Date(dt).getTime()) / 86400000);
    return days === 1 || days === 4 || days === 12;
  });

  // 47-Day Heatmap (30 Dec 2026 -> 14 Feb 2027)
  const heatmapDays = Array.from({ length: 47 }, (_, i) => {
    const d = new Date(2026, 11, 30 + i);
    const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    return { iso, count: dailyActivity[iso] || 0 };
  });

  const recordActivity = (points = 1) => {
    setDailyActivity(prev => ({ ...prev, [todayISO]: (prev[todayISO] || 0) + points }));
  };

  const handleSolveCorrect = (p: PracticeProblem) => {
    const nextSolved = { ...solvedProblems, [p.id]: true };
    setSolvedProblems(nextSolved);
    recordActivity(1);
    setTopicStudiedDates(prev => (prev[currentTopic.id] ? prev : { ...prev, [currentTopic.id]: todayISO }));

    // Auto-master topic if >= 70% of its problems are solved
    const topicSolved = currentTopic.problems.filter(pr => nextSolved[pr.id]).length;
    if (currentTopic.problems.length > 0 && topicSolved / currentTopic.problems.length >= 0.7) {
      setCompletedTopics(prev => ({ ...prev, [currentTopic.id]: true }));
    }
  };

  const jumpToTopic = (id: string, subtab: 'practice' | 'theory' | 'visual' | 'tricks' = 'practice') => {
    setTopicId(id);
    setStudioSubtab(subtab);
    setTab('studio');
  };

  const handleAskAI = async (text: string) => {
    if (!text.trim()) return;
    setAiOpen(true);
    setAiMsgs(m => [...m, { role: 'user', text }]);
    setAiInput('');
    const reply = await askGurujiAI(text, aiLang, {
      topicId: currentTopic.id,
      topicTitle: currentTopic.title,
      solvedCount: Object.values(solvedProblems).filter(Boolean).length,
      masteredCount: Object.values(completedTopics).filter(Boolean).length,
      mockCount: Object.keys(mockResults).length,
      history: aiMsgs
    });
    setAiMsgs(m => [...m, { role: 'bot', text: reply }]);
  };

  const logWrongProblem = (p: PracticeProblem) => {
    setErrorLog(prev => [
      { source: `${currentTopic.title}`, q: p.q, ans: Array.isArray(p.ans) ? p.ans.join(', ') : p.ans, sol: p.solution },
      ...prev
    ].slice(0, 60));
  };

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      setDeferredPrompt(null);
    } else {
      setInstallModalOpen(true);
    }
  };

  const exportProgress = () => {
    const blob = new Blob([localStorage.getItem(STORAGE_KEY) || '{}'], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `gate2027-mukesh-backup-${todayISO}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const importProgress = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const s = JSON.parse(String(reader.result));
        if (s.missions) setMissions(s.missions);
        if (s.completedTopics) setCompletedTopics(s.completedTopics);
        if (s.solvedProblems) setSolvedProblems(s.solvedProblems);
        if (s.topicStudiedDates) setTopicStudiedDates(s.topicStudiedDates);
        if (s.dailyActivity) setDailyActivity(s.dailyActivity);
        if (s.diagScores) setDiagScores(s.diagScores);
        if (s.mockResults) setMockResults(s.mockResults);
        if (s.errorLog) setErrorLog(s.errorLog);
        alert('Progress restored successfully!');
      } catch {
        alert('Invalid backup JSON file.');
      }
    };
    reader.readAsText(file);
  };

  const formatTimer = (s: number) => {
    const h = String(Math.floor(s / 3600)).padStart(2, '0');
    const m = String(Math.floor((s % 3600) / 60)).padStart(2, '0');
    const sec = String(s % 60).padStart(2, '0');
    return `${h}:${m}:${sec}`;
  };

  const filteredTopics = TOPICS.filter(t => {
    if (topicFilter === 'DA' && t.paper === 'CS') return false;
    if (topicFilter === 'CS' && t.paper === 'DA') return false;
    if (topicFilter === 'EASY' && !t.difficulty.includes('EASY')) return false;
    if (topicSearch && !t.title.toLowerCase().includes(topicSearch.toLowerCase())) return false;
    return true;
  }).sort((a, b) => {
    if (topicSort === 'EASY_FIRST') {
      const ae = a.difficulty.includes('EASY') ? 0 : 1;
      const be = b.difficulty.includes('EASY') ? 0 : 1;
      return ae - be;
    }
    const ap = a.priority.includes('★★★') ? 0 : 1;
    const bp = b.priority.includes('★★★') ? 0 : 1;
    return ap - bp;
  });

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <div className="brand-logo">G27</div>
          <div>
            <h1 className="brand-title">GATE 2027 Master Studio</h1>
            <p className="brand-sub">Mukesh • B.Tech AI • SC Category • {totalSolvedCount} Problems Solved</p>
          </div>
        </div>

        <div className="countdown-strip">
          <div className="countdown-pill cs-pill"><span>CS (6–7 Feb)</span><strong>{csDays}d</strong></div>
          <div className="countdown-pill da-pill"><span>DA (14 Feb)</span><strong>{daDays}d</strong></div>
          <div className="countdown-pill score-pill"><span>Auto-Mastery</span><strong>{readinessPct}%</strong></div>
        </div>

        <div className="row-gap">
          <button
            type="button"
            className="icon-btn"
            style={{ position: 'relative' }}
            onClick={() => setNotifOpen(o => !o)}
            title="Official GATE 2027 Updates & Chrome Notifications"
          >
            <Bell size={15} color={notifPerm === 'granted' ? '#22c55e' : '#ffa116'} />
            <span className="hide-sm">Updates</span>
            <span className="badge badge-da" style={{ fontSize: '0.68rem', padding: '1px 5px' }}>{5 + dueRevisions.length}</span>
          </button>
          {!isInstalled && (
            <button type="button" className="icon-btn" onClick={handleInstallClick} title="Install on Mobile or Desktop">
              <Smartphone size={15} /> <span className="hide-sm">Install App</span>
            </button>
          )}
          <button type="button" className="icon-btn" onClick={() => setCalcOpen(true)}><Calculator size={15} /> <span className="hide-sm">Calc</span></button>
          <button type="button" className="ai-launch-btn" onClick={() => setAiOpen(o => !o)}><Bot size={16} /> Guruji AI</button>
          <button type="button" className="icon-btn" onClick={() => setTheme(t => (t === 'dark' ? 'light' : 'dark'))}>
            {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
          </button>
        </div>
      </header>

      {swUpdateWaiting && (
        <div className="mission-item" style={{ margin: '8px 16px 0', background: 'rgba(56, 189, 248, 0.14)', borderColor: '#38bdf8' }}>
          <span className="small">🔄 <strong>New GATE Studio update is ready!</strong> Click refresh to load the latest questions & features.</span>
          <button
            type="button"
            className="btn btn-sm btn-primary"
            onClick={() => {
              swUpdateWaiting.postMessage({ type: 'SKIP_WAITING' });
              window.location.reload();
            }}
          >
            Update Now
          </button>
        </div>
      )}

      <nav className="main-nav">
        <button type="button" className={`nav-tab ${tab === 'mission' ? 'active' : ''}`} onClick={() => setTab('mission')}><Target size={15} /> Mission & Auto-Tracker</button>
        <button type="button" className={`nav-tab ${tab === 'studio' ? 'active' : ''}`} onClick={() => setTab('studio')}><Code2 size={15} /> Practice Studio (Hints & Viz)</button>
        <button type="button" className={`nav-tab ${tab === 'mocks' ? 'active' : ''}`} onClick={() => setTab('mocks')}><FileText size={15} /> Mocks, Analytics & PYQs</button>
        <button type="button" className={`nav-tab ${tab === 'resources' ? 'active' : ''}`} onClick={() => setTab('resources')}><BookOpen size={15} /> All-India Resources & Formulas</button>
        <button type="button" className={`nav-tab ${tab === 'ranker' ? 'active' : ''}`} onClick={() => setTab('ranker')}><Trophy size={15} /> Ranker Cheat Codes</button>
      </nav>

      <main className="main-content">
        {/* TAB 1: MISSION & AUTO-TRACKER */}
        {tab === 'mission' && (
          <div>
            <div className="hero-banner">
              <div>
                <span className="badge badge-da">Primary: GATE DA (14 Feb)</span>{' '}
                <span className="badge badge-cs">Secondary: GATE CS (6–7 Feb)</span>
                <h2>Zero to 50+ Marks: Auto-Tracked Daily Mission</h2>
                <p className="muted small">
                  Solve <strong>≥ 70%</strong> of a topic’s Practice Arena problems to auto-master it! Your 1-4-12 revision queue and 47-day consistency heatmap update automatically.
                </p>
              </div>
              <div className="row-gap" style={{ flexWrap: 'wrap' }}>
                <button type="button" className="btn btn-primary" onClick={() => { setTab('mocks'); setActiveMock(ALL_MOCKS[0]); }}><Play size={15} /> Baseline DA Mock 1</button>
                <button type="button" className="btn btn-secondary" onClick={() => jumpToTopic('db-sql', 'practice')}>Start Easy: Databases (18M)</button>
              </div>
            </div>

            {/* Auto-Tracker: Heatmap + 1-4-12 Revision Queue */}
            <StudyCalendar
              todayISO={todayISO}
              dailyActivity={dailyActivity}
              onJumpTopic={tid => jumpToTopic(tid, 'theory')}
              onStartMock={mid => {
                const found = ALL_MOCKS.find(m => m.id === mid) || ALL_MOCKS[0];
                setTab('mocks');
                setActiveMock(found);
              }}
            />
            <div className="grid-2" style={{ marginBottom: 16 }}>
              <div className="card">
                <div className="card-header">
                  <h3>📅 47-Day Consistency Heatmap (30 Dec – 14 Feb)</h3>
                  <span className="tag tag-easy">{totalSolvedCount} Solved</span>
                </div>
                <div className="heatmap-grid">
                  {heatmapDays.map(d => (
                    <div
                      key={d.iso}
                      title={`${d.iso}: ${d.count} solved`}
                      className={`hm-cell ${d.count >= 5 ? 'l3' : d.count >= 2 ? 'l2' : d.count >= 1 ? 'l1' : ''}`}
                    />
                  ))}
                </div>
                <div className="row-gap" style={{ marginTop: 10, justifyContent: 'space-between', flexWrap: 'wrap' }}>
                  <span className="tiny muted">Each square = 1 day until GATE DA (14 Feb)</span>
                  <div className="row-gap">
                    <button type="button" className="btn btn-sm btn-ghost" onClick={exportProgress}><Download size={13} /> Backup JSON</button>
                    <label className="btn btn-sm btn-ghost" style={{ cursor: 'pointer' }}>
                      <Upload size={13} /> Restore
                      <input type="file" accept=".json" hidden onChange={importProgress} />
                    </label>
                  </div>
                </div>
              </div>

              <div className="card">
                <div className="card-header">
                  <h3>🔁 1-4-12 Spaced Repetition Queue</h3>
                  <span className="tag tag-must">{dueRevisions.length} Due Today</span>
                </div>
                {dueRevisions.length === 0 ? (
                  <p className="small muted">No topics due for 1-4-12 day revision today. Solve problems in any topic to schedule automatic revisions!</p>
                ) : (
                  <div className="stack-8">
                    {dueRevisions.map(t => (
                      <div key={t.id} className="mission-item">
                        <span><strong>{t.title}</strong> <span className="tiny muted">(Studied {topicStudiedDates[t.id]})</span></span>
                        <button type="button" className="btn btn-sm btn-primary" onClick={() => jumpToTopic(t.id, 'practice')}>Revise →</button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="grid-2">
              <div className="card">
                <div className="card-header">
                  <h3>🔥 Today's Mission & 6-Hour Focus Timer</h3>
                  <span className="tag tag-must">Phase 1 • Week 1</span>
                </div>
                <div className="stack-8">
                  {DAILY_MISSION.map(m => (
                    <div key={m.id} className={`mission-item ${missions[m.id] ? 'done' : ''}`}>
                      <label>
                        <input type="checkbox" checked={!!missions[m.id]} onChange={e => setMissions(x => ({ ...x, [m.id]: e.target.checked }))} />
                        <span className="m-title">{m.title}</span>
                      </label>
                      <button type="button" className="btn btn-sm btn-secondary" onClick={() => m.action === 'mock' ? (setTab('mocks'), setActiveMock(ALL_MOCKS[0])) : jumpToTopic(m.target, 'theory')}>Go →</button>
                    </div>
                  ))}
                </div>
                <div className="routine-box">
                  <div className="row-gap" style={{ justifyContent: 'space-between' }}>
                    <span className="timer-readout">{formatTimer(timerSec)}</span>
                    <div className="row-gap">
                      <button type="button" className="btn btn-sm btn-primary" onClick={() => setTimerOn(o => !o)}>{timerOn ? 'Pause' : 'Start Focus'}</button>
                      <button type="button" className="btn btn-sm btn-ghost" onClick={() => { setTimerOn(false); setTimerSec(0); }}>Reset</button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="card">
                <div className="card-header">
                  <h3>📊 DA 50+ Marks Plan & Diagnostic</h3>
                  <span className="tag tag-easy">Target: 57</span>
                </div>
                <div className="table-wrap">
                  <table className="data-table">
                    <thead><tr><th>Area</th><th>Max</th><th>Aim</th><th>Diag</th><th>Needed</th></tr></thead>
                    <tbody>
                      {MARKS_PLAN.map(r => {
                        const val = diagScores[r.id] ?? '';
                        const needed = Math.max(0, r.aim - (Number(val) || 0));
                        return (
                          <tr key={r.id}>
                            <td><button type="button" className="link-btn" onClick={() => jumpToTopic(r.topicId)}>{r.area}</button></td>
                            <td>{r.available}</td>
                            <td><strong>{r.aim}</strong></td>
                            <td><input type="number" min={0} max={r.available} className="diag-input" value={val} placeholder="0" onChange={e => setDiagScores(d => ({ ...d, [r.id]: e.target.value }))} /></td>
                            <td><span className={`badge ${needed === 0 ? 'tag-easy' : 'tag-must'}`}>{needed}</span></td>
                          </tr>
                        );
                      })}
                    </tbody>
                    <tfoot><tr><th>Total</th><th>100</th><th>57</th><th>{diagTotal}</th><th>{stillNeededTotal}</th></tr></tfoot>
                  </table>
                </div>
              </div>
            </div>

            <div className="card mt-16">
              <div className="card-header"><h3>🗓️ Dec 29 – Feb 14 Weekly Execution Calendar</h3></div>
              <div className="timeline-grid">
                {WEEKLY_TIMELINE.map(w => (
                  <div key={w.dates} className={`week-card ${w.current ? 'current' : ''}`} onClick={() => jumpToTopic(w.topicId)}>
                    <span className="badge badge-da">{w.dates}</span>
                    <h4>{w.phase}</h4>
                    <p className="small muted" style={{ margin: '4px 0' }}>{w.work}</p>
                    <div className="tiny" style={{ color: 'var(--green)', fontWeight: 700 }}>Test: {w.test}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card mt-16">
              <div className="card-header">
                <h3>🗺️ Expandable Master Roadmap (Easy → Hard)</h3>
                <div className="row-gap">
                  <button type="button" className={`pill-btn ${roadPaper === 'DA' ? 'active' : ''}`} onClick={() => setRoadPaper('DA')}>DA Paper</button>
                  <button type="button" className={`pill-btn ${roadPaper === 'CS' ? 'active' : ''}`} onClick={() => setRoadPaper('CS')}>CS Paper</button>
                </div>
              </div>
              <div className="stack-8">
                {(roadPaper === 'DA' ? DA_ROADMAP : CS_ROADMAP).map((item, i) => (
                  <div key={item.subject} className={`acc-item ${openAcc === i ? 'open' : ''}`}>
                    <button type="button" className="acc-trigger" onClick={() => setOpenAcc(openAcc === i ? -1 : i)}>
                      <span>#{item.rank} {item.subject} <span className="badge badge-da">{item.marks}</span></span>
                      <span className="tag tag-must">{item.difficulty} ▾</span>
                    </button>
                    <div className="acc-body">
                      <p className="small"><strong>★★★ MUST:</strong> {item.must.join(' • ')}</p>
                      <p className="small muted"><strong>★★ SHOULD:</strong> {item.should.join(' • ')}</p>
                      <div className="row-gap" style={{ flexWrap: 'wrap' }}>
                        {item.topicIds.map(tid => (
                          <button key={tid} type="button" className="btn btn-sm btn-primary" onClick={() => jumpToTopic(tid)}>Practice Now →</button>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: PRACTICE STUDIO */}
        {tab === 'studio' && (
          <div className="studio-layout">
            <aside className="studio-sidebar">
              <input className="search-input" placeholder="Search topic..." value={topicSearch} onChange={e => setTopicSearch(e.target.value)} />
              <div className="row-gap" style={{ marginTop: 8, flexWrap: 'wrap' }}>
                {(['ALL', 'DA', 'CS', 'EASY'] as const).map(f => (
                  <button key={f} type="button" className={`pill-btn ${topicFilter === f ? 'active' : ''}`} onClick={() => setTopicFilter(f)}>{f}</button>
                ))}
              </div>
              <div className="row-gap" style={{ marginTop: 8 }}>
                <select className="select-input" style={{ width: '100%' }} value={topicSort} onChange={e => setTopicSort(e.target.value as 'PRIORITY' | 'EASY_FIRST')}>
                  <option value="PRIORITY">Sort: Importance (MUST ★★★ First)</option>
                  <option value="EASY_FIRST">Sort: Easy Scoring First</option>
                </select>
              </div>
              <div className="topic-list">
                {GATE_SYLLABUS_CATALOG.map(subj => {
                  const subjTopicIds = new Set(subj.subtopics.map(st => st.topicId));
                  const matched = filteredTopics.filter(t => subjTopicIds.has(t.id));
                  if (!matched.length) return null;
                  return (
                    <div key={subj.id} className="subject-group">
                      <div className="subject-group-head">
                        <span>{subj.subject}</span>
                        <span className="tiny muted">{subj.marks.split('|')[0]}</span>
                      </div>
                      {matched.map(t => {
                        const solvedInTopic = t.problems.filter(pr => solvedProblems[pr.id]).length;
                        return (
                          <button
                            key={t.id}
                            type="button"
                            className={`topic-nav-btn ${t.id === currentTopic.id ? 'active' : ''} ${completedTopics[t.id] ? 'completed' : ''}`}
                            onClick={() => setTopicId(t.id)}
                          >
                            <div>
                              <div style={{ fontWeight: 600 }}>{completedTopics[t.id] ? '✓ ' : ''}{t.title}</div>
                              <div className="tiny muted">{t.chapter} • {solvedInTopic}/{t.problems.length} Solved</div>
                            </div>
                            <span className="tag tag-must">{t.priority.includes('★★★') ? '★★★' : '★★'}</span>
                          </button>
                        );
                      })}
                    </div>
                  );
                })}
              </div>
            </aside>

            <div className="studio-workspace">
              <div className="workspace-header">
                <div>
                  <div className="row-gap" style={{ flexWrap: 'wrap' }}>
                    <span className="badge badge-da">{currentTopic.paper}</span>
                    <span className="tag tag-must">{currentTopic.priority}</span>
                    <span className="tag tag-easy">{currentTopic.marks}</span>
                  </div>
                  <h2 style={{ margin: '6px 0 4px' }}>{currentTopic.title}</h2>
                  <p className="muted small" style={{ margin: 0 }}>{currentTopic.chapter}</p>
                </div>
                <div className="row-gap" style={{ flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className="btn btn-sm btn-secondary"
                    disabled={aiGenerating}
                    onClick={async () => {
                      setAiGenerating(true);
                      const res = await generateAIPracticeQuestion(currentTopic.title, currentTopic.paper);
                      setAiGenerating(false);
                      if (res.error) {
                        setAiOpen(true);
                        setAiSettingsOpen(true);
                        setAiMsgs(m => [...m, { role: 'bot', text: res.error! }]);
                      } else if (res.problem) {
                        setAiExtraProblems(prev => ({
                          ...prev,
                          [currentTopic.id]: [...(prev[currentTopic.id] || []), res.problem!]
                        }));
                        setStudioSubtab('practice');
                      }
                    }}
                  >
                    <Sparkles size={14} /> {aiGenerating ? 'Generating...' : 'AI Extra Q'}
                  </button>
                  <button type="button" className="btn btn-sm btn-secondary" onClick={() => handleAskAI(`Explain ${currentTopic.title} with tricks!`)}>🤖 Explain in తెలుగు/EN</button>
                  <button type="button" className="btn btn-sm btn-primary" onClick={() => setCompletedTopics(c => ({ ...c, [currentTopic.id]: !c[currentTopic.id] }))}>
                    <CheckCircle2 size={14} /> {completedTopics[currentTopic.id] ? 'Mastered' : 'Mark Done'}
                  </button>
                </div>
              </div>

              <div className="subtabs">
                <button type="button" className={`subtab ${studioSubtab === 'practice' ? 'active' : ''}`} onClick={() => setStudioSubtab('practice')}>🎯 Practice Arena ({currentTopic.problems.length + (aiExtraProblems[currentTopic.id]?.length || 0)})</button>
                <button type="button" className={`subtab ${studioSubtab === 'theory' ? 'active' : ''}`} onClick={() => setStudioSubtab('theory')}>📖 Theory, Diagrams & Quizzes</button>
                <button type="button" className={`subtab ${studioSubtab === 'visual' ? 'active' : ''}`} onClick={() => setStudioSubtab('visual')}>🧪 Interactive Visualizers</button>
                <button type="button" className={`subtab ${studioSubtab === 'tricks' ? 'active' : ''}`} onClick={() => setStudioSubtab('tricks')}>⚡ Tricks & Mistakes</button>
              </div>

              {studioSubtab === 'practice' && (
                <PracticeArena
                  key={currentTopic.id}
                  problems={[...currentTopic.problems, ...(aiExtraProblems[currentTopic.id] || [])]}
                  topicTitle={currentTopic.title}
                  solvedIds={solvedProblems}
                  onSolveCorrect={handleSolveCorrect}
                  onLogWrong={logWrongProblem}
                  onAskAI={handleAskAI}
                />
              )}

              {studioSubtab === 'theory' && (
                <div className="stack-12">
                  <div>
                    <h4 style={{ color: 'var(--accent)', margin: '0 0 6px' }}>🧠 Teacher's Intuition</h4>
                    <p>{currentTopic.intuition}</p>
                    <div className="tenglish-box"><strong>🗣️ Telugu-English Teacher Tip:</strong> {currentTopic.tenglishTip}</div>
                  </div>
                  <div className="diagram-box" dangerouslySetInnerHTML={{ __html: currentTopic.diagramSvg }} />
                  {currentTopic.concepts.map((c, ci) => {
                    const qKey = `${currentTopic.id}-${ci}`;
                    const picked = inlineQuizAns[qKey];
                    return (
                      <div key={ci} className="example-card">
                        <h4 style={{ margin: '0 0 6px', color: 'var(--primary)' }}>{c.heading}</h4>
                        <p className="small" style={{ margin: 0 }}>{c.detail}</p>
                        {c.quickCheck && (
                          <div className="inline-quiz">
                            <div className="tiny" style={{ color: 'var(--accent)', fontWeight: 700 }}>⚡ Quick Check Quiz:</div>
                            <p className="small" style={{ fontWeight: 600, margin: '4px 0' }}>{c.quickCheck.q}</p>
                            <div className="row-gap" style={{ flexWrap: 'wrap' }}>
                              {c.quickCheck.opts.map((o, oi) => {
                                const L = String.fromCharCode(65 + oi);
                                const isPicked = picked === L;
                                const isRight = L === c.quickCheck!.ans;
                                return (
                                  <button
                                    key={L}
                                    type="button"
                                    className={`pill-btn ${isPicked ? (isRight ? 'quiz-ok' : 'quiz-bad') : ''}`}
                                    onClick={() => { setInlineQuizAns(a => ({ ...a, [qKey]: L })); if (isRight) recordActivity(1); }}
                                  >
                                    ({L}) {o}
                                  </button>
                                );
                              })}
                            </div>
                            {picked && (
                              <div className="tiny" style={{ marginTop: 6, color: picked === c.quickCheck.ans ? 'var(--green)' : 'var(--red)' }}>
                                {picked === c.quickCheck.ans ? '✅ Correct! ' : `❌ Ans: ${c.quickCheck.ans} — `}{c.quickCheck.exp}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              {studioSubtab === 'visual' && <InteractiveVisualizers />}

              {studioSubtab === 'tricks' && (
                <div className="stack-12">
                  <div>
                    <h4 style={{ color: 'var(--green)', margin: '0 0 8px' }}>⚡ Top-1 Ranker Cheat Codes</h4>
                    {currentTopic.tricks.map((tr, i) => <div key={i} className="trick-box">⚡ {tr}</div>)}
                  </div>
                  <div>
                    <h4 style={{ color: 'var(--red)', margin: '0 0 8px' }}>⚠️ Common Mistakes to Avoid</h4>
                    {currentTopic.mistakes.map((m, i) => <div key={i} className="mistake-box">🚫 {m}</div>)}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 3: MOCKS, ANALYTICS & PYQS */}
        {tab === 'mocks' && (
          activeMock ? (
            <ExamSimulator
              mock={activeMock}
              tutorMode={tutorMode}
              onExit={() => setActiveMock(null)}
              onOpenCalc={() => setCalcOpen(true)}
              onComplete={({ score, correct, wrong, neg, gaScore, techScore, over3MinCount, wrongItems }) => {
                setMockResults(r => ({ ...r, [activeMock.id]: { score, correct, wrong, neg, gaScore, techScore, over3MinCount } }));
                if (wrongItems.length) setErrorLog(e => [...wrongItems, ...e].slice(0, 60));
                recordActivity(correct);
                alert(`Test Submitted!\nNet Score: ${score.toFixed(2)}\nGA: ${gaScore.toFixed(2)} | Tech: ${techScore.toFixed(2)}\nNegative Lost: -${neg.toFixed(2)} | >3m Rule Flags: ${over3MinCount}`);
              }}
            />
          ) : (
            <div>
              <div className="hero-banner compact">
                <div>
                  <h2>Multi-Mode Mock Center & Weakness Analytics</h2>
                  <p className="muted small">Switch between <strong>Tutor Mode</strong> (Show Answer & Learn) and <strong>Strict 3-Pass Exam Mode</strong> (with 3-Minute Rule Tracker!).</p>
                </div>
                <div className="row-gap" style={{ flexWrap: 'wrap' }}>
                  <button type="button" className={`pill-btn ${tutorMode ? 'active' : ''}`} onClick={() => setTutorMode(true)}>🎓 Tutor Mode</button>
                  <button type="button" className={`pill-btn ${!tutorMode ? 'active' : ''}`} onClick={() => setTutorMode(false)}>⏱️ Strict Exam Mode</button>
                </div>
              </div>

              <div className="card" style={{ marginBottom: 16 }}>
                <div className="card-header">
                  <h3><Sliders size={16} /> Smart Mock Generator</h3>
                  <button type="button" className="btn btn-sm btn-secondary" onClick={() => setActiveMock(buildCustomMock('HARD_2M', 10))}>
                    🎯 Fix My Weakest Area (10 Qs)
                  </button>
                </div>
                <div className="row-gap" style={{ flexWrap: 'wrap' }}>
                  <select className="select-input" value={customMode} onChange={e => setCustomMode(e.target.value as 'MIXED' | 'EASY_GA' | 'HARD_2M')}>
                    <option value="MIXED">Mixed All DA Subjects</option>
                    <option value="EASY_GA">Easy General Aptitude Sprint</option>
                    <option value="HARD_2M">2-Mark Hard GATE-Level Only</option>
                  </select>
                  <select className="select-input" value={customCount} onChange={e => setCustomCount(Number(e.target.value))}>
                    <option value={10}>10 Questions (20 min)</option>
                    <option value={15}>15 Questions (30 min)</option>
                    <option value={25}>25 Questions (50 min)</option>
                    <option value={40}>40 Questions (80 min)</option>
                  </select>
                  <button type="button" className="btn btn-primary" onClick={() => setActiveMock(buildCustomMock(customMode, customCount))}>
                    <Sparkles size={15} /> Generate & Launch Test
                  </button>
                </div>
              </div>

              <div className="grid-3">
                {ALL_MOCKS.map(m => {
                  const res = mockResults[m.id];
                  return (
                    <div key={m.id} className="card">
                      <div className="card-header"><h3>{m.title}</h3><span className="badge badge-da">{m.paper}</span></div>
                      <p className="small muted">{m.subtitle}</p>
                      {res && (
                        <div className="trick-box">
                          <strong>Net: {res.score.toFixed(2)}</strong> ({res.correct}✓ / {res.wrong}✗)
                          {res.gaScore !== undefined && <div className="tiny">GA: {res.gaScore.toFixed(1)} | Tech: {res.techScore?.toFixed(1)} | Neg: -{res.neg?.toFixed(2)} | &gt;3m: {res.over3MinCount}</div>}
                        </div>
                      )}
                      <button type="button" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: 8 }} onClick={() => setActiveMock(m)}>
                        <Play size={14} /> {tutorMode ? 'Start Tutor Mode' : 'Start Exam Mode'}
                      </button>
                    </div>
                  );
                })}
              </div>

              <div className="card mt-16">
                <div className="card-header">
                  <h3>🎯 Repeated PYQs & Expected 2027 Questions</h3>
                  <div className="row-gap">
                    {(['ALL', 'DA', 'CS', 'EXPECTED'] as const).map(f => (
                      <button key={f} type="button" className={`pill-btn ${pyqFilter === f ? 'active' : ''}`} onClick={() => setPyqFilter(f)}>{f}</button>
                    ))}
                  </div>
                </div>
                <div className="stack-8">
                  {PYQ_BANK.filter(p => pyqFilter === 'ALL' || p.tag === pyqFilter).map(p => (
                    <div key={p.id} className="pyq-item">
                      <div className="row-gap" style={{ marginBottom: 4 }}>
                        <span className="badge badge-da">{p.year}</span>
                        <span className="tag tag-must">{p.type} • {p.marks}M</span>
                      </div>
                      <p style={{ margin: '4px 0', fontWeight: 600 }}>{p.q}</p>
                      <details className="small muted">
                        <summary style={{ cursor: 'pointer', color: 'var(--green)', fontWeight: 600 }}>Show Answer & Solution</summary>
                        <p style={{ margin: '6px 0 0', color: 'var(--text)' }}><strong>Ans:</strong> {p.ans} — {p.sol}</p>
                      </details>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card mt-16">
                <div className="card-header">
                  <h3>🔁 2-Day & 7-Day Error Log ({errorLog.length})</h3>
                  <button type="button" className="btn btn-sm btn-ghost" onClick={() => setErrorLog(e => e.filter(x => !x.resolved))}>Clear Mastered</button>
                </div>
                {errorLog.length === 0 ? <p className="small muted">Wrong answers from Practice Arena & Mocks appear here automatically!</p> : (
                  <div className="stack-8">
                    {errorLog.map((e, i) => (
                      <div key={i} className={`mission-item ${e.resolved ? 'done' : ''}`}>
                        <label>
                          <input type="checkbox" checked={!!e.resolved} onChange={ev => setErrorLog(arr => arr.map((x, idx) => idx === i ? { ...x, resolved: ev.target.checked } : x))} />
                          <div>
                            <span className="m-title"><strong>[{e.source}]</strong> {e.q}</span>
                            <div className="tiny" style={{ color: 'var(--green)' }}>Ans: {e.ans} — {e.sol}</div>
                          </div>
                        </label>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )
        )}

        {/* TAB 4: ALL-INDIA RESOURCES, COMPLETE SYLLABUS & FORMULA VAULT */}
        {tab === 'resources' && (
          <div>
            <div className="card" style={{ marginBottom: 16 }}>
              <div className="card-header" style={{ flexWrap: 'wrap', gap: 8 }}>
                <div>
                  <h3>📚 Complete GATE 2027 Syllabus & Subject-Wise Resource Hub (DA + CS)</h3>
                  <p className="tiny muted" style={{ margin: '4px 0 0' }}>Ordered by Easy-to-Gain Marks first. Click any topic to jump directly to its Theory, Diagrams & Practice Arena.</p>
                </div>
                <div className="row-gap" style={{ flexWrap: 'wrap' }}>
                  {(['ALL', 'DA', 'CS', 'EASY-GAIN'] as const).map(f => (
                    <button key={f} type="button" className={`btn btn-sm ${syllabusFilter === f ? 'btn-primary' : 'btn-ghost'}`} onClick={() => setSyllabusFilter(f)}>
                      {f === 'ALL' ? 'All 12 Subjects' : f === 'EASY-GAIN' ? '⚡ Easy-Gain First' : `GATE ${f}`}
                    </button>
                  ))}
                </div>
              </div>
              <div className="stack-8">
                {GATE_SYLLABUS_CATALOG.filter(s => {
                  if (syllabusFilter === 'DA') return s.paper === 'DA' || s.paper === 'BOTH';
                  if (syllabusFilter === 'CS') return s.paper === 'CS' || s.paper === 'BOTH';
                  if (syllabusFilter === 'EASY-GAIN') return s.ease === 'EASY-GAIN';
                  return true;
                }).map(subj => {
                  const isOpen = openSubjectId === subj.id;
                  return (
                    <div key={subj.id} className="accordion-item">
                      <button type="button" className="accordion-head" onClick={() => setOpenSubjectId(isOpen ? '' : subj.id)}>
                        <span>
                          <strong>{subj.subject}</strong>{' '}
                          <span className="badge badge-both">{subj.paper}</span>{' '}
                          <span className={`tag ${subj.ease === 'EASY-GAIN' ? 'tag-easy' : 'tag-must'}`}>{subj.ease}</span>
                        </span>
                        <span className="tag tag-easy">{subj.marks} {isOpen ? '▲' : '▼'}</span>
                      </button>
                      {isOpen && (
                        <div className="accordion-body">
                          <p className="small" style={{ marginTop: 0 }}><strong>🎯 Why Important:</strong> {subj.whyImportant}</p>
                          <p className="tiny muted"><strong>📜 Official GATE Syllabus:</strong> {subj.officialSyllabusSummary}</p>
                          <div style={{ margin: '10px 0' }}>
                            <strong className="tiny">🔥 Most Repeated GATE Topics:</strong>
                            <ul className="small" style={{ margin: '4px 0 8px 18px' }}>
                              {subj.repeatedTopics.map((rt, idx) => <li key={idx}>{rt}</li>)}
                            </ul>
                          </div>
                          <div className="stack-8" style={{ marginBottom: 10 }}>
                            {subj.subtopics.map(st => (
                              <div key={st.topicId} className="mission-item" style={{ flexWrap: 'wrap', gap: 8 }}>
                                <div>
                                  <span className="tag tag-must" style={{ marginRight: 6 }}>{st.priority}</span>
                                  <strong>{st.name}</strong>
                                  <div className="tiny muted">{st.repeatedNote}</div>
                                </div>
                                <div className="row-gap">
                                  <button type="button" className="btn btn-sm btn-secondary" onClick={() => jumpToTopic(st.topicId, 'theory')}>📖 Theory</button>
                                  <button type="button" className="btn btn-sm btn-primary" onClick={() => jumpToTopic(st.topicId, 'practice')}>🎯 Practice →</button>
                                </div>
                              </div>
                            ))}
                          </div>
                          <div className="row-gap" style={{ flexWrap: 'wrap' }}>
                            <span className="tiny muted">Subject PYQs & Lectures:</span>
                            {subj.subjectLinks.map(lk => (
                              <a key={lk.url} href={lk.url} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-ghost">{lk.label} ↗</a>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="card" style={{ marginBottom: 16 }}>
              <div className="card-header">
                <h3>🇮🇳 All-India Official GATE 2027 & Free Topper Portals</h3>
                <span className="tag tag-easy">Verified Links</span>
              </div>
              <div className="grid-3">
                {ALL_INDIA_RESOURCES.map(r => (
                  <div key={r.title} className="formula-card">
                    <div className="row-gap" style={{ justifyContent: 'space-between', marginBottom: 6 }}>
                      <span className="badge badge-da">{r.type}</span>
                      <span className="badge badge-both">{r.paper}</span>
                    </div>
                    <h4 style={{ margin: '4px 0' }}>{r.title}</h4>
                    <p className="tiny muted" style={{ margin: '4px 0 10px' }}>{r.whyUse}</p>
                    <a href={r.url} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-secondary">Open {r.provider} ↗</a>
                  </div>
                ))}
              </div>
            </div>

            <div className="card">
              <div className="card-header">
                <h3>📐 Chapter 35: Complete Formula Book & Shortcuts</h3>
                <div className="row-gap">
                  <input className="search-input sm" placeholder="Search formulas..." value={formulaSearch} onChange={e => setFormulaSearch(e.target.value)} />
                  <button type="button" className="btn btn-sm btn-ghost" onClick={() => window.print()}><Printer size={14} /> Print Sheet</button>
                </div>
              </div>
              <div className="formula-grid">
                {FORMULAS.map(cat => {
                  const items = cat.items.filter(it => !formulaSearch || it.toLowerCase().includes(formulaSearch.toLowerCase()) || cat.category.toLowerCase().includes(formulaSearch.toLowerCase()));
                  if (!items.length) return null;
                  return (
                    <div key={cat.category} className="formula-card">
                      <h4>{cat.category} <span className="badge badge-both">{cat.paper}</span></h4>
                      <ul>{items.map((it, i) => <li key={i}>{it}</li>)}</ul>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="card mt-16">
              <div className="card-header"><h3>🎓 SC Category & M.Tech Admission Guide (CCMT / COAP)</h3></div>
              <table className="data-table" style={{ marginBottom: 12 }}>
                <thead><tr><th>Paper (2026)</th><th>General</th><th>OBC/EWS</th><th>SC/ST/PwD</th></tr></thead>
                <tbody>{SC_ADMISSION.qualifying.map(r => <tr key={r.paper}><td>{r.paper}</td><td>{r.gen}</td><td>{r.obc}</td><td><strong>{r.sc}</strong></td></tr>)}</tbody>
              </table>
              <ul className="small">{SC_ADMISSION.points.map((p, i) => <li key={i} style={{ marginBottom: 6 }}>{p}</li>)}</ul>
            </div>
          </div>
        )}

        {/* TAB 5: TOP-1 RANKER CHEAT CODES */}
        {tab === 'ranker' && (
          <div className="grid-2">
            <div className="card">
              <div className="card-header"><h3>🧠 6-Step Problem Solving Framework</h3></div>
              <div className="stack-8">
                {SIX_STEP_FRAMEWORK.map(s => (
                  <div key={s.step} className="mission-item"><div><strong>{s.step}:</strong> <span className="small muted">{s.desc}</span></div></div>
                ))}
              </div>
            </div>
            <div className="card">
              <div className="card-header"><h3>⚡ Instant Pattern Recognition ("See X → Think Y")</h3></div>
              <table className="data-table">
                <thead><tr><th>If you see</th><th>Think immediately of</th></tr></thead>
                <tbody>{PATTERN_TABLE.map(p => <tr key={p.see}><td><strong>{p.see}</strong></td><td style={{ color: 'var(--green)' }}>{p.think}</td></tr>)}</tbody>
              </table>
            </div>
          </div>
        )}
      </main>

      {/* Mobile Bottom Navigation Bar */}
      <nav className="mobile-bottom-nav" aria-label="Mobile Navigation">
        <button type="button" className={tab === 'mission' ? 'active' : ''} onClick={() => setTab('mission')}><Target size={18} /><span>Mission</span></button>
        <button type="button" className={tab === 'studio' ? 'active' : ''} onClick={() => setTab('studio')}><Code2 size={18} /><span>Practice</span></button>
        <button type="button" className={tab === 'mocks' ? 'active' : ''} onClick={() => setTab('mocks')}><FileText size={18} /><span>Mocks</span></button>
        <button type="button" className={tab === 'resources' ? 'active' : ''} onClick={() => setTab('resources')}><BookOpen size={18} /><span>Resources</span></button>
        <button type="button" className={aiOpen ? 'active' : ''} onClick={() => setAiOpen(o => !o)}><Bot size={18} /><span>Guruji AI</span></button>
      </nav>

      {/* Guruji AI Drawer */}
      {aiOpen && (
        <aside className="ai-drawer">
          <div className="ai-header">
            <div>
              <h3 style={{ margin: 0 }}>🤖 Guruji AI — GATE Mentor</h3>
              <span className="tiny muted">
                {getEffectiveGeminiKey() ? '⚡ Gemini AI Live • Multi-turn' : '📚 Offline Mode • Add key for live Gemini'}
              </span>
            </div>
            <div className="row-gap">
              <select className="select-input sm" value={aiLang} onChange={e => setAiLang(e.target.value as AILang)}>
                <option value="tenglish">తెలుగు + English</option>
                <option value="english">English</option>
                <option value="telugu">తెలుగు</option>
              </select>
              <button type="button" className="icon-btn sm" onClick={() => setAiSettingsOpen(s => !s)} title="Paste Gemini API Key">
                {geminiKey ? '⚙️ Key Saved' : '🔑 Add Key'}
              </button>
              <button type="button" className="icon-btn sm" onClick={() => setAiOpen(false)}><X size={15} /></button>
            </div>
          </div>
          {aiSettingsOpen && (
            <div className="ai-settings">
              <div className="tiny muted" style={{ marginBottom: 4 }}>
                Already have a Gemini API Key? Paste your existing key here (no new key needed!). Stored locally in your browser to power live doubts, AI Extra Questions & custom study plans.
              </div>
              <div className="row-gap">
                <input type="password" className="search-input" value={geminiKey} onChange={e => setGeminiKey(e.target.value)} placeholder="Paste existing Gemini key (AIza...)" />
                <button type="button" className="btn btn-sm btn-primary" onClick={() => { localStorage.setItem('gate_gemini_key', geminiKey); setAiSettingsOpen(false); }}>Save</button>
              </div>
            </div>
          )}
          <div className="ai-quick-chips">
            <button type="button" className="chip-btn" onClick={() => handleAskAI(`Based on my progress (${totalSolvedCount} solved, ${doneCount} mastered), improve my next 3-day GATE DA+CS plan!`)}>✨ Improve My Plan</button>
            <button type="button" className="chip-btn" onClick={() => handleAskAI('Where should I start today to get 50+ marks?')}>Where to start?</button>
            <button type="button" className="chip-btn" onClick={() => handleAskAI('Explain Bayes theorem trick')}>Bayes Trick</button>
            <button type="button" className="chip-btn" onClick={() => handleAskAI('Explain 2NF vs 3NF vs BCNF')}>2NF/3NF/BCNF</button>
            <button type="button" className="chip-btn" onClick={() => handleAskAI('Give me 3-pass exam strategy')}>3-Pass Strategy</button>
          </div>
          <div className="ai-messages">
            {aiMsgs.map((m, i) => <div key={i} className={`ai-msg ${m.role}`}>{m.text}</div>)}
          </div>
          <form className="ai-input-bar" onSubmit={e => { e.preventDefault(); handleAskAI(aiInput); }}>
            <input value={aiInput} onChange={e => setAiInput(e.target.value)} placeholder="Ask any doubt in English or Telugu..." />
            <button type="submit" className="btn btn-sm btn-primary"><Send size={14} /></button>
          </form>
        </aside>
      )}

      {/* Official GATE 2027 Updates & Notifications Modal */}
      {notifOpen && (
        <div className="modal-backdrop" onClick={() => setNotifOpen(false)}>
          <div className="calc-modal" style={{ width: 420, maxWidth: '94vw', padding: 18 }} onClick={e => e.stopPropagation()}>
            <div className="row-gap" style={{ justifyContent: 'space-between', marginBottom: 10 }}>
              <strong>🔔 Official GATE 2027 Updates & Alerts</strong>
              <button type="button" className="icon-btn sm" onClick={() => setNotifOpen(false)}><X size={15} /></button>
            </div>
            <div className="mission-item" style={{ marginBottom: 12 }}>
              <span className="small">Chrome / Mobile Push Alerts: <strong>{notifPerm === 'granted' ? 'Enabled ✅' : 'Off'}</strong></span>
              <button type="button" className="btn btn-sm btn-primary" onClick={handleEnableNotifications}>
                {notifPerm === 'granted' ? 'Send Test Alert' : 'Enable Chrome Alerts'}
              </button>
            </div>
            <div className="stack-8" style={{ maxHeight: 300, overflowY: 'auto' }}>
              {[
                { date: '4 Jan 2027', title: 'Exam City Allotment Release', desc: 'Check allotted exam city on GOAPS 2027 portal.', url: 'https://goaps.iitm.ac.in' },
                { date: 'Jan 2027', title: 'GATE 2027 Admit Card Download', desc: 'Download CS & DA admit cards from IIT Madras portal.', url: 'https://gate2027.iitm.ac.in' },
                { date: '6–7 Feb 2027', title: 'GATE CS Exam Window', desc: 'Computer Science & IT paper (Secondary target).', url: 'https://gate2027.iitm.ac.in' },
                { date: '14 Feb 2027', title: 'GATE DA Exam Day (Primary!)', desc: 'Data Science & AI paper — Target 50+ Marks!', url: 'https://gate2027.iitm.ac.in' },
                { date: '19 Mar 2027', title: 'GATE 2027 Official Results', desc: 'Scorecard valid for 3 years (CCMT & COAP).', url: 'https://goaps.iitm.ac.in' }
              ].map(u => (
                <div key={u.title} className="mission-item" style={{ alignItems: 'flex-start' }}>
                  <div>
                    <span className="tag tag-must" style={{ marginRight: 6 }}>{u.date}</span>
                    <strong className="small">{u.title}</strong>
                    <div className="tiny muted">{u.desc}</div>
                  </div>
                  <a href={u.url} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-ghost">Check ↗</a>
                </div>
              ))}
              {dueRevisions.map(t => (
                <div key={t.id} className="mission-item">
                  <span className="small">🔁 <strong>1-4-12 Revision Due:</strong> {t.title}</span>
                  <button type="button" className="btn btn-sm btn-secondary" onClick={() => { setNotifOpen(false); jumpToTopic(t.id, 'practice'); }}>Revise →</button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Install App Guide Modal (Web & Mobile) */}
      {installModalOpen && (
        <div className="modal-backdrop" onClick={() => setInstallModalOpen(false)}>
          <div className="calc-modal" style={{ width: 380, padding: 18 }} onClick={e => e.stopPropagation()}>
            <div className="row-gap" style={{ justifyContent: 'space-between', marginBottom: 10 }}>
              <strong>📱 Install GATE 2027 Studio App</strong>
              <button type="button" className="icon-btn sm" onClick={() => setInstallModalOpen(false)}><X size={15} /></button>
            </div>
            <p className="small muted">Install this app on your phone or laptop for full-screen offline practice:</p>
            <ul className="small" style={{ paddingLeft: 18 }}>
              <li><strong>Desktop (Chrome / Edge):</strong> Click the <strong>Install icon (⊕)</strong> in the address bar → <em>Install</em>.</li>
              <li><strong>Android (Chrome):</strong> Tap <strong>⋮ Menu</strong> → <em>Add to Home screen / Install app</em>.</li>
              <li><strong>iPhone (Safari):</strong> Tap <strong>Share (↑)</strong> → <em>Add to Home Screen</em>.</li>
            </ul>
          </div>
        </div>
      )}

      <VirtualCalculator open={calcOpen} onClose={() => setCalcOpen(false)} />
    </div>
  );
}

export default App;
