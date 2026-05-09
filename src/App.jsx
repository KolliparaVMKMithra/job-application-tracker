import React, { useState, useEffect } from 'react';
import {
  Bell,
  Plus,
  Settings,
  Moon,
  Sun,
  Download,
  Upload,
  LogOut,
} from 'lucide-react';
import Dashboard from './components/Dashboard';
import CampusTab from './components/tabs/CampusTab';
import OffCampusTab from './components/tabs/OffCampusTab';
import ResourcesTab from './components/tabs/ResourcesTab';
import NotificationCenter from './components/NotificationCenter';
import SignupPage from './components/SignupPage';
import LoginPage from './components/LoginPage';
import { StorageService } from './utils/storage';
import { NotificationService, checkDeadlines } from './utils/notifications';
import { ExportService } from './utils/analytics';
import { AuthUtils } from './utils/auth';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(() => AuthUtils.isLoggedIn());
  const [currentUser, setCurrentUser] = useState(() => AuthUtils.getCurrentUser());
  const [showLoginPage, setShowLoginPage] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [darkMode, setDarkMode] = useState(() => StorageService.getSettings().darkMode);
  const [showNotificationCenter, setShowNotificationCenter] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const [campusApplications, setCampusApplications] = useState(() =>
    StorageService.getCampusApplications()
  );
  const [offCampusApplications, setOffCampusApplications] = useState(() =>
    StorageService.getOffCampusApplications()
  );
  const [resources, setResources] = useState(() => StorageService.getResources());
  const [settings, setSettings] = useState(() => StorageService.getSettings());

  // Handle signup success
  const handleSignupSuccess = (user) => {
    setCurrentUser(user);
    setIsAuthenticated(true);
  };

  // Handle login success
  const handleLoginSuccess = (user) => {
    setCurrentUser(user);
    setIsAuthenticated(true);
    setShowLoginPage(false);
  };

  // Handle logout
  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      AuthUtils.logout();
      setIsAuthenticated(false);
      setCurrentUser(null);
      setShowLoginPage(false);
    }
  };

  // Update unread count
  useEffect(() => {
    const unread = NotificationService.getUnreadNotifications().length;
    setUnreadCount(unread);
  }, []);

  // Apply dark mode
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    const updatedSettings = { ...settings, darkMode };
    setSettings(updatedSettings);
    StorageService.saveSettings(updatedSettings);
  }, [darkMode]);

  // Save applications to storage
  useEffect(() => {
    StorageService.saveCampusApplications(campusApplications);
  }, [campusApplications]);

  useEffect(() => {
    StorageService.saveOffCampusApplications(offCampusApplications);
  }, [offCampusApplications]);

  useEffect(() => {
    StorageService.saveResources(resources);
  }, [resources]);

  // Check deadlines periodically
  useEffect(() => {
    const allApps = [...campusApplications, ...offCampusApplications];
    checkDeadlines(allApps, settings);
    const interval = setInterval(() => {
      checkDeadlines(allApps, settings);
    }, 60 * 60 * 1000); // Check every hour

    return () => clearInterval(interval);
  }, [campusApplications, offCampusApplications, settings]);

  const handleExportJSON = () => {
    const data = StorageService.exportAllData();
    ExportService.exportToJSON(data);
  };

  const handleExportCSV = () => {
    const allApps = [...campusApplications, ...offCampusApplications];
    ExportService.exportToCSV(allApps);
  };

  const handleImportJSON = async () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = async (e) => {
      try {
        const data = await ExportService.importFromJSON(e.target.files[0]);
        StorageService.importAllData(data);
        setCampusApplications(StorageService.getCampusApplications());
        setOffCampusApplications(StorageService.getOffCampusApplications());
        setResources(StorageService.getResources());
        alert('Data imported successfully!');
        window.location.reload();
      } catch (error) {
        alert('Error importing file: ' + error.message);
      }
    };
    input.click();
  };

  return (
    <div className={darkMode ? 'dark' : ''}>
      {/* Show Auth Pages */}
      {!isAuthenticated ? (
        <>
          {showLoginPage ? (
            <LoginPage
              onLoginSuccess={handleLoginSuccess}
              onSignupClick={() => setShowLoginPage(false)}
            />
          ) : (
            <SignupPage 
              onSignupSuccess={handleSignupSuccess}
              onShowLogin={() => setShowLoginPage(true)}
            />
          )}
        </>
      ) : (
        /* Main App */
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
          {/* Header */}
          <header className="sticky top-0 z-40 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="text-3xl">📋</div>
                  <div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                      Job Tracker
                    </h1>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      Welcome, {currentUser?.name}!
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 sm:gap-4">
                  <button
                    onClick={handleExportJSON}
                    className="btn btn-secondary p-2 sm:px-3"
                    title="Export to JSON"
                  >
                    <Download size={18} />
                  </button>
                  <button
                    onClick={handleImportJSON}
                    className="btn btn-secondary p-2 sm:px-3"
                    title="Import from JSON"
                  >
                    <Upload size={18} />
                  </button>
                  <button
                    onClick={() => setShowNotificationCenter(!showNotificationCenter)}
                    className="relative btn btn-secondary p-2 sm:px-3"
                    title="Notifications"
                  >
                    <Bell size={18} />
                    {unreadCount > 0 && (
                      <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                        {unreadCount}
                      </span>
                    )}
                  </button>
                  <button
                    onClick={() => setDarkMode(!darkMode)}
                    className="btn btn-secondary p-2 sm:px-3"
                  >
                    {darkMode ? <Sun size={18} /> : <Moon size={18} />}
                  </button>
                  <button
                    onClick={handleLogout}
                    className="btn btn-danger p-2 sm:px-3"
                    title="Logout"
                  >
                    <LogOut size={18} />
                  </button>
                </div>
              </div>
            </div>
          </header>

          {/* Notification Center */}
          {showNotificationCenter && (
            <NotificationCenter
              onClose={() => {
                setShowNotificationCenter(false);
                setUnreadCount(NotificationService.getUnreadNotifications().length);
              }}
            />
          )}

          {/* Main Content */}
          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Tabs Navigation */}
            <div className="flex flex-wrap gap-2 mb-8 border-b border-gray-200 dark:border-gray-700">
              {[
                { id: 'dashboard', label: '📊 Dashboard' },
                { id: 'campus', label: '🏢 Campus Placements' },
                { id: 'offcampus', label: '🌐 Off-Campus' },
                { id: 'resources', label: '📚 Resources' },
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-3 font-medium border-b-2 transition-all ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                      : 'border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-300'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            {activeTab === 'dashboard' && (
              <Dashboard
                campusApplications={campusApplications}
                offCampusApplications={offCampusApplications}
              />
            )}

            {activeTab === 'campus' && (
              <CampusTab
                applications={campusApplications}
                setApplications={setCampusApplications}
              />
            )}

            {activeTab === 'offcampus' && (
              <OffCampusTab
                applications={offCampusApplications}
                setApplications={setOffCampusApplications}
              />
            )}

            {activeTab === 'resources' && (
              <ResourcesTab resources={resources} setResources={setResources} />
            )}
          </main>

          {/* Quick Add Button (Floating) */}
          <button
            onClick={() => setShowAddModal(true)}
            className="fixed bottom-8 right-8 w-16 h-16 bg-blue-500 hover:bg-blue-600 text-white rounded-full shadow-lg flex items-center justify-center text-2xl transition-all hover:scale-110"
            title="Quick Add Application"
          >
            <Plus size={28} />
          </button>
        </div>
      )}
    </div>
  );
}
