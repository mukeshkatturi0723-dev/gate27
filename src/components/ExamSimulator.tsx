import React, { useEffect, useState } from 'react';
import { Eye, Calculator, Flag, ArrowLeft, ArrowRight } from 'lucide-react';
import { MockTest } from '../types';

interface Props {
  mock: MockTest;
  tutorMode: boolean;
  onExit: () => void;
  onOpenCalc: () => void;
  onComplete: (res: {
    score: number;
    correct: number;
    wrong: number;
    neg: number;
    gaScore: number;
    techScore: number;
    over3MinCount: number;
    wrongItems: { source: string; q: string; ans: string; sol: string }[];
  }) => void;
}

export const ExamSimulator: React.FC<Props> = ({ mock, tutorMode, onExit, onOpenCalc, onComplete }) => {
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string | string[]>>({});
  const [review, setReview] = useState<Record<number, boolean>>({});
  const [submitted, setSubmitted] = useState(false);
  const [revealSol, setRevealSol] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(mock.durationMin * 60);
  const [qTime, setQTime] = useState<Record<number, number>>({});
  const [scratchMap, setScratchMap] = useState<Record<string, string>>(() => {
    try {
      const raw = localStorage.getItem('vinsios_question_scratchpads_v1');
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('vinsios_question_scratchpads_v1', JSON.stringify(scratchMap));
    } catch {}
  }, [scratchMap]);

  useEffect(() => {
    if (submitted) return;
    const t = setInterval(() => {
      setSecondsLeft(s => {
        if (s <= 1) {
          clearInterval(t);
          handleSubmit();
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [submitted]);

  const q = mock.questions[idx];
  const saved = answers[q.n];

  useEffect(() => {
    if (submitted) return;
    const t = setInterval(() => {
      setQTime(prev => ({ ...prev, [q.n]: (prev[q.n] || 0) + 1 }));
    }, 1000);
    return () => clearInterval(t);
  }, [q.n, submitted]);

  const handleSubmit = () => {
    if (submitted) return;
    setSubmitted(true);
    let score = 0, correct = 0, wrong = 0, neg = 0, gaScore = 0, techScore = 0;
    const wrongItems: { source: string; q: string; ans: string; sol: string }[] = [];

    mock.questions.forEach(item => {
      const u = answers[item.n];
      if (u === undefined || u === '' || (Array.isArray(u) && u.length === 0)) return;
      let isRight = false;
      let delta = 0;
      if (item.type === 'MCQ') {
        isRight = u === item.ans;
        if (isRight) { delta = item.m; correct++; }
        else { const p = item.m === 1 ? 1 / 3 : 2 / 3; delta = -p; neg += p; wrong++; }
      } else if (item.type === 'MSQ') {
        const su = Array.isArray(u) ? [...u].sort().join(',') : '';
        const sa = Array.isArray(item.ans) ? [...item.ans].sort().join(',') : '';
        isRight = su === sa;
        if (isRight) { delta = item.m; correct++; } else wrong++;
      } else {
        const nu = parseFloat(String(u)), na = parseFloat(String(item.ans));
        isRight = !isNaN(nu) && Math.abs(nu - na) <= 0.02;
        if (isRight) { delta = item.m; correct++; } else wrong++;
      }
      score += delta;
      if (item.sec === 'GA') gaScore += delta; else techScore += delta;
      if (!isRight) {
        wrongItems.push({
          source: `${mock.title} Q${item.n}`,
          q: item.q,
          ans: Array.isArray(item.ans) ? item.ans.join(', ') : item.ans,
          sol: item.sol
        });
      }
    });

    const over3MinCount = Object.values(qTime).filter(s => s > 180).length;
    onComplete({ score, correct, wrong, neg, gaScore, techScore, over3MinCount, wrongItems });
  };

  const mins = String(Math.floor(secondsLeft / 60)).padStart(3, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  return (
    <div>
      <div className="exam-topbar">
        <div>
          <h3 style={{ margin: 0 }}>{mock.title} <span className="badge badge-da">{tutorMode ? 'Tutor Mode' : 'Strict 3-Pass Exam'}</span></h3>
          <span className="muted tiny">Pass 1 (0–70m): Sure Qs + GA • Pass 2 (70–145m): Longer • Pass 3 (145–180m): Hard/NAT/MSQ</span>
        </div>
        <div className="row-gap">
          <div className="exam-timer">{mins}:{secs}</div>
          <button type="button" className="btn btn-sm btn-secondary" onClick={onOpenCalc}><Calculator size={14} /> Calc</button>
          {!submitted && <button type="button" className="btn btn-sm btn-danger" onClick={handleSubmit}>Submit Test</button>}
          <button type="button" className="btn btn-sm btn-ghost" onClick={onExit}>Exit</button>
        </div>
      </div>

      <div className="exam-layout">
        <div className="exam-question-pane">
          <div className="row-gap" style={{ marginBottom: 12, flexWrap: 'wrap' }}>
            <span className="badge badge-da">Q{q.n} of {mock.questions.length}</span>
            <span className="tag tag-must">{q.type} • {q.m} Mark{q.m > 1 ? 's' : ''}</span>
            <span className="muted small">{q.sec === 'GA' ? 'General Aptitude' : q.sec}</span>
            <span className={`badge ${(qTime[q.n] || 0) > 180 ? 'tag-tricky' : 'badge-cs'}`}>
              ⏱️ {Math.floor((qTime[q.n] || 0) / 60)}m {(qTime[q.n] || 0) % 60}s {(qTime[q.n] || 0) > 180 ? '• >3m Rule!' : ''}
            </span>
          </div>

          <pre className="problem-prompt">{q.q}</pre>

          {q.type === 'MCQ' && q.opts && (
            <div className="opts-stack">
              {q.opts.map((o, oi) => {
                const L = String.fromCharCode(65 + oi);
                return (
                  <button
                    key={L}
                    type="button"
                    className={`option-btn ${saved === L ? 'selected' : ''}`}
                    onClick={() => setAnswers(a => ({ ...a, [q.n]: L }))}
                  >
                    ({L}) {o}
                  </button>
                );
              })}
            </div>
          )}

          {q.type === 'MSQ' && q.opts && (
            <div className="opts-stack">
              <p className="tiny muted">Select ALL correct options (No negative marks):</p>
              {q.opts.map((o, oi) => {
                const L = String.fromCharCode(65 + oi);
                const arr = Array.isArray(saved) ? saved : [];
                return (
                  <button
                    key={L}
                    type="button"
                    className={`option-btn ${arr.includes(L) ? 'selected' : ''}`}
                    onClick={() => {
                      const next = arr.includes(L) ? arr.filter(x => x !== L) : [...arr, L];
                      setAnswers(a => ({ ...a, [q.n]: next }));
                    }}
                  >
                    ({L}) {o}
                  </button>
                );
              })}
            </div>
          )}

          {q.type === 'NAT' && (
            <div style={{ marginTop: 10 }}>
              <input
                type="text"
                className="nat-input"
                value={typeof saved === 'string' ? saved : ''}
                onChange={e => setAnswers(a => ({ ...a, [q.n]: e.target.value }))}
                placeholder="Type numerical answer..."
              />
            </div>
          )}

          {tutorMode && !submitted && (
            <div style={{ marginTop: 12 }}>
              <button type="button" className="btn btn-sm btn-ghost" onClick={() => setRevealSol(r => !r)}>
                <Eye size={14} /> {revealSol ? 'Hide Answer & Approach' : 'Show Answer & Solution'}
              </button>
            </div>
          )}

          {(submitted || (tutorMode && revealSol)) && (
            <div className="solution-panel" style={{ marginTop: 12 }}>
              <div><strong>Official Answer:</strong> {Array.isArray(q.ans) ? q.ans.join(', ') : q.ans}</div>
              <div className="small" style={{ marginTop: 4 }}><strong>Solution:</strong> {q.sol}</div>
            </div>
          )}

          <div className="row-gap" style={{ marginTop: 18, flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-secondary" onClick={() => setReview(r => ({ ...r, [q.n]: !r[q.n] }))}>
              <Flag size={14} /> {review[q.n] ? 'Unmark Review' : 'Mark Review'}
            </button>
            <button type="button" className="btn btn-ghost" onClick={() => setAnswers(a => { const c = { ...a }; delete c[q.n]; return c; })}>Clear</button>
            <div className="spacer" />
            <button type="button" className="btn btn-secondary" disabled={idx === 0} onClick={() => { setIdx(i => i - 1); setRevealSol(false); }}>
              <ArrowLeft size={14} /> Prev
            </button>
            <button type="button" className="btn btn-primary" disabled={idx === mock.questions.length - 1} onClick={() => { setIdx(i => i + 1); setRevealSol(false); }}>
              Next <ArrowRight size={14} />
            </button>
          </div>
        </div>

        <aside className="exam-palette-pane">
          <h4 style={{ margin: '0 0 8px' }}>Question Palette</h4>
          <div className="palette-grid">
            {mock.questions.map((item, i) => {
              const ans = answers[item.n];
              const has = Array.isArray(ans) ? ans.length > 0 : Boolean(ans);
              const cls = ['palette-btn', i === idx ? 'current' : '', review[item.n] ? 'review' : has ? 'answered' : ''].join(' ');
              return (
                <button key={item.n} type="button" className={cls} onClick={() => { setIdx(i); setRevealSol(false); }}>
                  {item.n}
                </button>
              );
            })}
          </div>
          <div style={{ marginTop: 14 }}>
            <div className="row-gap" style={{ justifyContent: 'space-between', marginBottom: 6 }}>
              <strong className="small">Q{q.n} Scratchpad (Auto-saved)</strong>
              <button
                type="button"
                className="btn btn-sm btn-ghost"
                onClick={() => setScratchMap(prev => ({ ...prev, [`${mock.id}_q_${q.n}`]: '' }))}
              >
                Clear
              </button>
            </div>
            <textarea
              className="scratch-box"
              style={{ minHeight: 130 }}
              value={scratchMap[`${mock.id}_q_${q.n}`] || ''}
              onChange={e =>
                setScratchMap(prev => ({ ...prev, [`${mock.id}_q_${q.n}`]: e.target.value }))
              }
              placeholder={`Rough work for Q${q.n}...`}
            />
          </div>
        </aside>
      </div>
    </div>
  );
};
