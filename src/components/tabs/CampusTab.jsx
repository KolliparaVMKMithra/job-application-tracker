import React, { useState } from 'react';
import { Plus, Search, Layout, LayoutGrid } from 'lucide-react';
import CampusTableView from '../campus/CampusTableView';
import CampusKanbanView from '../campus/CampusKanbanView';
import CampusApplicationModal from '../campus/CampusApplicationModal';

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
          onDelete={(id) => {
            setApplications(applications.filter(a => a.id !== id));
          }}
        />
      ) : (
        <CampusKanbanView
          applications={filteredApplications}
          statuses={statuses}
          onEdit={(app) => {
            setEditingApplication(app);
            setShowAddModal(true);
          }}
          onDelete={(id) => {
            setApplications(applications.filter(a => a.id !== id));
          }}
          onStatusChange={(id, status) => {
            setApplications(applications.map(a =>
              a.id === id ? { ...a, status } : a
            ));
          }}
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
          onSave={(application) => {
            if (editingApplication) {
              setApplications(applications.map(a =>
                a.id === application.id ? application : a
              ));
            } else {
              setApplications([...applications, { ...application, id: Date.now().toString() }]);
            }
            setShowAddModal(false);
            setEditingApplication(null);
          }}
        />
      )}
    </div>
  );
}
