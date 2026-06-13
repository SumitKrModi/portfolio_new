'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Calendar, Briefcase, Award } from 'lucide-react';
import { portfolioData } from '@/config/portfolio';

export default function Experience() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    // Register ScrollTrigger plugin
    gsap.registerPlugin(ScrollTrigger);

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return; // Disable GSAP animation if reduced motion is preferred
    }

    // Animate central timeline growth line
    if (lineRef.current) {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 30%',
            end: 'bottom 70%',
            scrub: true,
          },
        }
      );
    }

    // Animate timeline entries as they slide in
    cardsRef.current.forEach((card, idx) => {
      if (card) {
        gsap.fromTo(
          card,
          {
            opacity: 0,
            x: idx % 2 === 0 ? -40 : 40,
            scale: 0.95,
          },
          {
            opacity: 1,
            x: 0,
            scale: 1,
            duration: 0.6,
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              end: 'top 55%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    });
  }, []);

  return (
    <section id="experience" ref={sectionRef} className="py-24 relative overflow-hidden bg-primary-dark">
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col mb-16">
          <span className="text-xs font-mono tracking-widest text-accent-cyan uppercase mb-2">
            04. EDUCATION
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-extrabold text-white">
            Education & Achievements
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-accent-indigo to-accent-cyan mt-4 rounded-full" />
        </div>

        {/* Timeline Layout */}
        <div className="relative min-h-[500px] mb-24">
          {/* Vertical Central Line (visible on desktop) */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-white/5 transform md:-translate-x-1/2 -z-10" />
          <div
            ref={lineRef}
            className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-accent-indigo via-accent-violet to-accent-cyan transform md:-translate-x-1/2 origin-top -z-10"
          />

          {/* Timeline Items */}
          <div className="space-y-12">
            {portfolioData.experience.map((exp, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div
                  key={exp.id}
                  ref={(el) => {
                    cardsRef.current[idx] = el;
                  }}
                  className={`flex flex-col md:flex-row relative ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline central dot */}
                  <div className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full bg-accent-cyan border-[3px] border-primary-dark transform -translate-x-1.5 md:-translate-x-2 z-10 top-6" />

                  {/* Spacer Column (Desktop) */}
                  <div className="hidden md:block w-1/2" />

                  {/* Timeline Card */}
                  <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-8">
                    <div className="glass-card rounded-2xl p-6 relative overflow-hidden group hover:border-accent-indigo/30 transition-all duration-300">
                      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent-indigo to-accent-violet opacity-0 group-hover:opacity-100 transition-opacity" />

                      {/* Header */}
                      <div className="flex justify-between items-start gap-4 flex-wrap mb-4">
                        <div>
                          <h3 className="text-xl font-semibold text-white group-hover:text-accent-cyan transition-colors">
                            {exp.role}
                          </h3>
                          <p className="text-sm font-mono text-text-secondary">{exp.company}</p>
                        </div>
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/5 text-xs font-mono text-text-secondary">
                          <Calendar size={12} />
                          <span>{exp.period}</span>
                        </div>
                      </div>

                      {/* Description Bullet Items */}
                      <ul className="space-y-2 mb-6 text-sm text-text-secondary">
                        {exp.description.map((bullet, bIdx) => (
                          <li key={bIdx} className="list-disc list-inside leading-relaxed">
                            {bullet}
                          </li>
                        ))}
                      </ul>

                      {/* Technical Tags utilized */}
                      <div className="flex flex-wrap gap-2">
                        {exp.skills.map((skill) => (
                          <span
                            key={skill}
                            className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 border border-white/5 text-text-secondary"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Achievements Grid */}
        <div>
          <h3 className="text-2xl font-display font-extrabold text-white mb-8 text-center md:text-left flex items-center justify-center md:justify-start gap-2">
            <Award className="text-accent-cyan" />
            <span>Honors & Achievements</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {portfolioData.achievements.map((ach) => (
              <div
                key={ach.id}
                className="glass-card rounded-2xl p-6 border border-white/5 hover:border-white/10 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-[10px] font-mono text-accent-cyan uppercase tracking-wider">
                      {ach.issuer}
                    </span>
                    <span className="text-[10px] font-mono text-text-secondary">
                      {ach.date}
                    </span>
                  </div>
                  <h4 className="text-lg font-bold text-white mb-2">{ach.title}</h4>
                  <p className="text-xs md:text-sm text-text-secondary leading-relaxed">
                    {ach.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Decorative Orbs */}
      <div className="absolute bottom-[10%] left-[-10%] w-[350px] h-[350px] bg-accent-cyan/5 rounded-full blur-[140px] pointer-events-none" />
    </section>
  );
}
