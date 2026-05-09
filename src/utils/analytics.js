export const AnalyticsService = {
  getSummary: (campusApps, offCampusApps) => {
    const allApps = [...campusApps, ...offCampusApps];
    
    return {
      totalApplications: allApps.length,
      totalApplied: allApps.filter(a => a.status).length,
      offers: allApps.filter(a => a.status === 'Offer').length,
      rejections: allApps.filter(a => a.status === 'Rejected').length,
      inProgress: allApps.filter(a => ['Shortlisted', 'OA', 'Interview'].includes(a.status)).length,
      awaitingResponse: allApps.filter(a => a.status === 'Applied').length,
    };
  },

  getUpcomingDeadlines: (applications, days = 7) => {
    const now = new Date();
    const futureDate = new Date(now.getTime() + days * 24 * 60 * 60 * 1000);

    return applications
      .filter(app => app.deadline)
      .filter(app => {
        const deadline = new Date(app.deadline);
        return deadline >= now && deadline <= futureDate;
      })
      .sort((a, b) => new Date(a.deadline) - new Date(b.deadline));
  },

  getOverdueDeadlines: (applications) => {
    const now = new Date();
    return applications
      .filter(app => app.deadline)
      .filter(app => new Date(app.deadline) < now)
      .sort((a, b) => new Date(a.deadline) - new Date(b.deadline));
  },

  getRecentActivity: (campusApps, offCampusApps, limit = 10) => {
    const allApps = [
      ...campusApps.map(app => ({ ...app, type: 'campus' })),
      ...offCampusApps.map(app => ({ ...app, type: 'offCampus' })),
    ];

    // Sort by most recent changes (approximated by updatedAt or createdAt)
    const activities = allApps
      .map(app => ({
        id: app.id,
        company: app.company,
        role: app.role,
        status: app.status,
        type: app.type,
        timestamp: app.updatedAt || app.createdAt || new Date().toISOString(),
      }))
      .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
      .slice(0, limit);

    return activities;
  },

  calculateDaysUntilDeadline: (deadline) => {
    const now = new Date();
    const deadlineDate = new Date(deadline);
    const diffTime = deadlineDate - now;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  },

  formatDeadlineStatus: (daysUntil) => {
    if (daysUntil < 0) return { status: 'overdue', text: 'Overdue', color: 'text-red-600' };
    if (daysUntil === 0) return { status: 'today', text: 'Today', color: 'text-red-600' };
    if (daysUntil === 1) return { status: 'tomorrow', text: 'Tomorrow', color: 'text-orange-600' };
    if (daysUntil <= 3) return { status: 'soon', text: `In ${daysUntil} days`, color: 'text-yellow-600' };
    return { status: 'upcoming', text: `In ${daysUntil} days`, color: 'text-gray-600' };
  },
};

export const ExportService = {
  exportToCSV: (applications, filename = 'job_applications.csv') => {
    const headers = [
      'Company',
      'Role',
      'Application Date',
      'Deadline',
      'Status',
      'CTC/Stipend',
      'Notes',
    ];

    const rows = applications.map(app => [
      app.company,
      app.role,
      app.applicationDate || '',
      app.deadline || '',
      app.status || '',
      app.ctc || '',
      app.notes || '',
    ]);

    const csv = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(',')),
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    link.click();
  },

  exportToJSON: (data, filename = 'job_tracker_backup.json') => {
    const json = JSON.stringify(data, null, 2);
    const blob = new Blob([json], { type: 'application/json;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    link.click();
  },

  importFromJSON: (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const data = JSON.parse(e.target.result);
          resolve(data);
        } catch (error) {
          reject(new Error('Invalid JSON file'));
        }
      };
      reader.onerror = () => reject(new Error('File read error'));
      reader.readAsText(file);
    });
  },
};
