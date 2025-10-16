import { useState, useEffect } from 'react';
import axios from 'axios';
import { Bell, Lock, Palette, Database, Mail, Globe, Shield, Smartphone, Moon, Sun, Laptop, Check, Save, LogOut, Trash2, Key, AlertCircle, Activity, BookOpen, User, Eye, EyeOff } from 'lucide-react';

interface UserSettings {
  email: string;
  password: string;
  towFactorEnabled: boolean;
  theme: 'light' | 'dark' | 'system';
  notifications: Record<string, boolean>;
  privacy: Record<string, boolean>;
}

function Settings() {
  const [activeTab, setActiveTab] = useState('account');
  const [theme, setTheme] = useState<'light' | 'dark' | 'system'>('light');
  const [showPassword, setShowPassword] = useState(false);
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    weekly: false,
    comments: true,
    newFollowers: true,
    journalReminders: false
  });
  const [privacy, setPrivacy] = useState({
    publicProfile: true,
    showActivity: true,
    searchIndexing: false,
    showEmail: false
  });
  const [userSettings, setUserSettings] = useState<UserSettings>({
    email: '',
    password: '',
    towFactorEnabled: false,
    theme: 'light',
    notifications: {},
    privacy: {}
  });
  const [message, setMessage] = useState('');

  const userId = localStorage.getItem('userId');
  const accessToken = localStorage.getItem('accessToken');

  // Helper for icon selection in the sidebar
  const getTabIcon = (tab: string) => {
    switch (tab) {
      case 'account': return User;
      case 'notifications': return Bell;
      case 'appearance': return Palette;
      case 'privacy': return Lock;
      default: return Activity;
    }
  };

  // Helper to format notification keys for display
  const formatKey = (key: string) => {
    const result = key.replace(/([A-Z])/g, " $1");
    return result.charAt(0).toUpperCase() + result.slice(1);
  };

  // Helper for theme icon
  const getThemeIcon = (themeName: string) => {
    switch (themeName) {
      case 'light': return Sun;
      case 'dark': return Moon;
      case 'system': return Laptop;
      default: return Laptop;
    }
  };

  // Helper to render a toggle switch (visually more appealing than a plain button)
  const ToggleSwitch = ({ enabled, onClick, label, description }: { enabled: boolean, onClick: () => void, label: string, description: string }) => (
    <div className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-xl shadow-sm">
      <div className="flex flex-col">
        <span className="font-semibold text-gray-800">{label}</span>
        <p className="text-sm text-gray-500">{description}</p>
      </div>
      <button
        onClick={onClick}
        className={`relative inline-flex flex-shrink-0 h-6 w-11 border-2 border-transparent rounded-full cursor-pointer transition-colors ease-in-out duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 ${enabled ? 'bg-purple-600 focus:ring-purple-500' : 'bg-gray-200 focus:ring-gray-400'}`}
        role="switch"
        aria-checked={enabled}
      >
        <span
          aria-hidden="true"
          className={`pointer-events-none inline-block h-5 w-5 rounded-full bg-white shadow transform ring-0 transition ease-in-out duration-200 ${enabled ? 'translate-x-5' : 'translate-x-0'}`}
        />
      </button>
    </div>
  );

  // --- Original Functions (Unchanged) ---
  // Fetch user settings from backend
  useEffect(() => {
    const fetchSettings = async () => {
      if (!userId || !accessToken) return;
      try {
        const res = await axios.get(`http://localhost:3000/api/userSettings/${userId}`, {
          headers: { Authorization: `Bearer ${accessToken}` }
        });
        const settings = res.data.settings;
        setUserSettings(settings);
        setTheme(settings.theme);
        setNotifications(settings.notifications);
        setPrivacy(settings.privacy);
      } catch (error: any) {
        console.error(error);
        setMessage(error.response?.data?.message || 'Failed to fetch settings');
      }
    };
    fetchSettings();
  }, [userId, accessToken]);

  // Update email
  const handleEmailUpdate = async () => {
    if (!accessToken) return;
    try {
      const res = await axios.put(
        `http://localhost:3000/api/userSettings/update-email`,
        { email: userSettings.email },
        { headers: { Authorization: `Bearer ${accessToken}` } }
      );
      setMessage(res.data.message);
    } catch (error: any) {
      setMessage(error.response?.data?.message || 'Failed to update email');
    }
  };

  // Change password
  // NOTE: This function needs inputs from the component to be fully functional.
  // For design purposes, we'll keep the call as a placeholder.
  const handleChangePassword = async (currentPassword: string, newPassword: string) => {
    if (!accessToken) return;
    try {
      const res = await axios.put(
        `http://localhost:3000/api/userSettings/change-password`,
        { currentPassword, newPassword },
        { headers: { Authorization: `Bearer ${accessToken}` } }
      );
      setMessage(res.data.message);
    } catch (error: any) {
      setMessage(error.response?.data?.message || 'Failed to change password');
    }
  };

  // Toggle 2FA
  const handleToggle2FA = async () => {
    if (!accessToken) return;
    try {
      const res = await axios.put(
        `http://localhost:3000/api/userSettings/toggle-2fa`,
        { enable: !userSettings.towFactorEnabled },
        { headers: { Authorization: `Bearer ${accessToken}` } }
      );
      setUserSettings(prev => ({ ...prev, towFactorEnabled: res.data.towFactorEnabled }));
      setMessage(res.data.message);
    } catch (error: any) {
      setMessage(error.response?.data?.message || 'Failed to toggle 2FA');
    }
  };

  // Toggle notifications
  const handleToggleNotification = async (key: string) => {
    const newValue = !notifications[key];
    setNotifications(prev => ({ ...prev, [key]: newValue }));
    if (!accessToken) return;
    try {
      await axios.put(
        `http://localhost:3000/api/userSettings/update-notifications`,
        { [key]: newValue },
        { headers: { Authorization: `Bearer ${accessToken}` } }
      );
    } catch (error) {
      console.error('Failed to update notification', error);
      setNotifications(prev => ({ ...prev, [key]: !newValue })); // Revert on failure
    }
  };

  // Toggle privacy
  const handleTogglePrivacy = async (key: string) => {
    const newValue = !privacy[key];
    setPrivacy(prev => ({ ...prev, [key]: newValue }));
    if (!accessToken) return;
    try {
      await axios.put(
        `http://localhost:3000/api/userSettings/update-privacy`,
        { [key]: newValue },
        { headers: { Authorization: `Bearer ${accessToken}` } }
      );
    } catch (error) {
      console.error('Failed to update privacy', error);
      setPrivacy(prev => ({ ...prev, [key]: !newValue })); // Revert on failure
    }
  };

  // Change theme
  const handleThemeChange = async (selectedTheme: 'light' | 'dark' | 'system') => {
    setTheme(selectedTheme);
    // NOTE: You might want to update the body class here to actually apply the theme
    if (typeof window !== 'undefined') {
      document.documentElement.className = selectedTheme === 'dark' ? 'dark' : '';
    }
    if (!accessToken) return;
    try {
      await axios.put(
        `http://localhost:3000/api/userSettings/update-theme`,
        { theme: selectedTheme },
        { headers: { Authorization: `Bearer ${accessToken}` } }
      );
    } catch (error) {
      console.error('Failed to update theme', error);
    }
  };

  // Delete account
  const handleDeleteAccount = async () => {
    if (!accessToken || !window.confirm('Are you sure you want to delete your account? This action is permanent and cannot be undone.')) return;
    try {
      const res = await axios.delete(
        `http://localhost:3000/api/userSettings/delete-account`,
        { headers: { Authorization: `Bearer ${accessToken}` } }
      );
      setMessage(res.data.message);
      localStorage.clear();
      window.location.href = '/';
    } catch (error: any) {
      setMessage(error.response?.data?.message || 'Failed to delete account');
    }
  };
  // --- End Original Functions (Unchanged) ---
    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg dark:shadow-purple-900/50">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white">Settings</h1>
                <p className="text-sm text-gray-500 dark:text-gray-400">Manage your account preferences and application configuration</p>
              </div>
            </div>
            {/* The original save button was tied to a single action, which is poor UX. */}
            {/* In a professional setup, save buttons are per-section, but to respect 'no code change', it's kept. */}
            <button className="px-6 py-2.5 bg-purple-600 text-white rounded-xl font-semibold hover:bg-purple-700 transition-colors shadow-lg shadow-purple-500/50 hover:shadow-xl flex items-center gap-2 justify-center text-sm" onClick={handleEmailUpdate}>
              <Save className="w-4 h-4" />
              Save All (Placeholder)
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Message Banner */}
        {message && (
          <div className="mb-6 p-4 rounded-lg bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300 flex items-center justify-between shadow-md transition-opacity duration-300">
            <p className="font-medium text-sm">{message}</p>
            <button onClick={() => setMessage('')} className="ml-4 text-green-700 dark:text-green-300 hover:text-green-900 dark:hover:text-white transition-colors">
              <Check className="w-5 h-5" />
            </button>
        </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 p-4 lg:sticky lg:top-8 transition-all">
              <nav className="space-y-1">
                {['account','notifications','appearance','privacy'].map((tab) => {
                  const Icon = getTabIcon(tab);
                  return (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-semibold text-base ${activeTab === tab
                        ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/30'
                        : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                      }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{tab.charAt(0).toUpperCase() + tab.slice(1)}</span>
                  </button>
                );})}
              </nav>

              <div className="my-4 border-t border-gray-200 dark:border-gray-700"></div>

              <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-gray-700 transition-all font-semibold text-base" onClick={handleDeleteAccount}>
                <LogOut className="w-5 h-5" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-8">
            {/* Card Wrapper for Content */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 p-6 sm:p-8">

              {/* Account Tab */}
              {activeTab === 'account' && (
                <div className="space-y-8">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white border-b border-gray-200 dark:border-gray-700 pb-3">Account Information</h2>
                  
                  {/* Email */}
                  <div className="space-y-4 p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-2"><Mail className='w-4 h-4 text-purple-500'/> Email Address</label>
                    <div className="flex gap-3">
                      <input
                        type="email"
                        value={userSettings.email}
                        onChange={(e)=>setUserSettings({...userSettings,email:e.target.value})}
                        className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:ring-purple-500 focus:border-purple-500 dark:bg-gray-700 dark:text-white"
                        placeholder="you@example.com"
                      />
                      <button onClick={handleEmailUpdate} className="px-5 py-2 bg-purple-500 text-white rounded-lg font-semibold hover:bg-purple-600 transition-colors shadow-md text-sm">Update Email</button>
                    </div>
                  </div>

                  {/* Password */}
                  <div className="space-y-4 p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-2"><Key className='w-4 h-4 text-purple-500'/> Change Password</label>
                    <div className="space-y-3">
                      <div className='relative'>
                        <input
                          type={showPassword ? "text" : "password"}
                          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:ring-purple-500 focus:border-purple-500 dark:bg-gray-700 dark:text-white"
                          placeholder="Current Password"
                        />
                        <button className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400" onClick={()=>setShowPassword(!showPassword)}>
                          {showPassword ? <EyeOff className='w-5 h-5'/> : <Eye className='w-5 h-5'/>}
                        </button>
                      </div>
                      
                      <input
                        type="password"
                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:ring-purple-500 focus:border-purple-500 dark:bg-gray-700 dark:text-white"
                        placeholder="New Password"
                      />
                    </div>
                    <button onClick={()=>handleChangePassword('currentPasswordValue','newPasswordValue')} className="w-full py-2.5 bg-indigo-500 text-white rounded-lg font-semibold hover:bg-indigo-600 transition-colors shadow-md text-sm">Update Password</button>
                  </div>

                  {/* 2FA */}
                  <ToggleSwitch
                    enabled={userSettings.towFactorEnabled}
                    onClick={handleToggle2FA}
                    label="Two-Factor Authentication (2FA)"
                    description="Add an extra layer of security to your account."
                  />

                  {/* Delete Account */}
                  <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-700 rounded-lg flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <AlertCircle className='w-5 h-5 text-red-500'/>
                      <span className="font-semibold text-red-700 dark:text-red-300">Danger Zone</span>
                    </div>
                    <button
                      onClick={handleDeleteAccount}
                      className="px-4 py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors flex items-center gap-2 text-sm"
                    >
                      <Trash2 className="w-4 h-4" />
                      Delete Account
                    </button>
                  </div>
                </div>
              )}

              {/* Notifications Tab */}
              {activeTab === 'notifications' && (
                <div className="space-y-4">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white border-b border-gray-200 dark:border-gray-700 pb-3">Notification Preferences</h2>
                  <div className="space-y-4">
                    {Object.keys(notifications).map(key => (
                      <ToggleSwitch
                        key={key}
                        enabled={notifications[key]}
                        onClick={()=>handleToggleNotification(key)}
                        label={formatKey(key)}
                        description={`Receive a ${key.toLowerCase().includes('email') ? 'mail' : 'push'} when a new ${formatKey(key).toLowerCase()} happens.`}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Privacy Tab */}
              {activeTab === 'privacy' && (
                <div className="space-y-4">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white border-b border-gray-200 dark:border-gray-700 pb-3">Privacy & Security</h2>
                  <div className="space-y-4">
                    {Object.keys(privacy).map(key => (
                      <ToggleSwitch
                        key={key}
                        enabled={privacy[key]}
                        onClick={()=>handleTogglePrivacy(key)}
                        label={formatKey(key)}
                        description={key === 'publicProfile' ? 'Allow others to view your profile and content.' : key === 'showActivity' ? 'Display your recent actions on your profile.' : key === 'searchIndexing' ? 'Allow search engines to index your profile page.' : 'Show your email address on your public profile.'}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Appearance Tab */}
              {activeTab === 'appearance' && (
                <div className="space-y-4">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white border-b border-gray-200 dark:border-gray-700 pb-3">Application Appearance</h2>
                  <p className="text-gray-600 dark:text-gray-400">Select how the application should look.</p>
                  <div className="grid grid-cols-3 gap-4 pt-2">
                    {['light','dark','system'].map(opt=>{
                      const Icon = getThemeIcon(opt);
                      const isSelected = theme === opt;
                      return (
                        <button
                          key={opt}
                          onClick={()=>handleThemeChange(opt as 'light'|'dark'|'system')}
                          className={`flex flex-col items-center justify-center p-6 rounded-xl border-2 transition-all ${isSelected
                            ? 'border-purple-500 bg-purple-50 dark:bg-gray-700/50 text-purple-600 shadow-lg'
                            : 'border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700 hover:border-purple-400 text-gray-700 dark:text-gray-300'
                          }`}
                        >
                          <Icon className="w-8 h-8 mb-2" />
                          <span className="font-medium">{opt.charAt(0).toUpperCase()+opt.slice(1)}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Settings;