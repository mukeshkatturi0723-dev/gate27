import React, { useState } from 'react';
import { Award, Briefcase, ExternalLink, Plus, RefreshCw, Trash2 } from 'lucide-react';
import { CERTIFICATION_CATALOG, INTERNSHIP_BOARDS } from '../../data/placementData';
import { ApplicationStatus, InternshipApplication, PlacementState } from '../../types';
import { getTodayISO } from '../../store/vinsiosStore';

interface Props {
  view: 'internships' | 'certifications';
  placement: PlacementState;
  onUpdatePlacement: (updater: (prev: PlacementState) => PlacementState) => void;
}

const APP_STATUSES: ApplicationStatus[] = [
  'Interested',
  'To apply',
  'Applied',
  'Assessment',
  'Interview',
  'Rejected',
  'Selected'
];

export const InternshipAndCerts: React.FC<Props> = ({ view, placement, onUpdatePlacement }) => {
  const [liveJobs, setLiveJobs] = useState<{ title: string; company: string; location: string; url: string; date: string }[]>([]);
  const [loadingJobs, setLoadingJobs] = useState(false);
  const [jobsError, setJobsError] = useState('');

  // Manual internship form
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [location, setLocation] = useState('Remote / India');
  const [stipend, setStipend] = useState('');
  const [deadline, setDeadline] = useState('');
  const [url, setUrl] = useState('');

  const todayISO = getTodayISO();

  const fetchRemotiveJobs = async () => {
    setLoadingJobs(true);
    setJobsError('');
    try {
      const res = await fetch('https://remotive.com/api/remote-jobs?category=software-dev&limit=8');
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      const items = (data?.jobs || []).slice(0, 8).map((j: any) => ({
        title: j.title,
        company: j.company_name,
        location: j.candidate_required_location || 'Remote',
        url: j.url,
        date: (j.publication_date || '').slice(0, 10)
      }));
      setLiveJobs(items);
    } catch (err: any) {
      setJobsError(`Could not fetch live Remotive feed (${err?.message || 'network blocked'}). Use the verified official boards below.`);
    } finally {
      setLoadingJobs(false);
    }
  };

  const addApplication = (e: React.FormEvent) => {
    e.preventDefault();
    if (!company.trim() || !role.trim()) return;
    const item: InternshipApplication = {
      id: `app-${Date.now()}`,
      company: company.trim(),
      role: role.trim(),
      location: location.trim() || 'India',
      stipend: stipend.trim() || 'Not specified',
      eligibility: 'B.Tech CSE (AI) 2028',
      skills: ['Python', 'AI/ML', 'DSA'],
      deadline: deadline || 'Rolling',
      url: url.trim() || '',
      source: 'Manual / Verified Portal',
      lastVerified: todayISO,
      status: 'Interested'
    };
    onUpdatePlacement(prev => ({ ...prev, internships: [item, ...prev.internships] }));
    setCompany('');
    setRole('');
    setStipend('');
    setDeadline('');
    setUrl('');
  };

  const trackLiveJob = (job: { title: string; company: string; location: string; url: string; date: string }) => {
    const item: InternshipApplication = {
      id: `app-${Date.now()}`,
      company: job.company,
      role: job.title,
      location: job.location,
      stipend: 'Check official listing',
      eligibility: 'Check official listing',
      skills: [],
      deadline: 'Check listing',
      url: job.url,
      source: 'Remotive Public API',
      lastVerified: todayISO,
      status: 'Interested'
    };
    onUpdatePlacement(prev => ({ ...prev, internships: [item, ...prev.internships] }));
  };

  if (view === 'internships') {
    return (
      <div className="stack-md">
        <div className="v-page-header" style={{ marginBottom: 4 }}>
          <div>
            <h1 className="v-page-title">Internship Radar</h1>
            <p className="v-page-subtitle">
              Track real applications and query permitted public job feeds. No fake listings are generated.
            </p>
          </div>
          <button type="button" className="btn btn-sm" onClick={fetchRemotiveJobs} disabled={loadingJobs}>
            <RefreshCw size={13} /> {loadingJobs ? 'Fetching...' : 'Fetch Live Remotive API'}
          </button>
        </div>

        {/* Official Career Portals & APIs */}
        <div className="card stack-sm">
          <h3 style={{ margin: 0, fontSize: 15 }}>Verified Career Portals &amp; Public Job APIs</h3>
          <div className="grid-3">
            {INTERNSHIP_BOARDS.map(b => (
              <a
                key={b.name}
                href={b.url}
                target="_blank"
                rel="noreferrer"
                className="v-card-elevated stack-sm"
                style={{ textDecoration: 'none', color: 'inherit' }}
              >
                <div className="row-gap" style={{ justifyContent: 'space-between' }}>
                  <strong className="small">{b.name}</strong>
                  <ExternalLink size={12} color="var(--accent-blue)" />
                </div>
                <div className="small muted">{b.note}</div>
              </a>
            ))}
          </div>
        </div>

        {/* Live API Results (when fetched) */}
        {(liveJobs.length > 0 || jobsError) && (
          <div className="card stack-sm">
            <h3 style={{ margin: 0, fontSize: 15 }}>Live Remotive Feed Results</h3>
            {jobsError && <p className="small" style={{ color: 'var(--warning)' }}>{jobsError}</p>}
            <div className="grid-2">
              {liveJobs.map((j, i) => (
                <div key={i} className="v-card-elevated row-gap" style={{ justifyContent: 'space-between' }}>
                  <div>
                    <div style={{ fontWeight: 500 }}>{j.title}</div>
                    <div className="small muted">{j.company} • {j.location} • {j.date}</div>
                  </div>
                  <div className="row-gap">
                    <a href={j.url} target="_blank" rel="noreferrer" className="btn btn-sm btn-secondary">
                      <ExternalLink size={12} />
                    </a>
                    <button type="button" className="btn btn-sm" onClick={() => trackLiveJob(j)}>
                      Track
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Add Application Form */}
        <form className="card stack-sm" onSubmit={addApplication}>
          <div className="row-gap">
            <Briefcase size={15} color="var(--accent-violet)" />
            <h3 style={{ margin: 0, fontSize: 15 }}>Add Verified Internship Opportunity to Tracker</h3>
          </div>
          <div className="grid-3">
            <input className="v-input" placeholder="Company (e.g., Google, Microsoft)" value={company} onChange={e => setCompany(e.target.value)} required />
            <input className="v-input" placeholder="Role (e.g., AI/ML Intern)" value={role} onChange={e => setRole(e.target.value)} required />
            <input className="v-input" placeholder="Location (On-site / Hybrid / Remote)" value={location} onChange={e => setLocation(e.target.value)} />
            <input className="v-input" placeholder="Stipend (if published)" value={stipend} onChange={e => setStipend(e.target.value)} />
            <input className="v-input" placeholder="Deadline (e.g., 2027-01-31)" value={deadline} onChange={e => setDeadline(e.target.value)} />
            <input className="v-input" placeholder="Official Application URL" value={url} onChange={e => setUrl(e.target.value)} />
          </div>
          <div>
            <button type="submit" className="btn btn-violet btn-sm">
              <Plus size={13} /> Add to Application Tracker
            </button>
          </div>
        </form>

        {/* Application Tracker Table */}
        <div className="card">
          <h3 style={{ margin: '0 0 10px', fontSize: 15 }}>Your Application Pipeline ({placement.internships.length})</h3>
          {placement.internships.length === 0 ? (
            <p className="small muted">No tracked applications yet. Add an opportunity above or fetch from the public feed.</p>
          ) : (
            <div className="v-table-wrap">
              <table className="v-table">
                <thead>
                  <tr>
                    <th>Company &amp; Role</th>
                    <th>Location &amp; Stipend</th>
                    <th>Deadline</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {placement.internships.map(app => (
                    <tr key={app.id}>
                      <td>
                        <strong>{app.company}</strong>
                        <div className="small muted">{app.role}</div>
                      </td>
                      <td>
                        <div>{app.location}</div>
                        <div className="small muted">{app.stipend}</div>
                      </td>
                      <td className="small">{app.deadline}</td>
                      <td>
                        <select
                          className="v-select"
                          style={{ width: 'auto', padding: '4px 8px' }}
                          value={app.status}
                          onChange={e =>
                            onUpdatePlacement(prev => ({
                              ...prev,
                              internships: prev.internships.map(it =>
                                it.id === app.id ? { ...it, status: e.target.value as ApplicationStatus } : it
                              )
                            }))
                          }
                        >
                          {APP_STATUSES.map(st => (
                            <option key={st} value={st}>{st}</option>
                          ))}
                        </select>
                      </td>
                      <td>
                        <div className="row-gap">
                          {app.url && (
                            <a href={app.url} target="_blank" rel="noreferrer" className="btn btn-sm btn-secondary">
                              <ExternalLink size={12} />
                            </a>
                          )}
                          <button
                            type="button"
                            className="btn btn-sm btn-ghost"
                            onClick={() =>
                              onUpdatePlacement(prev => ({
                                ...prev,
                                internships: prev.internships.filter(it => it.id !== app.id)
                              }))
                            }
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Certification Vault
  return (
    <div className="stack-md">
      <div className="v-page-header" style={{ marginBottom: 4 }}>
        <div>
          <h1 className="v-page-title">Certification Vault</h1>
          <p className="v-page-subtitle">
            Skills &amp; deployed projects matter more than collecting certificates. Free vs paid options are clearly labelled.
          </p>
        </div>
      </div>

      <div className="grid-2">
        {CERTIFICATION_CATALOG.map(cert => {
          const prog = placement.certifications[cert.id] || { status: 'not_started', progressPct: 0 };
          return (
            <div key={cert.id} className="card stack-sm">
              <div className="row-gap" style={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
                <span className={`badge ${cert.type.includes('Free') ? 'tag-ok' : 'tag-warn'}`}>{cert.type}</span>
                <span className="small muted">{cert.duration}</span>
              </div>
              <div className="row-gap">
                <Award size={16} color="var(--accent-violet)" />
                <h3 style={{ margin: 0, fontSize: 15 }}>{cert.course}</h3>
              </div>
              <div className="small muted">Provider: {cert.provider} • Cost: {cert.cost}</div>
              <div className="small">Prerequisites: {cert.prerequisites} — {cert.note}</div>

              <div className="row-gap" style={{ justifyContent: 'space-between', marginTop: 4 }}>
                <select
                  className="v-select"
                  style={{ width: 'auto', padding: '4px 8px' }}
                  value={prog.status}
                  onChange={e => {
                    const status = e.target.value as 'not_started' | 'in_progress' | 'completed';
                    onUpdatePlacement(prev => ({
                      ...prev,
                      certifications: {
                        ...prev.certifications,
                        [cert.id]: {
                          ...prog,
                          status,
                          progressPct: status === 'completed' ? 100 : status === 'in_progress' ? 50 : 0,
                          completionDate: status === 'completed' ? todayISO : undefined
                        }
                      }
                    }));
                  }}
                >
                  <option value="not_started">Not Started</option>
                  <option value="in_progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>
                <a href={cert.url} target="_blank" rel="noreferrer" className="btn btn-sm btn-secondary">
                  <ExternalLink size={12} /> Official Course
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
