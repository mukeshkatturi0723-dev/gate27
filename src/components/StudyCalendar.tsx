import React, { useState } from 'react';

interface DayPlan {
  iso: string;
  label: string;
  weekLabel: string;
  focus: string;
  topicId: string;
  mockId?: string;
  milestone?: string;
}

function toLocalISO(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function getPlanForDate(iso: string): DayPlan {
  const d = new Date(`${iso}T12:00:00`);
  const label = d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', weekday: 'short' });

  if (iso === '2026-12-30') {
    return { iso, label, weekLabel: 'Day 1 • Start!', focus: 'General Aptitude + Databases (SQL & ER) + Baseline Mock 1', topicId: 'db-sql', mockId: 'mock1', milestone: '🚀 Start' };
  }
  if (iso === '2027-01-04') {
    return { iso, label, weekLabel: 'Week 1 • Foundation', focus: 'Check GOAPS Exam City Allotment + Revise ER/SQL & Python', topicId: 'py-core', milestone: '📍 City' };
  }
  if (iso === '2027-02-06' || iso === '2027-02-07') {
    return { iso, label, weekLabel: 'GATE CS Exam Window', focus: 'GATE CS Exam Day! Stay calm, 3-Pass Method, 0 blind guesses.', topicId: 'cs-digital', milestone: '🎯 CS Exam' };
  }
  if (iso === '2027-02-14') {
    return { iso, label, weekLabel: 'GATE DA Exam Day', focus: 'GATE DA Final Exam (Primary Target 50+ Marks)! You’ve got this, Mukesh!', topicId: 'ga-quant', milestone: '🏆 DA Exam' };
  }

  if (iso <= '2027-01-05') {
    const cycle = [
      { focus: 'Databases: ER Model, SQL & Relational Algebra + Daily Probability (30m)', topicId: 'db-sql' },
      { focus: 'Normalization, Keys & B+ Trees + General Aptitude Quant', topicId: 'db-norm' },
      { focus: 'Python Core Tracing (Mutability, Slicing, Closures) + Bayes Theorem', topicId: 'py-core' },
      { focus: 'Data Warehousing (Star/Snowflake, OLAP) + Aptitude Spatial', topicId: 'db-warehouse' },
      { focus: 'Week 1 Revision + DA Mock 1 Analysis', topicId: 'ga-quant', mockId: 'mock1' }
    ];
    const dayIdx = Math.max(0, Math.round((d.getTime() - new Date('2026-12-30T12:00:00').getTime()) / 86400000));
    const pick = cycle[dayIdx % cycle.length];
    return { iso, label, weekLabel: 'Week 1 • Foundation (30 Dec – 5 Jan)', ...pick };
  }
  if (iso <= '2027-01-12') {
    const cycle = [
      { focus: 'Linear DS: Stacks, Queues, Linked Lists & Linear Probing', topicId: 'dsa-linear' },
      { focus: 'Trees, BST, AVL & Heaps + Daily Probability', topicId: 'dsa-trees' },
      { focus: 'Sorting, BFS/DFS, Dijkstra & MST', topicId: 'dsa-sort-graph' },
      { focus: 'AI Search: A*, Minimax & Alpha-Beta Pruning', topicId: 'ai-search' },
      { focus: 'AI Logic & Bayesian Networks + Topic Mini-Mock', topicId: 'ai-logic', mockId: 'mock2' }
    ];
    const dayIdx = Math.max(0, Math.round((d.getTime() - new Date('2027-01-06T12:00:00').getTime()) / 86400000));
    const pick = cycle[dayIdx % cycle.length];
    return { iso, label, weekLabel: 'Week 2 • Core Coding & AI (6 – 12 Jan)', ...pick };
  }
  if (iso <= '2027-01-19') {
    const cycle = [
      { focus: 'Probability: Conditional, Total Prob & Bayes 10,000-Trick', topicId: 'prob-bayes' },
      { focus: 'Random Variables & 6 Distributions (Poisson, Exponential, Normal)', topicId: 'prob-rv' },
      { focus: 'Statistics, CLT, Confidence Intervals & z/t/χ² Tests', topicId: 'stats-tests' },
      { focus: 'General Aptitude Verbal + Spatial + DA Mock 2', topicId: 'ga-verbal-spatial', mockId: 'mock2' }
    ];
    const dayIdx = Math.max(0, Math.round((d.getTime() - new Date('2027-01-13T12:00:00').getTime()) / 86400000));
    const pick = cycle[dayIdx % cycle.length];
    return { iso, label, weekLabel: 'Week 3 • Prob & Stats (13 – 19 Jan)', ...pick };
  }
  if (iso <= '2027-01-26') {
    const cycle = [
      { focus: 'Supervised ML: Regression, Trees, SVM, Precision/Recall/F1', topicId: 'ml-supervised' },
      { focus: 'Unsupervised ML: K-Means, Clustering & PCA Variance', topicId: 'ml-unsupervised' },
      { focus: 'Linear Algebra: Rank, Nullity & Ax = b', topicId: 'la-matrices' },
      { focus: 'Eigenvalues (Trace/Det) & Calculus Maxima/Minima + DA Mock 3', topicId: 'la-eigen', mockId: 'mock3' }
    ];
    const dayIdx = Math.max(0, Math.round((d.getTime() - new Date('2027-01-20T12:00:00').getTime()) / 86400000));
    const pick = cycle[dayIdx % cycle.length];
    return { iso, label, weekLabel: 'Week 4 • ML & Maths (20 – 26 Jan)', ...pick };
  }
  if (iso <= '2027-02-02') {
    const cycle = [
      { focus: 'CS Digital Logic (2s Comp, K-Maps, Counters) + Revise DA DB', topicId: 'cs-digital' },
      { focus: 'CS Operating Systems (Deadlock, Paging/TLB) + Revise Python', topicId: 'cs-os' },
      { focus: 'CS Computer Networks (CIDR, TCP Sliding Window)', topicId: 'cs-cn' },
      { focus: 'CS COA, TOC & Compilers + C/Algo Master Theorem', topicId: 'cs-c-algo', mockId: 'mock4' }
    ];
    const dayIdx = Math.max(0, Math.round((d.getTime() - new Date('2027-01-27T12:00:00').getTime()) / 86400000));
    const pick = cycle[dayIdx % cycle.length];
    return { iso, label, weekLabel: 'Week 5 • CS MUST + DA Revision (27 Jan – 2 Feb)', ...pick };
  }
  if (iso <= '2027-02-09') {
    return {
      iso,
      label,
      weekLabel: 'Week 6 • CS Exam & Weak-Area Fix (3 – 9 Feb)',
      focus: 'Attempt Official PYQs, clear Error Log, and take Full Mock 5.',
      topicId: 'stats-tests',
      mockId: 'mock5'
    };
  }
  return {
    iso,
    label,
    weekLabel: 'Week 7 • Final Consolidation (10 – 13 Feb)',
    focus: 'ONLY Formula Vault, Error Log, Light Aptitude & 8 Hours Sleep!',
    topicId: 'ga-quant'
  };
}

interface Props {
  todayISO: string;
  dailyActivity: Record<string, number>;
  onJumpTopic: (topicId: string) => void;
  onStartMock: (mockId: string) => void;
}

export const StudyCalendar: React.FC<Props> = ({ todayISO, dailyActivity, onJumpTopic, onStartMock }) => {
  const defaultSelected = todayISO >= '2026-12-30' && todayISO <= '2027-02-14' ? todayISO : '2026-12-30';
  const [selectedISO, setSelectedISO] = useState<string>(defaultSelected);

  const months = [
    { name: 'December 2026', year: 2026, month: 11, startDay: 30, endDay: 31 },
    { name: 'January 2027', year: 2027, month: 0, startDay: 1, endDay: 31 },
    { name: 'February 2027', year: 2027, month: 1, startDay: 1, endDay: 14 }
  ];

  const selectedPlan = getPlanForDate(selectedISO);

  return (
    <div className="card" style={{ marginBottom: 16 }}>
      <div className="card-header" style={{ flexWrap: 'wrap', gap: 8 }}>
        <div>
          <h3>🗓️ Study & Exam Calendar (Start: 30 Dec 2026 → GATE DA: 14 Feb 2027)</h3>
          <p className="tiny muted" style={{ margin: '2px 0 0' }}>Click any date to view that day’s exact topic, mock & milestone.</p>
        </div>
        <span className="tag tag-easy">47-Day Countdown</span>
      </div>

      <div className="cal-months">
        {months.map(m => {
          const firstDate = new Date(m.year, m.month, m.startDay);
          const leadingBlanks = firstDate.getDay();
          const days: { day: number; iso: string }[] = [];
          for (let day = m.startDay; day <= m.endDay; day++) {
            days.push({ day, iso: toLocalISO(new Date(m.year, m.month, day)) });
          }
          return (
            <div key={m.name} className="cal-month-box">
              <div className="cal-month-title">{m.name}</div>
              <div className="cal-weekdays">
                {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((w, i) => <span key={i}>{w}</span>)}
              </div>
              <div className="cal-grid">
                {Array.from({ length: leadingBlanks }).map((_, i) => <div key={`b-${i}`} className="cal-blank" />)}
                {days.map(({ day, iso }) => {
                  const count = dailyActivity[iso] || 0;
                  const plan = getPlanForDate(iso);
                  const isToday = iso === todayISO;
                  const isSelected = iso === selectedISO;
                  const isExam = iso === '2027-02-06' || iso === '2027-02-07' || iso === '2027-02-14';
                  const isStart = iso === '2026-12-30';
                  return (
                    <button
                      key={iso}
                      type="button"
                      onClick={() => setSelectedISO(iso)}
                      title={`${plan.label}: ${plan.focus}`}
                      className={`cal-day ${isSelected ? 'selected' : ''} ${isToday ? 'today' : ''} ${isExam ? 'exam' : ''} ${isStart ? 'start' : ''} ${count >= 5 ? 'l3' : count >= 2 ? 'l2' : count >= 1 ? 'l1' : ''}`}
                    >
                      <span>{day}</span>
                      {(isExam || isStart || plan.mockId) && <span className="cal-dot" />}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      <div className="cal-detail-box">
        <div>
          <div className="row-gap" style={{ flexWrap: 'wrap', marginBottom: 4 }}>
            <span className="tag tag-must">{selectedPlan.weekLabel}</span>
            <strong className="small">{selectedPlan.label}</strong>
            {selectedPlan.milestone && <span className="tag tag-easy">{selectedPlan.milestone}</span>}
            <span className="tiny muted">Solved on this day: <strong>{dailyActivity[selectedISO] || 0}</strong></span>
          </div>
          <div className="small">{selectedPlan.focus}</div>
        </div>
        <div className="row-gap" style={{ flexWrap: 'wrap' }}>
          <button type="button" className="btn btn-sm btn-primary" onClick={() => onJumpTopic(selectedPlan.topicId)}>Study Topic →</button>
          {selectedPlan.mockId && (
            <button type="button" className="btn btn-sm btn-secondary" onClick={() => onStartMock(selectedPlan.mockId!)}>Take Mock →</button>
          )}
        </div>
      </div>
    </div>
  );
};
