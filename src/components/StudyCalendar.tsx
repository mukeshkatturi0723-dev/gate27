import React, { useState } from 'react';
import { getDayPlanByISO } from '../data/roadmap';

function toLocalISO(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

interface Props {
  todayISO: string;
  dailyActivity: Record<string, number>;
  completedPlanDays?: Record<number, boolean>;
  activePlanDay?: number;
  onSelectPlanDay?: (dayNumber: number) => void;
  onJumpTopic: (topicId: string) => void;
  onStartMock: (mockId: string) => void;
}

export const StudyCalendar: React.FC<Props> = ({
  todayISO,
  dailyActivity,
  completedPlanDays = {},
  activePlanDay,
  onSelectPlanDay,
  onJumpTopic,
  onStartMock
}) => {
  const defaultSelected = todayISO >= '2026-12-30' && todayISO <= '2027-02-14' ? todayISO : '2026-12-30';
  const [selectedISO, setSelectedISO] = useState<string>(defaultSelected);

  const months = [
    { name: 'December 2026', year: 2026, month: 11, startDay: 30, endDay: 31 },
    { name: 'January 2027', year: 2027, month: 0, startDay: 1, endDay: 31 },
    { name: 'February 2027', year: 2027, month: 1, startDay: 1, endDay: 14 }
  ];

  const selectedPlan = getDayPlanByISO(selectedISO);
  const selectedDateLabel = new Date(`${selectedISO}T12:00:00`).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    weekday: 'short'
  });
  const isSelectedDone = Boolean(completedPlanDays[selectedPlan.dayNumber]);

  return (
    <div style={{ marginBottom: 8 }}>
      <div className="row-gap" style={{ justifyContent: 'space-between', flexWrap: 'wrap', marginBottom: 12 }}>
        <div>
          <h3 style={{ margin: 0, fontSize: 15 }}>🗓️ Study &amp; Exam Calendar (30 Dec 2026 → 14 Feb 2027)</h3>
          <p className="small muted" style={{ margin: '2px 0 0' }}>
            Click any date to inspect that day&apos;s exact subject, tasks &amp; mock.
          </p>
        </div>
        <div className="cal-legend">
          <span className="cal-legend-item"><span className="cal-swatch done" /> Completed</span>
          <span className="cal-legend-item"><span className="cal-swatch active-plan" /> Active Day</span>
          <span className="cal-legend-item"><span className="cal-swatch today" /> Today</span>
          <span className="cal-legend-item"><span className="cal-swatch exam" /> Exam</span>
        </div>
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
                {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((w, i) => (
                  <span key={i}>{w}</span>
                ))}
              </div>
              <div className="cal-grid">
                {Array.from({ length: leadingBlanks }).map((_, i) => (
                  <div key={`b-${i}`} className="cal-blank" />
                ))}
                {days.map(({ day, iso }) => {
                  const count = dailyActivity[iso] || 0;
                  const plan = getDayPlanByISO(iso);
                  const isToday = iso === todayISO;
                  const isSelected = iso === selectedISO;
                  const isExam = iso === '2027-02-06' || iso === '2027-02-07' || iso === '2027-02-14';
                  const isStart = iso === '2026-12-30';
                  const isDone = Boolean(completedPlanDays[plan.dayNumber]);
                  const isActivePlan = activePlanDay === plan.dayNumber;
                  return (
                    <button
                      key={iso}
                      type="button"
                      onClick={() => setSelectedISO(iso)}
                      title={`Day ${plan.dayNumber}: ${plan.primarySubject} — ${plan.focus}`}
                      className={`cal-day ${isSelected ? 'selected' : ''} ${isToday ? 'today' : ''} ${isExam ? 'exam' : ''} ${isStart ? 'start' : ''} ${isDone ? 'done' : ''} ${isActivePlan ? 'active-plan' : ''} ${count >= 5 ? 'l3' : count >= 2 ? 'l2' : count >= 1 ? 'l1' : ''}`}
                    >
                      <span className="cal-day-num">{day}</span>
                      <span className="cal-day-sub">D{plan.dayNumber}</span>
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
        <div style={{ flex: 1, minWidth: 240 }}>
          <div className="row-gap" style={{ flexWrap: 'wrap', marginBottom: 6 }}>
            <span className="badge badge-da">Day {selectedPlan.dayNumber} / 47</span>
            <span className="tag tag-must">{selectedPlan.weekLabel}</span>
            <strong className="small">{selectedDateLabel}</strong>
            {selectedPlan.milestone && <span className="tag tag-easy">{selectedPlan.milestone}</span>}
            {isSelectedDone && <span className="tag tag-ok">✓ Completed</span>}
            <span className="small muted">Activity: <strong>{dailyActivity[selectedISO] || 0}</strong></span>
          </div>
          <div style={{ fontWeight: 600, fontSize: 13.5, marginBottom: 2 }}>
            Subject: {selectedPlan.primarySubject}
          </div>
          <div className="small muted">{selectedPlan.focus}</div>
        </div>
        <div className="row-gap" style={{ flexWrap: 'wrap' }}>
          {onSelectPlanDay && (
            <button
              type="button"
              className="btn btn-sm btn-secondary"
              onClick={() => onSelectPlanDay(selectedPlan.dayNumber)}
            >
              Load Day {selectedPlan.dayNumber} in Mission
            </button>
          )}
          <button type="button" className="btn btn-sm" onClick={() => onJumpTopic(selectedPlan.topicId)}>
            Study Topic →
          </button>
          {selectedPlan.mockId && (
            <button type="button" className="btn btn-sm btn-violet" onClick={() => onStartMock(selectedPlan.mockId!)}>
              Take Mock →
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
