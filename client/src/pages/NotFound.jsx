import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import noiseTexture from '../assets/images/noise.svg';

const NotFound = () => {
    return (
        <section className="min-h-[80vh] flex flex-col items-center justify-center bg-white px-6 py-24 relative overflow-hidden">
            {/* Background Texture */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: `url(${noiseTexture})` }} />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-center max-w-2xl relative z-10"
            >
                <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                    className="text-[12px] font-bold tracking-[0.3em] uppercase text-gray-400 mb-6 block"
                >
                    Error 404
                </motion.span>

                <h1 className="text-6xl md:text-9xl font-serif text-gray-900 mb-8 tracking-tight">
                    Lost
                </h1>

                <p className="text-lg text-gray-500 font-light mb-12 max-w-md mx-auto leading-relaxed">
                    The page you are looking for has wandered off. It seems we cannot find the path you were following.
                </p>

                <Link
                    to="/"
                    className="inline-flex items-center gap-3 px-8 py-4 bg-gray-900 text-white rounded-full hover:bg-gray-800 transition-all duration-300 group shadow-lg shadow-gray-200"
                >
                    <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
                    <span className="text-xs font-bold tracking-[0.2em] uppercase">Return Home</span>
                </Link>
            </motion.div>

            {/* Decorative Element */}
            <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
        </section>
    );
};

export default NotFound;
