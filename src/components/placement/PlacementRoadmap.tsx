import React, { useState } from 'react';
import { CheckCircle2, ExternalLink, Sparkles } from 'lucide-react';
import { PLACEMENT_ROADMAP } from '../../data/placementData';
import { PlacementState } from '../../types';
import { getTodayISO } from '../../store/vinsiosStore';

interface Props {
  view: 'roadmap' | 'aiml';
  placement: PlacementState;
  onUpdatePlacement: (updater: (prev: PlacementState) => PlacementState) => void;
  onAskCareerAI: (prompt: string) => void;
}

export const PlacementRoadmap: React.FC<Props> = ({
  view,
  placement,
  onUpdatePlacement,
  onAskCareerAI
}) => {
  const [selectedPhase, setSelectedPhase] = useState<string>('ALL');
  const todayISO = getTodayISO();

  const toggleLesson = (lessonId: string) => {
    onUpdatePlacement(prev => {
      const nextDone = !prev.completedLessons[lessonId];
      return {
        ...prev,
        completedLessons: { ...prev.completedLessons, [lessonId]: nextDone },
        dailyActivity: nextDone
          ? { ...prev.dailyActivity, [todayISO]: (prev.dailyActivity[todayISO] || 0) + 1 }
          : prev.dailyActivity
      };
    });
  };

  const phases = PLACEMENT_ROADMAP.filter(p => {
    if (view === 'aiml') return p.phaseNumber >= 2 && p.phaseNumber <= 5;
    if (selectedPhase !== 'ALL') return p.id === selectedPhase;
    return true;
  });

  return (
    <div className="stack-md">
      <div className="v-page-header" style={{ marginBottom: 4 }}>
        <div>
          <h1 className="v-page-title">
            {view === 'aiml' ? 'AI/ML & GenAI Learning Hub' : '180-Day Placement Learning Roadmap'}
          </h1>
          <p className="v-page-subtitle">
            {view === 'aiml'
              ? 'Mathematics, Machine Learning, Deep Learning (PyTorch), and Generative AI / RAG Engineering.'
              : 'Six-month structured path for AI/ML Engineer & SDE readiness using Python for AI/ML.'}
          </p>
        </div>
        {view === 'roadmap' && (
          <div className="row-gap" style={{ flexWrap: 'wrap' }}>
            <button
              type="button"
              className={`pill-btn ${selectedPhase === 'ALL' ? 'active' : ''}`}
              onClick={() => setSelectedPhase('ALL')}
            >
              All 6 Phases
            </button>
            {PLACEMENT_ROADMAP.map(p => (
              <button
                key={p.id}
                type="button"
                className={`pill-btn ${selectedPhase === p.id ? 'active' : ''}`}
                onClick={() => setSelectedPhase(p.id)}
              >
                Phase {p.phaseNumber}
              </button>
            ))}
          </div>
        )}
      </div>

      {phases.map(phase => {
        const doneCount = phase.lessons.filter(l => placement.completedLessons[l.id]).length;
        const pct = Math.round((doneCount / phase.lessons.length) * 100);
        return (
          <div key={phase.id} className="card stack-md">
            <div className="row-gap" style={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
              <div>
                <div className="row-gap">
                  <span className="badge badge-cs">{phase.daysRange}</span>
                  <h3 style={{ margin: 0, fontSize: 16 }}>{phase.title}</h3>
                </div>
                <p className="small muted" style={{ margin: '4px 0 0' }}>{phase.summary}</p>
              </div>
              <div style={{ minWidth: 180 }}>
                <div className="row-gap small" style={{ justifyContent: 'space-between', marginBottom: 4 }}>
                  <span>Phase Progress</span>
                  <strong>{doneCount}/{phase.lessons.length} ({pct}%)</strong>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill violet" style={{ width: `${pct}%` }} />
                </div>
              </div>
            </div>

            <div className="stack-sm">
              {phase.lessons.map(lesson => {
                const done = Boolean(placement.completedLessons[lesson.id]);
                return (
                  <div
                    key={lesson.id}
                    className="v-card-elevated row-gap"
                    style={{ justifyContent: 'space-between', flexWrap: 'wrap', opacity: done ? 0.78 : 1 }}
                  >
                    <div className="row-gap" style={{ flex: 1 }}>
                      <button
                        type="button"
                        className={`btn btn-sm ${done ? 'btn-violet' : 'btn-secondary'}`}
                        onClick={() => toggleLesson(lesson.id)}
                      >
                        <CheckCircle2 size={14} /> {done ? 'Completed' : 'Mark Done'}
                      </button>
                      <div>
                        <div style={{ fontWeight: 500 }}>{lesson.title}</div>
                        <div className="small muted">
                          {lesson.category} • {lesson.durationMin} min • {lesson.objectives[0]}
                        </div>
                      </div>
                    </div>
                    <div className="row-gap">
                      <a
                        href={lesson.resourceUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-sm btn-secondary"
                      >
                        <ExternalLink size={12} /> {lesson.resourceLabel}
                      </a>
                      <button
                        type="button"
                        className="btn btn-sm btn-ghost"
                        onClick={() => onAskCareerAI(`Teach me "${lesson.title}" with practical Python examples and common interview questions.`)}
                      >
                        <Sparkles size={13} /> Ask AI
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="small" style={{ color: 'var(--text-secondary)' }}>
              <strong>Phase Milestone Project:</strong> {phase.milestoneProject}
            </div>
          </div>
        );
      })}
    </div>
  );
};
