import React from 'react';
import * as Icons from 'lucide-react';
import { LineChart } from './Charts';

export const KpiDetail = ({ kpi, onBack, onEdit }) => {
  if (!kpi) return null;

  // Custom data matching the campaign ROI screenshot detail
  const trendData = [
    { month: 'Apr', score: 70 },
    { month: 'May', score: 78 },
    { month: 'Jun', score: 83 },
    { month: 'Jul', score: 87 },
  ];

  // Helper for KPI status badge class
  const getStatusClass = (status) => {
    switch (status) {
      case 'Completed': return 'badge-kpi-completed';
      case 'Active': return 'badge-kpi-active';
      case 'Draft': return 'badge-kpi-draft';
      default: return 'badge-kpi-draft';
    }
  };

  // Department color text class
  const getDeptColorClass = (dept) => {
    switch (dept) {
      case 'Marketing': return 'dept-txt-orange';
      case 'Engineering': return 'dept-txt-purple';
      case 'Support': return 'dept-txt-blue';
      case 'Sales': return 'dept-txt-green';
      default: return 'dept-txt-gray';
    }
  };

  // KPI-specific detail mappings (adds context based on selected KPI)
  const getKpiDetailInfo = (name) => {
    const lower = name.toLowerCase();
    if (lower.includes('campaign') || lower.includes('roi')) {
      return {
        description: 'Achieve positive ROI on all Q2 marketing campaigns.',
        assigneeName: 'David Chen',
        assigneeInitials: 'DC',
        assigneeProgress: 90,
        assigneeStatus: 'On Track',
        topPerformer: 'David',
        teamAverage: '90%',
        deptAverage: '87%',
        health: 'Healthy',
      };
    }
    if (lower.includes('code') || lower.includes('review')) {
      return {
        description: 'Ensure code reviews are completed within 24 hours of submission.',
        assigneeName: 'Alice Johnson',
        assigneeInitials: 'AJ',
        assigneeProgress: 80,
        assigneeStatus: 'On Track',
        topPerformer: 'Alice',
        teamAverage: '80%',
        deptAverage: '80%',
        health: 'Healthy',
      };
    }
    return {
      description: kpi.description || 'Achieve target key performance indicators.',
      assigneeName: 'Alice Johnson',
      assigneeInitials: 'AJ',
      assigneeProgress: kpi.achievement || 85,
      assigneeStatus: kpi.achievement >= 80 ? 'On Track' : 'At Risk',
      topPerformer: 'Alice',
      teamAverage: `${kpi.achievement || 85}%`,
      deptAverage: '82%',
      health: kpi.achievement >= 60 ? 'Healthy' : 'At Risk',
    };
  };

  const details = getKpiDetailInfo(kpi.name);

  return (
    <div className="kpi-detail-page-container animate-fade-in">
      {/* Sub-navigation bar */}
      <div className="detail-navigation-bar">
        <button onClick={onBack} className="back-nav-link-btn">
          <Icons.ArrowLeft size={16} />
          <span>Back to KPI Management</span>
        </button>

        <button onClick={onEdit} className="edit-kpi-shortcut-btn">
          <Icons.Edit3 size={13} />
          <span>Edit KPI</span>
        </button>
      </div>

      {/* KPI Header Card */}
      <div className="detail-summary-header-card">
        <div className="summary-left-group">
          <div className="summary-badges-row">
            <span className={`kpi-dept-label ${getDeptColorClass(kpi.department)}`}>
              {kpi.department}
            </span>
            <span className={`status-badge ${getStatusClass(kpi.status)}`}>
              {kpi.status}
            </span>
          </div>
          
          <h2 className="summary-title-text">{kpi.name}</h2>
          <p className="summary-desc-text">{details.description}</p>
        </div>

        <div className="summary-right-meta">
          <span className="meta-created-by">Created by Sarah Johnson</span>
          <span className="meta-date-frequency">01 Apr 2024 - Quarterly</span>
        </div>
      </div>

      {/* KPI Stats Row (4 Cards) */}
      <div className="stats-row">
        {/* Card 1: Target */}
        <div className="stats-card">
          <div className="stats-card-header">
            <div className="stats-card-meta">
              <span className="stats-card-title">Target</span>
              <span className="stats-card-value">{kpi.target}</span>
            </div>
            <div className="stats-card-icon-wrapper stats-icon-blue">
              <Icons.Target size={18} />
            </div>
          </div>
        </div>

        {/* Card 2: Achievement */}
        <div className="stats-card">
          <div className="stats-card-header">
            <div className="stats-card-meta">
              <span className="stats-card-title">Achievement</span>
              <span className="stats-card-value">{kpi.achievement}%</span>
            </div>
            <div className="stats-card-icon-wrapper stats-icon-green">
              <Icons.TrendingUp size={18} />
            </div>
          </div>
        </div>

        {/* Card 3: Completion */}
        <div className="stats-card">
          <div className="stats-card-header">
            <div className="stats-card-meta">
              <span className="stats-card-title">Completion</span>
              <span className="stats-card-value">{kpi.achievement}%</span>
            </div>
            <div className="stats-card-icon-wrapper stats-icon-purple">
              <Icons.Activity size={18} />
            </div>
          </div>
        </div>

        {/* Card 4: KPI Health Score */}
        <div className="stats-card">
          <div className="stats-card-header">
            <div className="stats-card-meta">
              <span className="stats-card-title">KPI Health Score</span>
              <span className="stats-card-value" style={{ color: details.health === 'Healthy' ? '#10b981' : '#f59e0b' }}>
                {details.health}
              </span>
            </div>
            <div className="stats-card-icon-wrapper stats-icon-green">
              <Icons.ShieldCheck size={18} />
            </div>
          </div>
        </div>
      </div>

      {/* Visual Charts & Assignment Grid */}
      <div className="detail-visual-grid">
        {/* Left Column: Line Chart and Employee Status Table */}
        <div className="detail-visual-left-col">
          {/* Trend Chart */}
          <div className="chart-card line-card">
            <div className="chart-header">
              <h3>KPI Progress Trend</h3>
              <span className="trend-badge-success">+10pts since Apr</span>
            </div>
            <div className="chart-wrapper">
              <LineChart data={trendData} yTicks={[60, 70, 80, 90]} color="#3b82f6" height={160} />
            </div>
          </div>

          {/* Assigned Roster Table */}
          <div className="table-wrapper-card">
            <div className="table-filters-bar">
              <div className="table-title-group">
                <h3>Employee KPI Status</h3>
              </div>
              <span className="text-light" style={{ fontSize: '11px' }}>1 employee assigned</span>
            </div>

            <div className="table-responsive">
              <table className="custom-table">
                <thead>
                  <tr>
                    <th>Employee</th>
                    <th>Department</th>
                    <th>Progress %</th>
                    <th>Status</th>
                    <th>Last Updated</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="table-row">
                    <td>
                      <div className="employee-cell">
                        <div
                          className="avatar-circle"
                          style={{ backgroundColor: '#3b82f6' }}
                        >
                          {details.assigneeInitials}
                        </div>
                        <span className="employee-name">{details.assigneeName}</span>
                      </div>
                    </td>
                    <td>{kpi.department}</td>
                    <td style={{ width: '160px' }}>
                      <div className="progress-cell">
                        <div className="progress-bar-track">
                          <div
                            className="progress-bar-fill"
                            style={{
                              width: `${details.assigneeProgress}%`,
                              backgroundColor: '#3b82f6',
                            }}
                          />
                        </div>
                        <span className="progress-value">{details.assigneeProgress}%</span>
                      </div>
                    </td>
                    <td>
                      <span className="status-badge badge-active">
                        {details.assigneeStatus}
                      </span>
                    </td>
                    <td className="text-muted">12 Jun 2024</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Column: Donut, Insights, and Activity Timeline */}
        <div className="detail-visual-right-col">
          {/* Donut Chart */}
          <div className="chart-card flex-center donut-distribution-card">
            <div className="chart-header" style={{ width: '100%' }}>
              <h3>Achievement Distribution</h3>
            </div>
            
            <div style={{ position: 'relative', width: '110px', height: '110px', marginTop: '10px' }}>
              <svg width="110" height="110" viewBox="0 0 110 110" style={{ transform: 'rotate(-90deg)' }}>
                <circle cx="55" cy="55" r="45" fill="transparent" stroke="#f1f5f9" strokeWidth="10" />
                <circle
                  cx="55"
                  cy="55"
                  r="45"
                  fill="transparent"
                  stroke="#3b82f6"
                  strokeWidth="10"
                  strokeDasharray={`${2 * Math.PI * 45}`}
                  strokeDashoffset={`${2 * Math.PI * 45 * (1 - 0.9)}`}
                  strokeLinecap="round"
                />
              </svg>
              <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center', fontFamily: 'Inter' }}>
                <div style={{ fontSize: '18px', fontWeight: '700', color: '#0f172a' }}>90%</div>
              </div>
            </div>

            <div className="donut-legend-row" style={{ marginTop: '14px', fontSize: '11px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#3b82f6', display: 'inline-block' }} />
              <span className="text-medium">On Track (1)</span>
            </div>
          </div>

          {/* Insights Widget */}
          <div className="form-panel-card detail-insights-box">
            <div className="panel-title-row">
              <h4>Insights</h4>
            </div>

            <div className="insights-metrics-list">
              <div className="insight-metric-item">
                <span className="insight-label">Top Performer</span>
                <div className="insight-val-group">
                  <span className="insight-value-text bold">{details.topPerformer}</span>
                  <span className="insight-subval-text">90%</span>
                </div>
              </div>
              
              <div className="insight-metric-item">
                <span className="insight-label">Team Average</span>
                <div className="insight-val-group">
                  <span className="insight-value-text">{details.teamAverage}</span>
                  <span className="insight-subval-text small">across all assignees</span>
                </div>
              </div>

              <div className="insight-metric-item">
                <span className="insight-label">Dept Average</span>
                <div className="insight-val-group">
                  <span className="insight-value-text">{details.deptAverage}</span>
                  <span className="insight-subval-text small">{kpi.department}</span>
                </div>
              </div>

              <div className="insight-metric-item">
                <span className="insight-label">KPI Health</span>
                <div className="insight-val-group">
                  <span className="insight-value-text text-green">{details.health}</span>
                  <span className="insight-subval-text small">overall status</span>
                </div>
              </div>
            </div>

            {/* Actions list */}
            <div className="insights-actions-section">
              <span className="actions-header-title">Recommended Actions</span>
              <ul className="insights-actions-bullets">
                <li>
                  <span className="bullet-dot red-dot" />
                  <span>Schedule 1:1 with Mark Thompson</span>
                </li>
                <li>
                  <span className="bullet-dot green-dot" />
                  <span>Acknowledge Sara Kim's achievement</span>
                </li>
                <li>
                  <span className="bullet-dot yellow-dot" />
                  <span>Review KPI target for Q3</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Activity Timeline */}
          <div className="form-panel-card detail-timeline-card">
            <div className="panel-title-row">
              <h4>Activity Timeline</h4>
            </div>

            <div className="timeline-vertical-track">
              {/* Event 1 */}
              <div className="timeline-node">
                <div className="timeline-node-icon bg-blue">
                  <Icons.Plus size={11} color="#ffffff" />
                </div>
                <div className="timeline-node-text">
                  <span className="node-title">KPI Created</span>
                  <span className="node-desc">KPI was created by Sarah Johnson</span>
                  <span className="node-date">28 Mar 2024</span>
                </div>
              </div>

              {/* Event 2 */}
              <div className="timeline-node">
                <div className="timeline-node-icon bg-yellow">
                  <Icons.Edit2 size={11} color="#ffffff" />
                </div>
                <div className="timeline-node-text">
                  <span className="node-title">KPI Updated</span>
                  <span className="node-desc">Target updated from 95% to 90%</span>
                  <span className="node-date">10 Apr 2024</span>
                </div>
              </div>

              {/* Event 3 */}
              <div className="timeline-node">
                <div className="timeline-node-icon bg-purple">
                  <Icons.ClipboardCheck size={11} color="#ffffff" />
                </div>
                <div className="timeline-node-text">
                  <span className="node-title">Manager Review</span>
                  <span className="node-desc">Review submitted by Michael Scott</span>
                  <span className="node-date">15 Jan 2024</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
