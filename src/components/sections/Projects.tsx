'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, X, Award } from 'lucide-react';
import { Project, portfolioData } from '@/config/portfolio';

// Individual 3D Hover Card Component
function ProjectCard({ project, onClick }: { project: Project; onClick: () => void }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [hovering, setHovering] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(true);

  useEffect(() => {
    setIsTouchDevice('ontouchstart' in window || navigator.maxTouchPoints > 0);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isTouchDevice || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    // Normalize coordinates to range [-0.5, 0.5]
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setCoords({ x, y });
  };

  // Card rotational transforms based on cursor position
  const rotateX = isTouchDevice ? 0 : coords.y * -20; // max tilt 20 deg
  const rotateY = isTouchDevice ? 0 : coords.x * 20;

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => {
        setHovering(false);
        setCoords({ x: 0, y: 0 });
      }}
      onClick={onClick}
      style={{
        transformStyle: 'preserve-3d',
        transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
      }}
      className="relative flex flex-col justify-between h-96 rounded-2xl glass-card p-6 overflow-hidden cursor-pointer group transition-shadow duration-300 hover:shadow-2xl hover:shadow-accent-indigo/10"
    >
      {/* Background Image with overlay */}
      <div className="absolute inset-0 z-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover opacity-20 group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A1A] via-[#0A0A1A]/70 to-[#0A0A1A]/30" />
      </div>

      {/* Card Header Content */}
      <div className="relative z-10">
        {/* Featured Ribbon / Badge */}
        {project.featured && (
          <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-accent-cyan/15 border border-accent-cyan/30 text-[10px] font-mono tracking-widest text-accent-cyan mb-4">
            <Award size={12} />
            <span>FEATURED</span>
          </div>
        )}

        <h3 className="text-2xl font-display font-extrabold text-white mb-2 group-hover:text-accent-cyan transition-colors">
          {project.title}
        </h3>
        <p className="text-sm text-text-secondary leading-relaxed line-clamp-3">
          {project.shortDescription}
        </p>
      </div>

      {/* Card Footer Content */}
      <div className="relative z-10">
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tech.slice(0, 3).map((t) => (
            <span key={t} className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-white/5 text-text-secondary border border-white/5">
              {t}
            </span>
          ))}
          {project.tech.length > 3 && (
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-white/5 text-text-secondary">
              +{project.tech.length - 3}
            </span>
          )}
        </div>
        <div className="text-xs font-mono text-accent-cyan group-hover:underline flex items-center gap-1">
          Explore Case Study &rarr;
        </div>
      </div>

      {/* Decorative corner glow */}
      <div className="absolute bottom-0 right-0 w-32 h-32 bg-accent-violet/10 rounded-full blur-2xl -z-10 group-hover:bg-accent-violet/25 transition-colors duration-500" />
    </motion.div>
  );
}

// Main Projects Showcase Component
export default function Projects() {
  const [filter, setFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [visibleCount, setVisibleCount] = useState(3); // Start with 3 to demo "Load More"

  const projects = portfolioData.projects;

  // Extract categories for filter bar
  const categories = ['All', 'React', 'Three.js', 'Python', 'Node'];

  // Filter logic
  const filteredProjects = projects.filter((p) => {
    if (filter === 'All') return true;
    return p.tech.includes(filter) || p.category === filter;
  });

  const handleLoadMore = () => {
    setVisibleCount((prev) => Math.min(prev + 3, filteredProjects.length));
  };

  return (
    <section id="projects" className="py-24 relative bg-primary-dark">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col mb-12">
          <span className="text-xs font-mono tracking-widest text-accent-cyan uppercase mb-2">
            02. MY WORK
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-extrabold text-white">
            Featured Projects
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-accent-indigo to-accent-cyan mt-4 rounded-full" />
        </div>

        {/* Categories Filter Bar */}
        <div className="flex flex-wrap gap-2 mb-12 border-b border-white/5 pb-6">
          {categories.map((cat) => {
            const isActive = filter === cat;
            return (
              <button
                key={cat}
                onClick={() => {
                  setFilter(cat);
                  setVisibleCount(3); // Reset pagination on filter change
                }}
                className={`px-4 py-2 text-xs font-mono tracking-wider rounded-lg transition-all ${
                  isActive
                    ? 'bg-accent-indigo text-white shadow-lg shadow-accent-indigo/25'
                    : 'bg-white/5 text-text-secondary hover:text-white border border-white/5'
                }`}
              >
                {cat.toUpperCase()}
              </button>
            );
          })}
        </div>

        {/* Project Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.slice(0, visibleCount).map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <ProjectCard project={project} onClick={() => setSelectedProject(project)} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-20 border border-dashed border-white/10 rounded-2xl">
            <p className="text-text-secondary font-mono">No projects found for the selected stack.</p>
          </div>
        )}

        {/* Load More Button */}
        {filteredProjects.length > visibleCount && (
          <div className="flex justify-center mt-12">
            <button
              onClick={handleLoadMore}
              className="px-6 py-3 rounded-xl border border-white/10 hover:border-accent-cyan hover:bg-white/5 font-semibold text-text-primary transition-all font-mono text-sm"
            >
              LOAD MORE
            </button>
          </div>
        )}
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-primary-dark/90 backdrop-blur-md overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="relative w-full max-w-3xl glass-card rounded-2xl p-6 md:p-8 overflow-hidden my-8 max-h-[90vh] overflow-y-auto"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 p-2 rounded-lg bg-white/5 hover:bg-white/10 text-text-secondary hover:text-white transition-all z-20"
                aria-label="Close modal"
              >
                <X size={20} />
              </button>

              {/* Cover Image */}
              <div className="w-full h-48 md:h-64 rounded-xl overflow-hidden mb-6 relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-dark via-transparent to-transparent" />
              </div>

              {/* Title & Category */}
              <div className="mb-6">
                <span className="text-xs font-mono text-accent-cyan uppercase tracking-wider">
                  {selectedProject.category}
                </span>
                <h3 className="text-3xl font-display font-extrabold text-white mt-1">
                  {selectedProject.title}
                </h3>
              </div>

              {/* Project Metrics */}
              <div className="grid grid-cols-3 gap-4 mb-6 p-4 rounded-xl bg-white/5 border border-white/5">
                {selectedProject.metrics.map((metric) => (
                  <div key={metric.label} className="text-center">
                    <p className="text-[10px] font-mono text-text-secondary uppercase tracking-wider mb-1">
                      {metric.label}
                    </p>
                    <p className="text-sm md:text-base font-semibold text-white">
                      {metric.value}
                    </p>
                  </div>
                ))}
              </div>

              {/* Narrative Content */}
              <div className="space-y-4 text-text-secondary leading-relaxed text-sm md:text-base mb-8">
                <p>{selectedProject.description}</p>
              </div>

              {/* Technology Tags */}
              <div className="mb-8">
                <p className="text-xs font-mono text-text-primary mb-3">TECHNOLOGIES USED</p>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs font-mono px-3 py-1 rounded-lg bg-white/5 border border-white/5 text-text-secondary"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 border-t border-white/5 pt-6">
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-grow inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-accent-indigo to-accent-violet text-white font-semibold shadow-lg shadow-accent-indigo/25 transition-all text-sm"
                >
                  <ExternalLink size={16} />
                  <span>Launch Live App</span>
                </a>
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-white/10 hover:border-accent-cyan hover:bg-white/5 font-semibold text-text-primary transition-all text-sm"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                    <path d="M9 18c-4.51 2-5-2-7-2" />
                  </svg>
                  <span>View Code</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
