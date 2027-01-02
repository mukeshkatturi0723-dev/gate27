import React, { useState } from 'react';
import {
  Bell,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Download,
  FileText,
  KeyRound,
  Layers,
  Plus,
  Sparkles,
  Trash2,
  Upload
} from 'lucide-react';
import {
  buildSyncKeyFromCurrentState,
  clearLocalPinAuth,
  loadStoredPinAuth
} from '../../store/pinAuth';
import {
  ActiveRoute,
  GateProgressState,
  NoteItem,
  PlacementState,
  SharedState,
  WorkspaceId
} from '../../types';
import { TOPICS } from '../../data/topics';
import { DSA_PROBLEMS, PLACEMENT_ROADMAP } from '../../data/placementData';
import {
  exportVinsiosBackup,
  getExamCountdowns,
  getTodayISO
} from '../../store/vinsiosStore';
import { sendAIMessage, getEffectiveGeminiKey } from '../../services/aiService';

interface Props {
  view: 'overview' | 'calendar' | 'notes' | 'notifications' | 'analytics' | 'settings';
  gate: GateProgressState;
  placement: PlacementState;
  shared: SharedState;
  onUpdateGate: (updater: (prev: GateProgressState) => GateProgressState) => void;
  onUpdatePlacement: (updater: (prev: PlacementState) => PlacementState) => void;
  onUpdateShared: (updater: (prev: SharedState) => SharedState) => void;
  onSwitchWorkspace: (ws: WorkspaceId, route?: ActiveRoute) => void;
  onNavigate: (route: ActiveRoute) => void;
}

