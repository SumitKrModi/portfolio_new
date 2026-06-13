import { portfolioData } from '@/config/portfolio';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-primary-dark border-t border-white/5 py-8 text-center text-sm text-text-secondary">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          &copy; {currentYear} {portfolioData.name} {portfolioData.lastName}. All rights reserved.
        </div>
        <div className="flex gap-6">
          <a
            href={portfolioData.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent-cyan transition-colors"
          >
            GitHub
          </a>
          <a
            href={portfolioData.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent-indigo transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={portfolioData.socials.twitter}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent-violet transition-colors"
          >
            X / Twitter
          </a>
          <a
            href={portfolioData.socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-pink-500 transition-colors"
          >
            Instagram
          </a>
        </div>
      </div>
    </footer>
  );
}
