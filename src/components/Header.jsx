import React, { useState } from 'react';
import * as Icons from 'lucide-react';

export const Header = ({ activeRole, onTabChange, onToggleSidebar }) => {
  const [showNotificationToast, setShowNotificationToast] = useState(false);
  const [showCreateKpiModal, setShowCreateKpiModal] = useState(false);
  const [kpiName, setKpiName] = useState('');
  const [kpiDept, setKpiDept] = useState('Engineering');
  const [toastMessage, setToastMessage] = useState('');

  const handleNotificationClick = () => {
    setToastMessage('You have 4 pending action queue tasks to review.');
    setShowNotificationToast(true);
    setTimeout(() => setShowNotificationToast(false), 3000);
  };

  const handleCreateKpi = (e) => {
    e.preventDefault();
    if (!kpiName.trim()) return;
    
    setToastMessage(`KPI "${kpiName}" successfully created for ${kpiDept}!`);
    setShowNotificationToast(true);
    setKpiName('');
    setShowCreateKpiModal(false);
    setTimeout(() => setShowNotificationToast(false), 3000);
  };

  const getHeaderDetails = () => {
    switch (activeRole) {
      case 'HR Admin':
        return {
          title: 'HR Dashboard',
          subtitle: 'Real-time HR analytics performance',
          badgeText: 'HR Admin View',
          badgeClass: 'header-badge-hr',
        };
      case 'Manager':
        return {
          title: 'Team Dashboard',
          subtitle: 'Engineering Team • 5 direct reports',
          badgeText: 'Manager View',
          badgeClass: 'header-badge-manager',
        };
      case 'Employee':
        return {
          title: 'My Dashboard',
          subtitle: 'Alice Johnson • Engineering',
          badgeText: 'Employee View',
          badgeClass: 'header-badge-employee',
        };
      default:
        return {
          title: 'Dashboard',
          subtitle: 'Welcome to PeopleFlow',
          badgeText: 'View',
          badgeClass: 'header-badge-hr',
        };
    }
  };

  const { title, subtitle, badgeText, badgeClass } = getHeaderDetails();

  return (
    <header className="dashboard-header">
      {/* Toast Alert */}
      {showNotificationToast && (
        <div className="toast-notification header-toast animate-fade-in">
          <Icons.Info size={16} color="#3b82f6" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Left side Titles with Sidebar toggle for mobile */}
      <div className="header-left-group" style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
        <button onClick={onToggleSidebar} className="sidebar-toggle-btn" title="Toggle Menu">
          <Icons.Menu size={20} />
        </button>
        <div className="header-titles">
          <h2>{title}</h2>
          <p>{subtitle}</p>
        </div>
      </div>

      {/* Right side Actions & Badges */}
      <div className="header-actions">
        {/* Role status indicator */}
        <span className={`header-role-badge ${badgeClass}`}>{badgeText}</span>

        {/* Department filter (HR Admin view only) */}
        {activeRole === 'HR Admin' && (
          <div className="header-dropdown-wrapper">
            <span className="dropdown-text">All Departments</span>
            <Icons.ChevronDown size={14} className="dropdown-chevron" />
          </div>
        )}

        {/* Date */}
        <span className="header-date">12 Jun 2024</span>

        {/* Notifications */}
        <button onClick={handleNotificationClick} className="header-icon-button relative">
          <Icons.Bell size={18} className="text-medium" />
          <span className="notification-badge-dot" />
        </button>

        {/* Profile Avatar */}
        <div className="header-avatar">SJ</div>

        {/* Create KPI Button (HR Admin view only) */}
        {activeRole === 'HR Admin' && (
          <button onClick={() => onTabChange('Create KPI')} className="create-kpi-btn">
            <Icons.Plus size={16} />
            <span>Create KPI</span>
          </button>
        )}
      </div>

      {/* Create KPI Modal Dialog */}
      {showCreateKpiModal && (
        <div className="modal-backdrop">
          <div className="modal-content animate-fade-in">
            <div className="modal-header">
              <h3>Create New KPI Goal</h3>
              <button onClick={() => setShowCreateKpiModal(false)} className="modal-close-btn">
                <Icons.X size={18} />
              </button>
            </div>
            <form onSubmit={handleCreateKpi} className="modal-form">
              <div className="form-group">
                <label>KPI Objective Title</label>
                <input
                  type="text"
                  placeholder="e.g. Code Review Completion Rate"
                  value={kpiName}
                  onChange={(e) => setKpiName(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label>Department Owner</label>
                <select value={kpiDept} onChange={(e) => setKpiDept(e.target.value)}>
                  <option value="Engineering">Engineering</option>
                  <option value="Marketing">Marketing</option>
                  <option value="Sales">Sales</option>
                  <option value="Design">Design</option>
                  <option value="Support">Support</option>
                </select>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  onClick={() => setShowCreateKpiModal(false)}
                  className="modal-cancel-btn"
                >
                  Cancel
                </button>
                <button type="submit" className="modal-submit-btn">
                  Create KPI
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </header>
  );
};
