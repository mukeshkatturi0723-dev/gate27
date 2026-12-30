import React, { useState } from 'react';
import { BookOpen, CheckCircle2, Code2, Eye, Flag, Lightbulb, Search, Sparkles, AlertCircle } from 'lucide-react';
import { TOPICS } from '../../data/topics';
import { GateProgressState, PracticeProblem } from '../../types';
import { PracticeArena } from '../PracticeArena';
import { InteractiveVisualizers } from '../InteractiveVisualizers';
import { getTodayISO } from '../../store/vinsiosStore';

interface Props {
  gate: GateProgressState;
  selectedTopicId: string;
  onSelectTopic: (id: string) => void;
  subtab: 'practice' | 'theory' | 'visual' | 'interactive' | 'quizzes' | 'tricks';
  onChangeSubtab: (st: 'practice' | 'theory' | 'visual' | 'interactive' | 'quizzes' | 'tricks') => void;
  onUpdateGate: (updater: (prev: GateProgressState) => GateProgressState) => void;
  onAskGuruji: (prompt: string) => void;
}

export const GatePracticeAndTopics: React.FC<Props> = ({
  gate,
  selectedTopicId,
  onSelectTopic,
  subtab,
  onChangeSubtab,
  onUpdateGate,
  onAskGuruji
}) => {
  const [filter, setFilter] = useState<'ALL' | 'DA' | 'CS' | 'EASY'>('ALL');
  const [search, setSearch] = useState('');
  const todayISO = getTodayISO();

  const currentTopic = TOPICS.find(t => t.id === selectedTopicId) || TOPICS[0];

  const filteredTopics = TOPICS.filter(t => {
    if (filter === 'DA' && t.paper === 'CS') return false;
    if (filter === 'CS' && t.paper === 'DA') return false;
    if (filter === 'EASY' && !t.difficulty.includes('EASY')) return false;
    if (search && !t.title.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const topicSolvedCount = currentTopic.problems.filter(p => gate.solvedProblems[p.id]).length;
  const topicPct = currentTopic.problems.length
    ? Math.round((topicSolvedCount / currentTopic.problems.length) * 100)
    : 0;
  const isMastered = Boolean(gate.completedTopics[currentTopic.id]);

  const handleSolveCorrect = (p: PracticeProblem) => {
    onUpdateGate(prev => {
      const nextSolved = { ...prev.solvedProblems, [p.id]: true };
      const solvedInTopic = currentTopic.problems.filter(pr => nextSolved[pr.id]).length;
      const shouldMaster =
        currentTopic.problems.length > 0 && solvedInTopic / currentTopic.problems.length >= 0.7;

      return {
        ...prev,
        solvedProblems: nextSolved,
        dailyActivity: { ...prev.dailyActivity, [todayISO]: (prev.dailyActivity[todayISO] || 0) + 1 },
        topicStudiedDates: prev.topicStudiedDates[currentTopic.id]
          ? prev.topicStudiedDates
          : { ...prev.topicStudiedDates, [currentTopic.id]: todayISO },
        completedTopics: shouldMaster
          ? { ...prev.completedTopics, [currentTopic.id]: true }
          : prev.completedTopics
      };
    });
  };

  const handleLogWrong = (p: PracticeProblem) => {
    onUpdateGate(prev => ({
      ...prev,
      errorLog: [
        {
          source: currentTopic.title,
          q: p.q,
          ans: Array.isArray(p.ans) ? p.ans.join(', ') : p.ans,
          sol: p.solution,
          createdAt: todayISO
        },
        ...prev.errorLog
      ].slice(0, 80)
    }));
  };

  const toggleFlagProblem = (problemId: string, kind: 'revision' | 'difficult') => {
    onUpdateGate(prev => {
      if (kind === 'revision') {
        return {
          ...prev,
          revisionMarkedProblems: {
            ...prev.revisionMarkedProblems,
            [problemId]: !prev.revisionMarkedProblems[problemId]
          }
        };
      }
      return {
        ...prev,
        difficultProblems: {
          ...prev.difficultProblems,
          [problemId]: !prev.difficultProblems[problemId]
        }
      };
    });
  };

  const quickChecks = currentTopic.concepts.filter(c => c.quickCheck);

  return (
    <div className="stack-md">
      <div className="v-page-header" style={{ marginBottom: 4 }}>
        <div>
          <h1 className="v-page-title">Practice Arena &amp; Topic Studio</h1>
          <p className="v-page-subtitle">
            Solve ≥ 70% of a topic's Practice Arena problems to automatically mark the topic as Mastered.
          </p>
        </div>
        <button
          type="button"
          className="btn btn-sm"
          onClick={() => onAskGuruji(`Teach me ${currentTopic.title} from basics with a GATE-level example.`)}
        >
          <Sparkles size={14} /> Ask Guruji AI about this topic
        </button>
      </div>

      {/* Topic Selector + Filter Bar */}
      <div className="card stack-sm">
        <div className="row-gap" style={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
          <div className="row-gap" style={{ flexWrap: 'wrap' }}>
            {(['ALL', 'DA', 'CS', 'EASY'] as const).map(f => (
              <button
                key={f}
                type="button"
                className={`pill-btn ${filter === f ? 'active' : ''}`}
                onClick={() => setFilter(f)}
              >
                {f === 'ALL' ? 'All Papers' : f === 'EASY' ? 'Easy Scoring' : `GATE ${f}`}
              </button>
            ))}
          </div>
          <div style={{ position: 'relative', minWidth: 220 }}>
            <Search size={13} style={{ position: 'absolute', left: 9, top: 10, color: 'var(--text-muted)' }} />
            <input
              className="v-input"
              style={{ paddingLeft: 28, fontSize: 12.5 }}
              placeholder="Search topic..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="row-gap" style={{ flexWrap: 'wrap', maxHeight: 132, overflowY: 'auto' }}>
          {filteredTopics.map(t => {
            const mastered = Boolean(gate.completedTopics[t.id]);
            return (
              <button
                key={t.id}
                type="button"
                className={`pill-btn ${t.id === currentTopic.id ? 'active' : mastered ? 'quiz-ok' : ''}`}
                onClick={() => onSelectTopic(t.id)}
              >
                {mastered ? '✓ ' : ''}
                {t.title}
              </button>
            );
          })}
        </div>
      </div>

      {/* Topic Detail Header */}
      <div className="card">
        <div className="row-gap" style={{ justifyContent: 'space-between', flexWrap: 'wrap', marginBottom: 10 }}>
          <div>
            <div className="row-gap" style={{ flexWrap: 'wrap', marginBottom: 6 }}>
              <span className="badge badge-da">GATE {currentTopic.paper}</span>
              <span className="badge">{currentTopic.chapter}</span>
              <span className="tag tag-must">{currentTopic.marks}</span>
              <span className="tag">{currentTopic.difficulty}</span>
              <span className="tag">{currentTopic.priority}</span>
              {isMastered && <span className="tag tag-ok">✓ Mastered (≥70%)</span>}
            </div>
            <h2 style={{ margin: 0, fontSize: 19 }}>{currentTopic.title}</h2>
            <p className="muted small" style={{ margin: '4px 0 0' }}>
              {currentTopic.intuition}
            </p>
          </div>
          <div style={{ minWidth: 200 }}>
            <div className="row-gap small" style={{ justifyContent: 'space-between', marginBottom: 4 }}>
              <span>Completion</span>
              <strong>{topicSolvedCount}/{currentTopic.problems.length} ({topicPct}%)</strong>
            </div>
            <div className="progress-bar">
              <div className={`progress-fill ${isMastered ? 'success' : ''}`} style={{ width: `${topicPct}%` }} />
            </div>
          </div>
        </div>

        {/* Internal Tabs */}
        <div className="row-gap" style={{ flexWrap: 'wrap', borderTop: '1px solid var(--border)', paddingTop: 12 }}>
          <button
            type="button"
            className={`pill-btn ${subtab === 'practice' ? 'active' : ''}`}
            onClick={() => onChangeSubtab('practice')}
          >
            <Code2 size={13} /> 1. Practice Arena ({currentTopic.problems.length})
          </button>
          <button
            type="button"
            className={`pill-btn ${subtab === 'theory' ? 'active' : ''}`}
            onClick={() => onChangeSubtab('theory')}
          >
            <BookOpen size={13} /> 2. Theory &amp; Notes
          </button>
          <button
            type="button"
            className={`pill-btn ${subtab === 'visual' ? 'active' : ''}`}
            onClick={() => onChangeSubtab('visual')}
          >
            <Eye size={13} /> 3. Diagrams &amp; Visual Learning
          </button>
          <button
            type="button"
            className={`pill-btn ${subtab === 'interactive' ? 'active' : ''}`}
            onClick={() => onChangeSubtab('interactive')}
          >
            <Sparkles size={13} /> 4. Interactive Visualizers
          </button>
          <button
            type="button"
            className={`pill-btn ${subtab === 'quizzes' ? 'active' : ''}`}
            onClick={() => onChangeSubtab('quizzes')}
          >
            <CheckCircle2 size={13} /> 5. Quick Quizzes ({quickChecks.length})
          </button>
          <button
            type="button"
            className={`pill-btn ${subtab === 'tricks' ? 'active' : ''}`}
            onClick={() => onChangeSubtab('tricks')}
          >
            <Lightbulb size={13} /> 6. Mistakes &amp; Tricks
          </button>
        </div>
      </div>

      {/* Subtab Content */}
      <div className="card">
        {subtab === 'practice' && (
          <div className="stack-md">
            <div className="row-gap" style={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
              <span className="small muted">Mark problems for targeted revision or flag difficult ones:</span>
              <div className="row-gap" style={{ flexWrap: 'wrap' }}>
                {currentTopic.problems.map((pr, i) => (
                  <div key={pr.id} className="row-gap" style={{ gap: 4 }}>
                    <button
                      type="button"
                      className={`btn btn-sm ${gate.revisionMarkedProblems[pr.id] ? 'btn-violet' : 'btn-secondary'}`}
                      onClick={() => toggleFlagProblem(pr.id, 'revision')}
                      title="Mark for Revision"
                    >
                      <Flag size={11} /> P{i + 1} Rev
                    </button>
                    <button
                      type="button"
                      className={`btn btn-sm ${gate.difficultProblems[pr.id] ? 'btn' : 'btn-secondary'}`}
                      onClick={() => toggleFlagProblem(pr.id, 'difficult')}
                      title="Mark as Difficult"
                    >
                      <AlertCircle size={11} /> Hard
                    </button>
                  </div>
                ))}
              </div>
            </div>
            <PracticeArena
              problems={currentTopic.problems}
              topicTitle={currentTopic.title}
              solvedIds={gate.solvedProblems}
              onSolveCorrect={handleSolveCorrect}
              onLogWrong={handleLogWrong}
              onAskAI={onAskGuruji}
            />
          </div>
        )}

        {subtab === 'theory' && (
          <div className="stack-md">
            <div className="v-card-elevated">
              <div className="small muted" style={{ marginBottom: 4 }}>Tenglish Intuition Tip</div>
              <div>{currentTopic.tenglishTip}</div>
            </div>
            {currentTopic.concepts.map((c, idx) => (
              <div key={idx} className="v-card-elevated">
                <h4 style={{ margin: '0 0 6px' }}>{c.heading}</h4>
                <p style={{ margin: 0, whiteSpace: 'pre-wrap' }}>{c.detail}</p>
              </div>
            ))}
          </div>
        )}

        {subtab === 'visual' && (
          <div className="stack-md">
            <h3 style={{ margin: 0, fontSize: 15 }}>Concept Diagram</h3>
            <div
              className="viz-box"
              style={{ overflowX: 'auto' }}
              dangerouslySetInnerHTML={{ __html: currentTopic.diagramSvg }}
            />
          </div>
        )}

        {subtab === 'interactive' && <InteractiveVisualizers />}

        {subtab === 'quizzes' && (
          <div className="stack-md">
            {quickChecks.length === 0 ? (
              <p className="muted">No inline concept quizzes for this topic yet. Use Practice Arena!</p>
            ) : (
              quickChecks.map((c, qi) => {
                const qKey = `${currentTopic.id}_qc_${qi}`;
                const picked = gate.inlineQuizAns[qKey];
                const qc = c.quickCheck!;
                const isCorrect = picked === qc.ans;
                return (
                  <div key={qKey} className="v-card-elevated stack-sm">
                    <div><strong>Q{qi + 1}:</strong> {qc.q}</div>
                    <div className="opts-stack">
                      {qc.opts.map((opt, oi) => {
                        const letter = String.fromCharCode(65 + oi);
                        return (
                          <button
                            key={letter}
                            type="button"
                            className={`option-btn ${picked === letter ? 'selected' : ''}`}
                            onClick={() =>
                              onUpdateGate(prev => ({
                                ...prev,
                                inlineQuizAns: { ...prev.inlineQuizAns, [qKey]: letter }
                              }))
                            }
                          >
                            <strong>({letter})</strong> {opt}
                          </button>
                        );
                      })}
                    </div>
                    {picked && (
                      <div className={`feedback-banner ${isCorrect ? 'ok' : 'err'}`}>
                        {isCorrect ? 'Correct!' : `Answer: (${qc.ans})`} — {qc.exp}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        )}

        {subtab === 'tricks' && (
          <div className="grid-2">
            <div className="v-card-elevated stack-sm">
              <h4 style={{ margin: 0, color: 'var(--success)' }}>Exam Shortcuts &amp; Tricks</h4>
              <ul style={{ margin: 0, paddingLeft: 18 }}>
                {currentTopic.tricks.map((tr, i) => (
                  <li key={i} style={{ marginBottom: 6 }}>{tr}</li>
                ))}
              </ul>
            </div>
            <div className="v-card-elevated stack-sm">
              <h4 style={{ margin: 0, color: 'var(--danger)' }}>Common Mistakes to Avoid</h4>
              <ul style={{ margin: 0, paddingLeft: 18 }}>
                {currentTopic.mistakes.map((ms, i) => (
                  <li key={i} style={{ marginBottom: 6 }}>{ms}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
