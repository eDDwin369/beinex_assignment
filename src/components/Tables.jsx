import React, { useState, useMemo } from 'react';
import * as Icons from 'lucide-react';

export const AllEmployeesTable = ({ data }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [deptFilter, setDeptFilter] = useState('All Departments');
  const [statusFilter, setStatusFilter] = useState('All Status');
  const [showExportToast, setShowExportToast] = useState(false);

  // Get departments for filter dropdown
  const departments = useMemo(() => {
    return ['All Departments', ...new Set(data.map((e) => e.department))];
  }, [data]);

  // Filter employees
  const filteredEmployees = useMemo(() => {
    return data.filter((emp) => {
      const matchesSearch = emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            emp.email.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesDept = deptFilter === 'All Departments' || emp.department === deptFilter;
      const matchesStatus = statusFilter === 'All Status' || emp.status === statusFilter;
      
      return matchesSearch && matchesDept && matchesStatus;
    });
  }, [data, searchTerm, deptFilter, statusFilter]);

  const handleExport = () => {
    setShowExportToast(true);
    setTimeout(() => setShowExportToast(false), 2500);
  };

  return (
    <div className="employees-table-container">
      {/* Toast Alert */}
      {showExportToast && (
        <div className="toast-notification">
          <Icons.CheckCircle size={16} color="#10b981" />
          <span>Employees list exported successfully as CSV!</span>
        </div>
      )}

      {/* Filters bar */}
      <div className="table-filters-bar">
        <div className="table-title-group">
          <h3>All Employees</h3>
        </div>
        
        <div className="filters-inputs-group">
          {/* Search Input */}
          <div className="search-input-wrapper">
            <Icons.Search size={14} className="search-icon" />
            <input
              type="text"
              placeholder="Search employee..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="table-search-input"
            />
          </div>

          {/* Department Filter */}
          <select
            value={deptFilter}
            onChange={(e) => setDeptFilter(e.target.value)}
            className="table-select"
          >
            {departments.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="table-select"
          >
            <option value="All Status">All Status</option>
            <option value="Active">Active</option>
            <option value="On Leave">On Leave</option>
          </select>

          {/* Export Button */}
          <button onClick={handleExport} className="export-button">
            <Icons.Share2 size={13} />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* Table Element */}
      <div className="table-responsive">
        <table className="custom-table">
          <thead>
            <tr>
              <th>Employee</th>
              <th>Department</th>
              <th>Salary</th>
              <th>Email</th>
              <th>Status</th>
              <th>Start Date</th>
              <th style={{ width: '40px', textAlign: 'center' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredEmployees.length > 0 ? (
              filteredEmployees.map((emp) => (
                <tr key={emp.id} className="table-row">
                  <td>
                    <div className="employee-cell">
                      <div
                        className="avatar-circle"
                        style={{ backgroundColor: emp.color }}
                      >
                        {emp.id}
                      </div>
                      <span className="employee-name">{emp.name}</span>
                    </div>
                  </td>
                  <td>{emp.department}</td>
                  <td className="font-semibold">{emp.salary}</td>
                  <td className="text-muted">{emp.email}</td>
                  <td>
                    <span
                      className={`status-badge ${
                        emp.status === 'Active' ? 'badge-active' : 'badge-leave'
                      }`}
                    >
                      {emp.status}
                    </span>
                  </td>
                  <td className="text-muted">{emp.startDate}</td>
                  <td style={{ textAlign: 'center' }}>
                    <button className="action-dots-btn">
                      <Icons.MoreHorizontal size={16} />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="table-empty-state">
                  No employees found matching the filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export const MyTeamTable = ({ data }) => {
  return (
    <div className="my-team-table-container">
      <div className="table-filters-bar">
        <div className="table-title-group">
          <h3>My Team</h3>
        </div>
        <div className="text-light" style={{ fontSize: '11px', cursor: 'pointer' }}>
          Click a member to view details
        </div>
      </div>

      <div className="table-responsive">
        <table className="custom-table">
          <thead>
            <tr>
              <th>Member</th>
              <th>Role</th>
              <th>Performance</th>
              <th>KPI Score</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {data.map((member) => (
              <tr key={member.id} className="table-row row-hoverable">
                <td>
                  <div className="employee-cell">
                    <div
                      className="avatar-circle"
                      style={{ backgroundColor: member.color }}
                    >
                      {member.id}
                    </div>
                    <span className="employee-name">{member.name}</span>
                  </div>
                </td>
                <td className="text-muted">{member.role}</td>
                <td style={{ width: '180px' }}>
                  <div className="progress-cell">
                    <div className="progress-bar-track">
                      <div
                        className="progress-bar-fill"
                        style={{
                          width: `${member.performance}%`,
                          backgroundColor:
                            member.performance >= 90
                              ? '#10b981' // Green
                              : member.performance >= 80
                              ? '#3b82f6' // Blue
                              : member.performance >= 70
                              ? '#06b6d4' // Cyan/Teal
                              : '#8b5cf6', // Purple
                        }}
                      />
                    </div>
                    <span className="progress-value">{member.performance}%</span>
                  </div>
                </td>
                <td className="font-semibold">{member.kpiScore}</td>
                <td>
                  <span
                    className={`status-badge ${
                      member.status === 'Active' ? 'badge-active' : 'badge-leave'
                    }`}
                  >
                    {member.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
