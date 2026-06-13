import React, { useState, useEffect } from 'react';
import * as Icons from 'lucide-react';

const MiniChart = ({ trend, months }) => {
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    setAnimated(false);
    const t = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setAnimated(true);
      });
    });
    return () => cancelAnimationFrame(t);
  }, [trend]);

  const minVal = Math.min(...trend) - 5;
  const maxVal = Math.max(...trend) + 5;
  const range = maxVal - minVal || 1;
  
  const width = 240;
  const height = 50;
  const paddingX = 15;
  const paddingY = 10;

  const points = trend.map((val, i) => {
    const x = paddingX + (i * (width - paddingX * 2)) / (trend.length - 1);
    const y = height - paddingY - ((val - minVal) * (height - paddingY * 2)) / range;
    return { x, y };
  });

  const pathD = points.length > 0 
    ? `M ${points[0].x} ${points[0].y} L ${points[1].x} ${points[1].y} L ${points[2].x} ${points[2].y}`
    : '';

  return (
    <div className="mini-chart-container" style={{ marginTop: '12px' }}>
      <svg viewBox={`0 0 ${width} ${height}`} width="100%" height="55" style={{ overflow: 'visible' }}>
        {/* Horizontal dotted baseline */}
        <line x1={paddingX} y1={height - paddingY} x2={width - paddingX} y2={height - paddingY} stroke="#e2e8f0" strokeDasharray="3 3" />
        
        {/* Main line path */}
        {pathD && (
          <path
            d={pathD}
            fill="none"
            stroke="#3b82f6"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="500"
            strokeDashoffset={animated ? 0 : 500}
            style={{ transition: 'stroke-dashoffset 1s ease-in-out' }}
          />
        )}
        
        {/* Dots */}
        {points.map((pt, i) => (
          <circle
            key={i}
            cx={pt.x}
            cy={pt.y}
            r="3"
            fill="#ffffff"
            stroke="#3b82f6"
            strokeWidth="2"
            style={{
              opacity: animated ? 1 : 0,
              transition: `opacity 0.4s ease ${i * 0.15 + 0.4}s`
            }}
          />
        ))}

        {/* Month labels */}
        {points.map((pt, i) => (
          <text
            key={i}
            x={pt.x}
            y={height - 2}
            textAnchor="middle"
            fill="#94a3b8"
            fontSize="8"
            fontFamily="Inter"
            style={{
              opacity: animated ? 1 : 0,
              transition: `opacity 0.4s ease ${i * 0.15 + 0.4}s`
            }}
          >
            {months[i]}
          </text>
        ))}
      </svg>
    </div>
  );
};

