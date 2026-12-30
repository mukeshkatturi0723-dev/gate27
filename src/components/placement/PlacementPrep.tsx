import React, { useState } from 'react';
import { CheckCircle2, Sparkles } from 'lucide-react';
import { PLACEMENT_PREP_TOPICS } from '../../data/placementData';
import { PlacementState } from '../../types';
import { getTodayISO } from '../../store/vinsiosStore';

interface Props {
  placement: PlacementState;
  onUpdatePlacement: (updater: (prev: PlacementState) => PlacementState) => void;
  onAskCareerAI: (prompt: string) => void;
}

const COMPANY_PATHS = [
  {
    company: 'Google',
    focus: 'Strong DSA (Graphs, DP, Trees), clean algorithmic complexity, system design basics, and ML fundamentals for AI roles.'
  },
  {
    company: 'Microsoft',
    focus: 'Problem solving + OOP/OS/DBMS clarity, practical engineering projects, and structured behavioral storytelling.'
  },
  {
    company: 'Amazon',
    focus: 'Leadership Principles (STAR stories with real metrics), scalable backend/API design, and solid medium DSA speed.'
  }
];

export const PlacementPrep: React.FC<Props> = ({ placement, onUpdatePlacement, onAskCareerAI }) => {
  const [selectedTopicId, setSelectedTopicId] = useState(PLACEMENT_PREP_TOPICS[0].id);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const todayISO = getTodayISO();

  const topic = PLACEMENT_PREP_TOPICS.find(t => t.id === selectedTopicId) || PLACEMENT_PREP_TOPICS[0];

  const handlePick = (qIdx: number, letter: string, correctAns: string) => {
    const key = `${topic.id}_${qIdx}`;
    setAnswers(prev => ({ ...prev, [key]: letter }));
    if (letter === correctAns) {
      onUpdatePlacement(prev => ({
        ...prev,
        interviewScores: {
          ...prev.interviewScores,
          [topic.id]: {
            score: (prev.interviewScores[topic.id]?.score || 0) + 1,
            total: topic.sampleQuestions.length,
            date: todayISO
          }
        }
      }));
    }
  };

  return (
    <div className="stack-md">
      <div className="v-page-header" style={{ marginBottom: 4 }}>
        <div>
          <h1 className="v-page-title">Placement &amp; Interview Preparation</h1>
          <p className="v-page-subtitle">
            Core CS, AI/ML system design, aptitude, behavioral STAR prep, and company-aligned study paths.
          </p>
        </div>
        <button
          type="button"
          className="btn btn-violet btn-sm"
          onClick={() => onAskCareerAI(`Run a 5-question mock interview with me on ${topic.title} and evaluate my answers one by one.`)}
        >
          <Sparkles size={14} /> Start Mock Interview with Career AI
        </button>
      </div>

      {/* Company Preparation Focus */}
      <div className="grid-3">
        {COMPANY_PATHS.map(c => (
          <div key={c.company} className="card stack-sm">
            <div className="row-gap" style={{ justifyContent: 'space-between' }}>
              <strong>{c.company} Prep Focus</strong>
              <span className="badge badge-cs">Public Guidelines</span>
            </div>
            <p className="small muted" style={{ margin: 0 }}>{c.focus}</p>
          </div>
        ))}
      </div>

      {/* Topic Selector */}
      <div className="row-gap" style={{ flexWrap: 'wrap' }}>
        {PLACEMENT_PREP_TOPICS.map(t => (
          <button
            key={t.id}
            type="button"
            className={`pill-btn ${t.id === topic.id ? 'active' : ''}`}
            onClick={() => setSelectedTopicId(t.id)}
          >
            {t.category}: {t.title}
          </button>
        ))}
      </div>

      {/* Study Notes & Quiz */}
      <div className="grid-2" style={{ alignItems: 'start' }}>
        <div className="card stack-sm">
          <h3 style={{ margin: 0, fontSize: 15 }}>Key Revision Points — {topic.title}</h3>
          <ul className="small" style={{ margin: 0, paddingLeft: 18 }}>
            {topic.keyPoints.map((kp, i) => (
              <li key={i} style={{ marginBottom: 8 }}>{kp}</li>
            ))}
          </ul>
        </div>

        <div className="card stack-md">
          <h3 style={{ margin: 0, fontSize: 15 }}>Quick Interview Check</h3>
          {topic.sampleQuestions.map((sq, qi) => {
            const key = `${topic.id}_${qi}`;
            const picked = answers[key];
            const ok = picked === sq.ans;
            return (
              <div key={key} className="v-card-elevated stack-sm">
                <div className="small"><strong>Q{qi + 1}:</strong> {sq.q}</div>
                <div className="opts-stack">
                  {sq.opts.map((opt, oi) => {
                    const letter = String.fromCharCode(65 + oi);
                    return (
                      <button
                        key={letter}
                        type="button"
                        className={`option-btn ${picked === letter ? 'selected' : ''}`}
                        onClick={() => handlePick(qi, letter, sq.ans)}
                      >
                        <strong>({letter})</strong> {opt}
                      </button>
                    );
                  })}
                </div>
                {picked && (
                  <div className={`feedback-banner ${ok ? 'ok' : 'err'}`}>
                    <CheckCircle2 size={14} /> {ok ? 'Correct!' : `Answer: (${sq.ans})`} — {sq.exp}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
