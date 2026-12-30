import React, { useState } from 'react';
import { CheckCircle2, ExternalLink, FolderGit2, Sparkles } from 'lucide-react';
import { PORTFOLIO_PROJECTS } from '../../data/placementData';
import { PlacementProjectProgress, PlacementState } from '../../types';

interface Props {
  placement: PlacementState;
  onUpdatePlacement: (updater: (prev: PlacementState) => PlacementState) => void;
  onAskCareerAI: (prompt: string) => void;
}

const EMPTY_PROJ: PlacementProjectProgress = {
  repoUrl: '',
  liveUrl: '',
  completedTasks: {},
  readmeChecks: {},
  testChecks: {},
  notes: ''
};

export const ProjectStudio: React.FC<Props> = ({ placement, onUpdatePlacement, onAskCareerAI }) => {
  const [selectedId, setSelectedId] = useState(PORTFOLIO_PROJECTS[0].id);
  const template = PORTFOLIO_PROJECTS.find(p => p.id === selectedId) || PORTFOLIO_PROJECTS[0];
  const prog = placement.projects[template.id] || EMPTY_PROJ;

  const updateProj = (patch: Partial<PlacementProjectProgress>) => {
    onUpdatePlacement(prev => ({
      ...prev,
      projects: {
        ...prev.projects,
        [template.id]: {
          ...(prev.projects[template.id] || EMPTY_PROJ),
          ...patch
        }
      }
    }));
  };

  const toggleMap = (field: 'completedTasks' | 'readmeChecks' | 'testChecks', key: string) => {
    const currentMap = prog[field] || {};
    updateProj({
      [field]: { ...currentMap, [key]: !currentMap[key] }
    });
  };

  const doneTasks = template.tasks.filter(t => prog.completedTasks[t.id]).length;
  const pct = Math.round((doneTasks / template.tasks.length) * 100);

  return (
    <div className="stack-md">
      <div className="v-page-header" style={{ marginBottom: 4 }}>
        <div>
          <h1 className="v-page-title">Project Studio</h1>
          <p className="v-page-subtitle">
            Build 3–4 production-grade, deployed AI/ML &amp; backend projects with tests and honest metrics.
          </p>
        </div>
        <button
          type="button"
          className="btn btn-violet btn-sm"
          onClick={() =>
            onAskCareerAI(`Help me improve my "${template.title}" architecture, README, and interview pitch. Current Repo: ${prog.repoUrl || 'Not linked yet'}`)
          }
        >
          <Sparkles size={14} /> Review Project with Career AI
        </button>
      </div>

      {/* Project Selector */}
      <div className="row-gap" style={{ flexWrap: 'wrap' }}>
        {PORTFOLIO_PROJECTS.map(p => {
          const pProg = placement.projects[p.id];
          const pDone = p.tasks.filter(t => pProg?.completedTasks[t.id]).length;
          return (
            <button
              key={p.id}
              type="button"
              className={`pill-btn ${p.id === template.id ? 'active' : ''}`}
              onClick={() => setSelectedId(p.id)}
            >
              <FolderGit2 size={13} /> {p.title} ({pDone}/{p.tasks.length})
            </button>
          );
        })}
      </div>

      {/* Project Workspace */}
      <div className="card stack-md">
        <div className="row-gap" style={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
          <div>
            <h2 style={{ margin: 0, fontSize: 18 }}>{template.title}</h2>
            <p className="small muted" style={{ margin: '4px 0 0' }}>{template.problemStatement}</p>
          </div>
          <div style={{ minWidth: 190 }}>
            <div className="row-gap small" style={{ justifyContent: 'space-between', marginBottom: 4 }}>
              <span>Build Progress</span>
              <strong>{doneTasks}/{template.tasks.length} ({pct}%)</strong>
            </div>
            <div className="progress-bar">
              <div className="progress-fill violet" style={{ width: `${pct}%` }} />
            </div>
          </div>
        </div>

        <div className="grid-2">
          <div className="v-card-elevated stack-sm">
            <strong className="small">Use Case</strong>
            <div className="small muted">{template.useCase}</div>
            <strong className="small" style={{ marginTop: 4 }}>Tech Stack</strong>
            <div className="row-gap" style={{ flexWrap: 'wrap' }}>
              {template.techStack.map(tech => (
                <span key={tech} className="badge badge-cs">{tech}</span>
              ))}
            </div>
          </div>
          <div className="v-card-elevated stack-sm">
            <strong className="small">System Architecture</strong>
            <div className="small muted">{template.architecture}</div>
            <strong className="small" style={{ marginTop: 4 }}>Interview Explanation Focus</strong>
            <div className="small">{template.interviewPitch}</div>
          </div>
        </div>

        {/* Repository & Live URLs */}
        <div className="grid-2">
          <div className="stack-sm">
            <label className="small muted">GitHub Repository URL (link existing or new repo)</label>
            <div className="row-gap">
              <input
                className="v-input"
                placeholder="https://github.com/username/project"
                value={prog.repoUrl}
                onChange={e => updateProj({ repoUrl: e.target.value })}
              />
              {prog.repoUrl && (
                <a href={prog.repoUrl} target="_blank" rel="noreferrer" className="btn btn-sm btn-secondary">
                  <ExternalLink size={13} />
                </a>
              )}
            </div>
          </div>
          <div className="stack-sm">
            <label className="small muted">Live Deployment URL</label>
            <div className="row-gap">
              <input
                className="v-input"
                placeholder="https://your-app.vercel.app"
                value={prog.liveUrl}
                onChange={e => updateProj({ liveUrl: e.target.value })}
              />
              {prog.liveUrl && (
                <a href={prog.liveUrl} target="_blank" rel="noreferrer" className="btn btn-sm btn-secondary">
                  <ExternalLink size={13} />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Step-by-step Tasks */}
        <div className="stack-sm">
          <strong className="small">Step-by-Step Build Tasks</strong>
          {template.tasks.map(t => {
            const done = Boolean(prog.completedTasks[t.id]);
            return (
              <label key={t.id} className="v-card-elevated row-gap" style={{ cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={done}
                  onChange={() => toggleMap('completedTasks', t.id)}
                />
                <span style={{ textDecoration: done ? 'line-through' : 'none', opacity: done ? 0.7 : 1 }}>
                  {t.label}
                </span>
              </label>
            );
          })}
        </div>

        {/* README & Testing Checklists */}
        <div className="grid-2">
          <div className="v-card-elevated stack-sm">
            <strong className="small">README Quality Checklist</strong>
            {template.readmeChecklist.map((item, i) => (
              <label key={i} className="row-gap small" style={{ cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={Boolean(prog.readmeChecks[String(i)])}
                  onChange={() => toggleMap('readmeChecks', String(i))}
                />
                <span>{item}</span>
              </label>
            ))}
          </div>
          <div className="v-card-elevated stack-sm">
            <strong className="small">Testing &amp; Reliability Checklist</strong>
            {template.testChecklist.map((item, i) => (
              <label key={i} className="row-gap small" style={{ cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={Boolean(prog.testChecks[String(i)])}
                  onChange={() => toggleMap('testChecks', String(i))}
                />
                <span>{item}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="stack-sm">
          <label className="small muted">Architecture &amp; Honest Benchmark Notes</label>
          <textarea
            className="v-textarea"
            rows={3}
            placeholder="Record real validation metrics, latency benchmarks, and design tradeoffs..."
            value={prog.notes}
            onChange={e => updateProj({ notes: e.target.value })}
          />
        </div>
      </div>
    </div>
  );
};