export const EmployeeKpis = () => {
  const employeeKpiList = [
    {
      id: 'emp-kpi-1',
      name: 'Customer Satisfaction Score',
      category: 'Service',
      target: '90%',
      current: '88%',
      percentage: 88,
      dueDate: '30 Jun 2024',
      status: 'On Track',
      statusType: 'success',
      description: 'Maintain a customer satisfaction score of at least 90% across all support interactions for Q2 2024.',
      ratio: '98% of target',
      feedback: 'Great improvement from last quarter. Keep focusing on response time.',
      manager: 'Michael Scott, Engineering Manager',
      trend: [70, 78, 88],
      months: ['Apr', 'May', 'Jun'],
    },
    {
      id: 'emp-kpi-2',
      name: 'Code Review Completion',
      category: 'Engineering',
      target: '95%',
      current: '60%',
      percentage: 60,
      dueDate: '15 Jul 2024',
      status: 'At Risk',
      statusType: 'warning',
      description: 'Ensure code reviews are completed within 24 hours of submission for Q2 codebases.',
      ratio: '63% of target',
      feedback: 'Reviews have been lagging behind. Please block 30 mins daily for reviews.',
      manager: 'Michael Scott, Engineering Manager',
      trend: [75, 68, 60],
      months: ['May', 'Jun', 'Jul'],
    },
    {
      id: 'emp-kpi-3',
      name: 'Documentation Coverage',
      category: 'Engineering',
      target: '100%',
      current: '95%',
      percentage: 95,
      dueDate: '01 Aug 2024',
      status: 'On Track',
      statusType: 'success',
      description: 'Document all core system libraries and architecture updates.',
      ratio: '95% of target',
      feedback: 'Excellent documentation work. The API guides are highly clear.',
      manager: 'Michael Scott, Engineering Manager',
      trend: [80, 88, 95],
      months: ['Jun', 'Jul', 'Aug'],
    },
    {
      id: 'emp-kpi-4',
      name: 'Sprint Velocity',
      category: 'Productivity',
      target: '15pts',
      current: '6.7pts',
      percentage: 45,
      dueDate: '30 Jun 2024',
      status: 'Overdue',
      statusType: 'danger',
      description: 'Achieve at least 15 story points average velocity per sprint.',
      ratio: '45% of target',
      feedback: 'Sprint velocity has dropped due to blockages. Let\'s resolve in standup.',
      manager: 'Michael Scott, Engineering Manager',
      trend: [12, 10, 6.7],
      months: ['Apr', 'May', 'Jun'],
    },
    {
      id: 'emp-kpi-5',
      name: 'Peer Collaboration Score',
      category: 'Teamwork',
      target: '100%',
      current: '100%',
      percentage: 100,
      dueDate: '30 Jun 2024',
      status: 'Completed',
      statusType: 'info',
      description: 'Obtain clean feedback metrics from cross-functional peer reviews.',
      ratio: '100% of target',
      feedback: 'Collaborates extremely well with other departments. Keep it up!',
      manager: 'Michael Scott, Engineering Manager',
      trend: [90, 95, 100],
      months: ['Apr', 'May', 'Jun'],
    },
  ];

  const [selectedKpi, setSelectedKpi] = useState(employeeKpiList[0]);

  // Helper for KPI status badge class
  const getStatusClass = (status) => {
    switch (status) {
      case 'Completed': return 'badge-kpi-completed';
      case 'On Track': return 'badge-kpi-active';
      case 'At Risk': return 'badge-kpi-warning'; // yellow bg
      case 'Overdue': return 'badge-kpi-overdue'; // red bg
      default: return 'badge-kpi-draft';
    }
  };

  // Category text color class
  const getCategoryClass = (cat) => {
    switch (cat) {
      case 'Service': return 'dept-txt-blue';
      case 'Engineering': return 'dept-txt-purple';
      case 'Productivity': return 'dept-txt-orange';
      case 'Teamwork': return 'dept-txt-green';
      default: return 'dept-txt-gray';
    }
  };



  return (
    <div className="employee-kpis-split-view animate-fade-in">
      {/* Left Column: My KPIs List Table */}
      <div className={`split-left-card ${selectedKpi ? 'width-65' : 'width-100'}`}>
        <div className="kpi-list-header-row">
          <div className="kpi-list-title-group">
            <h3>My KPIs</h3>
          </div>
          <span className="snapshot-badge" style={{ backgroundColor: '#eff6ff', color: '#2563eb' }}>
            5 KPIs this quarter
          </span>
        </div>

        <div className="table-responsive">
          <table className="custom-table kpi-table">
            <thead>
              <tr>
                <th>KPI Name</th>
                <th>Category</th>
                <th style={{ width: '130px' }}>Progress</th>
                <th>Due Date</th>
                <th>Status</th>
                <th style={{ width: '30px' }}></th>
              </tr>
            </thead>
            <tbody>
              {employeeKpiList.map((kpi) => {
                const isSelected = selectedKpi && selectedKpi.id === kpi.id;
                return (
                  <tr
                    key={kpi.id}
                    onClick={() => setSelectedKpi(kpi)}
                    className={`table-row row-hoverable ${isSelected ? 'row-active-selected' : ''}`}
                  >
                    <td>
                      <span className="kpi-name-title" style={{ fontSize: '12px' }}>
                        {kpi.name}
                      </span>
                    </td>
                    <td>
                      <span className={`kpi-dept-label ${getCategoryClass(kpi.category)}`}>
                        {kpi.category}
                      </span>
                    </td>
                    <td>
                      <div className="progress-cell">
                        <div className="progress-bar-track">
                          <div
                            className="progress-bar-fill"
                            style={{
                              width: `${kpi.percentage}%`,
                              backgroundColor:
                                kpi.statusType === 'success' ? '#3b82f6' :
                                kpi.statusType === 'warning' ? '#8b5cf6' :
                                kpi.statusType === 'danger' ? '#f97316' : '#10b981',
                            }}
                          />
                        </div>
                        <span className="progress-value" style={{ fontSize: '10px' }}>
                          {kpi.percentage}%
                        </span>
                      </div>
                    </td>
                    <td className="text-muted" style={{ fontSize: '11px' }}>
                      {kpi.dueDate}
                    </td>
                    <td>
                      <span className={`status-badge ${getStatusClass(kpi.status)}`}>
                        {kpi.status}
                      </span>
                    </td>
                    <td>
                      <div className="kpi-chevron-action">
                        {isSelected ? (
                          <Icons.ChevronDown size={14} className="text-muted" />
                        ) : (
                          <Icons.ChevronRight size={14} className="text-light" />
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Right Column: KPI Detail Sidebar Card */}
      {selectedKpi && (
        <div className="split-right-card animate-fade-in">
          <div className="right-card-header">
            <h3>KPI Detail</h3>
            <button onClick={() => setSelectedKpi(null)} className="close-detail-btn" title="Close">
              <Icons.X size={16} />
            </button>
          </div>

          <div className="right-card-body">
            {/* Header badges */}
            <div className="badges-row" style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
              <span className={`kpi-dept-label ${getCategoryClass(selectedKpi.category)}`}>
                {selectedKpi.category}
              </span>
            </div>

            {/* Name and status */}
            <h4 className="detail-kpi-name">{selectedKpi.name}</h4>
            <span className={`status-badge ${getStatusClass(selectedKpi.status)}`} style={{ marginTop: '4px' }}>
              {selectedKpi.status}
            </span>

            {/* Description */}
            <p className="detail-kpi-desc" style={{ marginTop: '12px' }}>
              {selectedKpi.description}
            </p>

            {/* Metrics target and current boxes */}
            <div className="detail-metrics-boxes-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginTop: '16px' }}>
              <div className="metric-box-card">
                <span className="metric-box-label">Target</span>
                <span className="metric-box-value">{selectedKpi.target}</span>
              </div>
              <div className="metric-box-card">
                <span className="metric-box-label">Current</span>
                <span className="metric-box-value">{selectedKpi.current}</span>
              </div>
            </div>

            {/* Progress percentage track */}
            <div className="progress-section-card" style={{ marginTop: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10px', color: '#64748b', fontWeight: '600', marginBottom: '6px' }}>
                <span>Progress</span>
                <span>{selectedKpi.ratio}</span>
              </div>
              <div className="progress-bar-track" style={{ height: '7px' }}>
                <div
                  className="progress-bar-fill"
                  style={{
                    width: `${selectedKpi.percentage}%`,
                    backgroundColor: '#3b82f6',
                  }}
                />
              </div>
            </div>

            {/* Due Date row */}
            <div className="due-date-row-sidebar" style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '16px', fontSize: '11px', color: '#475569' }}>
              <Icons.Calendar size={13} className="text-muted" />
              <span>Due {selectedKpi.dueDate}</span>
            </div>

            {/* Progress History line chart */}
            <div className="progress-history-section" style={{ marginTop: '20px', borderTop: '1px solid #f1f5f9', paddingTop: '16px' }}>
              <span style={{ fontSize: '11px', fontWeight: '700', color: '#0f172a' }}>Progress History</span>
              <MiniChart trend={selectedKpi.trend} months={selectedKpi.months} />
            </div>

            {/* Manager Feedback card */}
            <div className="manager-feedback-alert-card" style={{ marginTop: '20px' }}>
              <div className="feedback-icon-row" style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '10px', fontWeight: '700', color: '#1e40af' }}>
                <Icons.MessageSquare size={13} />
                <span>Manager Feedback</span>
              </div>
              <p className="feedback-quote-text" style={{ fontSize: '11px', fontStyle: 'italic', color: '#1e3a8a', marginTop: '6px', lineHeight: '1.4' }}>
                "{selectedKpi.feedback}"
              </p>
              <div className="feedback-manager-signature" style={{ fontSize: '9.5px', color: '#3b82f6', fontWeight: '600', marginTop: '6px', textAlign: 'right' }}>
                — {selectedKpi.manager}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
