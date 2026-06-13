import React, { useState } from 'react';
import * as Icons from 'lucide-react';

export const CreateKpiForm = ({ onCancel, onCreate, initialData }) => {
  const parseDateInput = (dueDateString) => {
    try {
      if (!dueDateString) return '2024-09-30';
      const parts = dueDateString.trim().split(' ');
      if (parts.length < 3) return '2024-09-30';
      const day = parts[0].padStart(2, '0');
      const monthStr = parts[1];
      const year = parts[2];
      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      const monthIndex = months.indexOf(monthStr);
      if (monthIndex === -1) return '2024-09-30';
      const month = (monthIndex + 1).toString().padStart(2, '0');
      return `${year}-${month}-${day}`;
    } catch {
      return '2024-09-30';
    }
  };

  const [name, setName] = useState(initialData ? initialData.name : '');
  const [description, setDescription] = useState(initialData ? initialData.description : '');
  const [category, setCategory] = useState(initialData ? initialData.category : '');
  const [department, setDepartment] = useState(initialData ? initialData.department : 'Engineering');
  const [status, setStatus] = useState(initialData ? initialData.status : 'Draft');
  const [assignmentType, setAssignmentType] = useState('Individual Employees');
  const [targetValue, setTargetValue] = useState(initialData ? initialData.target.replace(/[^0-9]/g, '') : '');
  const [unit, setUnit] = useState(initialData && initialData.target.includes('%') ? '%' : (initialData ? initialData.target.replace(/[0-9]/g, '') : '%'));
  const [weightage, setWeightage] = useState(initialData ? initialData.weightage : '');
  const [frequency, setFrequency] = useState('Monthly');
  const [startDate, setStartDate] = useState('2024-06-12');
  const [endDate, setEndDate] = useState(initialData ? parseDateInput(initialData.dueDate) : '2024-09-30');
  const [employeeSearch, setEmployeeSearch] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    // Create or update the KPI object
    const updatedKpi = {
      id: initialData ? initialData.id : `kpi-created-${Date.now()}`,
      name: name,
      description: description || 'No description provided.',
      category: category || 'General',
      department: department,
      assignedTo: initialData ? initialData.assignedTo : ['A'],
      target: targetValue ? `${targetValue}${unit}` : '100%',
      achievement: initialData ? initialData.achievement : 0,
      weightage: Number(weightage) || 10,
      dueDate: endDate ? formatDate(endDate) : '30 Sep 2024',
      status: status,
    };

    onCreate(updatedKpi);
  };

  const formatDate = (dateString) => {
    try {
      const date = new Date(dateString);
      const day = date.getDate().toString().padStart(2, '0');
      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      const month = months[date.getMonth()];
      const year = date.getFullYear();
      return `${day} ${month} ${year}`;
    } catch {
      return '30 Sep 2024';
    }
  };

  return (
    <div className="create-kpi-container animate-fade-in">
      {/* Page Context Description (Matches screen 2 Header) */}
      <div className="form-header-banner">
        <h3>Basic Information</h3>
        <p>Define the core details of this KPI</p>
      </div>

      <form onSubmit={handleSubmit} className="kpi-form-grid">
        {/* Left Side: Form Panels */}
        <div className="form-left-col">
          {/* Panel 1: Basic Information */}
          <div className="form-panel-card">
            <div className="panel-title-row">
              <h4>Basic Information</h4>
              <span>Define the core details of this KPI</span>
            </div>

            <div className="panel-fields-grid">
              <div className="field-group full-width">
                <label className="field-label-required">KPI Name</label>
                <input
                  type="text"
                  placeholder="e.g. Customer Satisfaction Score"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="field-group full-width">
                <label>Description</label>
                <textarea
                  placeholder="Describe the purpose and measurement criteria..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows="3"
                />
                <span className="field-caption">Explain what success looks like for this KPI</span>
              </div>

              <div className="field-group">
                <label className="field-label-required">Category</label>
                <input
                  type="text"
                  placeholder="e.g. Service or Analytics"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  required
                />
              </div>

              <div className="field-group">
                <label className="field-label-required">Department</label>
                <select value={department} onChange={(e) => setDepartment(e.target.value)}>
                  <option value="Engineering">Engineering</option>
                  <option value="Marketing">Marketing</option>
                  <option value="Support">Support</option>
                  <option value="Sales">Sales</option>
                  <option value="HR">HR</option>
                </select>
              </div>
            </div>
          </div>

          {/* Panel 2: Assignment */}
          <div className="form-panel-card">
            <div className="panel-title-row">
              <h4>Assignment</h4>
              <span>Choose who this KPI applies to — scales to any organization size</span>
            </div>

            <div className="panel-fields-grid">
              <div className="field-group full-width">
                <label>Assignment Type</label>
                <div className="radio-cards-container">
                  {/* Option 1: Individual */}
                  <div
                    onClick={() => setAssignmentType('Individual Employees')}
                    className={`radio-card-option ${
                      assignmentType === 'Individual Employees' ? 'selected' : ''
                    }`}
                  >
                    <input
                      type="radio"
                      checked={assignmentType === 'Individual Employees'}
                      onChange={() => {}}
                    />
                    <div className="radio-card-meta">
                      <div className="radio-card-title">
                        <Icons.User size={13} className="radio-card-icon" />
                        <span>Individual Employees</span>
                      </div>
                      <span className="radio-card-description">Search and select specific employees</span>
                    </div>
                  </div>

                  {/* Option 2: Team */}
                  <div
                    onClick={() => setAssignmentType('Team')}
                    className={`radio-card-option ${
                      assignmentType === 'Team' ? 'selected' : ''
                    }`}
                  >
                    <input
                      type="radio"
                      checked={assignmentType === 'Team'}
                      onChange={() => {}}
                    />
                    <div className="radio-card-meta">
                      <div className="radio-card-title">
                        <Icons.Users size={13} className="radio-card-icon" />
                        <span>Team</span>
                      </div>
                      <span className="radio-card-description">Assign to all members of a team</span>
                    </div>
                  </div>

                  {/* Option 3: Department */}
                  <div
                    onClick={() => setAssignmentType('Department')}
                    className={`radio-card-option ${
                      assignmentType === 'Department' ? 'selected' : ''
                    }`}
                  >
                    <input
                      type="radio"
                      checked={assignmentType === 'Department'}
                      onChange={() => {}}
                    />
                    <div className="radio-card-meta">
                      <div className="radio-card-title">
                        <Icons.Building2 size={13} className="radio-card-icon" />
                        <span>Department</span>
                      </div>
                      <span className="radio-card-description">Assign to an entire department</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Employee Search box */}
              <div className="field-group full-width">
                <div className="search-input-wrapper">
                  <Icons.Search size={14} className="search-icon" />
                  <input
                    type="text"
                    placeholder="Search employees by name, department, or role..."
                    value={employeeSearch}
                    onChange={(e) => setEmployeeSearch(e.target.value)}
                    className="employee-search-box-form"
                  />
                </div>
                <span className="field-caption text-center" style={{ display: 'block', marginTop: '12px' }}>
                  Start typing to search from your organization's employee directory.
                </span>
              </div>
            </div>
          </div>

          {/* Panel 3: Performance Settings */}
          <div className="form-panel-card">
            <div className="panel-title-row">
              <h4>Performance Settings</h4>
              <span>Configure measurement parameters</span>
            </div>

            <div className="panel-fields-grid">
              <div className="field-group">
                <label className="field-label-required">Target Value</label>
                <input
                  type="text"
                  placeholder="e.g. 90"
                  value={targetValue}
                  onChange={(e) => setTargetValue(e.target.value)}
                  required
                />
              </div>

              <div className="field-group">
                <label>Unit</label>
                <input
                  type="text"
                  placeholder="e.g. % or hours"
                  value={unit}
                  onChange={(e) => setUnit(e.target.value)}
                />
              </div>

              <div className="field-group">
                <label className="field-label-required">Weightage (%)</label>
                <input
                  type="number"
                  placeholder="e.g. 25"
                  value={weightage}
                  onChange={(e) => setWeightage(e.target.value)}
                  required
                />
                <span className="field-caption">Total weightage across all KPIs should sum to 100</span>
              </div>

              <div className="field-group">
                <label>Measurement Frequency</label>
                <select value={frequency} onChange={(e) => setFrequency(e.target.value)}>
                  <option value="Monthly">Monthly</option>
                  <option value="Quarterly">Quarterly</option>
                  <option value="Weekly">Weekly</option>
                </select>
              </div>
            </div>
          </div>

          {/* Panel 4: Timeline */}
          <div className="form-panel-card">
            <div className="panel-title-row">
              <h4>Timeline</h4>
              <span>Set start and end dates for this KPI</span>
            </div>

            <div className="panel-fields-grid">
              <div className="field-group">
                <label>Start Date</label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                />
              </div>

              <div className="field-group">
                <label>End Date</label>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Status and Preview Side Cards */}
        <div className="form-right-col">
          {/* Panel: Status */}
          <div className="form-panel-card">
            <div className="panel-title-row">
              <h4>Status</h4>
            </div>

            <div className="status-vertical-selection">
              {/* Draft Option */}
              <div
                onClick={() => setStatus('Draft')}
                className={`status-radio-box ${status === 'Draft' ? 'selected' : ''}`}
              >
                <div className="radio-circle">
                  {status === 'Draft' && <div className="radio-circle-checked" />}
                </div>
                <div className="status-radio-meta">
                  <div className="status-title-text">Draft</div>
                  <span className="status-desc-text">Not yet visible to employees</span>
                </div>
              </div>

              {/* Active Option */}
              <div
                onClick={() => setStatus('Active')}
                className={`status-radio-box ${status === 'Active' ? 'selected' : ''}`}
              >
                <div className="radio-circle">
                  {status === 'Active' && <div className="radio-circle-checked" />}
                </div>
                <div className="status-radio-meta">
                  <div className="status-title-text">Active</div>
                  <span className="status-desc-text">Live — employees can track progress</span>
                </div>
              </div>
            </div>
          </div>

          {/* Panel: Real-time Preview */}
          <div className="form-panel-card kpi-preview-card">
            <div className="panel-title-row">
              <h4>Preview</h4>
            </div>

            <div className="preview-content-list">
              <div className="preview-row">
                <span className="preview-label">Name</span>
                <span className="preview-value text-bold">{name || '—'}</span>
              </div>
              <div className="preview-row">
                <span className="preview-label">Department</span>
                <span className="preview-value">{department}</span>
              </div>
              <div className="preview-row">
                <span className="preview-label">Target</span>
                <span className="preview-value">
                  {targetValue ? `${targetValue}${unit}` : '—'}
                </span>
              </div>
              <div className="preview-row">
                <span className="preview-label">Weightage</span>
                <span className="preview-value">{weightage ? `${weightage}%` : '—'}</span>
              </div>
              <div className="preview-row">
                <span className="preview-label">Frequency</span>
                <span className="preview-value">{frequency}</span>
              </div>
              <div className="preview-row">
                <span className="preview-label">Assigned</span>
                <span className="preview-value">None</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions Row (Spans full width) */}
        <div className="form-footer-actions-row">
          <button type="button" onClick={onCancel} className="modal-cancel-btn">
            Cancel
          </button>
          
          <div className="form-footer-right-buttons">
            <button
              type="button"
              onClick={() => {
                setStatus('Draft');
                const updatedKpi = {
                  id: initialData ? initialData.id : `kpi-created-${Date.now()}`,
                  name: name || 'Untitled KPI',
                  description: description || 'No description.',
                  category: category || 'Draft',
                  department: department,
                  assignedTo: initialData ? initialData.assignedTo : ['A'],
                  target: targetValue ? `${targetValue}${unit}` : '85%',
                  achievement: initialData ? initialData.achievement : 0,
                  weightage: Number(weightage) || 10,
                  dueDate: endDate ? formatDate(endDate) : '30 Sep 2024',
                  status: 'Draft',
                };
                onCreate(updatedKpi);
              }}
              className="save-draft-btn"
            >
              Save Draft
            </button>
            <button type="submit" className="create-kpi-submit-btn">
              {initialData ? 'Update KPI' : 'Create KPI'}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};
