import { StorageService } from './storage';

export const NotificationService = {
  requestPermission: async () => {
    if (!('Notification' in window)) {
      console.log('Browser does not support notifications');
      return false;
    }

    if (Notification.permission === 'granted') {
      return true;
    }

    if (Notification.permission !== 'denied') {
      const permission = await Notification.requestPermission();
      return permission === 'granted';
    }

    return false;
  },

  sendPushNotification: (title, options = {}) => {
    if (Notification.permission === 'granted') {
      new Notification(title, {
        icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y="75" font-size="75">📋</text></svg>',
        ...options,
      });
    }
  },

  addInAppNotification: (notification) => {
    const notifications = StorageService.getNotifications();
    const newNotification = {
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      read: false,
      ...notification,
    };
    notifications.push(newNotification);
    StorageService.saveNotifications(notifications);
    return newNotification;
  },

  getUnreadNotifications: () => {
    const notifications = StorageService.getNotifications();
    return notifications.filter(n => !n.read);
  },

  markAsRead: (notificationId) => {
    const notifications = StorageService.getNotifications();
    const notification = notifications.find(n => n.id === notificationId);
    if (notification) {
      notification.read = true;
      StorageService.saveNotifications(notifications);
    }
  },

  deleteNotification: (notificationId) => {
    const notifications = StorageService.getNotifications();
    const filtered = notifications.filter(n => n.id !== notificationId);
    StorageService.saveNotifications(filtered);
  },

  snoozeNotification: (notificationId, minutes = 30) => {
    const notifications = StorageService.getNotifications();
    const notification = notifications.find(n => n.id === notificationId);
    if (notification) {
      notification.snoozedUntil = new Date(Date.now() + minutes * 60000).toISOString();
      StorageService.saveNotifications(notifications);
    }
  },
};

// Check for upcoming deadlines and send notifications
export const checkDeadlines = (applications, settings) => {
  const now = new Date();
  const threeDaysFromNow = new Date(now.getTime() + 3 * 24 * 60 * 60 * 1000);
  const oneDayFromNow = new Date(now.getTime() + 24 * 60 * 60 * 1000);
  const today = new Date(now.toDateString());

  applications.forEach(app => {
    if (!app.deadline) return;

    const deadline = new Date(app.deadline);
    const deadlineDate = new Date(deadline.toDateString());

    // Check 3 days before
    if (deadlineDate.getTime() === threeDaysFromNow.getTime()) {
      if (settings.pushNotificationsEnabled) {
        NotificationService.sendPushNotification(
          `Deadline in 3 days: ${app.company}`,
          { body: `Application deadline: ${app.deadline}` }
        );
      }
      NotificationService.addInAppNotification({
        type: 'deadline',
        title: `Deadline in 3 days: ${app.company}`,
        message: `${app.company} - ${app.role}`,
        applicationId: app.id,
      });
    }

    // Check 1 day before
    if (deadlineDate.getTime() === oneDayFromNow.getTime()) {
      if (settings.pushNotificationsEnabled) {
        NotificationService.sendPushNotification(
          `Deadline tomorrow: ${app.company}`,
          { body: `Application deadline: ${app.deadline}` }
        );
      }
      NotificationService.addInAppNotification({
        type: 'deadline',
        title: `Deadline tomorrow: ${app.company}`,
        message: `${app.company} - ${app.role}`,
        applicationId: app.id,
      });
    }

    // Check today
    if (deadlineDate.getTime() === today.getTime()) {
      if (settings.pushNotificationsEnabled) {
        NotificationService.sendPushNotification(
          `Deadline today: ${app.company}`,
          { body: `Application deadline is today!` }
        );
      }
      NotificationService.addInAppNotification({
        type: 'deadline',
        title: `Deadline today: ${app.company}`,
        message: `${app.company} - ${app.role}`,
        applicationId: app.id,
      });
    }
  });
};
