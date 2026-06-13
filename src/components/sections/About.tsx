'use client';

import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { portfolioData } from '@/config/portfolio';

function StatItem({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  useEffect(() => {
    if (isInView) {
      let startTime: number | null = null;
      const duration = 2000; // 2 seconds

      const animate = (timestamp: number) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / duration, 1);
        setCount(Math.floor(progress * value));
        if (progress < 1) {
          requestAnimationFrame(animate);
        } else {
          setCount(value);
        }
      };

      requestAnimationFrame(animate);
    }
  }, [isInView, value]);

  return (
    <div ref={ref} className="text-center p-6 rounded-2xl glass-card relative overflow-hidden group">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent-indigo via-accent-violet to-accent-cyan opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <h3 className="text-4xl md:text-5xl font-display font-extrabold tracking-tight mb-2 text-text-primary">
        {count}
        <span className="text-accent-cyan">{suffix}</span>
      </h3>
      <p className="text-xs md:text-sm font-mono text-text-secondary uppercase tracking-wider">
        {label}
      </p>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Title */}
        <div className="flex flex-col mb-16">
          <span className="text-xs font-mono tracking-widest text-accent-cyan uppercase mb-2">
            01. ABOUT ME
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-extrabold text-white">
            My Journey & Background
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-accent-indigo to-accent-cyan mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          {/* Avatar Area */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden glass-card p-4 group"
            >
              {/* Inner Avatar Graphic */}
              <div className="w-full h-full rounded-xl bg-gradient-to-tr from-accent-indigo/20 via-accent-violet/20 to-accent-cyan/20 border border-white/10 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-radial-[circle_at_center,transparent_40%,#0A0A1A_100%] pointer-events-none" />
                <span className="text-8xl font-display font-black tracking-tighter text-white/15 select-none group-hover:scale-110 transition-transform duration-500">
                  {portfolioData.name[0]}
                  {portfolioData.lastName[0]}
                </span>
                {/* Micro Animated floating lights insideavatar */}
                <div className="absolute top-[20%] left-[30%] w-3 h-3 bg-accent-cyan rounded-full blur-sm animate-pulse" />
                <div className="absolute bottom-[25%] right-[20%] w-4 h-4 bg-accent-indigo rounded-full blur-md animate-pulse" />
              </div>
              {/* Corner Accents */}
              <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-accent-cyan rounded-tl" />
              <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-accent-cyan rounded-br" />
            </motion.div>
          </div>

          {/* Description Text */}
          <div className="lg:col-span-7 space-y-6">
            <motion.h3
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="text-xl md:text-2xl font-semibold text-text-primary"
            >
              Bridging design and code to create immersive digital ecosystems.
            </motion.h3>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              className="text-text-secondary leading-relaxed"
            >
              Over the past 5 years, I have worked as a UI engineer and full-stack developer,
              collaborating with diverse teams to launch high-performance web products.
              My goal is to construct pixel-perfect client portals that are lightning fast,
              accessible, and rich in sensory interactions.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-text-secondary leading-relaxed"
            >
              I specialize in working with modern web architectures like React, Next.js, and Node.js.
              Additionally, my creative coding excursions involve writing custom shader materials,
              composing 3D WebGL meshes, and building scroll-triggered visual progressions.
            </motion.p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {portfolioData.stats.map((stat, idx) => (
            <StatItem
              key={idx}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
