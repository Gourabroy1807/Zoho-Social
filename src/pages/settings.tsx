import { useState } from 'react';
import { User, Bell, Sliders, Globe, Save, Check } from 'lucide-react';
import SettingsSidebar from '@/components/settingsSidebar';

export default function Settings() {
    const [activeTab, setActiveTab] = useState('brand');
    const [brandName, setBrandName] = useState('Filmcut.movies');
    const [website, setWebsite] = useState('https://filmcut.io');
    const [timezone, setTimezone] = useState('GMT+05:30 (India Standard Time)');
    const [emailAlerts, setEmailAlerts] = useState(true);
    const [pushNotifications, setPushNotifications] = useState(true);
    const [shortenLinks, setShortenLinks] = useState(true);
    const [saved, setSaved] = useState(false);

    const handleSave = () => {
        setSaved(true);
        setTimeout(() => setSaved(false), 2500);
    };

    return (
        <div className="flex flex-col md:flex-row min-h-[calc(100vh-3.5rem)] bg-slate-100">
            <SettingsSidebar activeTab={activeTab} onSelectTab={setActiveTab} />

            <main className="flex-1 p-6 max-w-10xl space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-slate-200">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-800">
                            {activeTab === 'brand' && 'Brand Information'}
                            {activeTab === 'notifications' && 'Notification Preferences'}
                            {activeTab === 'preferences' && 'General Preferences'}
                            {activeTab !== 'brand' &&
                                activeTab !== 'notifications' &&
                                activeTab !== 'preferences' &&
                                'Settings Configuration'}
                        </h1>
                        <p className="text-sm text-slate-500">
                            Manage brand details, member permissions, and platform preferences.
                        </p>
                    </div>

                    <button
                        onClick={handleSave}
                        className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-xs font-semibold shadow-xs transition cursor-pointer"
                    >
                        {saved ? (
                            <>
                                <Check className="w-4 h-4 text-emerald-300" />
                                Saved Changes!
                            </>
                        ) : (
                            <>
                                <Save className="w-4 h-4" />
                                Save Changes
                            </>
                        )}
                    </button>
                </div>

                {/* Brand Information Form */}
                {activeTab === 'brand' && (
                    <div className="bg-white border border-slate-200 rounded-lg p-6 shadow-2xs space-y-5">
                        <div className="flex items-center gap-2 pb-3 border-b border-slate-100 text-slate-800 font-semibold text-sm">
                            <User className="w-4 h-4 text-blue-600" />
                            Brand Identity & Profile
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-medium text-slate-700 mb-1">Brand Name</label>
                                <input
                                    type="text"
                                    value={brandName}
                                    onChange={(e) => setBrandName(e.target.value)}
                                    className="w-full text-xs px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:border-blue-500"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-medium text-slate-700 mb-1">Primary Website</label>
                                <input
                                    type="url"
                                    value={website}
                                    onChange={(e) => setWebsite(e.target.value)}
                                    className="w-full text-xs px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:border-blue-500"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-medium text-slate-700 mb-1 flex items-center gap-1">
                                <Globe className="w-3.5 h-3.5 text-slate-500" /> Default Publishing Timezone
                            </label>
                            <input
                                type="text"
                                value={timezone}
                                onChange={(e) => setTimezone(e.target.value)}
                                className="w-full text-xs px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:border-blue-500"
                            />
                        </div>
                    </div>
                )}

                {/* Notifications Panel */}
                {activeTab === 'notifications' && (
                    <div className="bg-white border border-slate-200 rounded-lg p-6 shadow-2xs space-y-4">
                        <div className="flex items-center gap-2 pb-3 border-b border-slate-100 text-slate-800 font-semibold text-sm">
                            <Bell className="w-4 h-4 text-blue-600" />
                            Alerts & Notifications
                        </div>

                        <div className="space-y-3">
                            <label className="flex items-center justify-between p-3 border border-slate-200 rounded-md cursor-pointer hover:bg-slate-50 transition">
                                <div>
                                    <span className="text-xs font-semibold text-slate-800 block">Email Digest</span>
                                    <span className="text-[11px] text-slate-500">
                                        Receive daily summary of brand performance and team activity.
                                    </span>
                                </div>
                                <input
                                    type="checkbox"
                                    checked={emailAlerts}
                                    onChange={(e) => setEmailAlerts(e.target.checked)}
                                    className="w-4 h-4 text-blue-600 rounded"
                                />
                            </label>

                            <label className="flex items-center justify-between p-3 border border-slate-200 rounded-md cursor-pointer hover:bg-slate-50 transition">
                                <div>
                                    <span className="text-xs font-semibold text-slate-800 block">Push Notifications</span>
                                    <span className="text-[11px] text-slate-500">
                                        Get instant alerts for high-priority mentions and inbound direct messages.
                                    </span>
                                </div>
                                <input
                                    type="checkbox"
                                    checked={pushNotifications}
                                    onChange={(e) => setPushNotifications(e.target.checked)}
                                    className="w-4 h-4 text-blue-600 rounded"
                                />
                            </label>
                        </div>
                    </div>
                )}

                {/* Preferences Panel */}
                {activeTab === 'preferences' && (
                    <div className="bg-white border border-slate-200 rounded-lg p-6 shadow-2xs space-y-4">
                        <div className="flex items-center gap-2 pb-3 border-b border-slate-100 text-slate-800 font-semibold text-sm">
                            <Sliders className="w-4 h-4 text-blue-600" />
                            General & Publishing Defaults
                        </div>

                        <div className="space-y-3">
                            <label className="flex items-center justify-between p-3 border border-slate-200 rounded-md cursor-pointer hover:bg-slate-50 transition">
                                <div>
                                    <span className="text-xs font-semibold text-slate-800 block">Automatic Link Shortening</span>
                                    <span className="text-[11px] text-slate-500">
                                        Shorten URLs in outgoing social posts using Zoho link tracker.
                                    </span>
                                </div>
                                <input
                                    type="checkbox"
                                    checked={shortenLinks}
                                    onChange={(e) => setShortenLinks(e.target.checked)}
                                    className="w-4 h-4 text-blue-600 rounded"
                                />
                            </label>
                        </div>
                    </div>
                )}

                {/* Default placeholder for other tabs */}
                {activeTab !== 'brand' && activeTab !== 'notifications' && activeTab !== 'preferences' && (
                    <div className="bg-white border border-slate-200 rounded-lg p-8 shadow-2xs text-center space-y-2">
                        <h3 className="text-sm font-semibold text-slate-800 capitalize">{activeTab} Configuration</h3>
                        <p className="text-xs text-slate-500">
                            Settings for this section are loaded with standard default configurations.
                        </p>
                    </div>
                )}
            </main>
        </div>
    );
}
