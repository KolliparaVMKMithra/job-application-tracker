import React from 'react';
import { Calendar, AlertCircle } from 'lucide-react';
import { AnalyticsService } from '../utils/analytics';

export default function UpcomingDeadlines({ deadlines, overdueCount }) {
  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
          <Calendar size={20} />
          Upcoming Deadlines
        </h2>
        {overdueCount > 0 && (
          <span className="bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300 text-xs font-semibold px-2 py-1 rounded">
            {overdueCount} overdue
          </span>
        )}
      </div>

      {deadlines.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-gray-500 dark:text-gray-400">No upcoming deadlines in the next 7 days</p>
        </div>
      ) : (
        <div className="space-y-3">
          {deadlines.map(app => {
            const daysLeft = AnalyticsService.calculateDaysUntilDeadline(app.deadline);
            const { status, text, color } = AnalyticsService.formatDeadlineStatus(daysLeft);

            return (
              <div
                key={app.id}
                className={`p-3 rounded-lg border-l-4 ${
                  status === 'overdue' || status === 'today'
                    ? 'border-l-red-500 bg-red-50 dark:bg-red-900/20'
                    : status === 'tomorrow'
                    ? 'border-l-orange-500 bg-orange-50 dark:bg-orange-900/20'
                    : status === 'soon'
                    ? 'border-l-yellow-500 bg-yellow-50 dark:bg-yellow-900/20'
                    : 'border-l-gray-500 bg-gray-50 dark:bg-gray-900/20'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">{app.company}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{app.role}</p>
                  </div>
                  <span className={`text-sm font-semibold ${color}`}>
                    {text}
                  </span>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                  {new Date(app.deadline).toLocaleDateString('en-IN', {
                    weekday: 'short',
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                  })}
                </p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
