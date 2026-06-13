'use client';

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { Download, ArrowRight } from 'lucide-react';
import { portfolioData } from '@/config/portfolio';

// Dynamic import of particles to disable SSR
const HeroParticles = dynamic(() => import('../HeroParticles'), {
  ssr: false,
  loading: () => <div className="absolute inset-0 -z-10 bg-primary-dark" />,
});

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const roles = portfolioData.roles;
  const period = 2000; // time to wait before delete

  useEffect(() => {
    let ticker = setInterval(() => {
      handleType();
    }, isDeleting ? 40 : 80);

    return () => clearInterval(ticker);
  }, [currentText, isDeleting, roleIndex]);

  const handleType = () => {
    const fullRole = roles[roleIndex];
    if (!isDeleting) {
      setCurrentText(fullRole.substring(0, currentText.length + 1));
      if (currentText === fullRole) {
        setIsDeleting(true);
        // Wait before delete
        clearInterval(tickerTimeout);
      }
    } else {
      setCurrentText(fullRole.substring(0, currentText.length - 1));
      if (currentText === '') {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }
    }
  };

  // Helper variable to handle pause at full string length
  let tickerTimeout: any;
  if (!isDeleting && currentText === roles[roleIndex]) {
    tickerTimeout = setTimeout(() => {
      setIsDeleting(true);
    }, period);
  }

  return (
    <section
      id="home"
      className="relative w-full min-h-screen flex items-center justify-center overflow-hidden px-6 pt-20"
    >
      {/* 3D WebGL Background */}
      <HeroParticles />

      {/* Main Hero Content */}
      <div className="max-w-4xl mx-auto text-center z-10 flex flex-col items-center">
        {/* Availability Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 mb-6 text-xs font-mono tracking-wider text-accent-cyan"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>
          {portfolioData.availability.toUpperCase()}
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-5xl md:text-8xl font-display font-extrabold tracking-tight mb-4"
        >
          Hey, I&apos;m{' '}
          <span className="bg-gradient-to-r from-accent-indigo via-accent-violet to-accent-cyan bg-clip-text text-transparent">
            {portfolioData.name}
          </span>
        </motion.h1>

        {/* Animated Typing Role */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl md:text-3xl font-mono text-text-secondary h-12 mb-8"
        >
          I&apos;m a{' '}
          <span className="text-text-primary border-r-2 border-accent-cyan pr-1 animate-pulse">
            {currentText}
          </span>
        </motion.h2>

        {/* Short Bio */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-md md:text-xl text-text-secondary max-w-xl mb-12 leading-relaxed"
        >
          {portfolioData.bio}
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <a
            href="#projects"
            className="group relative inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-accent-indigo to-accent-violet text-white font-semibold shadow-lg shadow-accent-indigo/25 hover:shadow-accent-indigo/45 transition-all overflow-hidden"
          >
            <span>View Projects</span>
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>

          <a
            href={portfolioData.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border border-white/10 hover:border-accent-cyan hover:bg-white/5 font-semibold text-text-primary transition-all"
          >
            <Download size={18} />
            <span>Download CV</span>
          </a>
        </motion.div>
      </div>

      {/* Background Decorative Blur Orbs */}
      <div className="absolute top-[20%] left-[10%] w-[300px] h-[300px] bg-accent-indigo/10 rounded-full blur-[120px] -z-10 pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-[350px] h-[350px] bg-accent-cyan/10 rounded-full blur-[140px] -z-10 pointer-events-none" />
    </section>
  );
}
