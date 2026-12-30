import React from 'react';
import { Briefcase, CheckCircle2, Clock, Code2, Cpu, FolderGit2, Rocket, Sparkles } from 'lucide-react';
import { DAILY_ENGINE_TEMPLATE, DSA_PROBLEMS, PLACEMENT_ROADMAP, PORTFOLIO_PROJECTS } from '../../data/placementData';
import { ActiveRoute, PlacementState, SharedSettingsState, TaskStatus } from '../../types';
import { getTodayISO } from '../../store/vinsiosStore';

interface Props {
  placement: PlacementState;
  settings: SharedSettingsState;
  onUpdatePlacement: (updater: (prev: PlacementState) => PlacementState) => void;
  onNavigate: (route: ActiveRoute) => void;
  onAskCareerAI: (prompt: string) => void;
}

const SKILL_KEYS = [
  { id: 'python', label: 'Python Proficiency' },
  { id: 'dsa', label: 'DSA Progress' },
  { id: 'math', label: 'Maths & Statistics' },
  { id: 'ml', label: 'Machine Learning' },
  { id: 'dl', label: 'Deep Learning' },
  { id: 'genai', label: 'Generative AI' },
  { id: 'backend', label: 'Backend (FastAPI/SQL)' },
  { id: 'mlops', label: 'Deployment & MLOps' }
];

