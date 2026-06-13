'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { portfolioData } from '@/config/portfolio';

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  const initials = (portfolioData.name.charAt(0) + (portfolioData.lastName ? portfolioData.lastName.charAt(0) : '')).toUpperCase();

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setIsLoading(false), 500);
          return 100;
        }
        // Increment randomly for natural feel
        const diff = Math.floor(Math.random() * 15) + 5;
        return Math.min(prev + diff, 100);
      });
    }, 80);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-primary-dark text-white select-none"
        >
          <div className="relative w-64 md:w-80 flex flex-col items-center">
            {/* Title / Initials */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="text-4xl md:text-5xl font-display font-bold tracking-wider mb-8 bg-gradient-to-r from-accent-indigo via-accent-violet to-accent-cyan bg-clip-text text-transparent"
            >
              {initials}
            </motion.div>

            {/* Progress Bar Container */}
            <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden mb-4 relative border border-white/5">
              <motion.div
                initial={{ width: '0%' }}
                animate={{ width: `${progress}%` }}
                transition={{ ease: 'easeOut' }}
                className="h-full bg-gradient-to-r from-accent-indigo via-accent-violet to-accent-cyan"
              />
            </div>

            {/* Percentage Text */}
            <div className="flex justify-between w-full text-xs font-mono text-text-secondary">
              <span>INITIALIZING PORTFOLIO</span>
              <span>{progress}%</span>
            </div>
          </div>

          {/* Glowing blur background */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accent-violet/10 rounded-full blur-3xl -z-10 pointer-events-none" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
