import React from 'react';
import { motion } from 'framer-motion';
import type { AppData } from '../data/apps';
import { ArrowUpRight } from 'lucide-react';

interface BentoItemProps {
    app: AppData;
}

export const BentoItem: React.FC<BentoItemProps> = ({ app }) => {
    const sizeClasses = {
        small: 'col-span-1 row-span-1',
        medium: 'col-span-1 row-span-1 md:col-span-2',
        large: 'col-span-1 row-span-2 md:col-span-2 md:row-span-2',
    };

    return (
        <motion.a
            href={app.url}
            target={app.url ? "_blank" : undefined}
            rel={app.url ? "noopener noreferrer" : undefined}
            className={`group relative overflow-hidden rounded-3xl bg-white dark:bg-zinc-900 p-6 shadow-sm hover:shadow-md transition-all duration-300 h-full block ${sizeClasses[app.size]}`}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
        >
            <div className={`absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300`}>
                <div className="bg-black/5 dark:bg-white/10 rounded-full p-2 backdrop-blur-sm">
                    <ArrowUpRight size={20} className="text-black dark:text-white" />
                </div>
            </div>

            <div className="flex flex-col h-full justify-between z-10 relative">
                <div className={`w-12 h-12 rounded-2xl ${app.color} flex items-center justify-center mb-4 shadow-lg`}>
                    <app.icon className="text-white" size={24} />
                </div>

                <div>
                    <p className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">
                        {app.category}
                    </p>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 leading-tight">
                        {app.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-2">
                        {app.description}
                    </p>
                </div>
            </div>

            {/* Halloween Decorations for ID 7 */}
            {app.id === '7' && (
                <>
                    <div className="absolute -top-4 -right-4 text-6xl opacity-20 rotate-12 pointer-events-none select-none">
                        🕸️
                    </div>
                    <div className="absolute bottom-2 right-2 text-4xl opacity-80 pointer-events-none select-none animate-bounce" style={{ animationDuration: '3s' }}>
                        🎃
                    </div>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-to-tr from-orange-500/10 to-purple-900/20 pointer-events-none mix-blend-overlay" />
                </>
            )}

            {/* Subtle gradient overlay for depth */}
            <div className="absolute inset-0 bg-gradient-to-br from-transparent to-black/5 dark:to-black/20 pointer-events-none" />
        </motion.a>
    );
};