export const PlacementDashboard: React.FC<Props> = ({
  placement,
  settings,
  onUpdatePlacement,
  onNavigate,
  onAskCareerAI
}) => {
  const todayISO = getTodayISO();
  const currentPhase =
    PLACEMENT_ROADMAP.find(p => placement.currentDay >= p.startDay && placement.currentDay <= p.endDay) ||
    PLACEMENT_ROADMAP[0];

  const totalLessons = PLACEMENT_ROADMAP.reduce((s, p) => s + p.lessons.length, 0);
  const completedLessonsCount = Object.values(placement.completedLessons).filter(Boolean).length;
  const overallPct = Math.round((completedLessonsCount / Math.max(1, totalLessons)) * 100);

  const dsaSolvedCount = Object.values(placement.solvedDsaProblems).filter(Boolean).length;
  const projectsTracked = PORTFOLIO_PROJECTS.filter(p => {
    const prog = placement.projects[p.id];
    return prog && Object.values(prog.completedTasks).some(Boolean);
  }).length;

  // Scale daily engine blocks proportionally to Placement's share of the 180-min shared budget
  const placeBudget = settings.placementAllocationMin;
  const scaleFactor = placeBudget / 180;

  const cycleTaskStatus = (blockId: string) => {
    const order: TaskStatus[] = ['not_started', 'in_progress', 'completed', 'skipped'];
    const curr = placement.dailyTaskStatuses[`${todayISO}_${blockId}`] || 'not_started';
    const next = order[(order.indexOf(curr) + 1) % order.length];
    onUpdatePlacement(prev => ({
      ...prev,
      dailyTaskStatuses: { ...prev.dailyTaskStatuses, [`${todayISO}_${blockId}`]: next },
      dailyActivity:
        next === 'completed'
          ? { ...prev.dailyActivity, [todayISO]: (prev.dailyActivity[todayISO] || 0) + 1 }
          : prev.dailyActivity
    }));
  };

  return (
    <div className="stack-md">
      <div className="v-page-header" style={{ marginBottom: 4 }}>
        <div>
          <h1 className="v-page-title">Placement &amp; Career OS</h1>
          <p className="v-page-subtitle">
            Welcome back, <strong>{settings.profile.name}</strong> ({settings.profile.degree}, {settings.profile.college}) • Target: <strong>{settings.primaryCareerRole}</strong>
          </p>
        </div>
        <div className="row-gap">
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => onNavigate('place-roadmap')}
          >
            <Rocket size={14} /> Open 180-Day Roadmap
          </button>
          <button
            type="button"
            className="btn btn-violet btn-sm"
            onClick={() => onAskCareerAI(`Create my actionable study plan for Roadmap Day ${placement.currentDay} within my ${placeBudget}-minute Placement budget.`)}
          >
            <Sparkles size={14} /> Ask Career AI
          </button>
        </div>
      </div>

      {/* Top KPI Cards */}
      <div className="grid-4">
        <div className="card">
          <div className="kpi-label">Current Phase</div>
          <div className="kpi-value" style={{ fontSize: 18 }}>Phase {currentPhase.phaseNumber} / 6</div>
          <div className="small muted">{currentPhase.daysRange} • Day {placement.currentDay}/180</div>
        </div>
        <div className="card">
          <div className="kpi-label">Roadmap Progress</div>
          <div className="kpi-value" style={{ color: 'var(--accent-violet)' }}>{overallPct}%</div>
          <div className="small muted">{completedLessonsCount}/{totalLessons} lessons completed</div>
        </div>
        <div className="card">
          <div className="kpi-label">DSA &amp; Projects</div>
          <div className="kpi-value">{dsaSolvedCount}/{DSA_PROBLEMS.length}</div>
          <div className="small muted">{projectsTracked}/{PORTFOLIO_PROJECTS.length} portfolio projects active</div>
        </div>
        <div className="card">
          <div className="kpi-label">Daily Shared Budget</div>
          <div className="kpi-value row-gap">
            <Clock size={18} color="var(--accent-violet)" /> {placeBudget}m
          </div>
          <div className="small muted">of {settings.dailyBudgetMin}m total (GATE: {settings.gateAllocationMin}m)</div>
        </div>
      </div>

      {/* Today's Daily Learning Engine */}
      <div className="card">
        <div className="row-gap" style={{ justifyContent: 'space-between', marginBottom: 12, flexWrap: 'wrap' }}>
          <div>
            <h3 style={{ margin: 0, fontSize: 15 }}>Daily Learning Engine (Scaled to {placeBudget} min/day)</h3>
            <p className="small muted" style={{ margin: '2px 0 0' }}>
              Click status pill to cycle: Not Started → In Progress → Completed → Skipped. Never exceeds your shared daily budget.
            </p>
          </div>
          <div className="row-gap">
            <button
              type="button"
              className="btn btn-sm btn-secondary"
              onClick={() => onUpdatePlacement(prev => ({ ...prev, currentDay: Math.max(1, prev.currentDay - 1) }))}
            >
              -1 Day
            </button>
            <span className="badge badge-cs">Day {placement.currentDay}</span>
            <button
              type="button"
              className="btn btn-sm btn-secondary"
              onClick={() => onUpdatePlacement(prev => ({ ...prev, currentDay: Math.min(180, prev.currentDay + 1) }))}
            >
              +1 Day
            </button>
          </div>
        </div>

        <div className="stack-sm">
          {DAILY_ENGINE_TEMPLATE.map(block => {
            const allocatedMin = Math.max(5, Math.round(block.defaultMinutes * scaleFactor));
            const status = placement.dailyTaskStatuses[`${todayISO}_${block.id}`] || 'not_started';
            return (
              <div key={block.id} className="v-card-elevated row-gap" style={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
                <div>
                  <div style={{ fontWeight: 500 }}>{block.label}</div>
                  <div className="small muted">{block.category} • {allocatedMin} min</div>
                </div>
                <div className="row-gap">
                  <button
                    type="button"
                    className={`pill-btn ${
                      status === 'completed'
                        ? 'quiz-ok'
                        : status === 'in_progress'
                        ? 'active'
                        : ''
                    }`}
                    onClick={() => cycleTaskStatus(block.id)}
                  >
                    {status === 'completed' && <CheckCircle2 size={12} />}
                    {status.replace('_', ' ')}
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm btn-secondary"
                    onClick={() => onNavigate(block.targetRoute)}
                  >
                    Launch
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Honest Skill Self-Assessment & Progress Overview */}
      <div className="grid-2">
        <div className="card stack-sm">
          <div>
            <h3 style={{ margin: 0, fontSize: 15 }}>Skill Baseline &amp; Readiness Assessment</h3>
            <p className="small muted" style={{ margin: '2px 0 0' }}>
              Set your honest current baseline (0–100%). No fake skill levels are assigned automatically.
            </p>
          </div>
          {SKILL_KEYS.map(sk => {
            const val = placement.skillAssessment[sk.id] ?? 0;
            return (
              <div key={sk.id} className="stack-sm" style={{ gap: 4 }}>
                <div className="row-gap small" style={{ justifyContent: 'space-between' }}>
                  <span>{sk.label}</span>
                  <strong>{val}%</strong>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  step={5}
                  value={val}
                  onChange={e =>
                    onUpdatePlacement(prev => ({
                      ...prev,
                      skillAssessment: { ...prev.skillAssessment, [sk.id]: Number(e.target.value) }
                    }))
                  }
                />
              </div>
            );
          })}
        </div>

        <div className="card stack-sm">
          <h3 style={{ margin: 0, fontSize: 15 }}>180-Day Career Milestones</h3>
          <div className="stack-sm">
            {PLACEMENT_ROADMAP.map(ph => {
              const done = ph.lessons.filter(l => placement.completedLessons[l.id]).length;
              const pct = Math.round((done / ph.lessons.length) * 100);
              return (
                <div key={ph.id} className="v-card-elevated stack-sm" style={{ gap: 6 }}>
                  <div className="row-gap" style={{ justifyContent: 'space-between' }}>
                    <strong className="small">{ph.title}</strong>
                    <span className="badge badge-cs">{ph.daysRange}</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill violet" style={{ width: `${pct}%` }} />
                  </div>
                  <div className="row-gap small muted" style={{ justifyContent: 'space-between' }}>
                    <span>Milestone: {ph.milestoneProject}</span>
                    <span>{done}/{ph.lessons.length}</span>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="row-gap" style={{ flexWrap: 'wrap', marginTop: 4 }}>
            <button type="button" className="btn btn-sm btn-secondary" onClick={() => onNavigate('place-dsa')}>
              <Code2 size={13} /> DSA Lab
            </button>
            <button type="button" className="btn btn-sm btn-secondary" onClick={() => onNavigate('place-projects')}>
              <FolderGit2 size={13} /> Project Studio
            </button>
            <button type="button" className="btn btn-sm btn-secondary" onClick={() => onNavigate('place-internships')}>
              <Briefcase size={13} /> Internships
            </button>
            <button type="button" className="btn btn-sm btn-secondary" onClick={() => onNavigate('place-aiml')}>
              <Cpu size={13} /> AI/ML Hub
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
