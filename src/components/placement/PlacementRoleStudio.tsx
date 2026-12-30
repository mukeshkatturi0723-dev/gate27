import React, { useState } from 'react';
import { BookOpen, CheckCircle2, Code2, Eye, Lightbulb, Sparkles } from 'lucide-react';
import { PLACEMENT_TOPICS, PlacementRoleTrack } from '../../data/placementTopics';
import { GateProgressState, PlacementState, PracticeProblem } from '../../types';
import { PracticeArena } from '../PracticeArena';
import { getTodayISO } from '../../store/vinsiosStore';

interface Props {
  placement: PlacementState;
  gate: GateProgressState;
  onUpdatePlacement: (updater: (prev: PlacementState) => PlacementState) => void;
  onUpdateGate: (updater: (prev: GateProgressState) => GateProgressState) => void;
  onAskCareerAI: (prompt: string) => void;
}

export const PlacementRoleStudio: React.FC<Props> = ({
  placement,
  gate,
  onUpdatePlacement,
  onUpdateGate,
  onAskCareerAI
}) => {
  const [roleFilter, setRoleFilter] = useState<'ALL' | PlacementRoleTrack>('ALL');
  const [levelFilter, setLevelFilter] = useState<'ALL' | 'Foundation' | 'Medium' | 'Company-Level'>('ALL');
  const [selectedId, setSelectedId] = useState<string>(PLACEMENT_TOPICS[0].id);
  const [subtab, setSubtab] = useState<'practice' | 'theory' | 'visual' | 'quizzes' | 'tricks'>('practice');
  const [quickChecksAns, setQuickChecksAns] = useState<Record<string, string>>({});
  const todayISO = getTodayISO();

  const filteredTopics = PLACEMENT_TOPICS.filter(t => {
    if (roleFilter !== 'ALL' && t.roleTrack !== roleFilter) return false;
    if (levelFilter !== 'ALL' && t.level !== levelFilter) return false;
    return true;
  });

  const currentTopic =
    PLACEMENT_TOPICS.find(t => t.id === selectedId) || filteredTopics[0] || PLACEMENT_TOPICS[0];

  // Combine placement & synced GATE solved IDs
  const mergedSolved: Record<string, boolean> = {
    ...gate.solvedProblems,
    ...placement.solvedDsaProblems
  };

  const handleSolveCorrect = (p: PracticeProblem) => {
    onUpdatePlacement(prev => ({
      ...prev,
      solvedDsaProblems: { ...prev.solvedDsaProblems, [p.id]: true },
      dailyActivity: { ...prev.dailyActivity, [todayISO]: (prev.dailyActivity[todayISO] || 0) + 1 }
    }));
    // Cross-mode sync if topic maps to a GATE topic
    if (currentTopic.sharedGateTopicId) {
      onUpdateGate(prev => ({
        ...prev,
        solvedProblems: { ...prev.solvedProblems, [p.id]: true }
      }));
    }
  };

  const roleReadiness = (track: PlacementRoleTrack) => {
    const trackTopics = PLACEMENT_TOPICS.filter(t => t.roleTrack === track);
    const total = trackTopics.reduce((s, t) => s + t.problems.length, 0);
    const solved = trackTopics.reduce(
      (s, t) => s + t.problems.filter(p => mergedSolved[p.id]).length,
      0
    );
    return total ? Math.round((solved / total) * 100) : 0;
  };

  const quickChecks = currentTopic.concepts.filter(c => c.quickCheck);

  return (
    <div className="stack-md">
      <div className="v-page-header" style={{ marginBottom: 4 }}>
        <div>
          <h1 className="v-page-title">Role-Wise Practice Studio (Foundation → Offer)</h1>
          <p className="v-page-subtitle">
            Learn from scratch with Intuition, Tenglish tips, Diagrams, Quick Checks, and Practice Arena problems.
          </p>
        </div>
        <button
          type="button"
          className="btn btn-violet btn-sm"
          onClick={() =>
            onAskCareerAI(`Teach me "${currentTopic.title}" from scratch and ask me 2 interview follow-up questions.`)
          }
        >
          <Sparkles size={14} /> Practice with Career AI
        </button>
      </div>

      {/* Role Readiness Bars */}
      <div className="grid-3">
        {(
          [
            { id: 'AI_ENG', label: 'AI Engineer Readiness' },
            { id: 'SDE', label: 'SDE Readiness' },
            { id: 'DATA_AI', label: 'Data Analytics + AI Readiness' }
          ] as const
        ).map(r => {
          const pct = roleReadiness(r.id);
          return (
            <div key={r.id} className="card stack-sm" style={{ gap: 6 }}>
              <div className="row-gap small" style={{ justifyContent: 'space-between' }}>
                <strong>{r.label}</strong>
                <span>{pct}%</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill violet" style={{ width: `${pct}%` }} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Role & Level Filters (horizontally scrollable on mobile) */}
      <div className="card stack-sm">
        <div className="h-scroll-row">
          {([
            { id: 'ALL', label: 'All Roles' },
            { id: 'AI_ENG', label: 'AI Engineer' },
            { id: 'SDE', label: 'SDE' },
            { id: 'DATA_AI', label: 'Data Analytics with AI' }
          ] as const).map(r => (
            <button
              key={r.id}
              type="button"
              className={`pill-btn ${roleFilter === r.id ? 'active' : ''}`}
              onClick={() => setRoleFilter(r.id)}
            >
              {r.label}
            </button>
          ))}
        </div>
        <div className="h-scroll-row">
          {(['ALL', 'Foundation', 'Medium', 'Company-Level'] as const).map(lv => (
            <button
              key={lv}
              type="button"
              className={`pill-btn ${levelFilter === lv ? 'active' : ''}`}
              onClick={() => setLevelFilter(lv)}
            >
              {lv === 'ALL' ? 'All Levels' : lv}
            </button>
          ))}
        </div>
        <div className="h-scroll-row" style={{ paddingTop: 4 }}>
          {filteredTopics.map(t => {
            const solvedInT = t.problems.filter(p => mergedSolved[p.id]).length;
            const done = t.problems.length > 0 && solvedInT === t.problems.length;
            return (
              <button
                key={t.id}
                type="button"
                className={`pill-btn ${t.id === currentTopic.id ? 'active' : done ? 'quiz-ok' : ''}`}
                onClick={() => setSelectedId(t.id)}
              >
                {done ? '✓ ' : ''}
                {t.trackCode}: {t.title.replace(/^[^:]+:\s*/, '')}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Topic Header & Subtabs */}
      <div className="card stack-sm">
        <div className="row-gap" style={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
          <div>
            <div className="h-scroll-row" style={{ marginBottom: 6 }}>
              <span className="badge badge-cs">{currentTopic.chapter}</span>
              <span className="tag tag-must">{currentTopic.level}</span>
              {currentTopic.sharedGateTopicId && (
                <span className="tag tag-ok">Synced with GATE Mode</span>
              )}
            </div>
            <h2 style={{ margin: 0, fontSize: 18 }}>{currentTopic.title}</h2>
            <p className="small muted" style={{ margin: '4px 0 0' }}>{currentTopic.intuition}</p>
          </div>
        </div>

        <div className="h-scroll-row" style={{ borderTop: '1px solid var(--border)', paddingTop: 10 }}>
          <button type="button" className={`pill-btn ${subtab === 'practice' ? 'active' : ''}`} onClick={() => setSubtab('practice')}>
            <Code2 size={13} /> Practice ({currentTopic.problems.length})
          </button>
          <button type="button" className={`pill-btn ${subtab === 'theory' ? 'active' : ''}`} onClick={() => setSubtab('theory')}>
            <BookOpen size={13} /> Theory &amp; Notes
          </button>
          <button type="button" className={`pill-btn ${subtab === 'visual' ? 'active' : ''}`} onClick={() => setSubtab('visual')}>
            <Eye size={13} /> Architecture Diagram
          </button>
          <button type="button" className={`pill-btn ${subtab === 'quizzes' ? 'active' : ''}`} onClick={() => setSubtab('quizzes')}>
            <CheckCircle2 size={13} /> Quick Checks ({quickChecks.length})
          </button>
          <button type="button" className={`pill-btn ${subtab === 'tricks' ? 'active' : ''}`} onClick={() => setSubtab('tricks')}>
            <Lightbulb size={13} /> Tricks &amp; Rejection Traps
          </button>
        </div>
      </div>

      {/* Subtab Content */}
      <div className="card">
        {subtab === 'practice' && (
          <PracticeArena
            problems={currentTopic.problems}
            topicTitle={currentTopic.title}
            solvedIds={mergedSolved}
            onSolveCorrect={handleSolveCorrect}
            onLogWrong={() => {}}
            onAskAI={onAskCareerAI}
          />
        )}

        {subtab === 'theory' && (
          <div className="stack-md">
            <div className="v-card-elevated">
              <div className="small muted" style={{ marginBottom: 4 }}>Mentor Intuition (Tenglish)</div>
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
          <div className="viz-box" style={{ overflowX: 'auto' }} dangerouslySetInnerHTML={{ __html: currentTopic.diagramSvg }} />
        )}

        {subtab === 'quizzes' && (
          <div className="stack-md">
            {quickChecks.map((c, qi) => {
              const key = `${currentTopic.id}_qc_${qi}`;
              const picked = quickChecksAns[key];
              const qc = c.quickCheck!;
              const ok = picked === qc.ans;
              return (
                <div key={key} className="v-card-elevated stack-sm">
                  <div><strong>Q{qi + 1}:</strong> {qc.q}</div>
                  <div className="opts-stack">
                    {qc.opts.map((opt, oi) => {
                      const letter = String.fromCharCode(65 + oi);
                      return (
                        <button
                          key={letter}
                          type="button"
                          className={`option-btn ${picked === letter ? 'selected' : ''}`}
                          onClick={() => setQuickChecksAns(prev => ({ ...prev, [key]: letter }))}
                        >
                          <strong>({letter})</strong> {opt}
                        </button>
                      );
                    })}
                  </div>
                  {picked && (
                    <div className={`feedback-banner ${ok ? 'ok' : 'err'}`}>
                      {ok ? 'Correct!' : `Answer: (${qc.ans})`} — {qc.exp}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {subtab === 'tricks' && (
          <div className="grid-2">
            <div className="v-card-elevated stack-sm">
              <h4 style={{ margin: 0, color: 'var(--success)' }}>Interview Shortcuts</h4>
              <ul style={{ margin: 0, paddingLeft: 18 }}>
                {currentTopic.tricks.map((tr, i) => <li key={i} style={{ marginBottom: 6 }}>{tr}</li>)}
              </ul>
            </div>
            <div className="v-card-elevated stack-sm">
              <h4 style={{ margin: 0, color: 'var(--danger)' }}>Common Rejection Traps</h4>
              <ul style={{ margin: 0, paddingLeft: 18 }}>
                {currentTopic.mistakes.map((ms, i) => <li key={i} style={{ marginBottom: 6 }}>{ms}</li>)}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
