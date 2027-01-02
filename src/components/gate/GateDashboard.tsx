import React from 'react';
import { Calendar, CheckCircle2, ChevronLeft, ChevronRight, Flame, RotateCcw, Target, Play, Sparkles } from 'lucide-react';
import { TOPICS } from '../../data/topics';
import { DAILY_STUDY_PLAN, MARKS_PLAN, getDayPlanByISO, getDayPlanByNumber } from '../../data/roadmap';
import { GateProgressState, ActiveRoute } from '../../types';
import { getExamCountdowns, getTodayISO } from '../../store/vinsiosStore';
import { StudyCalendar } from '../StudyCalendar';

interface Props {
  mode: 'dashboard' | 'mission';
  gate: GateProgressState;
  primaryPaper: 'DA' | 'CS';
  onUpdateGate: (updater: (prev: GateProgressState) => GateProgressState) => void;
  onJumpToTopic: (topicId: string, subtab?: 'practice' | 'theory' | 'visual' | 'tricks') => void;
  onStartMock: (mockId: string) => void;
  onNavigate: (route: ActiveRoute) => void;
}

export const GateDashboard: React.FC<Props> = ({
  mode,
  gate,
  primaryPaper,
  onUpdateGate,
  onJumpToTopic,
  onStartMock,
  onNavigate
}) => {
  const { csDays, daDays } = getExamCountdowns();
  const todayISO = getTodayISO();

  const masteredCount = Object.values(gate.completedTopics).filter(Boolean).length;
  const masteryPct = Math.round((masteredCount / TOPICS.length) * 100);
  const solvedCount = Object.values(gate.solvedProblems).filter(Boolean).length;

  // Calculate current streak from dailyActivity
  let streak = 0;
  for (let i = 0; i < 60; i++) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    if ((gate.dailyActivity[iso] || 0) > 0) {
      streak++;
    } else if (i > 0) {
      break;
    }
  }

  // 1-4-12 Spaced Repetition Queue
  const revisionItems = TOPICS.map(t => {
    const studied = gate.topicStudiedDates[t.id];
    if (!studied) return null;
    const daysSince = Math.floor((new Date(todayISO).getTime() - new Date(studied).getTime()) / 86400000);
    const doneOn = gate.completedRevisions[t.id];
    if (doneOn === todayISO) return { topic: t, status: 'completed' as const, daysSince };
    if (daysSince === 1 || daysSince === 4 || daysSince === 12) return { topic: t, status: 'due' as const, daysSince };
    if (daysSince > 12) return { topic: t, status: 'overdue' as const, daysSince };
    return { topic: t, status: 'upcoming' as const, daysSince };
  }).filter(Boolean) as { topic: typeof TOPICS[number]; status: 'due' | 'overdue' | 'upcoming' | 'completed'; daysSince: number }[];

  const dueRevisions = revisionItems.filter(r => r.status === 'due' || r.status === 'overdue');

  // 47-Day Heatmap (30 Dec 2026 -> 14 Feb 2027)
  const heatmapDays = Array.from({ length: 47 }, (_, i) => {
    const d = new Date(2026, 11, 30 + i);
    const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    return { iso, count: gate.dailyActivity[iso] || 0 };
  });

  const diagTotal = MARKS_PLAN.reduce((sum, r) => sum + (Number(gate.diagScores[r.id]) || 0), 0);
  const stillNeededTotal = MARKS_PLAN.reduce((sum, r) => sum + Math.max(0, r.aim - (Number(gate.diagScores[r.id]) || 0)), 0);

  const todayPlan = getDayPlanByISO(todayISO);
  const currentPlanDay = Math.max(1, Math.min(DAILY_STUDY_PLAN.length, gate.currentPlanDay || todayPlan.dayNumber));
  const activeDayPlan = getDayPlanByNumber(currentPlanDay);
  const completedDaysMap = gate.completedPlanDays || {};
  const isCurrentDayDone = Boolean(completedDaysMap[currentPlanDay]);
  const completedDaysCount = Object.values(completedDaysMap).filter(Boolean).length;

  const toggleMission = (id: string) => {
    onUpdateGate(prev => ({
      ...prev,
      missions: { ...prev.missions, [id]: !prev.missions[id] },
      dailyActivity: { ...prev.dailyActivity, [todayISO]: (prev.dailyActivity[todayISO] || 0) + 1 }
    }));
  };

  const setPlanDay = (dayNum: number) => {
    const clamped = Math.max(1, Math.min(DAILY_STUDY_PLAN.length, dayNum));
    onUpdateGate(prev => ({ ...prev, currentPlanDay: clamped, lastPlanSyncDate: todayISO }));
  };

  const completeDayAndAdvance = () => {
    onUpdateGate(prev => {
      const nextCompleted = { ...(prev.completedPlanDays || {}), [currentPlanDay]: true };
      const nextMissions = { ...prev.missions };
      activeDayPlan.tasks.forEach(t => {
        nextMissions[t.id] = true;
      });
      const nextDay = currentPlanDay < DAILY_STUDY_PLAN.length ? currentPlanDay + 1 : currentPlanDay;
      return {
        ...prev,
        missions: nextMissions,
        completedPlanDays: nextCompleted,
        currentPlanDay: nextDay,
        dailyActivity: { ...prev.dailyActivity, [todayISO]: (prev.dailyActivity[todayISO] || 0) + 2 }
      };
    });
  };

  const markRevisionDone = (topicId: string) => {
    onUpdateGate(prev => ({
      ...prev,
      completedRevisions: { ...prev.completedRevisions, [topicId]: todayISO },
      dailyActivity: { ...prev.dailyActivity, [todayISO]: (prev.dailyActivity[todayISO] || 0) + 1 }
    }));
  };

  return (
    <div className="stack-md">
      <div className="v-page-header" style={{ marginBottom: 4 }}>
        <div>
          <h1 className="v-page-title">
            {mode === 'mission' ? "Today's GATE Mission" : 'GATE 2027 Dashboard'}
          </h1>
          <p className="v-page-subtitle">
            Primary: <strong>GATE {primaryPaper}</strong> (14 Feb 2027) • Secondary: <strong>GATE {primaryPaper === 'DA' ? 'CS' : 'DA'}</strong> (6–7 Feb 2027)
          </p>
        </div>
        <div className="row-gap">
          <button type="button" className="btn btn-secondary btn-sm" onClick={() => onNavigate('gate-practice')}>
            <Target size={14} /> Open Practice Arena
          </button>
          <button type="button" className="btn btn-sm" onClick={() => onStartMock('mock1')}>
            <Play size={14} /> Start DA Mock 1
          </button>
        </div>
      </div>

      {/* Top KPI Summary */}
      <div className="grid-4">
        <div className="card">
          <div className="kpi-label">GATE DA Countdown</div>
          <div className="kpi-value" style={{ color: 'var(--accent-blue)' }}>{daDays} days</div>
          <div className="small muted">14 Feb 2027 • {primaryPaper === 'DA' ? 'Primary Paper' : 'Secondary'}</div>
        </div>
        <div className="card">
          <div className="kpi-label">GATE CS Countdown</div>
          <div className="kpi-value" style={{ color: 'var(--accent-violet)' }}>{csDays} days</div>
          <div className="small muted">6–7 Feb 2027 • {primaryPaper === 'CS' ? 'Primary Paper' : 'Secondary'}</div>
        </div>
        <div className="card">
          <div className="kpi-label">Topic Auto-Mastery</div>
          <div className="kpi-value">{masteryPct}%</div>
          <div className="small muted">{masteredCount}/{TOPICS.length} topics • {solvedCount} solved</div>
        </div>
        <div className="card">
          <div className="kpi-label">Streak &amp; Due Revisions</div>
          <div className="kpi-value row-gap">
            <Flame size={20} color="var(--warning)" /> {streak}d
            <span className="tag tag-warn" style={{ marginLeft: 6 }}>{dueRevisions.length} due</span>
          </div>
          <div className="small muted">1-4-12 Spaced Repetition</div>
        </div>
      </div>

      {/* Today's Mission (Dynamic Day-by-Day Plan) */}
      <div className="card">
        <div className="row-gap" style={{ justifyContent: 'space-between', flexWrap: 'wrap', marginBottom: 10 }}>
          <div>
            <div className="row-gap" style={{ flexWrap: 'wrap', marginBottom: 4 }}>
              <span className="badge badge-da">Day {activeDayPlan.dayNumber} / {DAILY_STUDY_PLAN.length}</span>
              <span className="tag tag-must">{activeDayPlan.weekLabel}</span>
              <span className="tag tag-blue">{activeDayPlan.primarySubject}</span>
              {activeDayPlan.iso === todayISO && <span className="tag tag-easy">Today</span>}
              {isCurrentDayDone && <span className="tag tag-ok">✓ Day Completed</span>}
            </div>
            <h3 style={{ margin: 0, fontSize: 15 }}>
              Today's Plan ({activeDayPlan.iso}): {activeDayPlan.primarySubject}
            </h3>
            <p className="small muted" style={{ margin: '2px 0 0' }}>
              120-Min Method: <strong>0–55m Concept</strong> → <strong>55–105m PYQ/Practice</strong> → <strong>105–120m Active Recall</strong> (&lt;60% accuracy ⇒ repair next day) • {completedDaysCount}/47 days done
            </p>
          </div>
          <div className="row-gap" style={{ flexWrap: 'wrap' }}>
            {currentPlanDay !== todayPlan.dayNumber && (
              <button
                type="button"
                className="btn btn-sm btn-secondary"
                onClick={() => setPlanDay(todayPlan.dayNumber)}
                title="Jump to Today's Date Plan"
              >
                Today (D{todayPlan.dayNumber})
              </button>
            )}
            <button
              type="button"
              className="btn btn-sm btn-secondary"
              disabled={currentPlanDay <= 1}
              onClick={() => setPlanDay(currentPlanDay - 1)}
              title="Previous Day"
            >
              <ChevronLeft size={14} /> Prev
            </button>
            <button
              type="button"
              className="btn btn-sm btn-secondary"
              disabled={currentPlanDay >= DAILY_STUDY_PLAN.length}
              onClick={() => setPlanDay(currentPlanDay + 1)}
              title="Next Day"
            >
              Next <ChevronRight size={14} />
            </button>
            <span className="badge badge-da">
              {activeDayPlan.tasks.filter(t => gate.missions[t.id]).length}/{activeDayPlan.tasks.length} Tasks
            </span>
          </div>
        </div>

        <div className="stack-sm">
          {activeDayPlan.tasks.map((m, idx) => {
            const done = Boolean(gate.missions[m.id]);
            return (
              <div
                key={m.id}
                className="v-card-elevated row-gap"
                style={{ justifyContent: 'space-between', opacity: done ? 0.72 : 1, flexWrap: 'wrap' }}
              >
                <div className="row-gap" style={{ flex: 1 }}>
                  <input
                    type="checkbox"
                    checked={done}
                    onChange={() => toggleMission(m.id)}
                    style={{ width: 16, height: 16, cursor: 'pointer' }}
                  />
                  <div>
                    <div style={{ fontWeight: 500, textDecoration: done ? 'line-through' : 'none' }}>
                      {idx + 1}. {m.title}
                    </div>
                    <div className="row-gap small muted" style={{ marginTop: 2 }}>
                      <span className="tag tag-must">{m.tag}</span>
                      <span>Est. {m.durationMin} min</span>
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  className="btn btn-sm btn-secondary"
                  onClick={() => {
                    if (m.action === 'mock') onStartMock(m.target);
                    else if (m.action === 'resource') onNavigate('gate-resources');
                    else onJumpToTopic(m.target);
                  }}
                >
                  Open
                </button>
              </div>
            );
          })}
        </div>

        <div className="row-gap" style={{ justifyContent: 'space-between', flexWrap: 'wrap', marginTop: 12, paddingTop: 10, borderTop: '1px solid var(--border)' }}>
          <span className="small muted">
            Finished Day {activeDayPlan.dayNumber}? Mark it complete to unlock Day {Math.min(DAILY_STUDY_PLAN.length, activeDayPlan.dayNumber + 1)}!
          </span>
          <button
            type="button"
            className="btn btn-sm"
            onClick={completeDayAndAdvance}
          >
            <CheckCircle2 size={14} />{' '}
            {currentPlanDay < DAILY_STUDY_PLAN.length
              ? `Complete Day ${currentPlanDay} & Advance to Day ${currentPlanDay + 1} →`
              : 'Mark Final Exam Day Complete ✓'}
          </button>
        </div>
      </div>

      {mode === 'dashboard' && (
        <>
          <div className="grid-2">
            {/* 1-4-12 Spaced Repetition */}
            <div className="card">
              <div className="row-gap" style={{ justifyContent: 'space-between', marginBottom: 10 }}>
                <div className="row-gap">
                  <RotateCcw size={16} color="var(--accent-blue)" />
                  <h3 style={{ margin: 0, fontSize: 15 }}>1-4-12 Spaced Repetition</h3>
                </div>
                <span className="tag tag-blue">{dueRevisions.length} Due / Overdue</span>
              </div>
              {revisionItems.length === 0 ? (
                <p className="muted small">
                  Solve a problem in Practice Arena to automatically schedule Day-1, Day-4, and Day-12 revisions.
                </p>
              ) : (
                <div className="stack-sm">
                  {revisionItems.slice(0, 6).map(({ topic, status, daysSince }) => (
                    <div key={topic.id} className="v-card-elevated row-gap" style={{ justifyContent: 'space-between' }}>
                      <div>
                        <div style={{ fontWeight: 500 }}>{topic.title}</div>
                        <div className="small muted">Studied {daysSince}d ago</div>
                      </div>
                      <div className="row-gap">
                        <span
                          className={`tag ${
                            status === 'completed'
                              ? 'tag-ok'
                              : status === 'overdue'
                              ? 'tag-danger'
                              : status === 'due'
                              ? 'tag-warn'
                              : ''
                          }`}
                        >
                          {status}
                        </span>
                        <button type="button" className="btn btn-sm btn-secondary" onClick={() => onJumpToTopic(topic.id, 'tricks')}>
                          Revise
                        </button>
                        {status !== 'completed' && (
                          <button type="button" className="btn btn-sm" onClick={() => markRevisionDone(topic.id)}>
                            <CheckCircle2 size={13} />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* 47-Day Consistency Heatmap */}
            <div className="card">
              <div className="row-gap" style={{ justifyContent: 'space-between', marginBottom: 10 }}>
                <div className="row-gap">
                  <Sparkles size={16} color="var(--accent-violet)" />
                  <h3 style={{ margin: 0, fontSize: 15 }}>47-Day Consistency Heatmap</h3>
                </div>
                <span className="small muted">30 Dec 2026 – 14 Feb 2027</span>
              </div>
              <div className="heatmap-grid" style={{ marginBottom: 12 }}>
                {heatmapDays.map(d => {
                  const lvl = d.count >= 5 ? 'l3' : d.count >= 2 ? 'l2' : d.count >= 1 ? 'l1' : '';
                  return (
                    <div
                      key={d.iso}
                      className={`heat-cell ${lvl}`}
                      title={`${d.iso}: ${d.count} actions`}
                    />
                  );
                })}
              </div>
              <div className="row-gap small muted" style={{ justifyContent: 'space-between' }}>
                <span>Active Days: <strong>{Object.values(gate.dailyActivity).filter(v => v > 0).length}</strong></span>
                <span>Questions Solved: <strong>{solvedCount}</strong></span>
                <span>Today: <strong>{gate.dailyActivity[todayISO] || 0} pts</strong></span>
              </div>
            </div>
          </div>

          {/* Interactive Study Calendar */}
          <div className="card">
            <div className="row-gap" style={{ marginBottom: 10 }}>
              <Calendar size={16} color="var(--accent-blue)" />
              <h3 style={{ margin: 0, fontSize: 15 }}>GATE Study Calendar</h3>
            </div>
            <StudyCalendar
              todayISO={todayISO}
              dailyActivity={gate.dailyActivity}
              completedPlanDays={completedDaysMap}
              activePlanDay={currentPlanDay}
              onSelectPlanDay={setPlanDay}
              onJumpTopic={(id: string) => onJumpToTopic(id)}
              onStartMock={onStartMock}
            />
          </div>

          {/* DA Marks-Target Strategy */}
          <div className="card">
            <div className="row-gap" style={{ justifyContent: 'space-between', marginBottom: 12 }}>
              <div>
                <h3 style={{ margin: 0, fontSize: 15 }}>GATE DA Marks Strategy &amp; Diagnostic Tracker</h3>
                <p className="small muted" style={{ margin: '2px 0 0' }}>
                  Update your real diagnostic scores below. Current total: <strong>{diagTotal}</strong> | Gap to target: <strong>{stillNeededTotal}</strong>
                </p>
              </div>
              <span className="badge badge-da">Target: {gate.targetMarksDA}+ Marks</span>
            </div>
            <div className="v-table-wrap">
              <table className="v-table">
                <thead>
                  <tr>
                    <th>Subject Area</th>
                    <th>Available</th>
                    <th>Target Aim</th>
                    <th>Your Diagnostic</th>
                    <th>Gap</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {MARKS_PLAN.map(row => {
                    const diag = Number(gate.diagScores[row.id]) || 0;
                    const gap = Math.max(0, row.aim - diag);
                    return (
                      <tr key={row.id}>
                        <td><strong>{row.area}</strong></td>
                        <td>{row.available}M</td>
                        <td>{row.aim}M</td>
                        <td style={{ width: 120 }}>
                          <input
                            type="number"
                            min={0}
                            max={row.available}
                            className="v-input"
                            style={{ padding: '4px 8px', width: 84 }}
                            placeholder="0"
                            value={gate.diagScores[row.id] || ''}
                            onChange={e =>
                              onUpdateGate(prev => ({
                                ...prev,
                                diagScores: { ...prev.diagScores, [row.id]: e.target.value }
                              }))
                            }
                          />
                        </td>
                        <td>
                          <span className={`tag ${gap === 0 ? 'tag-ok' : 'tag-warn'}`}>{gap}M</span>
                        </td>
                        <td>
                          <button
                            type="button"
                            className="btn btn-sm btn-secondary"
                            onClick={() => onJumpToTopic(row.topicId)}
                          >
                            Practice
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
