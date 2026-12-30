import React, { useEffect, useState } from 'react';
import { Lightbulb, Eye, Compass, CheckCircle2, XCircle, Sparkles } from 'lucide-react';
import { PracticeProblem } from '../types';

const SCRATCHPAD_STORAGE_KEY = 'vinsios_question_scratchpads_v1';

function loadScratchpads(): Record<string, string> {
  try {
    const raw = localStorage.getItem(SCRATCHPAD_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

interface Props {
  problems: PracticeProblem[];
  topicTitle: string;
  solvedIds: Record<string, boolean>;
  onSolveCorrect: (p: PracticeProblem) => void;
  onLogWrong: (p: PracticeProblem) => void;
  onAskAI: (prompt: string) => void;
}

export const PracticeArena: React.FC<Props> = ({ problems, topicTitle, solvedIds, onSolveCorrect, onLogWrong, onAskAI }) => {
  const [idx, setIdx] = useState(0);
  const [userAns, setUserAns] = useState<string>('');
  const [hintsShown, setHintsShown] = useState<number>(0);
  const [showApproach, setShowApproach] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);
  const [checked, setChecked] = useState<{ ok: boolean; msg: string } | null>(null);
  const [scratchMap, setScratchMap] = useState<Record<string, string>>(() => loadScratchpads());

  useEffect(() => {
    setIdx(0);
    setUserAns('');
    setHintsShown(0);
    setShowApproach(false);
    setShowAnswer(false);
    setChecked(null);
  }, [problems]);

  useEffect(() => {
    try {
      localStorage.setItem(SCRATCHPAD_STORAGE_KEY, JSON.stringify(scratchMap));
    } catch {}
  }, [scratchMap]);

  const p = problems[idx] || problems[0];
  if (!p) return <p className="muted">No practice problems yet for this topic.</p>;

  const currentScratch = scratchMap[p.id] || '';
  const updateCurrentScratch = (val: string) => {
    setScratchMap(prev => ({ ...prev, [p.id]: val }));
  };

  const selectProblem = (newIdx: number) => {
    setIdx(newIdx);
    setUserAns('');
    setHintsShown(0);
    setShowApproach(false);
    setShowAnswer(false);
    setChecked(null);
  };

  const handleCheck = () => {
    if (!userAns.trim()) return;
    const ok = p.opts
      ? userAns === p.ans
      : Math.abs(parseFloat(userAns) - parseFloat(String(p.ans))) <= 0.02;

    if (ok) {
      setChecked({ ok: true, msg: 'Correct! Auto-tracker updated your topic mastery!' });
      onSolveCorrect(p);
    } else {
      setChecked({ ok: false, msg: `Not quite! Try revealing a Hint or Problem Approach, or click Show Answer.` });
      onLogWrong(p);
    }
  };

  return (
    <div className="arena-grid">
      <div className="arena-main">
        {/* Problem Selector Pills */}
        <div className="row-gap" style={{ marginBottom: 12, flexWrap: 'wrap' }}>
          {problems.map((prob, i) => (
            <button
              key={prob.id}
              type="button"
              className={`pill-btn ${i === idx ? 'active' : solvedIds[prob.id] ? 'quiz-ok' : ''}`}
              onClick={() => selectProblem(i)}
            >
              {solvedIds[prob.id] ? '✓ ' : ''}P{i + 1}: {prob.title} ({prob.difficulty})
            </button>
          ))}
        </div>

        <div className="problem-card">
          <div className="row-gap" style={{ justifyContent: 'space-between', marginBottom: 8 }}>
            <div className="row-gap">
              <span className="tag tag-must">{p.difficulty}</span>
              <span className="badge badge-da">{p.type} • {p.marks}M</span>
            </div>
            <button
              type="button"
              className="btn btn-sm btn-secondary"
              onClick={() => onAskAI(`Teach me how to solve this problem step-by-step: ${p.q}`)}
            >
              <Sparkles size={14} /> Ask Guruji AI
            </button>
          </div>

          <h4 style={{ margin: '6px 0 10px' }}>{p.title}</h4>
          <pre className="problem-prompt">{p.q}</pre>

          {/* Answer Input */}
          {p.opts ? (
            <div className="opts-stack">
              {p.opts.map((opt, oi) => {
                const L = String.fromCharCode(65 + oi);
                return (
                  <button
                    key={L}
                    type="button"
                    className={`option-btn ${userAns === L ? 'selected' : ''}`}
                    onClick={() => setUserAns(L)}
                  >
                    <strong>({L})</strong> {opt}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="row-gap" style={{ marginTop: 10 }}>
              <input
                type="text"
                className="nat-input"
                value={userAns}
                onChange={e => setUserAns(e.target.value)}
                placeholder="Type your numerical answer..."
              />
            </div>
          )}

          {/* Action Toolbar: Check, Hint, Approach, Show Answer */}
          <div className="arena-actions">
            <button type="button" className="btn btn-primary" onClick={handleCheck}>
              Check Answer
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setHintsShown(h => Math.min(p.hints.length, h + 1))}
              disabled={hintsShown >= p.hints.length}
            >
              <Lightbulb size={15} /> Hint ({hintsShown}/{p.hints.length})
            </button>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => setShowApproach(s => !s)}
            >
              <Compass size={15} /> {showApproach ? 'Hide Approach' : 'Problem Approach'}
            </button>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => setShowAnswer(s => !s)}
            >
              <Eye size={15} /> {showAnswer ? 'Hide Answer' : 'Show Answer'}
            </button>
          </div>

          {checked && (
            <div className={`feedback-banner ${checked.ok ? 'ok' : 'bad'}`}>
              {checked.ok ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
              <span>{checked.msg}</span>
            </div>
          )}

          {/* Progressive Hints */}
          {hintsShown > 0 && (
            <div className="hint-panel">
              <strong><Lightbulb size={14} /> Progressive Hints:</strong>
              {p.hints.slice(0, hintsShown).map((h, i) => (
                <div key={i} className="small" style={{ marginTop: 4 }}>{h}</div>
              ))}
            </div>
          )}

          {/* Step-by-Step Problem Approach */}
          {showApproach && (
            <div className="approach-panel">
              <strong><Compass size={14} /> Step-by-Step Problem Approach ({topicTitle}):</strong>
              <ul className="small" style={{ margin: '6px 0 0', paddingLeft: 18 }}>
                {p.approach.map((step, i) => <li key={i}>{step}</li>)}
              </ul>
            </div>
          )}

          {/* Show Answer & Teacher Explanation */}
          {showAnswer && (
            <div className="solution-panel">
              <div><strong>Official Answer:</strong> {Array.isArray(p.ans) ? p.ans.join(', ') : p.ans}</div>
              <div className="small" style={{ marginTop: 6 }}><strong>Teacher Explanation:</strong> {p.solution}</div>
              {p.tenglishTip && (
                <div className="tenglish-box" style={{ marginTop: 8 }}>
                  <strong>🗣️ Telugu-English Tip:</strong> {p.tenglishTip}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Interactive Per-Question Scratchpad */}
      <div className="arena-scratch">
        <div className="row-gap" style={{ justifyContent: 'space-between', marginBottom: 8 }}>
          <div>
            <strong>Rough Scratchpad</strong>
            <div className="small muted">{p.title} • Auto-saved</div>
          </div>
          <button type="button" className="btn btn-sm btn-ghost" onClick={() => updateCurrentScratch('')}>
            Clear
          </button>
        </div>
        <textarea
          className="scratch-box"
          value={currentScratch}
          onChange={e => updateCurrentScratch(e.target.value)}
          placeholder={`Write your approach, trace table, or rough math for "${p.title}"... (auto-saved)`}
        />
      </div>
    </div>
  );
};
