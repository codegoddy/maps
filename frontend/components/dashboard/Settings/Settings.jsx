import { useState, useEffect } from "react";
import { defaultSettings } from "./userSettings";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

// Convert backend format to frontend format
const backendToFrontend = (data) => ({
  account: {
    name: data.display_name || defaultSettings.account.name,
    email: data.email || defaultSettings.account.email,
    avatar: data.avatar_url || defaultSettings.account.avatar,
  },
  theme: data.theme || defaultSettings.theme,
  notifications: {
    newIncidents: data.notify_new_incidents ?? defaultSettings.notifications.newIncidents,
    roadMaintenance: data.notify_road_maintenance ?? defaultSettings.notifications.roadMaintenance,
    highRiskRoads: data.notify_high_risk_roads ?? defaultSettings.notifications.highRiskRoads,
  },
  privacy: {
    shareLocation: data.privacy_share_location ?? defaultSettings.privacy.shareLocation,
    publicReports: data.privacy_public_reports ?? defaultSettings.privacy.publicReports,
  },
});

// Convert frontend format to backend format
const frontendToBackend = (settings) => ({
  display_name: settings.account.name,
  email: settings.account.email,
  avatar_url: settings.account.avatar,
  theme: settings.theme,
  notify_new_incidents: settings.notifications.newIncidents,
  notify_road_maintenance: settings.notifications.roadMaintenance,
  notify_high_risk_roads: settings.notifications.highRiskRoads,
  privacy_share_location: settings.privacy.shareLocation,
  privacy_public_reports: settings.privacy.publicReports,
});

