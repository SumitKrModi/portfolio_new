'use client';

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { motion, AnimatePresence } from 'framer-motion';
import { portfolioData, Skill } from '@/config/portfolio';

// Dynamically import WebGL SkillsGalaxy to bypass SSR
const SkillsGalaxy = dynamic(() => import('../SkillsGalaxy'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[320px] md:h-[450px] flex items-center justify-center bg-white/5 rounded-2xl border border-white/5">
      <span className="text-text-secondary font-mono animate-pulse">LOADING GALAXY...</span>
    </div>
  ),
});

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<'languages' | 'frameworks' | 'tools' | 'devops'>('languages');
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const categories = [
    { key: 'languages', label: 'Languages' },
    { key: 'frameworks', label: 'Frameworks' },
    { key: 'tools', label: 'Libraries & Tools' },
    { key: 'devops', label: 'DevOps & Database' },
  ];

  // Get active skills list
  const activeSkills: Skill[] = portfolioData.skills[activeCategory];

  // Generate word labels for the WebGL galaxy
  const galaxyWords = activeSkills.map((s) => s.name);

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-primary-dark">
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col mb-16">
          <span className="text-xs font-mono tracking-widest text-accent-cyan uppercase mb-2">
            03. MY EXPERTISE
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-extrabold text-white">
            Skills & Abilities
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-accent-indigo to-accent-cyan mt-4 rounded-full" />
        </div>

        {/* Categories Tab Selector */}
        <div className="flex flex-wrap gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key as any)}
              className={`px-5 py-3 text-xs md:text-sm font-mono rounded-xl transition-all relative overflow-hidden ${
                activeCategory === cat.key
                  ? 'text-white'
                  : 'bg-white/5 text-text-secondary hover:text-white border border-white/5'
              }`}
            >
              {activeCategory === cat.key && (
                <motion.div
                  layoutId="activeSkillTab"
                  className="absolute inset-0 bg-gradient-to-r from-accent-indigo to-accent-violet -z-10"
                  transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                />
              )}
              {cat.label}
            </button>
          ))}
        </div>

        {/* Content Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Skill Progress Indicators (Left) */}
          <div className="lg:col-span-6 space-y-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                {activeSkills.map((skill, index) => (
                  <div key={skill.name} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="font-semibold text-text-primary">{skill.name}</span>
                      <span className="font-mono text-accent-cyan text-xs">
                        {skill.years} Yrs Exp | {skill.level}%
                      </span>
                    </div>
                    {/* Progress Bar Track */}
                    <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden border border-white/5">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.level}%` }}
                        transition={{ duration: 0.8, delay: index * 0.05, ease: 'easeOut' }}
                        className="h-full bg-gradient-to-r from-accent-indigo via-accent-violet to-accent-cyan rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* WebGL Skills Orbit Cloud (Right) */}
          <div className="lg:col-span-6 flex justify-center items-center">
            <div className="w-full glass-card rounded-2xl p-4 flex flex-col items-center justify-center relative overflow-hidden h-[360px] md:h-[480px]">
              <div className="absolute top-4 left-4 text-[10px] font-mono text-text-secondary tracking-widest uppercase">
                3D Skill Orbit
              </div>
              
              {isClient ? (
                <SkillsGalaxy skillsList={galaxyWords} />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <span className="text-text-secondary font-mono animate-pulse">LOADING GALAXY...</span>
                </div>
              )}

              {/* Decorative Corner Borders */}
              <div className="absolute top-2 left-2 w-3.5 h-3.5 border-t border-l border-white/20 rounded-tl" />
              <div className="absolute bottom-2 right-2 w-3.5 h-3.5 border-b border-r border-white/20 rounded-br" />
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Orbs */}
      <div className="absolute top-[40%] right-[-10%] w-[300px] h-[300px] bg-accent-violet/5 rounded-full blur-[100px] pointer-events-none" />
    </section>
  );
}
