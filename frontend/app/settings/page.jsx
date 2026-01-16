"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../context/AuthContext';
import Sidebar from '../../components/dashboard/Sidebar/Sidebar';
import Header from '../../components/dashboard/Header/Header';
import AdminSettings from '../../components/portal/AdminSettings/AdminSettings';

export default function SettingsPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [activeSection, setActiveSection] = useState('settings');
  const [settings, setSettings] = useState({
    username: 'Admin User',
    email: 'admin@roadmanagement.com',
    theme: 'dark',
    notifications: true,
    emailAlerts: true,
    smsAlerts: false,
    language: 'en',
    timezone: 'UTC',
  });

  const handleLogout = () => {
    router.push('/login');
  };

  const handleNavigation = (section) => {
    setActiveSection(section);
    if (section === 'overview') {
      router.push('/dashboard');
    } else {
      router.push(`/${section}`);
    }
  };

  // Load settings from localStorage on mount
  useEffect(() => {
    const savedSettings = localStorage.getItem('dashboardSettings');
    if (savedSettings) {
      setSettings(JSON.parse(savedSettings));
    }
  }, []);

  // Save settings to localStorage
  const saveSettings = () => {
    localStorage.setItem('dashboardSettings', JSON.stringify(settings));
    alert('Settings saved successfully!');
  };

  const handleInputChange = (field, value) => {
    setSettings(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-bg-dark flex">
      {/* Sidebar */}
      <Sidebar 
        activeSection={activeSection} 
        setActiveSection={handleNavigation}
        onLogout={handleLogout}
      />

      {/* Main Content Area */}
      <div className="flex-1 ml-[60px] md:ml-[260px] transition-all duration-300 overflow-x-hidden">
        {/* Animated Background */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] animate-pulse"></div>
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[100px] animate-pulse delay-1000"></div>
        </div>

        {/* Header */}
        <Header 
          title="Settings"
          subtitle="Configure your account preferences and system settings."
          showNewReport={false}
          user={user}
        />

        {/* Page Content */}
        <div className="relative z-10 w-full max-w-full overflow-x-hidden p-4 md:p-6">
          
          {/* Account Settings */}
          <div className="mb-8">
            <h3 className="text-xl font-semibold text-text-main mb-4">Account Settings</h3>
            <div className="bg-bg-card border border-glass-border rounded-2xl p-6 backdrop-blur-md space-y-4">
              <div>
                <label className="block text-text-muted text-sm mb-2">Username</label>
                <input
                  type="text"
                  value={settings.username}
                  onChange={(e) => handleInputChange('username', e.target.value)}
                  className="w-full bg-bg-dark border border-glass-border rounded-lg px-4 py-3 text-text-main focus:outline-none focus:border-primary/50"
                />
              </div>
              <div>
                <label className="block text-text-muted text-sm mb-2">Email</label>
                <input
                  type="email"
                  value={settings.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className="w-full bg-bg-dark border border-glass-border rounded-lg px-4 py-3 text-text-main focus:outline-none focus:border-primary/50"
                />
              </div>
            </div>
          </div>

          {/* Appearance Settings */}
          <div className="mb-8">
            <h3 className="text-xl font-semibold text-text-main mb-4">Appearance</h3>
            <div className="bg-bg-card border border-glass-border rounded-2xl p-6 backdrop-blur-md space-y-4">
              <div>
                <label className="block text-text-muted text-sm mb-2">Theme</label>
                <select
                  value={settings.theme}
                  onChange={(e) => handleInputChange('theme', e.target.value)}
                  className="w-full bg-bg-dark border border-glass-border rounded-lg px-4 py-3 text-text-main focus:outline-none focus:border-primary/50"
                >
                  <option value="dark">Dark</option>
                  <option value="light">Light</option>
                  <option value="auto">Auto</option>
                </select>
              </div>
              <div>
                <label className="block text-text-muted text-sm mb-2">Language</label>
                <select
                  value={settings.language}
                  onChange={(e) => handleInputChange('language', e.target.value)}
                  className="w-full bg-bg-dark border border-glass-border rounded-lg px-4 py-3 text-text-main focus:outline-none focus:border-primary/50"
                >
                  <option value="en">English</option>
                  <option value="es">Spanish</option>
                  <option value="fr">French</option>
                  <option value="de">German</option>
                </select>
              </div>
              <div>
                <label className="block text-text-muted text-sm mb-2">Timezone</label>
                <select
                  value={settings.timezone}
                  onChange={(e) => handleInputChange('timezone', e.target.value)}
                  className="w-full bg-bg-dark border border-glass-border rounded-lg px-4 py-3 text-text-main focus:outline-none focus:border-primary/50"
                >
                  <option value="UTC">UTC</option>
                  <option value="EST">EST</option>
                  <option value="PST">PST</option>
                  <option value="CST">CST</option>
                </select>
              </div>
            </div>
          </div>

          {/* Notification Settings */}
          <div className="mb-8">
            <h3 className="text-xl font-semibold text-text-main mb-4">Notifications</h3>
            <div className="bg-bg-card border border-glass-border rounded-2xl p-6 backdrop-blur-md space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-text-main font-medium">Push Notifications</div>
                  <div className="text-text-muted text-sm">Receive push notifications for important updates</div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.notifications}
                    onChange={(e) => handleInputChange('notifications', e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-bg-dark peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-text-main font-medium">Email Alerts</div>
                  <div className="text-text-muted text-sm">Get email notifications for critical issues</div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.emailAlerts}
                    onChange={(e) => handleInputChange('emailAlerts', e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-bg-dark peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-text-main font-medium">SMS Alerts</div>
                  <div className="text-text-muted text-sm">Receive SMS for emergency situations</div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.smsAlerts}
                    onChange={(e) => handleInputChange('smsAlerts', e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-bg-dark peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
            </div>
          </div>

          {/* Save Button */}
          <div className="flex justify-end">
            <button
              onClick={saveSettings}
              className="px-6 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary/80 transition-all duration-300"
            >
              Save Settings
            </button>
          </div>

          {/* Admin Settings Section */}
          {user?.role === 'admin' && (
            <div className="mt-12 pt-8 border-t border-glass-border">
              <AdminSettings />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
