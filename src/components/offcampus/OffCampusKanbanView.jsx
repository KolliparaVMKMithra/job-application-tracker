import React from 'react';
import { Edit2, Trash2 } from 'lucide-react';

export default function OffCampusKanbanView({ applications, statuses, onEdit, onDelete, onStatusChange }) {
  const groupedByStatus = statuses.reduce((acc, status) => {
    acc[status] = applications.filter(a => (a.status || 'Applied') === status);
    return acc;
  }, {});

  const getStatusColor = (status) => {
    switch (status) {
      case 'Applied':
        return 'bg-gray-100 dark:bg-gray-700 border-gray-300 dark:border-gray-600';
      case 'Shortlisted':
      case 'OA':
      case 'Interview':
        return 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-300 dark:border-yellow-700';
      case 'Offer':
        return 'bg-green-50 dark:bg-green-900/20 border-green-300 dark:border-green-700';
      case 'Rejected':
        return 'bg-red-50 dark:bg-red-900/20 border-red-300 dark:border-red-700';
      default:
        return 'bg-gray-100 dark:bg-gray-700 border-gray-300 dark:border-gray-600';
    }
  };

  const getCardColor = (status) => {
    switch (status) {
      case 'Applied':
        return 'bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700';
      case 'Shortlisted':
      case 'OA':
      case 'Interview':
        return 'bg-yellow-50 dark:bg-yellow-900/30 border-yellow-200 dark:border-yellow-800';
      case 'Offer':
        return 'bg-green-50 dark:bg-green-900/30 border-green-200 dark:border-green-800';
      case 'Rejected':
        return 'bg-red-50 dark:bg-red-900/30 border-red-200 dark:border-red-800';
      default:
        return 'bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700';
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {statuses.map(status => (
        <div key={status} className="flex flex-col">
          <div className={`p-3 rounded-t-lg border-b-2 ${getStatusColor(status)}`}>
            <h3 className="font-semibold text-gray-900 dark:text-white">
              {status}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              {groupedByStatus[status].length} application{groupedByStatus[status].length !== 1 ? 's' : ''}
            </p>
          </div>

          <div className="flex-1 space-y-3 p-3 bg-gray-50/50 dark:bg-gray-900/50 rounded-b-lg min-h-96 overflow-y-auto">
            {groupedByStatus[status].length === 0 ? (
              <div className="flex items-center justify-center h-full">
                <p className="text-gray-400 dark:text-gray-500 text-sm text-center">
                  No applications
                </p>
              </div>
            ) : (
              groupedByStatus[status].map(app => (
                <div
                  key={app.id}
                  className={`p-3 rounded-lg border ${getCardColor(status)} space-y-2 hover:shadow-md transition-shadow`}
                >
                  <h4 className="font-semibold text-gray-900 dark:text-white text-sm line-clamp-2">
                    {app.company}
                  </h4>
                  <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-1">
                    {app.role}
                  </p>

                  {app.referral?.wasRequested && (
                    <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded text-xs">
                      <p className="font-medium text-blue-900 dark:text-blue-300">Referral:</p>
                      <p className="text-blue-800 dark:text-blue-400">{app.referral.personName}</p>
                      <p className="text-blue-700 dark:text-blue-400 text-xs">
                        {app.referral.status}
                      </p>
                    </div>
                  )}

                  {app.deadline && (
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      <span className="font-medium">Deadline:</span> {new Date(app.deadline).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}
                    </p>
                  )}

                  {/* Status Dropdown */}
                  <div className="pt-2 border-t border-gray-300 dark:border-gray-600">
                    <select
                      value={status}
                      onChange={(e) => onStatusChange(app.id, e.target.value)}
                      className="input-field text-xs mb-2"
                    >
                      {['Applied', 'Shortlisted', 'OA', 'Interview', 'Offer', 'Rejected'].map(s => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 justify-end">
                    <button
                      onClick={() => onEdit(app)}
                      className="text-blue-500 hover:text-blue-700 dark:hover:text-blue-400 p-1"
                      title="Edit"
                    >
                      <Edit2 size={14} />
                    </button>
                    <button
                      onClick={() => onDelete(app.id)}
                      className="text-red-500 hover:text-red-700 dark:hover:text-red-400 p-1"
                      title="Delete"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
