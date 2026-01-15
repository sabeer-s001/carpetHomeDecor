import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';

const Unauthorized = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-[70vh] px-4 text-center">
            <div className="p-6 bg-red-50 rounded-full mb-8 animate-bounce">
                <ShieldAlert className="w-16 h-16 text-red-500" />
            </div>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4 tracking-tight">
                Access Denied
            </h1>
            <p className="text-gray-500 max-w-md mx-auto mb-10 text-lg leading-relaxed">
                Oops! It looks like you don't have the necessary permissions to access this area. Please contact your administrator if you believe this is an error.
            </p>
            <Link
                to="/"
                className="bg-primary text-white px-10 py-4 rounded-2xl font-bold uppercase tracking-widest shadow-xl shadow-primary/20 hover:scale-105 transition-all"
            >
                Back to Safety
            </Link>
        </div>
    );
};

export default Unauthorized;
