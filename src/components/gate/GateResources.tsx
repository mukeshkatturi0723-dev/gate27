import React, { useState } from 'react';
import { Bookmark, CheckCircle2, ExternalLink, Plus, Search, Trash2 } from 'lucide-react';
import { ALL_INDIA_RESOURCES, ExternalResource, ResourceSubject } from '../../data/resources';
import { FORMULAS } from '../../data/formulas';
import { GATE_SYLLABUS_CATALOG } from '../../data/syllabusCatalog';
import {
  CS_SPRINT_CHEAT_SHEETS,
  DA_HIGH_WEIGHT_TOPICS,
  QUANT_VISUAL_SHEETS
} from '../../data/referenceSheets';
import { GateProgressState } from '../../types';

const CUSTOM_RES_KEY = 'vinsios_custom_resources_v1';

function loadCustomResources(): ExternalResource[] {
  try {
    const raw = localStorage.getItem(CUSTOM_RES_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

interface Props {
  gate: GateProgressState;
  onUpdateGate: (updater: (prev: GateProgressState) => GateProgressState) => void;
  onJumpToTopic: (topicId: string) => void;
}

export const GateResources: React.FC<Props> = ({ gate, onUpdateGate, onJumpToTopic }) => {
  const [tab, setTab] = useState<'library' | 'cheatsheets' | 'formulas' | 'syllabus'>('library');
  const [paperFilter, setPaperFilter] = useState<'ALL' | 'DA' | 'CS' | 'BOTH'>('ALL');
  const [subjectFilter, setSubjectFilter] = useState<string>('ALL');
  const [typeFilter, setTypeFilter] = useState<string>('ALL');
  const [bookmarkedOnly, setBookmarkedOnly] = useState(false);
  const [search, setSearch] = useState('');

  const [customResources, setCustomResources] = useState<ExternalResource[]>(() => loadCustomResources());
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newProvider, setNewProvider] = useState('');
  const [newUrl, setNewUrl] = useState('');
  const [newSubject, setNewSubject] = useState<ResourceSubject>('Databases');
  const [newPaper, setNewPaper] = useState<'DA' | 'CS' | 'BOTH'>('DA');
  const [newType, setNewType] = useState<ExternalResource['type']>('Notes & Quizzes');
  const [newWhy, setNewWhy] = useState('');

  const allResources = [...customResources, ...ALL_INDIA_RESOURCES];

  const filteredResources = allResources.filter(r => {
    if (paperFilter !== 'ALL' && r.paper !== paperFilter) return false;
    if (subjectFilter !== 'ALL' && r.subject !== subjectFilter) return false;
    if (typeFilter !== 'ALL' && r.type !== typeFilter) return false;
    if (bookmarkedOnly && !gate.bookmarkedResources[r.url]) return false;
    if (
      search &&
      !r.title.toLowerCase().includes(search.toLowerCase()) &&
      !r.provider.toLowerCase().includes(search.toLowerCase()) &&
      !r.subject.toLowerCase().includes(search.toLowerCase())
    ) {
      return false;
    }
    return true;
  });

  const handleAddCustomResource = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newUrl.trim()) return;
    const url = newUrl.trim().startsWith('http') ? newUrl.trim() : `https://${newUrl.trim()}`;
    const item: ExternalResource = {
      title: newTitle.trim(),
      provider: newProvider.trim() || 'Personal Link',
      paper: newPaper,
      type: newType,
      subject: newSubject,
      url,
      whyUse: newWhy.trim() || 'Custom study resource added by Mukesh.'
    };
    const next = [item, ...customResources];
    setCustomResources(next);
    localStorage.setItem(CUSTOM_RES_KEY, JSON.stringify(next));
    setNewTitle('');
    setNewProvider('');
    setNewUrl('');
    setNewWhy('');
    setShowAddForm(false);
  };

  const removeCustomResource = (url: string) => {
    const next = customResources.filter(r => r.url !== url);
    setCustomResources(next);
    localStorage.setItem(CUSTOM_RES_KEY, JSON.stringify(next));
  };

  const filteredFormulas = FORMULAS.filter(f => {
    if (!search) return true;
    return (
      f.category.toLowerCase().includes(search.toLowerCase()) ||
      f.items.some(it => it.toLowerCase().includes(search.toLowerCase()))
    );
  });

  const toggleBookmark = (url: string) => {
    onUpdateGate(prev => ({
      ...prev,
      bookmarkedResources: { ...prev.bookmarkedResources, [url]: !prev.bookmarkedResources[url] }
    }));
  };

  const toggleCompleted = (url: string) => {
    onUpdateGate(prev => ({
      ...prev,
      completedResources: { ...prev.completedResources, [url]: !prev.completedResources[url] }
    }));
  };

  const recordRecent = (url: string) => {
    onUpdateGate(prev => ({
      ...prev,
      recentResources: [url, ...prev.recentResources.filter(u => u !== url)].slice(0, 6)
    }));
  };

  return (
    <div className="stack-md">
      <div className="v-page-header" style={{ marginBottom: 4 }}>
        <div>
          <h1 className="v-page-title">GATE Resource Library &amp; Formula Vault</h1>
          <p className="v-page-subtitle">
            Verified official portals, NPTEL courses, GateOverflow PYQs, Formula Sheets, and Full Syllabus Catalog.
          </p>
        </div>
        <div className="row-gap">
          <button
            type="button"
            className={`pill-btn ${tab === 'library' ? 'active' : ''}`}
            onClick={() => setTab('library')}
          >
            Resource Library
          </button>
          <button
            type="button"
            className={`pill-btn ${tab === 'cheatsheets' ? 'active' : ''}`}
            onClick={() => setTab('cheatsheets')}
          >
            Cheat Sheets &amp; 195-PYQ Analysis
          </button>
          <button
            type="button"
            className={`pill-btn ${tab === 'formulas' ? 'active' : ''}`}
            onClick={() => setTab('formulas')}
          >
            Formula Vault
          </button>
          <button
            type="button"
            className={`pill-btn ${tab === 'syllabus' ? 'active' : ''}`}
            onClick={() => setTab('syllabus')}
          >
            Syllabus Catalog ({GATE_SYLLABUS_CATALOG.length})
          </button>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="card row-gap" style={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
        <div style={{ position: 'relative', minWidth: 240, flex: 1 }}>
          <Search size={14} style={{ position: 'absolute', left: 10, top: 10, color: 'var(--text-muted)' }} />
          <input
            className="v-input"
            style={{ paddingLeft: 30 }}
            placeholder="Search resources, providers, formulas..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        {tab === 'library' && (
          <div className="row-gap" style={{ flexWrap: 'wrap' }}>
            <select
              className="v-select"
              style={{ width: 'auto' }}
              value={paperFilter}
              onChange={e => setPaperFilter(e.target.value as 'ALL' | 'DA' | 'CS' | 'BOTH')}
            >
              <option value="ALL">All Papers</option>
              <option value="DA">GATE DA</option>
              <option value="CS">GATE CS</option>
              <option value="BOTH">Common (CS &amp; DA)</option>
            </select>
            <select
              className="v-select"
              style={{ width: 'auto' }}
              value={subjectFilter}
              onChange={e => setSubjectFilter(e.target.value)}
            >
              <option value="ALL">All Subjects</option>
              <option value="Reference PDFs & Sheets">Reference PDFs &amp; Sheets</option>
              <option value="General & PYQs">General &amp; PYQs</option>
              <option value="Databases">Databases</option>
              <option value="Python & DSA">Python &amp; DSA</option>
              <option value="Probability & Stats">Probability &amp; Stats</option>
              <option value="Linear Algebra & Calculus">Linear Algebra &amp; Calculus</option>
              <option value="ML & AI">ML &amp; AI</option>
              <option value="CS Core">CS Core</option>
            </select>
            <select
              className="v-select"
              style={{ width: 'auto' }}
              value={typeFilter}
              onChange={e => setTypeFilter(e.target.value)}
            >
              <option value="ALL">All Types</option>
              <option value="Official">Official</option>
              <option value="Video Lectures">Video Lectures</option>
              <option value="PYQ Archive">PYQ Archive</option>
              <option value="Notes & Quizzes">Notes &amp; Quizzes</option>
            </select>
            <button
              type="button"
              className={`pill-btn ${bookmarkedOnly ? 'active' : ''}`}
              onClick={() => setBookmarkedOnly(b => !b)}
            >
              <Bookmark size={12} /> Bookmarked
            </button>
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => setShowAddForm(s => !s)}
            >
              <Plus size={13} /> Add Resource
            </button>
          </div>
        )}
      </div>

      {tab === 'library' && showAddForm && (
        <form className="card stack-sm" onSubmit={handleAddCustomResource}>
          <h3 style={{ margin: 0, fontSize: 15 }}>Add &amp; Arrange Your Own Resource</h3>
          <div className="grid-2">
            <input
              className="v-input"
              placeholder="Resource Title (e.g. GateSmashers DBMS Playlist)"
              value={newTitle}
              onChange={e => setNewTitle(e.target.value)}
              required
            />
            <input
              className="v-input"
              placeholder="URL (https://...)"
              value={newUrl}
              onChange={e => setNewUrl(e.target.value)}
              required
            />
            <input
              className="v-input"
              placeholder="Provider / Channel (e.g. YouTube / NPTEL)"
              value={newProvider}
              onChange={e => setNewProvider(e.target.value)}
            />
            <select className="v-select" value={newSubject} onChange={e => setNewSubject(e.target.value as ResourceSubject)}>
              <option value="Databases">Databases</option>
              <option value="Python & DSA">Python &amp; DSA</option>
              <option value="Probability & Stats">Probability &amp; Stats</option>
              <option value="Linear Algebra & Calculus">Linear Algebra &amp; Calculus</option>
              <option value="ML & AI">ML &amp; AI</option>
              <option value="CS Core">CS Core</option>
              <option value="General & PYQs">General &amp; PYQs</option>
              <option value="Reference PDFs & Sheets">Reference PDFs &amp; Sheets</option>
            </select>
            <select className="v-select" value={newPaper} onChange={e => setNewPaper(e.target.value as 'DA' | 'CS' | 'BOTH')}>
              <option value="DA">GATE DA</option>
              <option value="CS">GATE CS</option>
              <option value="BOTH">Common (CS &amp; DA)</option>
            </select>
            <select className="v-select" value={newType} onChange={e => setNewType(e.target.value as ExternalResource['type'])}>
              <option value="Video Lectures">Video Lectures</option>
              <option value="Notes & Quizzes">Notes &amp; Quizzes</option>
              <option value="PYQ Archive">PYQ Archive</option>
              <option value="Official">Official</option>
            </select>
          </div>
          <input
            className="v-input"
            placeholder="Short note on why/when to use this resource..."
            value={newWhy}
            onChange={e => setNewWhy(e.target.value)}
          />
          <div className="row-gap">
            <button type="submit" className="btn btn-sm">Save Resource</button>
            <button type="button" className="btn btn-sm btn-secondary" onClick={() => setShowAddForm(false)}>Cancel</button>
          </div>
        </form>
      )}

      {tab === 'library' && (
        <div className="grid-2">
          {filteredResources.map(r => {
            const bookmarked = Boolean(gate.bookmarkedResources[r.url]);
            const completed = Boolean(gate.completedResources[r.url]);
            const isCustom = customResources.some(c => c.url === r.url);
            return (
              <div key={r.url} className="card stack-sm">
                <div className="row-gap" style={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
                  <div className="row-gap" style={{ flexWrap: 'wrap' }}>
                    <span className="badge badge-da">{r.paper}</span>
                    <span className="tag tag-blue">{r.subject}</span>
                    <span className="tag">{r.type}</span>
                    {isCustom && <span className="tag tag-easy">Custom</span>}
                  </div>
                  <div className="row-gap">
                    <button
                      type="button"
                      className={`btn btn-sm ${bookmarked ? 'btn-violet' : 'btn-ghost'}`}
                      onClick={() => toggleBookmark(r.url)}
                      title="Bookmark"
                    >
                      <Bookmark size={13} />
                    </button>
                    <button
                      type="button"
                      className={`btn btn-sm ${completed ? 'btn' : 'btn-ghost'}`}
                      onClick={() => toggleCompleted(r.url)}
                      title="Mark Completed"
                    >
                      <CheckCircle2 size={13} />
                    </button>
                    {isCustom && (
                      <button
                        type="button"
                        className="btn btn-sm btn-ghost"
                        onClick={() => removeCustomResource(r.url)}
                        title="Remove Custom Resource"
                      >
                        <Trash2 size={13} />
                      </button>
                    )}
                  </div>
                </div>
                <h3 style={{ margin: 0, fontSize: 15 }}>{r.title}</h3>
                <div className="small muted">Provider: {r.provider}</div>
                <p className="small" style={{ margin: 0 }}>{r.whyUse}</p>
                <div className="row-gap" style={{ justifyContent: 'space-between', marginTop: 4 }}>
                  <a
                    href={r.url}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-sm btn-secondary"
                    onClick={() => recordRecent(r.url)}
                  >
                    <ExternalLink size={13} /> Open Official Link
                  </a>
                  {completed && <span className="small" style={{ color: 'var(--success)' }}>Completed</span>}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {tab === 'cheatsheets' && (
        <div className="stack-md">
          <div className="card stack-sm">
            <div className="row-gap" style={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
              <div>
                <h3 style={{ margin: 0, fontSize: 15 }}>
                  GATE DA 2024–2026 (195 Official PYQs) — High-Yield Topic Ranking
                </h3>
                <p className="small muted" style={{ margin: '2px 0 0' }}>
                  Topics marked <strong>All 3 Yrs</strong> appeared in 2024, 2025, AND 2026. Click Study to jump right in.
                </p>
              </div>
              <span className="badge badge-da">195 Qs • 300 Total Marks</span>
            </div>
            <div className="v-table-wrap">
              <table className="v-table">
                <thead>
                  <tr>
                    <th>Topic</th>
                    <th>Subject</th>
                    <th>3-Yr Qs</th>
                    <th>3-Yr Marks</th>
                    <th>Frequency</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {DA_HIGH_WEIGHT_TOPICS.filter(
                    t =>
                      !search ||
                      t.topic.toLowerCase().includes(search.toLowerCase()) ||
                      t.subject.toLowerCase().includes(search.toLowerCase())
                  ).map(row => (
                    <tr key={row.topic}>
                      <td><strong>{row.topic}</strong></td>
                      <td>{row.subject}</td>
                      <td>{row.questions}</td>
                      <td><span className="tag tag-must">{row.marks}M</span></td>
                      <td>
                        {row.askedAll3Years ? (
                          <span className="tag tag-ok">All 3 Yrs</span>
                        ) : (
                          <span className="tag">2 Yrs</span>
                        )}
                      </td>
                      <td>
                        <button
                          type="button"
                          className="btn btn-sm btn-secondary"
                          onClick={() => onJumpToTopic(row.topicId)}
                        >
                          Practice →
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="card stack-sm">
            <h3 style={{ margin: 0, fontSize: 15 }}>Quantitative Aptitude Visual Cheat Sheets (13 Topics)</h3>
            <div className="grid-2">
              {QUANT_VISUAL_SHEETS.filter(
                q =>
                  !search ||
                  q.title.toLowerCase().includes(search.toLowerCase()) ||
                  q.formulas.some(f => f.toLowerCase().includes(search.toLowerCase()))
              ).map(sheet => (
                <div key={sheet.title} className="v-card-elevated stack-sm">
                  <strong>{sheet.title}</strong>
                  <ul className="small" style={{ margin: 0, paddingLeft: 18 }}>
                    {sheet.formulas.map((f, i) => (
                      <li key={i} style={{ marginBottom: 4 }}>{f}</li>
                    ))}
                  </ul>
                  <div className="small" style={{ color: 'var(--accent-blue)' }}>
                    <strong>Tip:</strong> {sheet.tip}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card stack-sm">
            <h3 style={{ margin: 0, fontSize: 15 }}>GATE CS 45-Day Sprint &amp; 120-Min Method Cheat Sheets</h3>
            <div className="grid-2">
              {CS_SPRINT_CHEAT_SHEETS.map(sec => (
                <div key={sec.area} className="v-card-elevated stack-sm">
                  <strong>{sec.area}</strong>
                  <ul className="small" style={{ margin: 0, paddingLeft: 18 }}>
                    {sec.bullets.map((b, i) => (
                      <li key={i} style={{ marginBottom: 4 }}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'formulas' && (
        <div className="grid-2">
          {filteredFormulas.map((cat, idx) => (
            <div key={idx} className="card stack-sm">
              <div className="row-gap" style={{ justifyContent: 'space-between' }}>
                <h3 style={{ margin: 0, fontSize: 15 }}>{cat.category}</h3>
                <span className="badge badge-da">{cat.paper}</span>
              </div>
              <ul style={{ margin: 0, paddingLeft: 18 }} className="small">
                {cat.items.map((item, i) => (
                  <li key={i} style={{ marginBottom: 6 }}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      {tab === 'syllabus' && (
        <div className="stack-md">
          {GATE_SYLLABUS_CATALOG.map(subj => (
            <div key={subj.id} className="card stack-sm">
              <div className="row-gap" style={{ justifyContent: 'space-between' }}>
                <div>
                  <span className="badge badge-da" style={{ marginRight: 8 }}>{subj.paper}</span>
                  <strong>{subj.subject}</strong>
                  <span className="small muted" style={{ marginLeft: 8 }}>{subj.marks}</span>
                </div>
              </div>
              <div className="grid-2">
                {subj.subtopics.map((tp, idx) => (
                  <div key={idx} className="v-card-elevated row-gap" style={{ justifyContent: 'space-between' }}>
                    <div>
                      <div style={{ fontWeight: 500 }}>{tp.name}</div>
                      <div className="small muted">{subj.ease} • {tp.priority}</div>
                    </div>
                    {tp.topicId && (
                      <button
                        type="button"
                        className="btn btn-sm btn-secondary"
                        onClick={() => onJumpToTopic(tp.topicId)}
                      >
                        Study
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
