import React from 'react';
import { Edit2, Trash2, ExternalLink } from 'lucide-react';
import { AnalyticsService } from '../../utils/analytics';

export default function OffCampusTableView({ applications, onEdit, onDelete }) {
  const getStatusColor = (status) => {
    switch (status) {
      case 'Applied':
        return 'status-applied';
      case 'Shortlisted':
      case 'OA':
      case 'Interview':
        return 'status-in-progress';
      case 'Offer':
        return 'status-offer';
      case 'Rejected':
        return 'status-rejected';
      default:
        return 'status-applied';
    }
  };

  const getReferralStatusColor = (status) => {
    switch (status) {
      case 'Confirmed':
        return 'text-green-600 dark:text-green-400';
      case 'Requested':
        return 'text-yellow-600 dark:text-yellow-400';
      case 'No Response':
        return 'text-red-600 dark:text-red-400';
      default:
        return 'text-gray-600 dark:text-gray-400';
    }
  };

  return (
    <div className="card overflow-x-auto">
      {applications.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 dark:text-gray-400">No off-campus applications yet. Add one to get started!</p>
        </div>
      ) : (
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-200 dark:border-gray-700">
              <th className="text-left p-3 font-semibold text-gray-900 dark:text-white">Company</th>
              <th className="text-left p-3 font-semibold text-gray-900 dark:text-white">Role</th>
              <th className="text-left p-3 font-semibold text-gray-900 dark:text-white">Status</th>
              <th className="text-left p-3 font-semibold text-gray-900 dark:text-white">Referral</th>
              <th className="text-left p-3 font-semibold text-gray-900 dark:text-white">Applied</th>
              <th className="text-left p-3 font-semibold text-gray-900 dark:text-white">Deadline</th>
              <th className="text-center p-3 font-semibold text-gray-900 dark:text-white">Actions</th>
            </tr>
          </thead>
          <tbody>
            {applications.map(app => (
              <tr key={app.id} className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50">
                <td className="p-3">
                  <span className="font-medium text-gray-900 dark:text-white">{app.company}</span>
                </td>
                <td className="p-3 text-gray-600 dark:text-gray-400">{app.role}</td>
                <td className="p-3">
                  <span className={`status-badge ${getStatusColor(app.status)}`}>
                    {app.status || 'Applied'}
                  </span>
                </td>
                <td className="p-3">
                  {app.referral?.wasRequested ? (
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white text-xs">{app.referral.personName}</p>
                      <p className={`text-xs font-semibold ${getReferralStatusColor(app.referral.status)}`}>
                        {app.referral.status || 'Requested'}
                      </p>
                    </div>
                  ) : (
                    <span className="text-gray-500 dark:text-gray-400 text-xs">-</span>
                  )}
                </td>
                <td className="p-3 text-gray-600 dark:text-gray-400">
                  {app.applicationDate
                    ? new Date(app.applicationDate).toLocaleDateString('en-IN', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })
                    : '-'}
                </td>
                <td className="p-3">
                  {app.deadline ? (
                    <div>
                      <p className="text-gray-600 dark:text-gray-400">
                        {new Date(app.deadline).toLocaleDateString('en-IN', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                        })}
                      </p>
                    </div>
                  ) : (
                    <span className="text-gray-500 dark:text-gray-400">-</span>
                  )}
                </td>
                <td className="p-3">
                  <div className="flex gap-2 justify-center">
                    <button
                      onClick={() => onEdit(app)}
                      className="text-blue-500 hover:text-blue-700 dark:hover:text-blue-400 p-1"
                      title="Edit"
                    >
                      <Edit2 size={16} />
                    </button>
                    <button
                      onClick={() => onDelete(app.id)}
                      className="text-red-500 hover:text-red-700 dark:hover:text-red-400 p-1"
                      title="Delete"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
