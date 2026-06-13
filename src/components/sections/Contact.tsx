'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import confetti from 'canvas-confetti';
import { Mail, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { portfolioData } from '@/config/portfolio';

// Zod schema for form validation
const contactSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  subject: z.string().min(3, { message: 'Subject must be at least 3 characters.' }),
  message: z.string().min(10, { message: 'Message must be at least 10 characters.' }),
  honeypot: z.string().optional(), // Honeypot field to trap bots
});

type ContactFormValues = z.infer<typeof contactSchema>;

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'success' | 'error' | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      subject: '',
      message: '',
      honeypot: '',
    },
  });

  const onSubmit = async (data: ContactFormValues) => {
    setIsSubmitting(true);
    setSubmitStatus(null);

    // Honeypot check - silently ignore bots
    if (data.honeypot) {
      console.log('Bot detected via honeypot.');
      setTimeout(() => {
        setIsSubmitting(false);
        setSubmitStatus('success');
        reset();
      }, 1000);
      return;
    }

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setSubmitStatus('success');
        // Trigger canvas confetti celebration burst
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#4F46E5', '#7C3AED', '#06B6D4'],
        });
        reset();
      } else {
        setSubmitStatus('error');
      }
    } catch (err) {
      console.error('Contact submission error:', err);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-primary-dark">
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col mb-16">
          <span className="text-xs font-mono tracking-widest text-accent-cyan uppercase mb-2">
            05. CONNECT
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-extrabold text-white">
            Get In Touch
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-accent-indigo to-accent-cyan mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Info Card / Links (Left) */}
          <div className="lg:col-span-5 space-y-8">
            <div className="glass-card rounded-2xl p-8 relative overflow-hidden">
              <h3 className="text-2xl font-semibold text-white mb-4">Let&apos;s build something great.</h3>
              <p className="text-text-secondary leading-relaxed mb-8">
                I am currently open to new contract opportunities, full-time engineering roles, and exciting collaborations. Drop me a line, and let&apos;s talk details.
              </p>

              <div className="space-y-4">
                <a
                  href={portfolioData.socials.email}
                  className="flex items-center gap-4 text-text-secondary hover:text-accent-cyan transition-colors group"
                >
                  <div className="p-3.5 rounded-xl bg-white/5 border border-white/5 group-hover:bg-accent-cyan/15 group-hover:border-accent-cyan/30 transition-all">
                    <Mail size={20} className="text-accent-cyan" />
                  </div>
                  <div>
                    <p className="text-[10px] font-mono tracking-widest uppercase">EMAIL DIRECTLY</p>
                    <p className="text-sm font-semibold text-white">{portfolioData.socials.email.replace('mailto:', '')}</p>
                  </div>
                </a>
              </div>
            </div>

            {/* Social media connections */}
            <div className="grid grid-cols-2 gap-4">
              <a
                href={portfolioData.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-grow inline-flex justify-center items-center gap-2 py-4 rounded-xl glass-card text-text-secondary hover:text-white hover:border-white/20 transition-all"
              >
                <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                  <path d="M9 18c-4.51 2-5-2-7-2" />
                </svg>
                <span className="text-xs font-mono">GITHUB</span>
              </a>
              <a
                href={portfolioData.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-grow inline-flex justify-center items-center gap-2 py-4 rounded-xl glass-card text-text-secondary hover:text-white hover:border-white/20 transition-all"
              >
                <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
                <span className="text-xs font-mono">LINKEDIN</span>
              </a>
              <a
                href={portfolioData.socials.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-grow inline-flex justify-center items-center gap-2 py-4 rounded-xl glass-card text-text-secondary hover:text-white hover:border-white/20 transition-all"
              >
                <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
                </svg>
                <span className="text-xs font-mono">TWITTER</span>
              </a>
              <a
                href={portfolioData.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-grow inline-flex justify-center items-center gap-2 py-4 rounded-xl glass-card text-text-secondary hover:text-white hover:border-white/20 transition-all"
              >
                <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                </svg>
                <span className="text-xs font-mono">INSTAGRAM</span>
              </a>
            </div>
          </div>

          {/* Form Card (Right) */}
          <div className="lg:col-span-7">
            <div className="glass-card rounded-2xl p-6 md:p-8">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                
                {/* Honeypot Field (invisible to users) */}
                <input
                  type="text"
                  className="hidden"
                  autoComplete="off"
                  {...register('honeypot')}
                />

                {/* Grid Inputs (Name & Email) */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name Input */}
                  <div className="flex flex-col space-y-1">
                    <label htmlFor="name" className="text-xs font-mono text-text-secondary">
                      YOUR NAME
                    </label>
                    <input
                      id="name"
                      type="text"
                      placeholder="e.g. John Smith"
                      className="px-4 py-3 bg-white/5 border border-white/5 rounded-xl text-white placeholder-text-secondary/30 focus:outline-none focus:border-accent-cyan/50 text-sm"
                      {...register('name')}
                    />
                    {errors.name && (
                      <span className="text-xs text-rose-500 font-mono flex items-center gap-1 mt-1">
                        <AlertCircle size={12} /> {errors.name.message}
                      </span>
                    )}
                  </div>

                  {/* Email Input */}
                  <div className="flex flex-col space-y-1">
                    <label htmlFor="email" className="text-xs font-mono text-text-secondary">
                      EMAIL ADDRESS
                    </label>
                    <input
                      id="email"
                      type="email"
                      placeholder="you@example.com"
                      className="px-4 py-3 bg-white/5 border border-white/5 rounded-xl text-white placeholder-text-secondary/30 focus:outline-none focus:border-accent-cyan/50 text-sm"
                      {...register('email')}
                    />
                    {errors.email && (
                      <span className="text-xs text-rose-500 font-mono flex items-center gap-1 mt-1">
                        <AlertCircle size={12} /> {errors.email.message}
                      </span>
                    )}
                  </div>
                </div>

                {/* Subject Input */}
                <div className="flex flex-col space-y-1">
                  <label htmlFor="subject" className="text-xs font-mono text-text-secondary">
                    SUBJECT
                  </label>
                  <input
                    id="subject"
                    type="text"
                    placeholder="Project Inquiry / Collaboration"
                    className="px-4 py-3 bg-white/5 border border-white/5 rounded-xl text-white placeholder-text-secondary/30 focus:outline-none focus:border-accent-cyan/50 text-sm"
                    {...register('subject')}
                  />
                  {errors.subject && (
                    <span className="text-xs text-rose-500 font-mono flex items-center gap-1 mt-1">
                      <AlertCircle size={12} /> {errors.subject.message}
                    </span>
                  )}
                </div>

                {/* Message Input */}
                <div className="flex flex-col space-y-1">
                  <label htmlFor="message" className="text-xs font-mono text-text-secondary">
                    MESSAGE CONTENT
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    placeholder="Describe your project, timeline, and goals..."
                    className="px-4 py-3 bg-white/5 border border-white/5 rounded-xl text-white placeholder-text-secondary/30 focus:outline-none focus:border-accent-cyan/50 text-sm resize-none"
                    {...register('message')}
                  />
                  {errors.message && (
                    <span className="text-xs text-rose-500 font-mono flex items-center gap-1 mt-1">
                      <AlertCircle size={12} /> {errors.message.message}
                    </span>
                  )}
                </div>

                {/* Action Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-accent-indigo to-accent-violet text-white font-semibold flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-accent-indigo/25 transition-all text-sm cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span className="font-mono text-xs animate-pulse">SENDING MESSAGE...</span>
                  ) : (
                    <>
                      <Send size={16} />
                      <span>Send Message</span>
                    </>
                  )}
                </button>

                {/* Submit Feedback banners */}
                {submitStatus === 'success' && (
                  <div className="flex items-center gap-2 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-semibold">
                    <CheckCircle2 size={16} />
                    <span>Message sent successfully! Confetti is in the air.</span>
                  </div>
                )}
                {submitStatus === 'error' && (
                  <div className="flex items-center gap-2 p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-sm font-semibold">
                    <AlertCircle size={16} />
                    <span>Oops, something went wrong. Please try again later.</span>
                  </div>
                )}

              </form>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
