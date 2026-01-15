import React, { useState } from 'react';
import { Save, Bell, Lock, User, Globe } from 'lucide-react';
import { toast } from 'sonner';

const Settings = () => {
    const [notifications, setNotifications] = useState(true);
    const [emailAlerts, setEmailAlerts] = useState(false);

    const handleSave = () => {
        toast.success("Settings saved successfully");
    };

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-serif font-bold text-gray-900 tracking-tight">Settings</h1>
                    <p className="text-gray-500 mt-1">Manage your admin preferences and configurations.</p>
                </div>
                <button
                    onClick={handleSave}
                    className="bg-primary text-white flex items-center gap-2 px-6 py-3 rounded-2xl font-bold text-xs uppercase tracking-widest shadow-lg shadow-primary/20 hover:translate-y-[-2px] transition-all"
                >
                    <Save size={18} />
                    Save Changes
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* General Settings */}
                <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8 space-y-6">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center">
                            <Globe size={20} />
                        </div>
                        <h2 className="text-lg font-bold text-gray-900">General Settings</h2>
                    </div>

                    <div className="space-y-4">
                        <div className="space-y-2">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Site Name</label>
                            <input
                                type="text"
                                defaultValue="Carpet Home Decor"
                                className="w-full bg-gray-50 border-transparent focus:bg-white focus:ring-1 focus:ring-primary/10 rounded-xl py-3 px-4 text-sm font-medium"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Contact Email</label>
                            <input
                                type="email"
                                defaultValue="admin@carpethomedecor.com"
                                className="w-full bg-gray-50 border-transparent focus:bg-white focus:ring-1 focus:ring-primary/10 rounded-xl py-3 px-4 text-sm font-medium"
                            />
                        </div>
                    </div>
                </div>

                {/* Notifications */}
                <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8 space-y-6">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 bg-yellow-50 text-yellow-600 rounded-full flex items-center justify-center">
                            <Bell size={20} />
                        </div>
                        <h2 className="text-lg font-bold text-gray-900">Notifications</h2>
                    </div>

                    <div className="space-y-4">
                        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                            <div className="space-y-0.5">
                                <span className="text-sm font-bold text-gray-900 block">Push Notifications</span>
                                <span className="text-xs text-gray-500">Receive alerts for new orders</span>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={notifications}
                                    onChange={() => setNotifications(!notifications)}
                                    className="sr-only peer"
                                />
                                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                            </label>
                        </div>

                        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                            <div className="space-y-0.5">
                                <span className="text-sm font-bold text-gray-900 block">Email Alerts</span>
                                <span className="text-xs text-gray-500">Receive daily summaries</span>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={emailAlerts}
                                    onChange={() => setEmailAlerts(!emailAlerts)}
                                    className="sr-only peer"
                                />
                                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                            </label>
                        </div>
                    </div>
                </div>

                {/* Account Security */}
                <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8 space-y-6">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 bg-green-50 text-green-600 rounded-full flex items-center justify-center">
                            <Lock size={20} />
                        </div>
                        <h2 className="text-lg font-bold text-gray-900">Security</h2>
                    </div>

                    <div className="space-y-4">
                        <button className="w-full flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 rounded-xl transition-colors group">
                            <span className="text-sm font-bold text-gray-900">Change Password</span>
                            <User size={16} className="text-gray-400 group-hover:text-gray-600" />
                        </button>
                        <button className="w-full flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 rounded-xl transition-colors group">
                            <span className="text-sm font-bold text-gray-900">Two-Factor Authentication</span>
                            <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-1 rounded">Enabled</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Settings;
