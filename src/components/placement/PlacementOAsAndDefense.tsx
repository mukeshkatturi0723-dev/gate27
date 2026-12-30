import React, { useState } from 'react';
import { Award, CheckCircle2, Clock, ExternalLink, Eye, FileText, Play, ShieldCheck, Sparkles } from 'lucide-react';
import { PLACEMENT_MOCK_OAS } from '../../data/placementMocks';
import { PROJECT_DEFENSE_BANK } from '../../data/interviewDefense';
import { MUKESH_PROFILE } from '../../data/placementTopics';
import { MockTest, PlacementState } from '../../types';
import { ExamSimulator } from '../ExamSimulator';
import { getTodayISO } from '../../store/vinsiosStore';

interface Props {
  placement: PlacementState;
  onUpdatePlacement: (updater: (prev: PlacementState) => PlacementState) => void;
  onAskCareerAI: (prompt: string) => void;
  onOpenCalc: () => void;
}

export const PlacementOAsAndDefense: React.FC<Props> = ({
  placement,
  onUpdatePlacement,
  onAskCareerAI,
  onOpenCalc
}) => {
  const [subview, setSubview] = useState<'oas' | 'defense' | 'cheatsheets' | 'playbook'>('oas');
  const [activeOA, setActiveOA] = useState<MockTest | null>(null);
  const [revealedDefense, setRevealedDefense] = useState<Record<string, boolean>>({});
  const [defCategory, setDefCategory] = useState<string>('ALL');
  const todayISO = getTodayISO();

  if (activeOA) {
    return (
      <ExamSimulator
        mock={activeOA}
        tutorMode={true}
        onExit={() => setActiveOA(null)}
        onOpenCalc={onOpenCalc}
        onComplete={res => {
          onUpdatePlacement(prev => ({
            ...prev,
            interviewScores: {
              ...prev.interviewScores,
              [activeOA.id]: {
                score: Number(res.score.toFixed(1)),
                total: activeOA.questions.length,
                date: todayISO
              }
            },
            dailyActivity: { ...prev.dailyActivity, [todayISO]: (prev.dailyActivity[todayISO] || 0) + 2 }
          }));
          setActiveOA(null);
        }}
      />
    );
  }

  const filteredDefense = PROJECT_DEFENSE_BANK.filter(
    d => defCategory === 'ALL' || d.category === defCategory
  );

  return (
    <div className="stack-md">
      <div className="v-page-header" style={{ marginBottom: 4 }}>
        <div>
          <h1 className="v-page-title">Mock OAs, Project Defense &amp; Interview Hub</h1>
          <p className="v-page-subtitle">
            Company-style OAs, STAR defense for Mukesh's 4 projects &amp; 2 internships, Cheat Sheets, and Cracking Playbook.
          </p>
        </div>
        <div className="h-scroll-row">
          <button type="button" className={`pill-btn ${subview === 'oas' ? 'active' : ''}`} onClick={() => setSubview('oas')}>
            <Play size={12} /> Company OAs ({PLACEMENT_MOCK_OAS.length})
          </button>
          <button type="button" className={`pill-btn ${subview === 'defense' ? 'active' : ''}`} onClick={() => setSubview('defense')}>
            <ShieldCheck size={12} /> Project Defense &amp; HR
          </button>
          <button type="button" className={`pill-btn ${subview === 'cheatsheets' ? 'active' : ''}`} onClick={() => setSubview('cheatsheets')}>
            <FileText size={12} /> Cheat Sheets &amp; Profile
          </button>
          <button type="button" className={`pill-btn ${subview === 'playbook' ? 'active' : ''}`} onClick={() => setSubview('playbook')}>
            <Award size={12} /> Company Playbook
          </button>
        </div>
      </div>

      {subview === 'oas' && (
        <div className="grid-2">
          {PLACEMENT_MOCK_OAS.map(oa => {
            const prev = placement.interviewScores[oa.id];
            return (
              <div key={oa.id} className="card stack-sm">
                <div className="row-gap" style={{ justifyContent: 'space-between' }}>
                  <span className="badge badge-cs">{oa.difficulty}</span>
                  <span className="small muted row-gap"><Clock size={12} /> {oa.durationMin}m • {oa.questions.length} Qs</span>
                </div>
                <h3 style={{ margin: 0, fontSize: 16 }}>{oa.title}</h3>
                <p className="small muted" style={{ margin: 0 }}>{oa.subtitle}</p>
                <div className="row-gap" style={{ justifyContent: 'space-between', marginTop: 6 }}>
                  {prev ? (
                    <span className="small" style={{ color: 'var(--success)' }}>
                      <CheckCircle2 size={13} /> Last Score: <strong>{prev.score}</strong> ({prev.date})
                    </span>
                  ) : (
                    <span className="small muted">Not attempted</span>
                  )}
                  <button type="button" className="btn btn-violet btn-sm" onClick={() => setActiveOA(oa)}>
                    <Play size={13} /> Start OA
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {subview === 'defense' && (
        <div className="stack-md">
          <div className="h-scroll-row">
            {['ALL', 'Customer Churn', 'CineMatch AI', 'Sentix & Twitter NLP', 'SmartExit IoT', 'Internships', 'HR & Behavioral'].map(cat => (
              <button
                key={cat}
                type="button"
                className={`pill-btn ${defCategory === cat ? 'active' : ''}`}
                onClick={() => setDefCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="stack-sm">
            {filteredDefense.map(d => {
              const shown = Boolean(revealedDefense[d.id]);
              return (
                <div key={d.id} className="card stack-sm">
                  <div className="row-gap" style={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
                    <span className="badge badge-cs">{d.category}</span>
                    <button
                      type="button"
                      className="btn btn-sm btn-ghost"
                      onClick={() => onAskCareerAI(`Mock interview me on this question and critique my answer: "${d.question}"`)}
                    >
                      <Sparkles size={13} /> Practice with AI
                    </button>
                  </div>
                  <div style={{ fontWeight: 600 }}>{d.question}</div>
                  <div className="small muted">Why interviewers ask this: {d.whyAsked}</div>
                  <div>
                    <button
                      type="button"
                      className="btn btn-sm btn-secondary"
                      onClick={() => setRevealedDefense(prev => ({ ...prev, [d.id]: !prev[d.id] }))}
                    >
                      <Eye size={13} /> {shown ? 'Hide Model STAR Answer' : 'Reveal Model STAR Answer'}
                    </button>
                  </div>
                  {shown && (
                    <div className="hint-box">
                      <strong>Model Answer:</strong> {d.modelAnswer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {subview === 'cheatsheets' && (
        <div className="stack-md">
          {/* Mukesh Profile Hub */}
          <div className="card stack-sm">
            <h3 style={{ margin: 0, fontSize: 15 }}>Candidate Profile &amp; Links ({MUKESH_PROFILE.name})</h3>
            <p className="small muted" style={{ margin: 0 }}>
              {MUKESH_PROFILE.degree} • CGPA {MUKESH_PROFILE.cgpa} • {MUKESH_PROFILE.college}
            </p>
            <div className="h-scroll-row">
              <a href={MUKESH_PROFILE.github} target="_blank" rel="noreferrer" className="btn btn-sm btn-secondary"><ExternalLink size={12} /> GitHub</a>
              <a href={MUKESH_PROFILE.linkedin} target="_blank" rel="noreferrer" className="btn btn-sm btn-secondary"><ExternalLink size={12} /> LinkedIn</a>
              <a href={MUKESH_PROFILE.portfolio} target="_blank" rel="noreferrer" className="btn btn-sm btn-secondary"><ExternalLink size={12} /> Portfolio</a>
            </div>
          </div>

          <div className="grid-2">
            <div className="card stack-sm">
              <h3 style={{ margin: 0, fontSize: 15 }}>Blind-75 Pattern Cheat Sheet</h3>
              <ul className="small" style={{ margin: 0, paddingLeft: 18 }}>
                <li><strong>Two Pointers / Sliding Window:</strong> Sorted pairs, longest unique substring, min window.</li>
                <li><strong>Prefix Sum + HashMap:</strong> Subarray sum = K (supports negatives).</li>
                <li><strong>Binary Search on Answer:</strong> Min capacity/speed with monotonic check.</li>
                <li><strong>Monotonic Stack:</strong> Next greater element, daily temperatures, histogram.</li>
                <li><strong>Graphs (BFS / Topo / Dijkstra):</strong> Shortest unweighted path, cycle detection, weighted shortest path.</li>
              </ul>
            </div>

            <div className="card stack-sm">
              <h3 style={{ margin: 0, fontSize: 15 }}>SQL Window Functions &amp; RAG Checklist</h3>
              <ul className="small" style={{ margin: 0, paddingLeft: 18 }}>
                <li><code>DENSE_RANK() OVER (PARTITION BY dept ORDER BY sal DESC)</code> — Top-N without rank gaps.</li>
                <li><code>LAG(rev) OVER (ORDER BY month)</code> — MoM growth comparison.</li>
                <li><strong>RAG Checklist:</strong> Overlap chunking (10–20%), Hybrid BM25+Dense, Metadata Citations, RAGAS Faithfulness eval.</li>
                <li><strong>Latency Numbers:</strong> L1 cache ~1ns, RAM ~100ns, SSD ~100µs, Same-region API ~1–5ms, LLM TTFT ~300–1000ms.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {subview === 'playbook' && (
        <div className="grid-3">
          <div className="card stack-sm">
            <span className="badge badge-da">Service &amp; Consulting</span>
            <h3 style={{ margin: 0, fontSize: 15 }}>TCS / Infosys / Deloitte</h3>
            <p className="small muted">Focus on OA speed (Aptitude + Basic Coding + SQL Joins), clean explanation of Customer Churn &amp; EduSkills internship, and clear communication.</p>
          </div>
          <div className="card stack-sm">
            <span className="badge badge-cs">Product MNCs</span>
            <h3 style={{ margin: 0, fontSize: 15 }}>Amazon / Microsoft / Oracle</h3>
            <p className="small muted">Master Blind-75 DSA patterns in Java/Python, ACID/Indexing/OS/CN core, System Design basics, and STAR stories with honest metrics.</p>
          </div>
          <div className="card stack-sm">
            <span className="badge tag-ok">AI Startups</span>
            <h3 style={{ margin: 0, fontSize: 15 }}>GenAI &amp; ML Engineer Roles</h3>
            <p className="small muted">Ship deployed FastAPI + Docker + RAG/XGBoost demos with clean GitHub READMEs, evaluation benchmarks, and live portfolio links.</p>
          </div>
        </div>
      )}
    </div>
  );
};
