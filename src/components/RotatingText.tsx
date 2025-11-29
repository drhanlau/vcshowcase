import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const words = [
    {
        text: "Crafted with Intention.",
        gradient: "from-blue-500 to-purple-600"
    },
    {
        text: "Designed for Focus.",
        gradient: "from-emerald-500 to-teal-600"
    },
    {
        text: "Built for Speed.",
        gradient: "from-orange-500 to-red-600"
    },
    {
        text: "Engineered for You.",
        gradient: "from-pink-500 to-rose-600"
    }
];

export const RotatingText: React.FC = () => {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setIndex((prev) => (prev + 1) % words.length);
        }, 3000);
        return () => clearInterval(timer);
    }, []);

    const currentWord = words[index];
    // Split text into prefix and highlighted suffix (last word)
    const textParts = currentWord.text.split(' ');
    const suffix = textParts.pop();
    const prefix = textParts.join(' ');

    return (
        <div className="h-20 md:h-24 overflow-hidden flex items-center">
            <AnimatePresence mode="wait">
                <motion.h1
                    key={index}
                    initial={{ y: 40, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -40, opacity: 0 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className="text-5xl md:text-6xl font-bold tracking-tight text-gray-900 dark:text-white"
                >
                    {prefix} <span className={`text-transparent bg-clip-text bg-gradient-to-r ${currentWord.gradient}`}>{suffix}</span>
                </motion.h1>
            </AnimatePresence>
        </div>
    );
};
