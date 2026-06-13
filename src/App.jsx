import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { DashboardGrid } from './components/DashboardGrid';
import { KpiManagement } from './components/KpiManagement';
import { CreateKpiForm } from './components/CreateKpiForm';
import { KpiDetail } from './components/KpiDetail';
import { EmployeeKpis } from './components/EmployeeKpis';
import { initialKpis } from './utils/mockData';
import * as Icons from 'lucide-react';
import './App.css';

function App() {
  const [activeRole, setActiveRole] = useState('HR Admin');
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [kpis, setKpis] = useState(initialKpis);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  // CRUD states
  const [editingKpi, setEditingKpi] = useState(null);
  const [deletingKpi, setDeletingKpi] = useState(null);
  const [selectedKpi, setSelectedKpi] = useState(null);
  const [successToast, setSuccessToast] = useState(null); // { type: 'create'|'update'|'delete', name: '' }

  // Adjust active tab automatically when role changes
  useEffect(() => {
    if (activeRole === 'HR Admin') {
      setActiveTab('Dashboard');
    } else if (activeRole === 'Manager') {
      setActiveTab('Team Dashboard');
    } else if (activeRole === 'Employee') {
      setActiveTab('Home');
    }
    setEditingKpi(null);
    setDeletingKpi(null);
    setSelectedKpi(null);
  }, [activeRole]);

  // Handle KPI creation
  const handleCreateKpi = (newKpi) => {
    setKpis((prev) => [...prev, newKpi]);
    setActiveTab('KPI Management');
    setSuccessToast({ type: 'create', name: newKpi.name });
    setEditingKpi(null);
    setSelectedKpi(null);
    
    // Auto dismiss toast after 4s
    setTimeout(() => {
      setSuccessToast(null);
    }, 4000);
  };

  // Handle KPI edit click
  const handleEditKpiClick = (kpi) => {
    setEditingKpi(kpi);
    setActiveTab('Create KPI');
  };

  // Handle KPI update
  const handleUpdateKpi = (updatedKpi) => {
    setKpis((prev) => prev.map((kpi) => (kpi.id === updatedKpi.id ? updatedKpi : kpi)));
    // If we were viewing this details page, update the viewed item details
    if (selectedKpi && selectedKpi.id === updatedKpi.id) {
      setSelectedKpi(updatedKpi);
    }
    setActiveTab('KPI Management');
    setSuccessToast({ type: 'update', name: updatedKpi.name });
    setEditingKpi(null);

    // Auto dismiss toast after 4s
    setTimeout(() => {
      setSuccessToast(null);
    }, 4000);
  };

  // Handle KPI delete click
  const handleDeleteKpiRequest = (kpi) => {
    setDeletingKpi(kpi);
  };

  // Confirm delete KPI
  const handleConfirmDelete = () => {
    if (!deletingKpi) return;
    setKpis((prev) => prev.filter((kpi) => kpi.id !== deletingKpi.id));
    setSuccessToast({ type: 'delete', name: deletingKpi.name });
    
    // If we deleted the currently selected detail view, clear it
    if (selectedKpi && selectedKpi.id === deletingKpi.id) {
      setSelectedKpi(null);
    }
    setDeletingKpi(null);

    // Auto dismiss toast after 4s
    setTimeout(() => {
      setSuccessToast(null);
    }, 4000);
  };

  // Handle KPI view details click
  const handleViewKpi = (kpi) => {
    setSelectedKpi(kpi);
    setActiveTab('KPI Detail');
  };

  // Render view panel based on current tab state
  const renderContent = () => {
    if (activeTab === 'KPI Management') {
      return (
        <KpiManagement
          kpis={kpis}
          onCreateClick={() => {
            setEditingKpi(null);
            setActiveTab('Create KPI');
          }}
          onEditKpi={handleEditKpiClick}
          onDeleteKpiRequest={handleDeleteKpiRequest}
          onViewKpi={handleViewKpi}
        />
      );
    }
    
    if (activeTab === 'Create KPI') {
      return (
        <CreateKpiForm
          onCancel={() => {
            setEditingKpi(null);
            // If editing a selected KPI, return back to the details page
            if (selectedKpi) {
              setActiveTab('KPI Detail');
            } else {
              setActiveTab('KPI Management');
            }
          }}
          onCreate={editingKpi ? handleUpdateKpi : handleCreateKpi}
          initialData={editingKpi}
        />
      );
    }

    if (activeTab === 'KPI Detail') {
      return (
        <KpiDetail
          kpi={selectedKpi}
          onBack={() => {
            setSelectedKpi(null);
            setActiveTab('KPI Management');
          }}
          onEdit={() => handleEditKpiClick(selectedKpi)}
        />
      );
    }

    if (activeTab === 'My KPIs') {
      return <EmployeeKpis />;
    }

    // Default: Show the standard Dashboard Grids (Dashboard, Team Dashboard, Home, etc.)
    return <DashboardGrid activeRole={activeRole} />;
  };

  const getToastIconDetails = () => {
    if (!successToast) return null;
    if (successToast.type === 'delete') {
      return {
        borderColor: '#fca5a5',
        title: 'KPI Deleted',
        subtitle: `"${successToast.name}" has been permanently deleted.`,
        colorClass: 'toast-border-red',
        icon: <Icons.XCircle size={16} color="#ef4444" />,
      };
    }
    if (successToast.type === 'update') {
      return {
        borderColor: '#10b981',
        title: 'KPI Updated',
        subtitle: `"${successToast.name}" has been updated successfully.`,
        colorClass: 'toast-border-green',
        icon: <Icons.CheckCircle2 size={16} color="#10b981" />,
      };
    }
    return {
      borderColor: '#10b981',
      title: 'KPI Created',
      subtitle: `"${successToast.name}" has been created successfully.`,
      colorClass: 'toast-border-green',
      icon: <Icons.CheckCircle2 size={16} color="#10b981" />,
    };
  };

  const toastDetails = getToastIconDetails();

  return (
    <>
      {/* Sidebar navigation */}
      <Sidebar
        activeRole={activeRole}
        onRoleChange={setActiveRole}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      {/* Sidebar backdrop overlay for mobile */}
      {isSidebarOpen && (
        <div className="sidebar-backdrop" onClick={() => setIsSidebarOpen(false)} />
      )}

      {/* Main viewport */}
      <main className="main-viewport">
        {/* Header toolbar */}
        <Header
          activeRole={activeRole}
          onTabChange={setActiveTab}
          onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
        />

        {/* Dynamic scrollable dashboard contents */}
        <div className="dashboard-scroll-container">
          {renderContent()}
        </div>
      </main>

      {/* Global Success/Delete Toast Notification */}
      {successToast && toastDetails && (
        <div className={`global-success-toast ${toastDetails.colorClass} animate-fade-in`}>
          <div className="toast-content-wrapper">
            <div className="toast-success-icon-badge">
              {toastDetails.icon}
            </div>
            <div className="toast-text-group">
              <span className="toast-title">{toastDetails.title}</span>
              <span className="toast-subtitle">{toastDetails.subtitle}</span>
            </div>
          </div>
          <button onClick={() => setSuccessToast(null)} className="toast-dismiss-btn">
            <Icons.X size={14} />
          </button>
        </div>
      )}

      {/* Delete Confirmation Modal Overlay (Matched exactly to screen 1) */}
      {deletingKpi && (
        <div className="modal-backdrop">
          <div className="modal-content delete-modal-content animate-fade-in">
            <div className="delete-modal-icon-container">
              <Icons.Trash2 size={18} color="#ef4444" />
            </div>
            
            <h3 className="delete-modal-title">Delete KPI</h3>
            
            <p className="delete-modal-subtitle">
              Are you sure you want to permanently delete <br />
              <strong>"{deletingKpi.name}"</strong>?
            </p>
            
            <div className="delete-modal-alert-box">
              This action cannot be undone. All associated data will be permanently removed.
            </div>
            
            <div className="delete-modal-actions-group">
              <button
                onClick={() => setDeletingKpi(null)}
                className="delete-modal-cancel-btn"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmDelete}
                className="delete-modal-confirm-btn"
              >
                Delete KPI
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
