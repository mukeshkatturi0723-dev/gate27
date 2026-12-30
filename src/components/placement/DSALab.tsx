import React, { useState } from 'react';
import { CheckCircle2, Code2, ExternalLink, Flag, Lightbulb, Sparkles } from 'lucide-react';
import { DSA_PROBLEMS, DSA_TOPICS } from '../../data/placementData';
import { PlacementState } from '../../types';
import { getTodayISO } from '../../store/vinsiosStore';

interface Props {
  placement: PlacementState;
  onUpdatePlacement: (updater: (prev: PlacementState) => PlacementState) => void;
  onAskCareerAI: (prompt: string) => void;
}

export const DSALab: React.FC<Props> = ({ placement, onUpdatePlacement, onAskCareerAI }) => {
  const [topicFilter, setTopicFilter] = useState<string>('ALL');
  const [diffFilter, setDiffFilter] = useState<string>('ALL');
  const [selectedId, setSelectedId] = useState<string>(DSA_PROBLEMS[0].id);
  const [showHint, setShowHint] = useState(false);
  const [showEditorial, setShowEditorial] = useState(false);
  const [codeDraft, setCodeDraft] = useState<string>(
    placement.dsaSubmissions[DSA_PROBLEMS[0].id]?.code || ''
  );
  const [complexityDraft, setComplexityDraft] = useState<string>(
    placement.dsaSubmissions[DSA_PROBLEMS[0].id]?.complexity || ''
  );
  const todayISO = getTodayISO();

  const filtered = DSA_PROBLEMS.filter(p => {
    if (topicFilter !== 'ALL' && p.topic !== topicFilter) return false;
    if (diffFilter !== 'ALL' && p.difficulty !== diffFilter) return false;
    return true;
  });

  const activeProblem = DSA_PROBLEMS.find(p => p.id === selectedId) || filtered[0] || DSA_PROBLEMS[0];
  const solvedCount = Object.values(placement.solvedDsaProblems).filter(Boolean).length;

  const selectProblem = (id: string) => {
    setSelectedId(id);
    setShowHint(false);
    setShowEditorial(false);
    setCodeDraft(placement.dsaSubmissions[id]?.code || '');
    setComplexityDraft(placement.dsaSubmissions[id]?.complexity || '');
  };

  const toggleSolved = (id: string) => {
    onUpdatePlacement(prev => {
      const next = !prev.solvedDsaProblems[id];
      return {
        ...prev,
        solvedDsaProblems: { ...prev.solvedDsaProblems, [id]: next },
        dailyActivity: next
          ? { ...prev.dailyActivity, [todayISO]: (prev.dailyActivity[todayISO] || 0) + 1 }
          : prev.dailyActivity
      };
    });
  };

  const toggleRevision = (id: string) => {
    onUpdatePlacement(prev => ({
      ...prev,
      dsaRevisionList: { ...prev.dsaRevisionList, [id]: !prev.dsaRevisionList[id] }
    }));
  };

  const saveSubmission = () => {
    onUpdatePlacement(prev => ({
      ...prev,
      dsaSubmissions: {
        ...prev.dsaSubmissions,
        [activeProblem.id]: {
          code: codeDraft,
          complexity: complexityDraft,
          updatedAt: todayISO
        }
      }
    }));
  };

  return (
    <div className="stack-md">
      <div className="v-page-header" style={{ marginBottom: 4 }}>
        <div>
          <h1 className="v-page-title">DSA &amp; Coding Lab</h1>
          <p className="v-page-subtitle">
            Structured interview patterns across 18 DSA topics • Solved: <strong>{solvedCount}/{DSA_PROBLEMS.length}</strong>
          </p>
        </div>
        <div className="row-gap">
          <span className="small muted">Primary DSA Language:</span>
          <select
            className="v-select"
            style={{ width: 'auto' }}
            value={placement.dsaLanguage}
            onChange={e =>
              onUpdatePlacement(prev => ({
                ...prev,
                dsaLanguage: e.target.value as 'Java' | 'Python' | 'C++'
              }))
            }
          >
            <option value="Java">Java</option>
            <option value="Python">Python</option>
            <option value="C++">C++</option>
          </select>
        </div>
      </div>

      {/* Topic Pills */}
      <div className="card stack-sm">
        <div className="row-gap" style={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
          <div className="row-gap" style={{ flexWrap: 'wrap' }}>
            {(['ALL', 'Easy', 'Medium', 'Hard'] as const).map(d => (
              <button
                key={d}
                type="button"
                className={`pill-btn ${diffFilter === d ? 'active' : ''}`}
                onClick={() => setDiffFilter(d)}
              >
                {d === 'ALL' ? 'All Difficulties' : d}
              </button>
            ))}
          </div>
          <select
            className="v-select"
            style={{ width: 'auto' }}
            value={topicFilter}
            onChange={e => setTopicFilter(e.target.value)}
          >
            <option value="ALL">All 18 DSA Topics</option>
            {DSA_TOPICS.map(t => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid-2" style={{ alignItems: 'start' }}>
        {/* Problem List */}
        <div className="card stack-sm">
          <h3 style={{ margin: 0, fontSize: 15 }}>Curated Pattern Problems ({filtered.length})</h3>
          {filtered.map(prob => {
            const solved = Boolean(placement.solvedDsaProblems[prob.id]);
            const rev = Boolean(placement.dsaRevisionList[prob.id]);
            return (
              <div
                key={prob.id}
                className="v-card-elevated row-gap"
                style={{
                  justifyContent: 'space-between',
                  cursor: 'pointer',
                  borderColor: activeProblem.id === prob.id ? 'var(--accent-violet)' : undefined
                }}
                onClick={() => selectProblem(prob.id)}
              >
                <div>
                  <div style={{ fontWeight: 500 }}>
                    {solved ? '✓ ' : ''}{prob.title}
                  </div>
                  <div className="small muted">{prob.topic} • {prob.pattern}</div>
                </div>
                <div className="row-gap">
                  {rev && <span className="tag tag-warn">Rev</span>}
                  <span className={`tag ${prob.difficulty === 'Easy' ? 'tag-ok' : prob.difficulty === 'Medium' ? 'tag-warn' : 'tag-danger'}`}>
                    {prob.difficulty}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Active Problem Workspace */}
        <div className="card stack-md">
          <div className="row-gap" style={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
            <div>
              <span className="badge badge-cs">{activeProblem.topic} • {activeProblem.difficulty}</span>
              <h2 style={{ margin: '6px 0 2px', fontSize: 18 }}>{activeProblem.title}</h2>
              <div className="small muted">Pattern: {activeProblem.pattern}</div>
            </div>
            <div className="row-gap">
              <button
                type="button"
                className={`btn btn-sm ${placement.solvedDsaProblems[activeProblem.id] ? 'btn-violet' : 'btn-secondary'}`}
                onClick={() => toggleSolved(activeProblem.id)}
              >
                <CheckCircle2 size={13} /> {placement.solvedDsaProblems[activeProblem.id] ? 'Solved' : 'Mark Solved'}
              </button>
              <button
                type="button"
                className={`btn btn-sm ${placement.dsaRevisionList[activeProblem.id] ? 'btn' : 'btn-secondary'}`}
                onClick={() => toggleRevision(activeProblem.id)}
              >
                <Flag size={13} /> Revision
              </button>
            </div>
          </div>

          <div className="row-gap" style={{ flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-sm btn-secondary" onClick={() => setShowHint(h => !h)}>
              <Lightbulb size={13} /> {showHint ? 'Hide Hint' : 'Show Hint'}
            </button>
            <button type="button" className="btn btn-sm btn-secondary" onClick={() => setShowEditorial(e => !e)}>
              <Code2 size={13} /> {showEditorial ? 'Hide Editorial' : 'Show Editorial'}
            </button>
            <a
              href={activeProblem.practiceUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-sm btn-secondary"
            >
              <ExternalLink size={13} /> Solve on LeetCode
            </a>
            <button
              type="button"
              className="btn btn-sm btn-violet"
              onClick={() =>
                onAskCareerAI(`Review my ${placement.dsaLanguage} approach for "${activeProblem.title}":\n\n\`\`\`${placement.dsaLanguage.toLowerCase()}\n${codeDraft || '// No code drafted yet — explain optimal approach'}\n\`\`\``)
              }
            >
              <Sparkles size={13} /> Review with Career AI
            </button>
          </div>

          {showHint && (
            <div className="hint-box">
              <strong>Hint:</strong> {activeProblem.hint}
            </div>
          )}

          {showEditorial && (
            <div className="hint-box">
              <strong>Editorial:</strong> {activeProblem.editorial}
              <div className="small muted" style={{ marginTop: 4 }}>
                <strong>Target Complexity:</strong> {activeProblem.complexity}
              </div>
            </div>
          )}

          <div className="stack-sm">
            <label className="small muted">Your {placement.dsaLanguage} Solution Notes / Code</label>
            <textarea
              className="scratch-box"
              placeholder={`Write or paste your ${placement.dsaLanguage} solution here to save with your progress...`}
              value={codeDraft}
              onChange={e => setCodeDraft(e.target.value)}
            />
            <div className="row-gap">
              <input
                className="v-input"
                placeholder="Your complexity analysis (e.g., Time O(n), Space O(n))"
                value={complexityDraft}
                onChange={e => setComplexityDraft(e.target.value)}
              />
              <button type="button" className="btn btn-sm" onClick={saveSubmission}>
                Save Notes
              </button>
            </div>
            {placement.dsaSubmissions[activeProblem.id]?.updatedAt && (
              <div className="small muted">
                Last saved on {placement.dsaSubmissions[activeProblem.id].updatedAt}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
