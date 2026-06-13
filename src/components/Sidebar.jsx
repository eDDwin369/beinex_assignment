import React, { useState, useRef, useEffect } from 'react';
import * as Icons from 'lucide-react';

export const Sidebar = ({ activeRole, onRoleChange, activeTab, onTabChange, isOpen, onClose }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Menu links per role
  const menuConfig = {
    'HR Admin': [
      { name: 'Dashboard', icon: Icons.LayoutDashboard },
      { name: 'HR Management', icon: Icons.Users },
      { name: 'KPI Management', icon: Icons.Award },
      { name: 'Performance Reviews', icon: Icons.FileText },
      { name: 'Reports', icon: Icons.BarChart3 },
      { name: 'Settings', icon: Icons.Settings },
    ],
    'Manager': [
      { name: 'Team Dashboard', icon: Icons.LayoutDashboard },
      { name: 'Team KPIs', icon: Icons.TrendingUp },
      { name: 'Employee Detail', icon: Icons.UserCheck },
      { name: 'Reviews', icon: Icons.ClipboardList },
      { name: 'Goal Tracking', icon: Icons.Target },
    ],
    'Employee': [
      { name: 'Home', icon: Icons.Home },
      { name: 'My KPIs', icon: Icons.Percent },
      { name: 'Goals', icon: Icons.Compass },
      { name: 'Reviews', icon: Icons.ClipboardList },
      { name: 'Achievements', icon: Icons.Trophy },
      { name: 'Settings', icon: Icons.Settings },
    ],
  };

  const currentMenu = menuConfig[activeRole] || menuConfig['HR Admin'];

  const getRoleBadgeStyle = (role) => {
    switch (role) {
      case 'HR Admin':
        return 'badge-hr';
      case 'Manager':
        return 'badge-manager';
      case 'Employee':
        return 'badge-employee';
      default:
        return 'badge-hr';
    }
  };

  return (
    <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
      {/* Brand logo & title */}
      <div className="brand-group" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div className="brand-logo">
            <Icons.Users2 size={20} color="#ffffff" />
          </div>
          <span className="brand-name">PeopleFlow</span>
        </div>
        <button onClick={onClose} className="sidebar-close-btn" title="Close Menu">
          <Icons.X size={18} />
        </button>
      </div>

      {/* Navigation menu */}
      <nav className="sidebar-nav">
        <ul>
          {currentMenu.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.name;
            return (
              <li key={item.name}>
                <button
                  onClick={() => {
                    onTabChange(item.name);
                    if (onClose) onClose();
                  }}
                  className={`nav-link-btn nav-link ${isActive ? 'active' : ''}`}
                  style={{ width: '100%', border: 'none', background: 'transparent', textAlign: 'left', cursor: 'pointer' }}
                >
                  <Icon size={18} className="nav-icon" />
                  <span>{item.name}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer Profile & Role Switcher */}
      <div className="sidebar-footer">
        {/* User Card */}
        <div className="user-profile-card">
          <div className="user-avatar">SJ</div>
          <div className="user-info">
            <span className="user-name">Sarah Johnson</span>
            <span className={`user-role-tag ${getRoleBadgeStyle(activeRole)}`}>
              {activeRole === 'HR Admin' ? 'HR Admin' : activeRole}
            </span>
          </div>
        </div>

        {/* Switch Role Button */}
        <div className="switch-role-wrapper" ref={dropdownRef}>
          <label className="switch-label">Switch Role</label>
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="switch-role-button"
          >
            <span>{activeRole}</span>
            <Icons.ChevronDown size={14} className={`chevron-icon ${isDropdownOpen ? 'open' : ''}`} />
          </button>

          {/* Role Dropdown Popup (Matched exactly to screen 4) */}
          {isDropdownOpen && (
            <div className="role-dropdown-menu animate-fade-in">
              {['HR Admin', 'Manager', 'Employee'].map((role) => {
                const isSelected = activeRole === role;
                return (
                  <button
                    key={role}
                    onClick={() => {
                      onRoleChange(role);
                      setIsDropdownOpen(false);
                      if (onClose) onClose();
                    }}
                    className={`role-option ${isSelected ? 'selected' : ''}`}
                  >
                    <span>{role}</span>
                    {isSelected && <Icons.Eye size={14} className="eye-icon" />}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};
