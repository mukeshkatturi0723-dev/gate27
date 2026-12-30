import React, { useState } from 'react';
import { CheckCircle2, RotateCcw, TrendingUp, AlertTriangle } from 'lucide-react';
import { DA_ROADMAP, CS_ROADMAP, WEEKLY_TIMELINE, SC_ADMISSION } from '../../data/roadmap';
import { TOPICS } from '../../data/topics';
import { GateProgressState } from '../../types';
import { getTodayISO } from '../../store/vinsiosStore';

interface Props {
  view: 'roadmap' | 'revision' | 'analytics';
  gate: GateProgressState;
  onUpdateGate: (updater: (prev: GateProgressState) => GateProgressState) => void;
  onJumpToTopic: (topicId: string, subtab?: 'practice' | 'theory' | 'visual' | 'tricks') => void;
}

export const GateRoadmapAndRevision: React.FC<Props> = ({
  view,
  gate,
  onUpdateGate,
  onJumpToTopic
}) => {
  const [paper, setPaper] = useState<'DA' | 'CS'>('DA');
  const todayISO = getTodayISO();

  if (view === 'roadmap') {
    const items = paper === 'DA' ? DA_ROADMAP : CS_ROADMAP;
    return (
      <div className="stack-md">
        <div className="v-page-header" style={{ marginBottom: 4 }}>
          <div>
            <h1 className="v-page-title">GATE 2027 Preparation Roadmap</h1>
            <p className="v-page-subtitle">
              Prioritized by marks weightage and ease of scoring.
            </p>
          </div>
          <div className="row-gap">
            <button type="button" className={`pill-btn ${paper === 'DA' ? 'active' : ''}`} onClick={() => setPaper('DA')}>
              GATE DA (Primary)
            </button>
            <button type="button" className={`pill-btn ${paper === 'CS' ? 'active' : ''}`} onClick={() => setPaper('CS')}>
              GATE CS (Secondary)
            </button>
          </div>
        </div>

        <div className="card">
          <h3 style={{ margin: '0 0 12px', fontSize: 15 }}>7-Week Execution Timeline</h3>
          <div className="stack-sm">
            {WEEKLY_TIMELINE.map((w, i) => (
              <div key={i} className="v-card-elevated row-gap" style={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
                <div>
                  <div className="row-gap">
                    <span className="badge badge-da">{w.dates}</span>
                    <strong>{w.phase}</strong>
                  </div>
                  <div className="small muted" style={{ marginTop: 4 }}>{w.work} • Test: {w.test}</div>
                </div>
                <button type="button" className="btn btn-sm btn-secondary" onClick={() => onJumpToTopic(w.topicId)}>
                  Open Topic
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="grid-2">
          {items.map(item => (
            <div key={item.rank} className="card stack-sm">
              <div className="row-gap" style={{ justifyContent: 'space-between' }}>
                <strong>#{item.rank} {item.subject}</strong>
                <span className="tag tag-must">{item.marks} • {item.difficulty}</span>
              </div>
              <div className="small">
                <strong>MUST:</strong> {item.must.join(' • ')}
              </div>
              <div className="small muted">
                <strong>SHOULD:</strong> {item.should.join(' • ')}
              </div>
              <div className="row-gap" style={{ flexWrap: 'wrap', marginTop: 4 }}>
                {item.topicIds.map(tid => (
                  <button key={tid} type="button" className="btn btn-sm btn-secondary" onClick={() => onJumpToTopic(tid)}>
                    Open {tid}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="card stack-sm">
          <h3 style={{ margin: 0, fontSize: 15 }}>Admission &amp; Qualifying Strategy</h3>
          <ul className="small muted" style={{ margin: 0, paddingLeft: 18 }}>
            {SC_ADMISSION.points.map((pt, i) => (
              <li key={i} style={{ marginBottom: 4 }}>{pt}</li>
            ))}
          </ul>
        </div>
      </div>
    );
  }

  if (view === 'revision') {
    return (
      <div className="stack-md">
        <div className="v-page-header" style={{ marginBottom: 4 }}>
          <div>
            <h1 className="v-page-title">Revision Vault &amp; Error Log</h1>
            <p className="v-page-subtitle">
              1-4-12 Spaced Repetition schedule and automatic mistake tracker.
            </p>
          </div>
        </div>

        <div className="grid-2">
          <div className="card stack-sm">
            <div className="row-gap" style={{ justifyContent: 'space-between' }}>
              <div className="row-gap">
                <RotateCcw size={16} color="var(--accent-blue)" />
                <h3 style={{ margin: 0, fontSize: 15 }}>Spaced Repetition Schedule</h3>
              </div>
            </div>
            {Object.keys(gate.topicStudiedDates).length === 0 ? (
              <p className="small muted">No topics studied yet. Complete a problem in Practice Arena to trigger Day 1/4/12 tracking.</p>
            ) : (
              TOPICS.filter(t => gate.topicStudiedDates[t.id]).map(t => {
                const dt = gate.topicStudiedDates[t.id];
                const days = Math.floor((new Date(todayISO).getTime() - new Date(dt).getTime()) / 86400000);
                const doneToday = gate.completedRevisions[t.id] === todayISO;
                return (
                  <div key={t.id} className="v-card-elevated row-gap" style={{ justifyContent: 'space-between' }}>
                    <div>
                      <div style={{ fontWeight: 500 }}>{t.title}</div>
                      <div className="small muted">First studied: {dt} ({days}d ago)</div>
                    </div>
                    <div className="row-gap">
                      <button type="button" className="btn btn-sm btn-secondary" onClick={() => onJumpToTopic(t.id, 'tricks')}>
                        Revise
                      </button>
                      {!doneToday && (
                        <button
                          type="button"
                          className="btn btn-sm"
                          onClick={() =>
                            onUpdateGate(prev => ({
                              ...prev,
                              completedRevisions: { ...prev.completedRevisions, [t.id]: todayISO }
                            }))
                          }
                        >
                          <CheckCircle2 size={13} /> Done
                        </button>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>

          <div className="card stack-sm">
            <div className="row-gap" style={{ justifyContent: 'space-between' }}>
              <div className="row-gap">
                <AlertTriangle size={16} color="var(--danger)" />
                <h3 style={{ margin: 0, fontSize: 15 }}>Logged Mistakes ({gate.errorLog.length})</h3>
              </div>
              {gate.errorLog.length > 0 && (
                <button
                  type="button"
                  className="btn btn-sm btn-secondary"
                  onClick={() => onUpdateGate(prev => ({ ...prev, errorLog: prev.errorLog.map(e => ({ ...e, resolved: true })) }))}
                >
                  Mark All Resolved
                </button>
              )}
            </div>
            {gate.errorLog.length === 0 ? (
              <p className="small muted">No logged mistakes yet. Wrong answers from Practice Arena or Mock Tests appear here automatically.</p>
            ) : (
              gate.errorLog.slice(0, 15).map((err, i) => (
                <div key={i} className="v-card-elevated stack-sm" style={{ opacity: err.resolved ? 0.6 : 1 }}>
                  <div className="row-gap" style={{ justifyContent: 'space-between' }}>
                    <span className="badge badge-da">{err.source}</span>
                    <button
                      type="button"
                      className="pill-btn"
                      onClick={() =>
                        onUpdateGate(prev => ({
                          ...prev,
                          errorLog: prev.errorLog.map((item, idx) => (idx === i ? { ...item, resolved: !item.resolved } : item))
                        }))
                      }
                    >
                      {err.resolved ? 'Resolved ✓' : 'Mark Resolved'}
                    </button>
                  </div>
                  <div className="small">{err.q}</div>
                  <div className="small muted">
                    <strong>Ans:</strong> {err.ans} — {err.sol}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    );
  }

  // Performance Analytics
  const mastered = Object.values(gate.completedTopics).filter(Boolean).length;
  const solved = Object.values(gate.solvedProblems).filter(Boolean).length;
  const mocks = Object.entries(gate.mockResults);

  return (
    <div className="stack-md">
      <div className="v-page-header" style={{ marginBottom: 4 }}>
        <div>
          <h1 className="v-page-title">GATE Performance Analytics</h1>
          <p className="v-page-subtitle">Topic completion, mock accuracy, and subject-wise readiness.</p>
        </div>
      </div>

      <div className="grid-3">
        <div className="card">
          <div className="kpi-label">Topics Mastered</div>
          <div className="kpi-value">{mastered}/{TOPICS.length}</div>
          <div className="progress-bar" style={{ marginTop: 8 }}>
            <div className="progress-fill" style={{ width: `${Math.round((mastered / TOPICS.length) * 100)}%` }} />
          </div>
        </div>
        <div className="card">
          <div className="kpi-label">Practice Problems Solved</div>
          <div className="kpi-value">{solved}</div>
          <div className="small muted">Across {TOPICS.length} GATE modules</div>
        </div>
        <div className="card">
          <div className="kpi-label">Mock Tests Taken</div>
          <div className="kpi-value">{mocks.length}</div>
          <div className="small muted">Unresolved errors: {gate.errorLog.filter(e => !e.resolved).length}</div>
        </div>
      </div>

      <div className="card">
        <div className="row-gap" style={{ marginBottom: 12 }}>
          <TrendingUp size={16} color="var(--accent-blue)" />
          <h3 style={{ margin: 0, fontSize: 15 }}>Topic-by-Topic Mastery Breakdown</h3>
        </div>
        <div className="v-table-wrap">
          <table className="v-table">
            <thead>
              <tr>
                <th>Topic</th>
                <th>Paper</th>
                <th>Solved</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {TOPICS.map(t => {
                const s = t.problems.filter(p => gate.solvedProblems[p.id]).length;
                const pct = t.problems.length ? Math.round((s / t.problems.length) * 100) : 0;
                const done = Boolean(gate.completedTopics[t.id]);
                return (
                  <tr key={t.id}>
                    <td><strong>{t.title}</strong></td>
                    <td><span className="badge badge-da">{t.paper}</span></td>
                    <td>{s}/{t.problems.length} ({pct}%)</td>
                    <td>
                      <span className={`tag ${done ? 'tag-ok' : ''}`}>
                        {done ? 'Mastered' : 'In Progress'}
                      </span>
                    </td>
                    <td>
                      <button type="button" className="btn btn-sm btn-secondary" onClick={() => onJumpToTopic(t.id)}>
                        Open
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
