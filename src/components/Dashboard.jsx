import React from 'react';
import { TrendingUp, Clock, CheckCircle, XCircle, AlertCircle, Activity } from 'lucide-react';
import { AnalyticsService } from '../utils/analytics';
import SummaryCard from './SummaryCard';
import UpcomingDeadlines from './UpcomingDeadlines';
import RecentActivity from './RecentActivity';

export default function Dashboard({ campusApplications, offCampusApplications }) {
  const allApplications = [...campusApplications, ...offCampusApplications];
  const summary = AnalyticsService.getSummary(campusApplications, offCampusApplications);
  const upcomingDeadlines = AnalyticsService.getUpcomingDeadlines(allApplications, 7);
  const overdueDeadlines = AnalyticsService.getOverdueDeadlines(allApplications);
  const recentActivity = AnalyticsService.getRecentActivity(campusApplications, offCampusApplications, 10);

  return (
    <div className="space-y-8">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <SummaryCard
          icon={<Activity className="w-6 h-6" />}
          label="Total Applications"
          value={summary.totalApplications}
          color="bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400"
        />
        <SummaryCard
          icon={<AlertCircle className="w-6 h-6" />}
          label="Awaiting Response"
          value={summary.awaitingResponse}
          color="bg-yellow-100 dark:bg-yellow-900 text-yellow-600 dark:text-yellow-400"
        />
        <SummaryCard
          icon={<Clock className="w-6 h-6" />}
          label="In Progress"
          value={summary.inProgress}
          color="bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-400"
        />
        <SummaryCard
          icon={<CheckCircle className="w-6 h-6" />}
          label="Offers"
          value={summary.offers}
          color="bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-400"
        />
        <SummaryCard
          icon={<XCircle className="w-6 h-6" />}
          label="Rejections"
          value={summary.rejections}
          color="bg-red-100 dark:bg-red-900 text-red-600 dark:text-red-400"
        />
        <SummaryCard
          icon={<TrendingUp className="w-6 h-6" />}
          label="Success Rate"
          value={`${summary.totalApplications > 0 ? Math.round((summary.offers / summary.totalApplications) * 100) : 0}%`}
          color="bg-indigo-100 dark:bg-indigo-900 text-indigo-600 dark:text-indigo-400"
        />
      </div>

      {/* Alerts */}
      {overdueDeadlines.length > 0 && (
        <div className="bg-red-100 dark:bg-red-900 border border-red-300 dark:border-red-700 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 mt-0.5 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-red-800 dark:text-red-200">Overdue Deadlines</h3>
              <p className="text-sm text-red-700 dark:text-red-300 mt-1">
                You have {overdueDeadlines.length} overdue application{overdueDeadlines.length !== 1 ? 's' : ''}. Check the upcoming deadlines section below.
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Upcoming Deadlines */}
        <div className="lg:col-span-2">
          <UpcomingDeadlines deadlines={upcomingDeadlines} overdueCount={overdueDeadlines.length} />
        </div>

        {/* Recent Activity */}
        <div>
          <RecentActivity activities={recentActivity} />
        </div>
      </div>
    </div>
  );
}
