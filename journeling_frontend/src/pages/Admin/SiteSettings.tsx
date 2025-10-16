import { useState, useEffect } from 'react';
import { 
  Bell, Lock, Palette, Shield, Eye, EyeOff, Save, 
  Users, FileText, BookOpen, MessageSquare, Flag, Settings, Menu, X 
} from 'lucide-react';
import { NavLink } from 'react-router-dom';
import axios from 'axios';

function SiteSettings() {
  const [activeTab, setActiveTab] = useState('notifications');
  const [showPassword, setShowPassword] = useState(false);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Form states
  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: false,
    pushNotifications: false,
    weeklyDigest: false,
    commentNotifications: false,
    likeNotifications: false
  });

  const [securityData, setSecurityData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
    twoFactorEnabled: false
  });

  const [preferenceData, setPreferenceData] = useState({
    theme: 'light',
    language: 'en',
    timezone: '',
    dateFormat: 'MM/DD/YYYY'
  });

  const [privacySettings, setPrivacySettings] = useState({
    profileVisibility: 'public',
    showEmail: false,
    allowComments: true,
    showActivity: true
  });

  const tabs = [
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Lock },
    { id: 'preferences', label: 'Preferences', icon: Palette },
    { id: 'privacy', label: 'Privacy', icon: Shield }
  ];

  const defaultMenuItems = [
    { id: "/users", icon: Users, label: "User Management" },
    { id: "/blogmanagement", icon: FileText, label: "Blog Management" },
    { id: "/journals", icon: BookOpen, label: "Journal Management" },
    { id: "/comments", icon: MessageSquare, label: "Comments & Feedback" },
    { id: "/reports", icon: Flag, label: "Reports" },
    { id: "/sitesettings", icon: Settings, label: "Site Settings" },
  ];

  // Fetch site settings
  useEffect(() => {
    const fetchSettings = async () => {
      const userId = localStorage.getItem('userId'); 
      const token = localStorage.getItem('accessToken'); 

      if (!userId || !token) return;

      try {
        const res = await axios.get(
          `http://localhost:3000/api/settings/${userId}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        const { notifications, security, preferences, privacy } = res.data.data;
        setNotificationSettings(notifications);
        setSecurityData(security);
        setPreferenceData(preferences);
        setPrivacySettings(privacy);
      } catch (err) {
        console.error('Error fetching settings:', err);
      }
    };

    fetchSettings();
  }, []);

  const handleSave = async () => {
    const userId = localStorage.getItem('userId'); 
    const token = localStorage.getItem('accessToken'); 

    if (!userId || !token) {
      alert('Missing user credentials.');
      return;
    }

    const settings = {
      notifications: notificationSettings,
      security: securityData,
      preferences: preferenceData,
      privacy: privacySettings,
    };

    try {
      const res = await axios.put(
        `http://localhost:3000/api/settings/update/${userId}`,
        settings,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert('Settings saved successfully!');
      console.log('Settings updated:', res.data);
    } catch (error) {
      console.error('Error updating settings:', error);
      alert('Failed to save settings.');
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50 pt-20 mt-10">
      {/* Sidebar */}
      <aside
        className={`fixed top-20 bottom-0 left-0 z-40 w-64 bg-gray-900 text-white transform transition-transform duration-300 ease-in-out ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0 lg:static`}
      >
        <div className="flex items-center justify-between p-4 border-b border-gray-800">
          <NavLink to="/" onClick={() => setSidebarOpen(false)} className="text-xl font-bold hover:text-gray-300">
            Admin Panel
          </NavLink>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-white hover:text-gray-300">
            <X size={24} />
          </button>
        </div>
        <nav className="p-4 overflow-y-auto h-full">
          <ul className="space-y-2">
            {defaultMenuItems.map((item) => (
              <li key={item.id}>
                <NavLink
                  to={`${item.id}`}
                  onClick={() => setSidebarOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center w-full p-3 rounded-lg transition-colors ${
                      isActive ? "bg-blue-600" : "hover:bg-gray-800"
                    }`
                  }
                >
                  {item.icon && <item.icon size={20} className="mr-3" />}
                  <span>{item.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white shadow-sm relative z-50">
          <div className="flex items-center justify-between p-4">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden text-gray-600 hover:text-gray-900">
              <Menu size={24} />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Site Settings</h1>
              <p className="text-sm text-gray-600">Manage your account settings and preferences</p>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-6 mt-6">
          <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-6">
            {/* Tabs Sidebar */}
            <div className="lg:w-64 bg-white rounded-xl shadow-lg p-4">
              <nav className="space-y-2">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                      activeTab === tab.id
                        ? 'bg-violet-600 text-white shadow-lg'
                        : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <tab.icon className="w-5 h-5" />
                    <span className="font-medium">{tab.label}</span>
                  </button>
                ))}
              </nav>
            </div>

            {/* Tab Content */}
            <div className="flex-1 bg-white rounded-xl shadow-lg p-8">
              {/* Notifications */}
              {activeTab === 'notifications' && (
                <div>
                  <h2 className="text-2xl font-bold text-slate-800 mb-6">Notification Preferences</h2>
                  <div className="space-y-6">
                    {Object.entries(notificationSettings).map(([key, value]) => {
                      const labelMap: any = {
                        emailNotifications: 'Email Notifications',
                        pushNotifications: 'Push Notifications',
                        weeklyDigest: 'Weekly Digest',
                        commentNotifications: 'Comment Notifications',
                        likeNotifications: 'Like Notifications'
                      };
                      const descMap: any = {
                        emailNotifications: 'Receive notifications via email',
                        pushNotifications: 'Receive push notifications on your device',
                        weeklyDigest: 'Get a weekly summary of your activity',
                        commentNotifications: 'Get notified when someone comments on your posts',
                        likeNotifications: 'Get notified when someone likes your posts'
                      };
                      return (
                        <div key={key} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                          <div>
                            <h3 className="font-semibold text-slate-800">{labelMap[key]}</h3>
                            <p className="text-sm text-slate-600">{descMap[key]}</p>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input
                              type="checkbox"
                              checked={value as boolean}
                              onChange={(e) => setNotificationSettings({ ...notificationSettings, [key]: e.target.checked })}
                              className="sr-only peer"
                            />
                            <div className="w-11 h-6 bg-slate-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-violet-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-violet-600"></div>
                          </label>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Security */}
              {activeTab === 'security' && (
                <div>
                  <h2 className="text-2xl font-bold text-slate-800 mb-6">Security Settings</h2>
                  <div className="space-y-6">
                    {[ 
                      { label: 'Current Password', key: 'currentPassword', show: showCurrentPassword, toggle: setShowCurrentPassword, placeholder: 'Enter current password' },
                      { label: 'New Password', key: 'newPassword', show: showNewPassword, toggle: setShowNewPassword, placeholder: 'Enter new password' },
                      { label: 'Confirm Password', key: 'confirmPassword', show: showPassword, toggle: setShowPassword, placeholder: 'Confirm new password' }
                    ].map((item) => (
                      <div key={item.key}>
                        <label className="block text-sm font-medium text-slate-700 mb-2">{item.label}</label>
                        <div className="relative">
                          <input
                            type={item.show ? 'text' : 'password'}
                            value={securityData[item.key as keyof typeof securityData]}
                            onChange={(e) => setSecurityData({ ...securityData, [item.key]: e.target.value })}
                            className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-violet-600 focus:border-transparent outline-none"
                            placeholder={item.placeholder}
                          />
                          <button
                            type="button"
                            onClick={() => item.toggle(!item.show)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                          >
                            {item.show ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                          </button>
                        </div>
                      </div>
                    ))}

                    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg mt-6">
                      <div>
                        <h3 className="font-semibold text-slate-800">Two-Factor Authentication</h3>
                        <p className="text-sm text-slate-600">Add an extra layer of security to your account</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={securityData.twoFactorEnabled}
                          onChange={(e) => setSecurityData({ ...securityData, twoFactorEnabled: e.target.checked })}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-slate-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-violet-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-violet-600"></div>
                      </label>
                    </div>
                  </div>
                </div>
              )}

              {/* Preferences */}
              {activeTab === 'preferences' && (
                <div>
                  <h2 className="text-2xl font-bold text-slate-800 mb-6">Preferences</h2>
                  <div className="space-y-6">
                    {[ 
                      { label: 'Theme', key: 'theme', options: ['light', 'dark', 'auto'] },
                      { label: 'Language', key: 'language', options: ['en', 'es', 'fr', 'de'] },
                      { label: 'Timezone', key: 'timezone', options: ['', 'utc', 'est', 'pst', 'cst'] },
                      { label: 'Date Format', key: 'dateFormat', options: ['MM/DD/YYYY', 'DD/MM/YYYY', 'YYYY-MM-DD'] }
                    ].map((item) => (
                      <div key={item.key}>
                        <label className="block text-sm font-medium text-slate-700 mb-2">{item.label}</label>
                        <select
                          value={preferenceData[item.key as keyof typeof preferenceData]}
                          onChange={(e) => setPreferenceData({ ...preferenceData, [item.key]: e.target.value })}
                          className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-violet-600 focus:border-transparent outline-none"
                        >
                          {item.options.map((opt) => (
                            <option key={opt} value={opt}>{opt.toUpperCase()}</option>
                          ))}
                        </select>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Privacy */}
              {activeTab === 'privacy' && (
                <div>
                  <h2 className="text-2xl font-bold text-slate-800 mb-6">Privacy Settings</h2>
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Profile Visibility</label>
                      <select
                        value={privacySettings.profileVisibility}
                        onChange={(e) => setPrivacySettings({ ...privacySettings, profileVisibility: e.target.value })}
                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-violet-600 focus:border-transparent outline-none"
                      >
                        <option value="public">Public</option>
                        <option value="private">Private</option>
                        <option value="friends">Friends Only</option>
                      </select>
                    </div>

                    {['showEmail','allowComments','showActivity'].map((key) => (
                      <div key={key} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                        <div>
                          <h3 className="font-semibold text-slate-800">{key === 'showEmail' ? 'Show Email' : key === 'allowComments' ? 'Allow Comments' : 'Show Activity'}</h3>
                          <p className="text-sm text-slate-600">
                            {key === 'showEmail' ? 'Display your email on your public profile' :
                             key === 'allowComments' ? 'Let others comment on your posts' :
                             'Display your recent activity on your profile'}
                          </p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={privacySettings[key as keyof typeof privacySettings] as boolean}
                            onChange={(e) => setPrivacySettings({ ...privacySettings, [key]: e.target.checked })}
                            className="sr-only peer"
                          />
                          <div className="w-11 h-6 bg-slate-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-violet-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-violet-600"></div>
                        </label>
                      </div>
                    ))}

                    <div className="p-4 bg-red-50 border border-red-200 rounded-lg mt-6">
                      <h3 className="font-semibold text-red-800 mb-2">Danger Zone</h3>
                      <p className="text-sm text-red-600 mb-4">Once you delete your account, there is no going back. Please be certain.</p>
                      <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors">
                        Delete Account
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Save Button */}
              <div className="mt-8 pt-6 border-t border-slate-200">
                <button
                  onClick={handleSave}
                  className="flex items-center gap-2 px-6 py-3 bg-violet-600 text-white rounded-lg hover:bg-violet-700 transition-colors shadow-lg"
                >
                  <Save className="w-5 h-5" />
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SiteSettings;
