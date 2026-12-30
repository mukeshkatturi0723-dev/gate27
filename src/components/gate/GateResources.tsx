import React, { useState } from 'react';
import { Bookmark, CheckCircle2, ExternalLink, Search } from 'lucide-react';
import { ALL_INDIA_RESOURCES } from '../../data/resources';
import { FORMULAS } from '../../data/formulas';
import { GATE_SYLLABUS_CATALOG } from '../../data/syllabusCatalog';
import { GateProgressState } from '../../types';

interface Props {
  gate: GateProgressState;
  onUpdateGate: (updater: (prev: GateProgressState) => GateProgressState) => void;
  onJumpToTopic: (topicId: string) => void;
}

export const GateResources: React.FC<Props> = ({ gate, onUpdateGate, onJumpToTopic }) => {
  const [tab, setTab] = useState<'library' | 'formulas' | 'syllabus'>('library');
  const [paperFilter, setPaperFilter] = useState<'ALL' | 'DA' | 'CS' | 'BOTH'>('ALL');
  const [typeFilter, setTypeFilter] = useState<string>('ALL');
  const [bookmarkedOnly, setBookmarkedOnly] = useState(false);
  const [search, setSearch] = useState('');

  const filteredResources = ALL_INDIA_RESOURCES.filter(r => {
    if (paperFilter !== 'ALL' && r.paper !== paperFilter) return false;
    if (typeFilter !== 'ALL' && r.type !== typeFilter) return false;
    if (bookmarkedOnly && !gate.bookmarkedResources[r.url]) return false;
    if (
      search &&
      !r.title.toLowerCase().includes(search.toLowerCase()) &&
      !r.provider.toLowerCase().includes(search.toLowerCase())
    ) {
      return false;
    }
    return true;
  });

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
          </div>
        )}
      </div>

      {tab === 'library' && (
        <div className="grid-2">
          {filteredResources.map(r => {
            const bookmarked = Boolean(gate.bookmarkedResources[r.url]);
            const completed = Boolean(gate.completedResources[r.url]);
            return (
              <div key={r.url} className="card stack-sm">
                <div className="row-gap" style={{ justifyContent: 'space-between' }}>
                  <div className="row-gap">
                    <span className="badge badge-da">{r.paper}</span>
                    <span className="tag">{r.type}</span>
                    <span className="tag tag-ok">Free</span>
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
