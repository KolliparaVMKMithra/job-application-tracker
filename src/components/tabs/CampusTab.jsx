import React, { useState } from 'react';
import { Plus, Search, Layout, LayoutGrid } from 'lucide-react';
import CampusTableView from '../campus/CampusTableView';
import CampusKanbanView from '../campus/CampusKanbanView';
import CampusApplicationModal from '../campus/CampusApplicationModal';
import { StorageService } from '../../utils/firebase';

export default function CampusTab({ applications, setApplications }) {
  const [viewMode, setViewMode] = useState('table');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingApplication, setEditingApplication] = useState(null);

  const filteredApplications = applications.filter(app => {
    const matchesSearch = app.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         app.role.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'All' || app.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const statuses = ['Applied', 'Shortlisted', 'OA', 'Interview', 'Offer', 'Rejected'];

  const handleSaveApplication = async (application) => {
    try {
      if (editingApplication) {
        // Update existing
        const updatedApp = { ...application, id: editingApplication.id };
        await StorageService.saveCampusApplication(updatedApp);
        setApplications(applications.map(a =>
          a.id === updatedApp.id ? updatedApp : a
        ));
      } else {
        // Add new
        const newApp = { ...application, createdAt: new Date().toISOString() };
        const docId = await StorageService.saveCampusApplication(newApp);
        setApplications([...applications, { ...newApp, id: docId }]);
      }
      setShowAddModal(false);
      setEditingApplication(null);
    } catch (error) {
      console.error('Error saving application:', error);
      alert('Error saving application');
    }
  };

  const handleDeleteApplication = async (id) => {
    try {
      await StorageService.deleteCampusApplication(id);
      setApplications(applications.filter(a => a.id !== id));
    } catch (error) {
      console.error('Error deleting application:', error);
      alert('Error deleting application');
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      const updatedApp = applications.find(a => a.id === id);
      if (updatedApp) {
        const updatedData = { ...updatedApp, status };
        await StorageService.saveCampusApplication(updatedData);
        setApplications(applications.map(a =>
          a.id === id ? updatedData : a
        ));
      }
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Search and Filter */}
          <div className="flex-1 flex gap-2">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Search company or role..."
                className="input-field pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <select
              className="input-field"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="All">All Status</option>
              {statuses.map(status => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
          </div>

          {/* View Toggle and Add Button */}
          <div className="flex gap-2">
            <button
              onClick={() => setViewMode('table')}
              className={`btn p-2 ${viewMode === 'table' ? 'btn-primary' : 'btn-secondary'}`}
              title="Table View"
            >
              <Layout size={18} />
            </button>
            <button
              onClick={() => setViewMode('kanban')}
              className={`btn p-2 ${viewMode === 'kanban' ? 'btn-primary' : 'btn-secondary'}`}
              title="Kanban View"
            >
              <LayoutGrid size={18} />
            </button>
            <button
              onClick={() => {
                setEditingApplication(null);
                setShowAddModal(true);
              }}
              className="btn btn-primary flex items-center gap-2"
            >
              <Plus size={18} />
              <span className="hidden sm:inline">Add</span>
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      {viewMode === 'table' ? (
        <CampusTableView
          applications={filteredApplications}
          onEdit={(app) => {
            setEditingApplication(app);
            setShowAddModal(true);
          }}
          onDelete={handleDeleteApplication}
        />
      ) : (
        <CampusKanbanView
          applications={filteredApplications}
          statuses={statuses}
          onEdit={(app) => {
            setEditingApplication(app);
            setShowAddModal(true);
          }}
          onDelete={handleDeleteApplication}
          onStatusChange={handleStatusChange}
        />
      )}

      {/* Add/Edit Modal */}
      {showAddModal && (
        <CampusApplicationModal
          application={editingApplication}
          onClose={() => {
            setShowAddModal(false);
            setEditingApplication(null);
          }}
          onSave={handleSaveApplication}
        />
      )}
    </div>
  );
}
