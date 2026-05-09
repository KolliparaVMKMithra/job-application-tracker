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
import { StorageService, AuthUtils } from './utils/firebase';
import { NotificationService, checkDeadlines } from './utils/notifications';
import { ExportService } from './utils/analytics';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [showLoginPage, setShowLoginPage] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [darkMode, setDarkMode] = useState(false);
  const [showNotificationCenter, setShowNotificationCenter] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const [campusApplications, setCampusApplications] = useState([]);
  const [offCampusApplications, setOffCampusApplications] = useState([]);
  const [resources, setResources] = useState(null);
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);

  // Handle auth state changes
  useEffect(() => {
    let isMounted = true;
    let timeoutId;

    const loadUserData = async (firebaseUser) => {
      try {
        // Set a timeout to prevent hanging
        timeoutId = setTimeout(() => {
          if (isMounted) {
            setLoading(false);
            setIsAuthenticated(false);
          }
        }, 10000); // 10 second timeout

        const user = await AuthUtils.getCurrentUser();
        if (!isMounted) return;
        
        if (user) {
          setCurrentUser(user);
          setIsAuthenticated(true);
          
          // Load user data from Firestore with fallbacks
          try {
            const userSettings = await StorageService.getSettings();
            if (isMounted) setSettings(userSettings || { darkMode: false, notificationsEnabled: true, pushNotificationsEnabled: false });
          } catch (e) {
            console.warn('Settings load failed:', e);
            if (isMounted) setSettings({ darkMode: false, notificationsEnabled: true, pushNotificationsEnabled: false });
          }

          try {
            const userResources = await StorageService.getResources();
            if (isMounted) setResources(userResources || {});
          } catch (e) {
            console.warn('Resources load failed:', e);
            if (isMounted) setResources({});
          }

          try {
            const userCampusApps = await StorageService.getCampusApplications();
            if (isMounted) setCampusApplications(userCampusApps || []);
          } catch (e) {
            console.warn('Campus apps load failed:', e);
            if (isMounted) setCampusApplications([]);
          }

          try {
            const userOffCampusApps = await StorageService.getOffCampusApplications();
            if (isMounted) setOffCampusApplications(userOffCampusApps || []);
          } catch (e) {
            console.warn('Off-campus apps load failed:', e);
            if (isMounted) setOffCampusApplications([]);
          }
        }
      } catch (error) {
        console.error('Auth error:', error);
      } finally {
        if (timeoutId) clearTimeout(timeoutId);
        if (isMounted) setLoading(false);
      }
    };

    const unsubscribe = AuthUtils.onAuthStateChange((firebaseUser) => {
      if (firebaseUser) {
        loadUserData(firebaseUser);
      } else {
        if (isMounted) {
          setCurrentUser(null);
          setIsAuthenticated(false);
          setCampusApplications([]);
          setOffCampusApplications([]);
          setResources(null);
          setSettings(null);
          setLoading(false);
        }
      }
    });

    return () => {
      isMounted = false;
      if (timeoutId) clearTimeout(timeoutId);
      unsubscribe();
    };
  }, []);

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
  const handleLogout = async () => {
    if (window.confirm('Are you sure you want to logout?')) {
      await AuthUtils.logout();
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
    if (darkMode && settings) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    if (settings) {
      const updatedSettings = { ...settings, darkMode };
      setSettings(updatedSettings);
      StorageService.saveSettings(updatedSettings);
    }
  }, [darkMode]);

  // Save applications to storage
  useEffect(() => {
    if (isAuthenticated && campusApplications.length > 0) {
      campusApplications.forEach(app => {
        StorageService.saveCampusApplication(app);
      });
    }
  }, [campusApplications, isAuthenticated]);

  useEffect(() => {
    if (isAuthenticated && offCampusApplications.length > 0) {
      offCampusApplications.forEach(app => {
        StorageService.saveOffCampusApplication(app);
      });
    }
  }, [offCampusApplications, isAuthenticated]);

  useEffect(() => {
    if (isAuthenticated && resources) {
      StorageService.saveResources(resources);
    }
  }, [resources, isAuthenticated]);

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
    const data = {
      campus: campusApplications,
      offCampus: offCampusApplications,
      resources: resources,
      settings: settings,
      exportDate: new Date().toISOString(),
    };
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
        
        // Import to Firebase
        if (data.campus && data.campus.length > 0) {
          for (const app of data.campus) {
            await StorageService.saveCampusApplication(app);
          }
        }
        if (data.offCampus && data.offCampus.length > 0) {
          for (const app of data.offCampus) {
            await StorageService.saveOffCampusApplication(app);
          }
        }
        if (data.resources) {
          await StorageService.saveResources(data.resources);
        }
        if (data.settings) {
          await StorageService.saveSettings(data.settings);
        }
        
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
      {loading ? (
        // Loading screen
        <div className="min-h-screen bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center">
          <div className="text-center">
            <div className="text-6xl mb-4">📋</div>
            <h1 className="text-3xl font-bold text-white mb-4">Job Tracker</h1>
            <p className="text-xl text-blue-100">Loading your data...</p>
            <div className="mt-8 flex justify-center gap-1">
              <div className="w-3 h-3 bg-white rounded-full animate-bounce"></div>
              <div className="w-3 h-3 bg-white rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
              <div className="w-3 h-3 bg-white rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
            </div>
          </div>
        </div>
      ) : (
        <>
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
        </>
      )}
    </div>
  );
}
