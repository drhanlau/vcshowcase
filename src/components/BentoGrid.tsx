import React from 'react';
import { BentoItem } from './BentoItem';
import { apps } from '../data/apps';
import { motion } from 'framer-motion';

export const BentoGrid: React.FC = () => {
    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-[200px] grid-flow-dense"
            variants={container}
            initial="hidden"
            animate="show"
        >
            {apps.map((app) => (
                <motion.div key={app.id} variants={item} className={
                    app.size === 'medium' ? 'col-span-1 md:col-span-2' :
                        app.size === 'large' ? 'col-span-1 md:col-span-2 row-span-2' : ''
                }>
                    <BentoItem app={app} />
                </motion.div>
            ))}
        </motion.div>
    );
};