export const SharedModules: React.FC<Props> = ({
  view,
  gate,
  placement,
  shared,
  onUpdateGate,
  onUpdatePlacement,
  onUpdateShared,
  onSwitchWorkspace,
  onNavigate
}) => {
  const { csDays, daDays } = getExamCountdowns();
  const todayISO = getTodayISO();

  // Notes state
  const [noteFilterWs, setNoteFilterWs] = useState<'all' | WorkspaceId>('all');
  const [noteTitle, setNoteTitle] = useState('');
  const [noteTopic, setNoteTopic] = useState('');
  const [noteWorkspace, setNoteWorkspace] = useState<WorkspaceId>('gate');
  const [noteContent, setNoteContent] = useState('');

  // Calendar event form
  const [evDate, setEvDate] = useState(todayISO);
  const [evWorkspace, setEvWorkspace] = useState<WorkspaceId>('gate');
  const [evTitle, setEvTitle] = useState('');
  const [evDuration, setEvDuration] = useState(45);

  // Weekly AI Review
  const [reviewLoading, setReviewLoading] = useState(false);

  // Local API Key input in Settings
  const [localKeyDraft, setLocalKeyDraft] = useState(() => localStorage.getItem('gate_gemini_key') || '');
  const [keySavedMsg, setKeySavedMsg] = useState('');
  const [syncKeyCopied, setSyncKeyCopied] = useState(false);
  const [syncKeyPreview, setSyncKeyPreview] = useState('');

  const gateMastered = Object.values(gate.completedTopics).filter(Boolean).length;
  const gateSolved = Object.values(gate.solvedProblems).filter(Boolean).length;
  const gateMocks = Object.keys(gate.mockResults).length;

  const totalPlaceLessons = PLACEMENT_ROADMAP.reduce((s, p) => s + p.lessons.length, 0);
  const placeDone = Object.values(placement.completedLessons).filter(Boolean).length;
  const dsaSolved = Object.values(placement.solvedDsaProblems).filter(Boolean).length;

  const { settings } = shared;

  if (view === 'overview') {
    return (
      <div className="stack-md">
        <div className="v-page-header" style={{ marginBottom: 4 }}>
          <div>
            <h1 className="v-page-title">VinsiOS Unified Overview</h1>
            <p className="v-page-subtitle">
              {settings.profile.name} • {settings.profile.degree} • Shared Daily Budget: <strong>{settings.dailyBudgetMin} min</strong> (GATE {settings.gateAllocationMin}m + Placement {settings.placementAllocationMin}m)
            </p>
          </div>
        </div>

        {/* Dual Workspace Cards */}
        <div className="grid-2">
          <div className="card stack-md" style={{ borderColor: 'rgba(59, 130, 246, 0.3)' }}>
            <div className="row-gap" style={{ justifyContent: 'space-between' }}>
              <span className="badge badge-da">Workspace 1 • GATE 2027</span>
              <span className="small muted">DA in {daDays}d • CS in {csDays}d</span>
            </div>
            <div>
              <h2 style={{ margin: 0, fontSize: 18 }}>GATE 2027 Master Studio</h2>
              <p className="small muted" style={{ margin: '4px 0 0' }}>
                {gateMastered}/{TOPICS.length} topics mastered • {gateSolved} problems solved • {gateMocks} mocks taken
              </p>
            </div>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${Math.round((gateMastered / TOPICS.length) * 100)}%` }} />
            </div>
            <div className="row-gap">
              <button type="button" className="btn btn-sm" onClick={() => onSwitchWorkspace('gate', 'gate-dashboard')}>
                Open GATE Workspace
              </button>
              <button type="button" className="btn btn-sm btn-secondary" onClick={() => onSwitchWorkspace('gate', 'gate-practice')}>
                Practice Arena
              </button>
            </div>
          </div>

          <div className="card stack-md" style={{ borderColor: 'rgba(139, 92, 246, 0.3)' }}>
            <div className="row-gap" style={{ justifyContent: 'space-between' }}>
              <span className="badge badge-cs">Workspace 2 • Placement OS</span>
              <span className="small muted">Day {placement.currentDay}/180</span>
            </div>
            <div>
              <h2 style={{ margin: 0, fontSize: 18 }}>AI/ML &amp; SDE Career Prep</h2>
              <p className="small muted" style={{ margin: '4px 0 0' }}>
                {placeDone}/{totalPlaceLessons} roadmap lessons • {dsaSolved}/{DSA_PROBLEMS.length} DSA solved • {placement.internships.length} internships tracked
              </p>
            </div>
            <div className="progress-bar">
              <div className="progress-fill violet" style={{ width: `${Math.round((placeDone / Math.max(1, totalPlaceLessons)) * 100)}%` }} />
            </div>
            <div className="row-gap">
              <button type="button" className="btn btn-violet btn-sm" onClick={() => onSwitchWorkspace('placement', 'place-dashboard')}>
                Open Placement Workspace
              </button>
              <button type="button" className="btn btn-sm btn-secondary" onClick={() => onSwitchWorkspace('placement', 'place-dsa')}>
                DSA Lab
              </button>
            </div>
          </div>
        </div>

        {/* Shared Time Allocation Bar */}
        <div className="card stack-sm">
          <div className="row-gap" style={{ justifyContent: 'space-between' }}>
            <div className="row-gap">
              <Clock size={16} color="var(--accent-blue)" />
              <h3 style={{ margin: 0, fontSize: 15 }}>Shared Daily Study-Time Manager ({settings.dailyBudgetMin} min/day)</h3>
            </div>
            <button type="button" className="btn btn-sm btn-secondary" onClick={() => onNavigate('settings')}>
              Adjust Split
            </button>
          </div>
          <div style={{ display: 'flex', height: 10, borderRadius: 999, overflow: 'hidden', border: '1px solid var(--border)' }}>
            <div
              style={{
                width: `${Math.round((settings.gateAllocationMin / Math.max(1, settings.dailyBudgetMin)) * 100)}%`,
                background: 'var(--accent-blue)'
              }}
              title={`GATE: ${settings.gateAllocationMin} min`}
            />
            <div
              style={{
                width: `${Math.round((settings.placementAllocationMin / Math.max(1, settings.dailyBudgetMin)) * 100)}%`,
                background: 'var(--accent-violet)'
              }}
              title={`Placement: ${settings.placementAllocationMin} min`}
            />
          </div>
          <div className="row-gap small muted" style={{ justifyContent: 'space-between' }}>
            <span>GATE 2027: <strong>{settings.gateAllocationMin} min</strong></span>
            <span>Placement: <strong>{settings.placementAllocationMin} min</strong></span>
          </div>
        </div>
      </div>
    );
  }

  if (view === 'calendar') {
    const addEvent = (e: React.FormEvent) => {
      e.preventDefault();
      if (!evTitle.trim()) return;
      onUpdateShared(prev => ({
        ...prev,
        calendarEvents: [
          {
            id: `ev-${Date.now()}`,
            date: evDate,
            workspace: evWorkspace,
            title: evTitle.trim(),
            durationMin: evDuration,
            completed: false
          },
          ...prev.calendarEvents
        ]
      }));
      setEvTitle('');
    };

    return (
      <div className="stack-md">
        <div className="v-page-header" style={{ marginBottom: 4 }}>
          <div>
            <h1 className="v-page-title">Unified Study Calendar</h1>
            <p className="v-page-subtitle">
              Combined GATE 2027 and Placement schedule with strict workspace labels.
            </p>
          </div>
        </div>

        <form className="card stack-sm" onSubmit={addEvent}>
          <div className="row-gap">
            <Calendar size={15} color="var(--accent-blue)" />
            <h3 style={{ margin: 0, fontSize: 15 }}>Schedule Task</h3>
          </div>
          <div className="grid-4">
            <input type="date" className="v-input" value={evDate} onChange={e => setEvDate(e.target.value)} />
            <select className="v-select" value={evWorkspace} onChange={e => setEvWorkspace(e.target.value as WorkspaceId)}>
              <option value="gate">GATE 2027</option>
              <option value="placement">Placement</option>
            </select>
            <input className="v-input" placeholder="Task title..." value={evTitle} onChange={e => setEvTitle(e.target.value)} required />
            <div className="row-gap">
              <input type="number" className="v-input" min={10} max={180} value={evDuration} onChange={e => setEvDuration(Number(e.target.value))} />
              <button type="submit" className="btn btn-sm"><Plus size={13} /> Add</button>
            </div>
          </div>
        </form>

        <div className="card stack-sm">
          <h3 style={{ margin: 0, fontSize: 15 }}>Scheduled Events ({shared.calendarEvents.length})</h3>
          {shared.calendarEvents.length === 0 ? (
            <p className="small muted">No custom calendar events yet. Add GATE or Placement tasks above.</p>
          ) : (
            shared.calendarEvents.map(ev => (
              <div key={ev.id} className="v-card-elevated row-gap" style={{ justifyContent: 'space-between' }}>
                <div className="row-gap">
                  <input
                    type="checkbox"
                    checked={ev.completed}
                    onChange={() =>
                      onUpdateShared(prev => ({
                        ...prev,
                        calendarEvents: prev.calendarEvents.map(item =>
                          item.id === ev.id ? { ...item, completed: !item.completed } : item
                        )
                      }))
                    }
                  />
                  <span className={`badge ${ev.workspace === 'gate' ? 'badge-da' : 'badge-cs'}`}>
                    {ev.workspace === 'gate' ? 'GATE' : 'PLACEMENT'}
                  </span>
                  <span style={{ textDecoration: ev.completed ? 'line-through' : 'none' }}>{ev.title}</span>
                </div>
                <div className="row-gap small muted">
                  <span>{ev.date} • {ev.durationMin}m</span>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() =>
                      onUpdateShared(prev => ({
                        ...prev,
                        calendarEvents: prev.calendarEvents.filter(item => item.id !== ev.id)
                      }))
                    }
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    );
  }

  if (view === 'notes') {
    const addNote = (e: React.FormEvent) => {
      e.preventDefault();
      if (!noteTitle.trim() || !noteContent.trim()) return;
      const item: NoteItem = {
        id: `note-${Date.now()}`,
        workspace: noteWorkspace,
        topic: noteTopic.trim() || 'General',
        title: noteTitle.trim(),
        content: noteContent.trim(),
        updatedAt: todayISO
      };
      onUpdateShared(prev => ({ ...prev, notes: [item, ...prev.notes] }));
      setNoteTitle('');
      setNoteTopic('');
      setNoteContent('');
    };

    const visibleNotes = shared.notes.filter(n => noteFilterWs === 'all' || n.workspace === noteFilterWs);

    return (
      <div className="stack-md">
        <div className="v-page-header" style={{ marginBottom: 4 }}>
          <div>
            <h1 className="v-page-title">Notes &amp; Knowledge Library</h1>
            <p className="v-page-subtitle">Personal notes tagged by workspace and topic.</p>
          </div>
          <div className="row-gap">
            {(['all', 'gate', 'placement'] as const).map(f => (
              <button key={f} type="button" className={`pill-btn ${noteFilterWs === f ? 'active' : ''}`} onClick={() => setNoteFilterWs(f)}>
                {f === 'all' ? 'All Notes' : f === 'gate' ? 'GATE 2027' : 'Placement'}
              </button>
            ))}
          </div>
        </div>

        <form className="card stack-sm" onSubmit={addNote}>
          <div className="row-gap">
            <FileText size={15} color="var(--accent-blue)" />
            <h3 style={{ margin: 0, fontSize: 15 }}>Create Note</h3>
          </div>
          <div className="grid-3">
            <select className="v-select" value={noteWorkspace} onChange={e => setNoteWorkspace(e.target.value as WorkspaceId)}>
              <option value="gate">GATE 2027</option>
              <option value="placement">Placement</option>
            </select>
            <input className="v-input" placeholder="Topic tag (e.g., SQL, PyTorch, Graphs)" value={noteTopic} onChange={e => setNoteTopic(e.target.value)} />
            <input className="v-input" placeholder="Note title..." value={noteTitle} onChange={e => setNoteTitle(e.target.value)} required />
          </div>
          <textarea className="v-textarea" rows={3} placeholder="Write concise formulas, intuition, or code snippets..." value={noteContent} onChange={e => setNoteContent(e.target.value)} required />
          <div>
            <button type="submit" className="btn btn-sm"><Plus size={13} /> Save Note</button>
          </div>
        </form>

        <div className="grid-2">
          {visibleNotes.length === 0 ? (
            <p className="muted small">No notes saved yet.</p>
          ) : (
            visibleNotes.map(n => (
              <div key={n.id} className="card stack-sm">
                <div className="row-gap" style={{ justifyContent: 'space-between' }}>
                  <div className="row-gap">
                    <span className={`badge ${n.workspace === 'gate' ? 'badge-da' : 'badge-cs'}`}>{n.workspace.toUpperCase()}</span>
                    <span className="tag">{n.topic}</span>
                  </div>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => onUpdateShared(prev => ({ ...prev, notes: prev.notes.filter(it => it.id !== n.id) }))}
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
                <h3 style={{ margin: 0, fontSize: 15 }}>{n.title}</h3>
                <p className="small" style={{ margin: 0, whiteSpace: 'pre-wrap' }}>{n.content}</p>
                <div className="small muted">Updated: {n.updatedAt}</div>
              </div>
            ))
          )}
        </div>
      </div>
    );
  }

  if (view === 'notifications') {
    return (
      <div className="stack-md">
        <div className="v-page-header" style={{ marginBottom: 4 }}>
          <div>
            <h1 className="v-page-title">Unified Notifications</h1>
            <p className="v-page-subtitle">GATE mocks, 1-4-12 revisions, internship deadlines, and weekly reviews.</p>
          </div>
          <button
            type="button"
            className="btn btn-sm btn-secondary"
            onClick={() =>
              onUpdateShared(prev => ({
                ...prev,
                notifications: prev.notifications.map(n => ({ ...n, read: true }))
              }))
            }
          >
            Mark All Read
          </button>
        </div>

        <div className="stack-sm">
          {shared.notifications.map(n => (
            <div
              key={n.id}
              className="card row-gap"
              style={{ justifyContent: 'space-between', opacity: n.read ? 0.7 : 1 }}
            >
              <div className="row-gap">
                <Bell size={16} color={n.workspace === 'placement' ? 'var(--accent-violet)' : 'var(--accent-blue)'} />
                <div>
                  <div style={{ fontWeight: 500 }}>{n.title}</div>
                  <div className="small muted">{n.body}</div>
                </div>
              </div>
              <div className="row-gap">
                {n.targetRoute && (
                  <button
                    type="button"
                    className="btn btn-sm btn-secondary"
                    onClick={() =>
                      onSwitchWorkspace(n.workspace === 'placement' ? 'placement' : 'gate', n.targetRoute)
                    }
                  >
                    Open
                  </button>
                )}
                {!n.read && (
                  <button
                    type="button"
                    className="btn btn-sm"
                    onClick={() =>
                      onUpdateShared(prev => ({
                        ...prev,
                        notifications: prev.notifications.map(it => (it.id === n.id ? { ...it, read: true } : it))
                      }))
                    }
                  >
                    <CheckCircle2 size={13} />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (view === 'analytics') {
    const generateWeeklyReview = async () => {
      setReviewLoading(true);
      const prompt = `Generate a concise, honest Weekly Learning Review based ONLY on these real metrics:
- GATE 2027: ${gateMastered}/${TOPICS.length} topics mastered, ${gateSolved} practice problems solved, ${gateMocks} mocks taken, ${gate.errorLog.filter(e => !e.resolved).length} unresolved errors.
- Placement: Roadmap Day ${placement.currentDay}/180, ${placeDone}/${totalPlaceLessons} lessons completed, ${dsaSolved}/${DSA_PROBLEMS.length} DSA problems solved, ${placement.internships.length} internships tracked.
- Daily shared budget: ${settings.dailyBudgetMin} min (GATE ${settings.gateAllocationMin}m, Placement ${settings.placementAllocationMin}m).
Include: 1) Completed Work, 2) Weak/Pending Areas, 3) Recommended Next Steps, 4) Next Week's Achievable Goals.`;

      const res = await sendAIMessage(prompt, {
        workspace: 'gate',
        mode: 'Revision Mentor',
        lang: settings.aiLang,
        level: settings.aiLevel,
        solvedCount: gateSolved,
        masteredCount: gateMastered,
        mockCount: gateMocks
      });

      onUpdateShared(prev => ({
        ...prev,
        weeklyReviews: [
          {
            id: `rev-${Date.now()}`,
            weekOf: todayISO,
            summary: res.text,
            generatedAt: new Date().toISOString()
          },
          ...prev.weeklyReviews
        ]
      }));
      setReviewLoading(false);
    };

    return (
      <div className="stack-md">
        <div className="v-page-header" style={{ marginBottom: 4 }}>
          <div>
            <h1 className="v-page-title">Cross-Workspace Analytics &amp; Weekly AI Review</h1>
            <p className="v-page-subtitle">GATE and Placement metrics remain strictly isolated and never overwrite each other.</p>
          </div>
          <button type="button" className="btn btn-sm" onClick={generateWeeklyReview} disabled={reviewLoading}>
            <Sparkles size={14} /> {reviewLoading ? 'Generating Review...' : 'Generate Weekly AI Review'}
          </button>
        </div>

        <div className="grid-2">
          <div className="card stack-sm">
            <div className="row-gap">
              <Layers size={16} color="var(--accent-blue)" />
              <h3 style={{ margin: 0, fontSize: 15 }}>GATE 2027 Metrics</h3>
            </div>
            <div className="small">Topics Mastered: <strong>{gateMastered}/{TOPICS.length}</strong></div>
            <div className="small">Problems Solved: <strong>{gateSolved}</strong></div>
            <div className="small">Mocks Attempted: <strong>{gateMocks}</strong></div>
            <div className="small">Active Study Days: <strong>{Object.values(gate.dailyActivity).filter(v => v > 0).length}</strong></div>
          </div>
          <div className="card stack-sm">
            <div className="row-gap">
              <Layers size={16} color="var(--accent-violet)" />
              <h3 style={{ margin: 0, fontSize: 15 }}>Placement Metrics</h3>
            </div>
            <div className="small">Roadmap Lessons: <strong>{placeDone}/{totalPlaceLessons}</strong></div>
            <div className="small">DSA Problems Solved: <strong>{dsaSolved}/{DSA_PROBLEMS.length}</strong></div>
            <div className="small">Internships Tracked: <strong>{placement.internships.length}</strong></div>
            <div className="small">Active Study Days: <strong>{Object.values(placement.dailyActivity).filter(v => v > 0).length}</strong></div>
          </div>
        </div>

        {shared.weeklyReviews.length > 0 && (
          <div className="stack-sm">
            {shared.weeklyReviews.slice(0, 3).map(rv => (
              <div key={rv.id} className="card stack-sm">
                <div className="row-gap" style={{ justifyContent: 'space-between' }}>
                  <strong>Weekly Review — {rv.weekOf}</strong>
                  <span className="badge badge-da">AI Summary</span>
                </div>
                <div className="small" style={{ whiteSpace: 'pre-wrap' }}>{rv.summary}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  // Settings & Data Export
  const handleExport = () => {
    const json = exportVinsiosBackup(gate, placement, shared);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `vinsios-backup-${todayISO}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (parsed.gate) onUpdateGate(() => parsed.gate);
        if (parsed.placement) onUpdatePlacement(() => parsed.placement);
        if (parsed.shared) onUpdateShared(() => parsed.shared);
        alert('VinsiOS backup restored successfully!');
      } catch {
        alert('Invalid VinsiOS backup JSON file.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="stack-md">
      <div className="v-page-header" style={{ marginBottom: 4 }}>
        <div>
          <h1 className="v-page-title">Settings &amp; Personalization</h1>
          <p className="v-page-subtitle">Manage theme, shared 180-min daily study split, AI language, and full data backup.</p>
        </div>
      </div>

      <div className="grid-2">
        <div className="card stack-md">
          <h3 style={{ margin: 0, fontSize: 15 }}>Profile &amp; Workspace Preferences</h3>
          <div className="stack-sm">
            <label className="small muted">Theme</label>
            <select
              className="v-select"
              value={settings.theme}
              onChange={e =>
                onUpdateShared(prev => ({
                  ...prev,
                  settings: { ...prev.settings, theme: e.target.value as 'dark' | 'light' }
                }))
              }
            >
              <option value="dark">Dark (Default)</option>
              <option value="light">Light</option>
            </select>
          </div>
          <div className="stack-sm">
            <label className="small muted">Preferred AI Explanation Language</label>
            <select
              className="v-select"
              value={settings.aiLang}
              onChange={e =>
                onUpdateShared(prev => ({
                  ...prev,
                  settings: { ...prev.settings, aiLang: e.target.value as 'tenglish' | 'english' | 'telugu' }
                }))
              }
            >
              <option value="english">English</option>
              <option value="tenglish">Telugu-English (Tenglish)</option>
              <option value="telugu">Telugu Script (తెలుగు)</option>
            </select>
          </div>
          <div className="stack-sm">
            <label className="small muted">GATE Primary Paper</label>
            <select
              className="v-select"
              value={settings.gatePrimaryPaper}
              onChange={e =>
                onUpdateShared(prev => ({
                  ...prev,
                  settings: { ...prev.settings, gatePrimaryPaper: e.target.value as 'DA' | 'CS' }
                }))
              }
            >
              <option value="DA">GATE DA (Data Science &amp; AI)</option>
              <option value="CS">GATE CS (Computer Science)</option>
            </select>
          </div>
          <div className="stack-sm">
            <label className="small muted">Primary Career Role</label>
            <select
              className="v-select"
              value={settings.primaryCareerRole}
              onChange={e =>
                onUpdateShared(prev => ({
                  ...prev,
                  settings: { ...prev.settings, primaryCareerRole: e.target.value as 'AI/ML Engineer' | 'SDE' }
                }))
              }
            >
              <option value="AI/ML Engineer">AI/ML Engineer</option>
              <option value="SDE">Software Development Engineer (SDE)</option>
            </select>
          </div>
        </div>

        <div className="card stack-md">
          <h3 style={{ margin: 0, fontSize: 15 }}>Shared Daily Time Budget ({settings.dailyBudgetMin} min)</h3>
          <div className="stack-sm">
            <div className="row-gap small" style={{ justifyContent: 'space-between' }}>
              <span>GATE 2027 Allocation: <strong>{settings.gateAllocationMin} min</strong></span>
              <span>Placement Allocation: <strong>{settings.placementAllocationMin} min</strong></span>
            </div>
            <input
              type="range"
              min={30}
              max={settings.dailyBudgetMin - 30}
              step={15}
              value={settings.gateAllocationMin}
              onChange={e => {
                const gateMin = Number(e.target.value);
                onUpdateShared(prev => ({
                  ...prev,
                  settings: {
                    ...prev.settings,
                    gateAllocationMin: gateMin,
                    placementAllocationMin: prev.settings.dailyBudgetMin - gateMin
                  }
                }));
              }}
            />
          </div>

          <h3 style={{ margin: '8px 0 0', fontSize: 15 }}>AI Configuration (Local / BYOK)</h3>
          <p className="small muted" style={{ margin: 0 }}>
            In production, set <code>GEMINI_API_KEY</code> on the server. For local Vite dev, optionally store a key in your browser:
          </p>
          <div className="row-gap">
            <input
              type="password"
              className="v-input"
              placeholder="AIza... (optional local Gemini API key)"
              value={localKeyDraft}
              onChange={e => setLocalKeyDraft(e.target.value)}
            />
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => {
                localStorage.setItem('gate_gemini_key', localKeyDraft.trim());
                setKeySavedMsg(getEffectiveGeminiKey() ? 'Saved locally!' : 'Cleared');
                setTimeout(() => setKeySavedMsg(''), 2000);
              }}
            >
              Save
            </button>
          </div>
          {keySavedMsg && <span className="small" style={{ color: 'var(--success)' }}>{keySavedMsg}</span>}

          <h3 style={{ margin: '8px 0 0', fontSize: 15 }}>Device PIN &amp; Cross-Device Sync Key</h3>
          <p className="small muted" style={{ margin: 0 }}>
            Use the <strong>same PIN</strong> on both your laptop and mobile. Generate &amp; copy your Sync Key here, then choose <em>Use Key (Other Device)</em> on your second device.
          </p>
          <div className="row-gap" style={{ flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => {
                const auth = loadStoredPinAuth();
                if (!auth) {
                  setSyncKeyPreview('No PIN set on this device yet. Lock & create a PIN first.');
                  return;
                }
                const key = buildSyncKeyFromCurrentState(auth, true);
                setSyncKeyPreview(key);
                if (navigator.clipboard) {
                  navigator.clipboard.writeText(key).catch(() => {});
                  setSyncKeyCopied(true);
                  setTimeout(() => setSyncKeyCopied(false), 2000);
                }
              }}
            >
              {syncKeyCopied ? <Check size={13} /> : <KeyRound size={13} />}
              {syncKeyCopied ? 'Sync Key Copied!' : 'Generate & Copy Sync Key'}
            </button>
            <button
              type="button"
              className="btn btn-sm btn-secondary"
              onClick={() => {
                clearLocalPinAuth();
                window.location.reload();
              }}
            >
              Reset Device PIN
            </button>
          </div>
          {syncKeyPreview && (
            <div className="row-gap" style={{ alignItems: 'stretch' }}>
              <textarea
                readOnly
                className="v-textarea"
                rows={2}
                value={syncKeyPreview}
                style={{ fontFamily: 'monospace', fontSize: 11 }}
              />
              <button
                type="button"
                className="btn btn-sm btn-secondary"
                onClick={() => {
                  navigator.clipboard?.writeText(syncKeyPreview).catch(() => {});
                  setSyncKeyCopied(true);
                  setTimeout(() => setSyncKeyCopied(false), 2000);
                }}
              >
                <Copy size={13} />
              </button>
            </div>
          )}

          <h3 style={{ margin: '8px 0 0', fontSize: 15 }}>Data Backup &amp; Restore</h3>
          <div className="row-gap">
            <button type="button" className="btn btn-sm btn-secondary" onClick={handleExport}>
              <Download size={13} /> Export VinsiOS JSON
            </button>
            <label className="btn btn-sm btn-secondary" style={{ cursor: 'pointer' }}>
              <Upload size={13} /> Restore JSON
              <input type="file" accept=".json" hidden onChange={handleImport} />
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};
