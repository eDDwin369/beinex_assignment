import React from 'react';
import * as Icons from 'lucide-react';

export const KPISnapshot = ({ items }) => {
  return (
    <div className="kpi-snapshot-card">
      <div className="kpi-snapshot-header">
        <h3>KPI Snapshot</h3>
        <span className="snapshot-badge">{items.length} active</span>
      </div>

      <div className="kpi-snapshot-list">
        {items.map((kpi) => {
          const isSuccess = kpi.statusType === 'success';
          const isWarning = kpi.statusType === 'warning';
          
          let statusClass = 'kpi-status-default';
          if (isSuccess) statusClass = 'kpi-status-success';
          if (isWarning) statusClass = 'kpi-status-warning';

          const progressColor = isSuccess ? '#3b82f6' : '#3b82f6'; // All bars in employee view are blue in screenshot 3

          return (
            <div key={kpi.id} className="kpi-snapshot-item">
              <div className="kpi-item-header">
                <span className="kpi-item-title">{kpi.title}</span>
                <span className={`kpi-item-status ${statusClass}`}>{kpi.status}</span>
              </div>

              <div className="kpi-progress-container">
                <div className="kpi-progress-track">
                  <div
                    className="kpi-progress-fill"
                    style={{
                      width: `${kpi.percentage}%`,
                      backgroundColor: progressColor,
                    }}
                  />
                </div>
                <span className="kpi-percentage-text">{kpi.percentage}%</span>
              </div>

              <div className="kpi-item-footer">
                <span className="kpi-due-date">{kpi.dueDate}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
