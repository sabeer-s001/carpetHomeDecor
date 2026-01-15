import React from 'react';
import { Bell, Search, User } from 'lucide-react';

export const Header = () => {
    return (
        <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-gray-100 px-4 md:px-8 py-4">
            <div className="flex items-center justify-between">
                {/* Search Bar - Desktop */}
                <div className="hidden md:flex flex-1 max-w-md">
                    <div className="relative w-full">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <input
                            type="text"
                            placeholder="Search orders, products..."
                            className="w-full bg-gray-50 border-transparent focus:bg-white focus:ring-1 focus:ring-primary/20 rounded-2xl py-2 pl-10 pr-4 text-sm transition-all"
                        />
                    </div>
                </div>

                {/* Right Side Actions */}
                <div className="flex items-center gap-4 ml-auto">
                    {/* Notifications */}
                    <button className="relative p-2 text-gray-500 hover:bg-gray-50 rounded-full transition-all group">
                        <Bell size={20} strokeWidth={1.5} />
                        <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white group-hover:scale-110 transition-transform"></span>
                    </button>

                    {/* User Profile */}
                    <div className="flex items-center gap-3 pl-4 border-l border-gray-100">
                        <div className="hidden sm:block text-right">
                            <p className="text-xs font-bold text-gray-900 leading-tight">Admin User</p>
                            <p className="text-[10px] text-gray-400 font-medium">Store Manager</p>
                        </div>
                        <div className="w-9 h-9 bg-primary/10 text-primary rounded-full flex items-center justify-center p-2 shadow-inner">
                            <User size={18} strokeWidth={2} />
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};
