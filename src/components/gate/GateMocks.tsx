import React, { useState } from 'react';
import { Award, CheckCircle2, Clock, FileText, Play, Sliders, XCircle } from 'lucide-react';
import { ALL_MOCKS, PYQ_BANK, buildCustomMock } from '../../data/mocks';
import { GateProgressState, MockTest } from '../../types';
import { ExamSimulator } from '../ExamSimulator';
import { getTodayISO } from '../../store/vinsiosStore';

interface Props {
  gate: GateProgressState;
  activeMock: MockTest | null;
  onSetActiveMock: (m: MockTest | null) => void;
  onOpenCalc: () => void;
  onUpdateGate: (updater: (prev: GateProgressState) => GateProgressState) => void;
}

export const GateMocks: React.FC<Props> = ({
  gate,
  activeMock,
  onSetActiveMock,
  onOpenCalc,
  onUpdateGate
}) => {
  const [categoryFilter, setCategoryFilter] = useState<'ALL' | 'DA' | 'CS' | 'MINI' | 'PYQ'>('ALL');
  const [tutorMode, setTutorMode] = useState(true);
  const [customMode, setCustomMode] = useState<'MIXED' | 'EASY_GA' | 'HARD_2M'>('MIXED');
  const [customCount, setCustomCount] = useState(15);
  const [lastCompleted, setLastCompleted] = useState<{
    mock: MockTest;
    score: number;
    correct: number;
    wrong: number;
    neg: number;
    gaScore: number;
    techScore: number;
    over3MinCount: number;
    wrongItems: { source: string; q: string; ans: string; sol: string }[];
  } | null>(null);

  const todayISO = getTodayISO();

  const mockEntries = Object.entries(gate.mockResults);
  const totalMocksAttempted = mockEntries.length;
  const avgScore = totalMocksAttempted
    ? (mockEntries.reduce((s, [, m]) => s + m.score, 0) / totalMocksAttempted).toFixed(1)
    : '0.0';
  const bestScore = totalMocksAttempted
    ? Math.max(...mockEntries.map(([, m]) => m.score)).toFixed(1)
    : '0.0';
  const totalCorrect = mockEntries.reduce((s, [, m]) => s + m.correct, 0);
  const totalWrong = mockEntries.reduce((s, [, m]) => s + m.wrong, 0);
  const accuracy = totalCorrect + totalWrong > 0
    ? Math.round((totalCorrect / (totalCorrect + totalWrong)) * 100)
    : 0;

  if (activeMock) {
    return (
      <ExamSimulator
        mock={activeMock}
        tutorMode={tutorMode}
        onExit={() => onSetActiveMock(null)}
        onOpenCalc={onOpenCalc}
        onComplete={res => {
          onUpdateGate(prev => ({
            ...prev,
            mockResults: {
              ...prev.mockResults,
              [activeMock.id]: {
                score: Number(res.score.toFixed(2)),
                correct: res.correct,
                wrong: res.wrong,
                neg: Number(res.neg.toFixed(2)),
                gaScore: Number(res.gaScore.toFixed(2)),
                techScore: Number(res.techScore.toFixed(2)),
                over3MinCount: res.over3MinCount,
                totalQuestions: activeMock.questions.length,
                takenAt: todayISO
              }
            },
            dailyActivity: { ...prev.dailyActivity, [todayISO]: (prev.dailyActivity[todayISO] || 0) + 3 },
            errorLog: [
              ...res.wrongItems.map(w => ({ ...w, createdAt: todayISO })),
              ...prev.errorLog
            ].slice(0, 80)
          }));
          setLastCompleted({ mock: activeMock, ...res });
          onSetActiveMock(null);
        }}
      />
    );
  }

  const filteredMocks = ALL_MOCKS.filter(m => {
    if (categoryFilter === 'DA') return m.paper === 'DA' && !m.id.startsWith('mini-');
    if (categoryFilter === 'CS') return m.paper === 'CS';
    if (categoryFilter === 'MINI') return m.id.startsWith('mini-');
    return true;
  });

  return (
    <div className="stack-md">
      <div className="v-page-header" style={{ marginBottom: 4 }}>
        <div>
          <h1 className="v-page-title">GATE Mock Tests &amp; Exam Simulator</h1>
          <p className="v-page-subtitle">
            Full-length GATE DA/CS mocks, mini sprints, custom builders, and official PYQ practice.
          </p>
        </div>
        <label className="row-gap pill-btn" style={{ cursor: 'pointer' }}>
          <input
            type="checkbox"
            checked={tutorMode}
            onChange={e => setTutorMode(e.target.checked)}
          />
          <span>Tutor Mode (Hints &amp; Step Solutions)</span>
        </label>
      </div>

      {/* Performance KPIs */}
      <div className="grid-4">
        <div className="card">
          <div className="kpi-label">Mocks Attempted</div>
          <div className="kpi-value">{totalMocksAttempted}</div>
          <div className="small muted">Real recorded attempts</div>
        </div>
        <div className="card">
          <div className="kpi-label">Average Marks</div>
          <div className="kpi-value">{avgScore}</div>
          <div className="small muted">Across attempted tests</div>
        </div>
        <div className="card">
          <div className="kpi-label">Best Marks</div>
          <div className="kpi-value" style={{ color: 'var(--success)' }}>{bestScore}</div>
          <div className="small muted">Personal best score</div>
        </div>
        <div className="card">
          <div className="kpi-label">Overall Accuracy</div>
          <div className="kpi-value">{accuracy}%</div>
          <div className="small muted">{totalCorrect} correct / {totalWrong} wrong</div>
        </div>
      </div>

      {/* Detailed Post-Mock Results */}
      {lastCompleted && (
        <div className="card" style={{ borderColor: 'rgba(59, 130, 246, 0.35)' }}>
          <div className="row-gap" style={{ justifyContent: 'space-between', marginBottom: 10 }}>
            <div className="row-gap">
              <Award size={18} color="var(--accent-blue)" />
              <h3 style={{ margin: 0 }}>Result: {lastCompleted.mock.title}</h3>
            </div>
            <button type="button" className="btn btn-sm btn-secondary" onClick={() => setLastCompleted(null)}>
              Dismiss
            </button>
          </div>
          <div className="grid-4" style={{ marginBottom: 12 }}>
            <div className="v-card-elevated">
              <div className="kpi-label">Net Score</div>
              <div className="kpi-value">{lastCompleted.score.toFixed(2)}</div>
            </div>
            <div className="v-card-elevated">
              <div className="kpi-label">GA / Tech Split</div>
              <div style={{ fontWeight: 600 }}>
                GA: {lastCompleted.gaScore.toFixed(1)} | Tech: {lastCompleted.techScore.toFixed(1)}
              </div>
            </div>
            <div className="v-card-elevated">
              <div className="kpi-label">Correct / Wrong / Neg</div>
              <div style={{ fontWeight: 600 }}>
                <span style={{ color: 'var(--success)' }}>{lastCompleted.correct}✓</span>{' '}
                <span style={{ color: 'var(--danger)' }}>{lastCompleted.wrong}✗</span>{' '}
                (-{lastCompleted.neg.toFixed(2)})
              </div>
            </div>
            <div className="v-card-elevated">
              <div className="kpi-label">&gt; 3 Min Questions</div>
              <div style={{ fontWeight: 600 }}>{lastCompleted.over3MinCount}</div>
            </div>
          </div>
          {lastCompleted.wrongItems.length > 0 && (
            <div className="stack-sm">
              <strong className="small">Wrong Answers (auto-logged to Revision Vault):</strong>
              {lastCompleted.wrongItems.slice(0, 5).map((w, i) => (
                <div key={i} className="v-card-elevated small">
                  <div><strong>{w.source}:</strong> {w.q}</div>
                  <div className="muted" style={{ marginTop: 4 }}>
                    Ans: <strong>{w.ans}</strong> — {w.sol}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Category Filter */}
      <div className="row-gap" style={{ flexWrap: 'wrap' }}>
        {([
          { id: 'ALL', label: 'All Tests' },
          { id: 'DA', label: 'Full GATE DA Mocks' },
          { id: 'CS', label: 'GATE CS Core' },
          { id: 'MINI', label: 'Topic Mini Sprints' },
          { id: 'PYQ', label: `Official PYQ Bank (${PYQ_BANK.length})` }
        ] as const).map(c => (
          <button
            key={c.id}
            type="button"
            className={`pill-btn ${categoryFilter === c.id ? 'active' : ''}`}
            onClick={() => setCategoryFilter(c.id)}
          >
            {c.label}
          </button>
        ))}
      </div>

      {categoryFilter === 'PYQ' ? (
        <div className="card stack-sm">
          <div className="row-gap" style={{ justifyContent: 'space-between' }}>
            <h3 style={{ margin: 0, fontSize: 15 }}>Official GATE PYQ Archive</h3>
            <span className="tag tag-ok">Verified PYQs</span>
          </div>
          <div className="stack-sm">
            {PYQ_BANK.map((pq, i) => (
              <div key={i} className="v-card-elevated stack-sm">
                <div className="row-gap" style={{ justifyContent: 'space-between' }}>
                  <span className="badge badge-da">{pq.tag} • {pq.year} • {pq.marks}M</span>
                  <span className="tag">{pq.type}</span>
                </div>
                <div>{pq.q}</div>
                <div className="small muted">
                  <strong>Answer:</strong> {pq.ans} — {pq.sol}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <>
          <div className="grid-2">
            {filteredMocks.map(m => {
              const prevRes = gate.mockResults[m.id];
              return (
                <div key={m.id} className="card stack-sm">
                  <div className="row-gap" style={{ justifyContent: 'space-between' }}>
                    <span className={`badge ${m.paper === 'CS' ? 'badge-cs' : 'badge-da'}`}>
                      GATE {m.paper} • {m.difficulty}
                    </span>
                    <span className="small muted row-gap">
                      <Clock size={12} /> {m.durationMin} min • {m.questions.length} Qs
                    </span>
                  </div>
                  <h3 style={{ margin: 0, fontSize: 16 }}>{m.title}</h3>
                  <p className="small muted" style={{ margin: 0 }}>{m.subtitle}</p>
                  <div className="row-gap" style={{ justifyContent: 'space-between', marginTop: 6 }}>
                    {prevRes ? (
                      <span className="small row-gap" style={{ color: 'var(--success)' }}>
                        <CheckCircle2 size={14} /> Last: <strong>{prevRes.score}</strong> ({prevRes.correct}✓ / {prevRes.wrong}✗)
                      </span>
                    ) : (
                      <span className="small muted row-gap">
                        <XCircle size={13} /> Not attempted yet
                      </span>
                    )}
                    <button type="button" className="btn btn-sm" onClick={() => onSetActiveMock(m)}>
                      <Play size={13} /> {prevRes ? 'Retake' : 'Start Test'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Custom Practice Test Builder */}
          <div className="card stack-sm">
            <div className="row-gap">
              <Sliders size={16} color="var(--accent-violet)" />
              <h3 style={{ margin: 0, fontSize: 15 }}>Custom Practice Test Generator</h3>
            </div>
            <p className="small muted" style={{ margin: 0 }}>
              Generates a timed test from the existing GATE question bank (labelled as Practice, distinct from Official PYQs).
            </p>
            <div className="row-gap" style={{ flexWrap: 'wrap' }}>
              <select
                className="v-select"
                style={{ width: 'auto' }}
                value={customMode}
                onChange={e => setCustomMode(e.target.value as 'MIXED' | 'EASY_GA' | 'HARD_2M')}
              >
                <option value="MIXED">Mixed Syllabus</option>
                <option value="EASY_GA">General Aptitude Only</option>
                <option value="HARD_2M">2-Mark Challenging Set</option>
              </select>
              <select
                className="v-select"
                style={{ width: 'auto' }}
                value={customCount}
                onChange={e => setCustomCount(Number(e.target.value))}
              >
                <option value={10}>10 Questions (25m)</option>
                <option value={15}>15 Questions (40m)</option>
                <option value={25}>25 Questions (65m)</option>
              </select>
              <button
                type="button"
                className="btn btn-violet btn-sm"
                onClick={() => onSetActiveMock(buildCustomMock(customMode, customCount))}
              >
                <FileText size={13} /> Launch Custom Test
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
