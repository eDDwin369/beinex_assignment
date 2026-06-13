import React from 'react';
import { StatsCard } from './StatsCard';
import { AllEmployeesTable, MyTeamTable } from './Tables';
import { ActionQueue } from './ActionQueue';
import { KPISnapshot } from './KPISnapshot';
import { LineChart, DonutChart, BarChart, RadarChart } from './Charts';

// Import datasets
import {
  hrStats,
  departmentPerformance,
  hrKpiDistribution,
  hrPerformanceTrend,
  employeesList,
  actionQueueItems,
  managerTeamOverview,
  managerStats,
  teamMemberPerformance,
  teamCompetencies,
  teamTrendData,
  myTeamList,
  employeeOverview,
  employeeStats,
  employeePerformanceTrend,
  kpiSnapshotItems,
} from '../utils/mockData';

export const DashboardGrid = ({ activeRole }) => {
  
  // ==========================================
  // RENDER: HR ADMIN VIEW
  // ==========================================
  const renderHrAdminView = () => {
    return (
      <div className="dashboard-content-grid hr-grid animate-fade-in">
        {/* Stats Row */}
        <div className="stats-row">
          {hrStats.map((stat) => (
            <StatsCard key={stat.id} {...stat} />
          ))}
        </div>

        {/* Charts Section */}
        <div className="charts-three-column-grid">
          {/* Department Performance List with Progress Bars */}
          <div className="chart-card">
            <div className="chart-header">
              <h3>Department Performance</h3>
            </div>
            <div className="dept-perf-list">
              {departmentPerformance.map((dept) => (
                <div key={dept.name} className="dept-perf-item">
                  <div className="dept-label-row">
                    <span className="dept-name">{dept.name}</span>
                    <span className="dept-percentage">{dept.percentage}%</span>
                  </div>
                  <div className="dept-progress-track">
                    <div
                      className="dept-progress-fill"
                      style={{
                        width: `${dept.percentage}%`,
                        backgroundColor: dept.color,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Donut Chart: KPI Distribution */}
          <div className="chart-card donut-card">
            <div className="chart-header">
              <h3>KPI Distribution</h3>
            </div>
            <div className="chart-wrapper flex-center">
              <DonutChart data={hrKpiDistribution} />
            </div>
          </div>

          {/* Line Chart: Performance Trend */}
          <div className="chart-card line-card">
            <div className="chart-header">
              <h3>Performance Trend</h3>
              <span className="trend-badge-success">+6%</span>
            </div>
            <div className="chart-wrapper">
              <LineChart data={hrPerformanceTrend} yTicks={[50, 60, 70, 80]} color="#3b82f6" />
            </div>
          </div>
        </div>

        {/* Table & Action Queue Row */}
        <div className="table-queue-grid">
          <div className="table-wrapper-card">
            <AllEmployeesTable data={employeesList} />
          </div>
          <div className="action-queue-wrapper">
            <ActionQueue items={actionQueueItems} />
          </div>
        </div>
      </div>
    );
  };

  // ==========================================
  // RENDER: MANAGER VIEW
  // ==========================================
  const renderManagerView = () => {
    return (
      <div className="dashboard-content-grid manager-grid animate-fade-in">
        {/* Top Banner (Team Overview) */}
        <div className="overview-banner-card blue-banner">
          <div className="banner-left">
            <span className="banner-context">Team Overview</span>
            <h2>{managerTeamOverview.teamName}</h2>
            <p className="banner-period">
              {managerTeamOverview.period} • {managerTeamOverview.description}
            </p>
          </div>
          <div className="banner-score-group">
            <span className="score-value">{managerTeamOverview.avgTeamScore}</span>
            <div className="score-meta">
              <span className="score-label">Avg Team Score</span>
              <span className="score-trend">{managerTeamOverview.trend}</span>
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div className="stats-row">
          {managerStats.map((stat) => (
            <StatsCard key={stat.id} {...stat} />
          ))}
        </div>

        {/* Mid Charts (Bar & Radar) */}
        <div className="charts-two-column-grid">
          {/* Bar Chart: Team Member Performance */}
          <div className="chart-card">
            <div className="chart-header">
              <h3>Team Member Performance</h3>
            </div>
            <div className="chart-wrapper" style={{ padding: '10px 0 0 0' }}>
              <BarChart data={teamMemberPerformance} color="#3b82f6" />
            </div>
          </div>

          {/* Radar Chart: Team Competencies */}
          <div className="chart-card radar-card">
            <div className="chart-header">
              <h3>Team Competencies</h3>
            </div>
            <div className="chart-wrapper flex-center">
              <RadarChart data={teamCompetencies} radius={45} size={130} />
            </div>
          </div>
        </div>

        {/* Bottom Trend & My Team Table */}
        <div className="table-queue-grid manager-bottom">
          <div className="chart-card line-card-manager">
            <div className="chart-header">
              <h3>Team Trend</h3>
              <span className="trend-badge-success">+11pts</span>
            </div>
            <div className="chart-wrapper">
              <LineChart data={teamTrendData} yTicks={[60, 65, 70, 75]} color="#3b82f6" height={160} />
            </div>
          </div>
          <div className="table-wrapper-card">
            <MyTeamTable data={myTeamList} />
          </div>
        </div>
      </div>
    );
  };

  // ==========================================
  // RENDER: EMPLOYEE VIEW
  // ==========================================
  const renderEmployeeView = () => {
    return (
      <div className="dashboard-content-grid employee-grid animate-fade-in">
        {/* Welcome Top Banner */}
        <div className="overview-banner-card blue-banner">
          <div className="banner-left">
            <span className="banner-context">Welcome back,</span>
            <h2>{employeeOverview.name}</h2>
            <p className="banner-period">{employeeOverview.period}</p>
          </div>
          <div className="banner-score-group">
            <span className="score-value">{employeeOverview.performanceScore}</span>
            <div className="score-meta">
              <span className="score-label">Performance Score</span>
              <span className="score-trend">{employeeOverview.trend}</span>
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div className="stats-row">
          {employeeStats.map((stat) => (
            <StatsCard key={stat.id} {...stat} />
          ))}
        </div>

        {/* Bottom Row (Line Chart & KPI Snapshot list) */}
        <div className="table-queue-grid employee-bottom">
          <div className="chart-card line-card-employee">
            <div className="chart-header">
              <h3>Monthly Performance Trend</h3>
              <span className="trend-badge-success">+20pts this year</span>
            </div>
            <div className="chart-wrapper">
              <LineChart data={employeePerformanceTrend} yTicks={[55, 60, 65, 70, 75]} color="#3b82f6" height={180} />
            </div>
          </div>

          <div className="kpi-snapshot-wrapper">
            <KPISnapshot items={kpiSnapshotItems} />
          </div>
        </div>
      </div>
    );
  };

  // Orchestrate view
  switch (activeRole) {
    case 'HR Admin':
      return renderHrAdminView();
    case 'Manager':
      return renderManagerView();
    case 'Employee':
      return renderEmployeeView();
    default:
      return renderHrAdminView();
  }
};
