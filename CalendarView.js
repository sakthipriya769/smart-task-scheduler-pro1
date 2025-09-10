// frontend/components/CalendarView.js
import React from 'react';
import dayjs from 'dayjs';

export default function CalendarView({ month, tasks }) {
  const daysInMonth = month.daysInMonth();
  const firstDay = month.startOf('month').day();
  const grid = [];
  for (let i = 0; i < firstDay; i++) grid.push(null);
  for (let d = 1; d <= daysInMonth; d++) grid.push(dayjs(month).date(d));

  return (
    <div className="grid" style={{ gridTemplateColumns: 'repeat(7, 1fr)', gap: 10 }}>
      {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
        <div key={d} style={{ textAlign: 'center', opacity: 0.7 }}>
          {d}
        </div>
      ))}
      {grid.map((d, i) =>
        d ? (
          <div key={i} className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontWeight: 700 }}>{d.date()}</div>
            <div style={{ opacity: 0.7, fontSize: 12, marginTop: 8 }}>
              {tasks
                .filter((t) => t.dueDate && dayjs(t.dueDate).isSame(d, 'day'))
                .slice(0, 3)
                .map((t, idx) => (
                  <div
                    key={idx}
                    style={{ fontSize: 10, color: t.status === 'overdue' ? '#dc2626' : t.status === 'pending' ? '#f97316' : '#10b981' }}
                  >
                    {t.title}
                  </div>
                ))}
            </div>
          </div>
        ) : (
          <div key={i}></div>
        )
      )}
    </div>
  );
}