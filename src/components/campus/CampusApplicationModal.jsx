import React, { useState } from 'react';
import { X, Plus, Trash2 } from 'lucide-react';

export default function CampusApplicationModal({ application, onClose, onSave }) {
  const [formData, setFormData] = useState(application || {
    company: '',
    role: '',
    ctc: '',
    driveDate: '',
    status: 'Applied',
    rounds: {
      oa: { completed: false, notes: '' },
      technical: { completed: false, notes: '' },
      hr: { completed: false, notes: '' },
      final: { completed: false, notes: '' },
    },
    resumeVersion: '',
    deadline: '',
    notes: '',
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleRoundChange = (round, field, value) => {
    setFormData(prev => ({
      ...prev,
      rounds: {
        ...prev.rounds,
        [round]: {
          ...prev.rounds[round],
          [field]: value,
        },
      },
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.company || !formData.role) {
      alert('Please fill in company and role');
      return;
    }
    onSave(formData);
  };

  const roundLabels = {
    oa: 'Online Assessment',
    technical: 'Technical Round',
    hr: 'HR Round',
    final: 'Final Round',
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-2xl w-full max-h-screen overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700 sticky top-0 bg-white dark:bg-gray-800">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            {application ? 'Edit Campus Application' : 'Add Campus Application'}
          </h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300">
            <X size={24} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Basic Info */}
          <div className="space-y-4">
            <h3 className="font-semibold text-gray-900 dark:text-white">Basic Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                name="company"
                placeholder="Company Name"
                className="input-field"
                value={formData.company}
                onChange={handleInputChange}
                required
              />
              <input
                type="text"
                name="role"
                placeholder="Role/Position"
                className="input-field"
                value={formData.role}
                onChange={handleInputChange}
                required
              />
              <input
                type="text"
                name="ctc"
                placeholder="CTC/Stipend (e.g., 12 LPA)"
                className="input-field"
                value={formData.ctc}
                onChange={handleInputChange}
              />
              <input
                type="date"
                name="driveDate"
                placeholder="Drive Date"
                className="input-field"
                value={formData.driveDate}
                onChange={handleInputChange}
              />
              <input
                type="date"
                name="deadline"
                placeholder="Application Deadline"
                className="input-field"
                value={formData.deadline}
                onChange={handleInputChange}
              />
              <select
                name="status"
                className="input-field"
                value={formData.status}
                onChange={handleInputChange}
              >
                <option value="Applied">Applied</option>
                <option value="Shortlisted">Shortlisted</option>
                <option value="OA">OA</option>
                <option value="Interview">Interview</option>
                <option value="Offer">Offer</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>
          </div>

          {/* Resume Version */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-900 dark:text-white">
              Resume Version Used
            </label>
            <input
              type="text"
              name="resumeVersion"
              placeholder="e.g., v1, v2 - Core, v3 - New Skills"
              className="input-field"
              value={formData.resumeVersion}
              onChange={handleInputChange}
            />
          </div>

          {/* Rounds */}
          <div className="space-y-4">
            <h3 className="font-semibold text-gray-900 dark:text-white">Round-wise Progress</h3>
            <div className="space-y-3">
              {Object.entries(roundLabels).map(([roundKey, roundLabel]) => (
                <div key={roundKey} className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg space-y-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.rounds[roundKey].completed}
                      onChange={(e) => handleRoundChange(roundKey, 'completed', e.target.checked)}
                      className="w-4 h-4"
                    />
                    <span className="font-medium text-gray-900 dark:text-white">{roundLabel}</span>
                  </label>
                  <textarea
                    placeholder={`Notes for ${roundLabel} (e.g., topics covered, questions asked)`}
                    className="input-field h-20 resize-none"
                    value={formData.rounds[roundKey].notes}
                    onChange={(e) => handleRoundChange(roundKey, 'notes', e.target.value)}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* General Notes */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-900 dark:text-white">
              General Notes
            </label>
            <textarea
              name="notes"
              placeholder="Any additional notes about this application..."
              className="input-field h-24 resize-none"
              value={formData.notes}
              onChange={handleInputChange}
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-3 justify-end pt-4 border-t border-gray-200 dark:border-gray-700">
            <button
              type="button"
              onClick={onClose}
              className="btn btn-secondary"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
            >
              {application ? 'Update' : 'Add'} Application
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