export default function Settings() {
  const [settings, setSettings] = useState(defaultSettings);
  const [avatarPreview, setAvatarPreview] = useState(defaultSettings.account.avatar);
  const [isSaved, setIsSaved] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Load settings from backend on mount
  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const token = localStorage.getItem("access_token");
        if (token) {
          const response = await fetch(`${API_BASE}/api/settings`, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          });
          if (response.ok) {
            const data = await response.json();
            const frontendSettings = backendToFrontend(data);
            setSettings(frontendSettings);
            setAvatarPreview(frontendSettings.account.avatar);
            localStorage.setItem("userSettings", JSON.stringify(frontendSettings));
          } else {
            // Fallback to localStorage if API fails
            loadFromLocalStorage();
          }
        } else {
          loadFromLocalStorage();
        }
      } catch (error) {
        console.error("Failed to fetch settings from API", error);
        loadFromLocalStorage();
      } finally {
        setIsLoading(false);
      }
    };

    const loadFromLocalStorage = () => {
      const savedSettings = localStorage.getItem("userSettings");
      if (savedSettings) {
        try {
          const parsed = JSON.parse(savedSettings);
          setSettings(parsed);
          setAvatarPreview(parsed.account.avatar);
        } catch (e) {
          console.error("Failed to parse settings", e);
        }
      }
    };

    fetchSettings();
  }, []);

  // Apply theme on settings change
  useEffect(() => {
    if (settings.theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [settings.theme]);

  // Handle Account Changes
  const handleAccountChange = (e) => {
    const { name, value } = e.target;
    setSettings(prev => ({
      ...prev,
      account: { ...prev.account, [name]: value }
    }));
  };

  const handleAvatarMockUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setAvatarPreview(url);
      setSettings(prev => ({
        ...prev,
        account: { ...prev.account, avatar: url }
      }));
    }
  };

  // Handle Nested Toggle Changes
  const handleToggle = (category, key) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [key]: !prev[category][key]
      }
    }));
  };

  // Handle Theme Change
  const handleThemeChange = (mode) => {
    setSettings(prev => ({ ...prev, theme: mode }));
  };

  const saveSettings = async () => {
    setIsSaving(true);
    
    // Always save to localStorage
    localStorage.setItem("userSettings", JSON.stringify(settings));
    
    try {
      const token = localStorage.getItem("access_token");
      if (token) {
        const response = await fetch(`${API_BASE}/api/settings`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(frontendToBackend(settings)),
        });
        
        if (!response.ok) {
          console.error("Failed to save settings to API");
        }
      }
    } catch (error) {
      console.error("Failed to save settings to API", error);
    } finally {
      setIsSaving(false);
      setIsSaved(true);
      setTimeout(() => setIsSaved(false), 2000);
    }
  };

  return (
    <div className="text-text-main max-w-4xl mx-auto pb-10">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold">Settings</h2>
        <button 
          onClick={saveSettings}
          disabled={isSaving}
          className="bg-primary hover:bg-primary/80 text-white px-6 py-2 rounded-lg transition-colors text-sm font-medium disabled:opacity-50"
        >
          {isSaving ? "Saving..." : isSaved ? "Saved!" : "Save Changes"}
        </button>
      </div>

      <div className="space-y-8">
        
        {/* Account Section */}
        <section className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
          <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
            </svg>
            User Account
          </h3>
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="relative group">
              <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-white/20">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={avatarPreview} alt="Profile" className="w-full h-full object-cover" />
              </div>
              <label className="absolute bottom-0 right-0 bg-primary text-white p-1.5 rounded-full cursor-pointer hover:bg-primary/80 transition-colors shadow-lg">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <input type="file" className="hidden" accept="image/*" onChange={handleAvatarMockUpload} />
              </label>
            </div>
            <div className="flex-1 w-full space-y-4">
              <div>
                <label className="block text-sm text-text-muted mb-1">Display Name</label>
                <input 
                  type="text" 
                  name="name" 
                  value={settings.account.name} 
                  onChange={handleAccountChange}
                  className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-2 focus:outline-none focus:border-primary transition-colors text-white"
                />
              </div>
              <div>
                <label className="block text-sm text-text-muted mb-1">Email Address</label>
                <input 
                  type="email" 
                  name="email" 
                  value={settings.account.email} 
                  onChange={handleAccountChange}
                  className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-2 focus:outline-none focus:border-primary transition-colors text-white"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Theme Settings */}
        <section className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
          <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M4 2a2 2 0 00-2 2v11a3 3 0 106 0V4a2 2 0 00-2-2H4zm1 14a1 1 0 100-2 1 1 0 000 2zm5-1.757l4.9-4.9a2 2 0 000-2.828L13.485 5.1a2 2 0 00-2.828 0L10 5.757v8.486zM16 18H9.071l6-6H16a2 2 0 012 2v2a2 2 0 01-2 2z" clipRule="evenodd" />
            </svg>
            Appearance
          </h3>
          <div className="flex gap-4">
            <button 
              onClick={() => handleThemeChange('light')}
              className={`flex-1 p-4 rounded-xl border border-white/10 transition-all ${
                settings.theme === 'light' ? 'bg-primary/20 border-primary' : 'bg-black/20 hover:bg-white/5'
              }`}
            >
              <div className="text-center font-medium">Light Mode</div>
            </button>
            <button 
              onClick={() => handleThemeChange('dark')}
              className={`flex-1 p-4 rounded-xl border border-white/10 transition-all ${
                settings.theme === 'dark' ? 'bg-primary/20 border-primary' : 'bg-black/20 hover:bg-white/5'
              }`}
            >
              <div className="text-center font-medium">Dark Mode</div>
            </button>
          </div>
        </section>

        {/* Notification Settings */}
        <section className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
          <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
            </svg>
            Notifications
          </h3>
          <div className="space-y-4">
            <ToggleOption 
              label="New Incidents" 
              description="Get alerted when new road incidents are reported."
              checked={settings.notifications.newIncidents}
              onChange={() => handleToggle('notifications', 'newIncidents')}
            />
            <ToggleOption 
              label="Road Maintenance Updates" 
              description="Notifications about scheduled repairs and completions."
              checked={settings.notifications.roadMaintenance}
              onChange={() => handleToggle('notifications', 'roadMaintenance')}
            />
            <ToggleOption 
              label="High-Risk Alerts" 
              description="Immediate alerts for high-risk predictions."
              checked={settings.notifications.highRiskRoads}
              onChange={() => handleToggle('notifications', 'highRiskRoads')}
            />
          </div>
        </section>

        {/* Privacy Settings */}
        <section className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6">
          <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
            </svg>
            Privacy
          </h3>
          <div className="space-y-4">
            <ToggleOption 
              label="Share Location Data" 
              description="Allow the app to access your location for better reporting."
              checked={settings.privacy.shareLocation}
              onChange={() => handleToggle('privacy', 'shareLocation')}
            />
            <ToggleOption 
              label="Public Profile" 
              description="Make your submitted reports visible on the public map."
              checked={settings.privacy.publicReports}
              onChange={() => handleToggle('privacy', 'publicReports')}
            />
            
            {/* Location Permission Reset */}
            <div className="mt-6 pt-6 border-t border-white/10">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="font-medium text-white mb-1">Location Permission</div>
                  <div className="text-sm text-text-muted mb-3">
                    Reset your browser location permission preference. You'll be asked again when accessing the map.
                  </div>
                  {localStorage.getItem('locationPermissionGranted') && (
                    <div className="text-xs text-green-400 mb-2">
                      ✓ Current status: {localStorage.getItem('locationPermissionGranted') === 'true' ? 'Allowed' : 'Denied'}
                    </div>
                  )}
                </div>
                <button
                  onClick={() => {
                    localStorage.removeItem('locationPermissionGranted');
                    alert('Location permission has been reset. You will be asked again when you access the network map.');
                  }}
                  className="ml-4 px-4 py-2 bg-orange-500/20 hover:bg-orange-500/30 border border-orange-500/50 rounded-lg text-orange-300 text-sm font-medium transition-colors whitespace-nowrap"
                >
                  Reset Permission
                </button>
              </div>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}

function ToggleOption({ label, description, checked, onChange }) {
  return (
    <div className="flex items-center justify-between p-3 rounded-lg hover:bg-white/5 transition-colors">
      <div>
        <div className="font-medium text-white">{label}</div>
        <div className="text-sm text-text-muted">{description}</div>
      </div>
      <button 
        onClick={onChange}
        className={`w-12 h-6 rounded-full p-1 transition-colors duration-300 focus:outline-none ${
          checked ? 'bg-primary' : 'bg-white/20'
        }`}
      >
        <div className={`w-4 h-4 rounded-full bg-white shadow-md transform transition-transform duration-300 ${
          checked ? 'translate-x-6' : 'translate-x-0'
        }`} />
      </button>
    </div>
  );
}
