const STORAGE_KEYS = {
  CAMPUS_APPLICATIONS: 'job_tracker_campus_applications',
  OFF_CAMPUS_APPLICATIONS: 'job_tracker_off_campus_applications',
  RESOURCES: 'job_tracker_resources',
  NOTIFICATIONS: 'job_tracker_notifications',
  SETTINGS: 'job_tracker_settings',
};

export const StorageService = {
  // Campus Applications
  getCampusApplications: () => {
    const data = localStorage.getItem(STORAGE_KEYS.CAMPUS_APPLICATIONS);
    return data ? JSON.parse(data) : [];
  },

  saveCampusApplications: (applications) => {
    localStorage.setItem(STORAGE_KEYS.CAMPUS_APPLICATIONS, JSON.stringify(applications));
  },

  // Off-Campus Applications
  getOffCampusApplications: () => {
    const data = localStorage.getItem(STORAGE_KEYS.OFF_CAMPUS_APPLICATIONS);
    return data ? JSON.parse(data) : [];
  },

  saveOffCampusApplications: (applications) => {
    localStorage.setItem(STORAGE_KEYS.OFF_CAMPUS_APPLICATIONS, JSON.stringify(applications));
  },

  // Resources
  getResources: () => {
    const data = localStorage.getItem(STORAGE_KEYS.RESOURCES);
    return data ? JSON.parse(data) : {
      referralTemplates: [],
      resumeVersions: [],
      coverLetterTemplates: [],
      prepNotes: [],
      stickyNotes: [],
    };
  },

  saveResources: (resources) => {
    localStorage.setItem(STORAGE_KEYS.RESOURCES, JSON.stringify(resources));
  },

  // Notifications
  getNotifications: () => {
    const data = localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS);
    return data ? JSON.parse(data) : [];
  },

  saveNotifications: (notifications) => {
    localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(notifications));
  },

  // Settings
  getSettings: () => {
    const data = localStorage.getItem(STORAGE_KEYS.SETTINGS);
    return data ? JSON.parse(data) : {
      darkMode: false,
      notificationsEnabled: true,
      pushNotificationsEnabled: false,
    };
  },

  saveSettings: (settings) => {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
  },

  // Export all data
  exportAllData: () => {
    return {
      campus: StorageService.getCampusApplications(),
      offCampus: StorageService.getOffCampusApplications(),
      resources: StorageService.getResources(),
      notifications: StorageService.getNotifications(),
      settings: StorageService.getSettings(),
      exportDate: new Date().toISOString(),
    };
  },

  // Import all data
  importAllData: (data) => {
    if (data.campus) StorageService.saveCampusApplications(data.campus);
    if (data.offCampus) StorageService.saveOffCampusApplications(data.offCampus);
    if (data.resources) StorageService.saveResources(data.resources);
    if (data.notifications) StorageService.saveNotifications(data.notifications);
    if (data.settings) StorageService.saveSettings(data.settings);
  },

  // Clear all data
  clearAllData: () => {
    localStorage.clear();
  },
};
