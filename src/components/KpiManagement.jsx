import React, { useState, useMemo } from 'react';
import * as Icons from 'lucide-react';

export const KpiManagement = ({ kpis, onCreateClick, onEditKpi, onDeleteKpiRequest, onViewKpi }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [deptFilter, setDeptFilter] = useState('All Departments');
  const [statusFilter, setStatusFilter] = useState('All Status');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Department options for filter
  const departments = ['All Departments', 'Marketing', 'Engineering', 'Support', 'Sales', 'HR'];

  // Filtered KPIs
  const filteredKpis = useMemo(() => {
    return kpis.filter((kpi) => {
      const matchesSearch = kpi.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            kpi.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            kpi.department.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesDept = deptFilter === 'All Departments' || kpi.department === deptFilter;
      const matchesStatus = statusFilter === 'All Status' || kpi.status === statusFilter;

      return matchesSearch && matchesDept && matchesStatus;
    });
  }, [kpis, searchTerm, deptFilter, statusFilter]);

  // Paginated KPIs
  const paginatedKpis = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredKpis.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredKpis, currentPage]);

  const totalPages = Math.ceil(filteredKpis.length / itemsPerPage) || 1;

  // Help calculate indexing text
  const showingStart = filteredKpis.length === 0 ? 0 : (currentPage - 1) * itemsPerPage + 1;
  const showingEnd = Math.min(currentPage * itemsPerPage, filteredKpis.length);

  // Status styling class mapper
  const getStatusClass = (status) => {
    switch (status) {
      case 'Completed':
        return 'badge-kpi-completed';
      case 'Active':
        return 'badge-kpi-active';
      case 'Draft':
        return 'badge-kpi-draft';
      default:
        return 'badge-kpi-draft';
    }
  };

  // Department color text mapper
  const getDeptColorClass = (dept) => {
    switch (dept) {
      case 'Marketing': return 'dept-txt-orange';
      case 'Engineering': return 'dept-txt-purple';
      case 'Support': return 'dept-txt-blue';
      case 'Sales': return 'dept-txt-green';
      default: return 'dept-txt-gray';
    }
  };

  return (
    <div className="kpi-management-page animate-fade-in">
      {/* Title & Subactions Header inside list box */}
      <div className="kpi-list-header-row">
        <div className="kpi-list-title-group">
          <h3>KPI Management</h3>
          <p>{kpis.length} KPIs - Manage, edit and track all performance indicators</p>
        </div>

        <div className="kpi-list-header-actions">
          <span className="text-light" style={{ fontSize: '11px' }}>All Departments</span>
          <button className="export-button-slim">
            <Icons.Share2 size={12} />
            <span>Export</span>
          </button>
          <button className="export-button-slim">
            <span>Bulk Actions</span>
            <Icons.ChevronDown size={12} />
          </button>
        </div>
      </div>

      {/* Search and Filters Bar */}
      <div className="kpi-filters-container">
        <div className="search-input-wrapper flex-grow">
          <Icons.Search size={14} className="search-icon" />
          <input
            type="text"
            placeholder="Search KPI name or department..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            className="kpi-search-input"
          />
        </div>

        <div className="kpi-filters-group">
          <select
            value={deptFilter}
            onChange={(e) => {
              setDeptFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="table-select"
          >
            {departments.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="table-select"
          >
            <option value="All Status">All Status</option>
            <option value="Active">Active</option>
            <option value="Completed">Completed</option>
            <option value="Draft">Draft</option>
          </select>

          <select className="table-select">
            <option>All Dates</option>
          </select>
        </div>
      </div>

      {/* KPI Roster Grid Table */}
      <div className="table-responsive kpi-list-table-box">
        <table className="custom-table kpi-table">
          <thead>
            <tr>
              <th style={{ width: '40px' }}>
                <input type="checkbox" className="custom-checkbox" />
              </th>
              <th>KPI Name</th>
              <th>Department</th>
              <th>Assigned To</th>
              <th>Target</th>
              <th>Achievement %</th>
              <th>Weightage</th>
              <th>Due Date</th>
              <th>Status</th>
              <th style={{ width: '90px', textAlign: 'center' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginatedKpis.length > 0 ? (
              paginatedKpis.map((kpi) => (
                <tr key={kpi.id} className="table-row">
                  <td>
                    <input type="checkbox" className="custom-checkbox" />
                  </td>
                  <td>
                    <div className="kpi-name-cell">
                      <span className="kpi-name-title">{kpi.name}</span>
                      <span className="kpi-name-category">{kpi.category}</span>
                    </div>
                  </td>
                  <td>
                    <span className={`kpi-dept-label ${getDeptColorClass(kpi.department)}`}>
                      {kpi.department}
                    </span>
                  </td>
                  <td>
                    <div className="assigned-avatars-row">
                      {kpi.assignedTo.map((initial, i) => (
                        <div
                          key={i}
                          className="assigned-avatar"
                          style={{
                            backgroundColor:
                              initial === 'DC' ? '#3b82f6' :
                              initial === 'AJ' ? '#2563eb' :
                              initial === 'JM' ? '#10b981' :
                              initial === 'PP' ? '#a855f7' :
                              initial === 'SK' ? '#f59e0b' : '#3b82f6',
                            marginLeft: i > 0 ? '-8px' : '0'
                          }}
                        >
                          {initial}
                        </div>
                      ))}
                    </div>
                  </td>
                  <td className="font-semibold">{kpi.target}</td>
                  <td style={{ width: '150px' }}>
                    <div className="progress-cell">
                      <div className="progress-bar-track">
                        <div
                          className="progress-bar-fill"
                          style={{
                            width: `${kpi.achievement}%`,
                            backgroundColor:
                              kpi.status === 'Completed' ? '#10b981' :
                              kpi.achievement === 0 ? '#e2e8f0' : '#3b82f6',
                          }}
                        />
                      </div>
                      <span className="progress-value">{kpi.achievement}%</span>
                    </div>
                  </td>
                  <td>{kpi.weightage}%</td>
                  <td className="text-muted">{kpi.dueDate}</td>
                  <td>
                    <span className={`status-badge ${getStatusClass(kpi.status)}`}>
                      {kpi.status}
                    </span>
                  </td>
                  <td>
                    <div className="kpi-action-buttons">
                      <button onClick={() => onViewKpi(kpi)} className="kpi-action-icon" title="View">
                        <Icons.Eye size={13} />
                      </button>
                      <button
                        onClick={() => onEditKpi(kpi)}
                        className="kpi-action-icon"
                        title="Edit"
                      >
                        <Icons.Edit3 size={13} />
                      </button>
                      <button
                        onClick={() => onDeleteKpiRequest(kpi)}
                        className="kpi-action-icon text-danger"
                        title="Delete"
                      >
                        <Icons.Trash2 size={13} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="10" className="table-empty-state">
                  No KPIs found matching search or filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div className="kpi-list-pagination">
        <span className="pagination-info">
          Showing {showingStart}-{showingEnd} of {filteredKpis.length} KPIs
        </span>

        <div className="pagination-pages">
          <button
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="pagination-arrow-btn"
          >
            <Icons.ChevronLeft size={14} />
          </button>
          
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`pagination-num-btn ${currentPage === page ? 'active' : ''}`}
            >
              {page}
            </button>
          ))}

          <button
            onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
            className="pagination-arrow-btn"
          >
            <Icons.ChevronRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};
