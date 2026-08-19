import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { Mail, ArrowUp } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-slate-800/80 bg-[#070a12]/90 backdrop-blur-md py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left info */}
        <div className="flex flex-col items-center md:items-start space-y-1">
          <div className="flex items-center space-x-2 font-mono text-sm text-white font-bold">
            <span className="text-cyan-400">#</span>
            <span>{portfolioData.personal.name}</span>
          </div>
          <p className="text-xs text-slate-400">
            Software Engineer | Applied AI, Explainable AI (XAI) & Scientific Visualization
          </p>
        </div>

        {/* Center Socials */}
        <div className="flex items-center space-x-4">
          <a
            href={portfolioData.personal.github}
            target="_blank"
            rel="noreferrer"
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
            aria-label="GitHub Profile"
          >
            <GithubIcon className="w-4 h-4" />
          </a>
          <a
            href={portfolioData.personal.linkedin}
            target="_blank"
            rel="noreferrer"
            className="p-2 text-slate-400 hover:text-[#0a66c2] hover:bg-slate-800 rounded-lg transition-colors"
            aria-label="LinkedIn Profile"
          >
            <LinkedinIcon className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${portfolioData.personal.email}`}
            className="p-2 text-slate-400 hover:text-cyan-400 hover:bg-slate-800 rounded-lg transition-colors"
            aria-label="Send Email"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>

        {/* Right back to top */}
        <div className="flex items-center space-x-4 text-xs font-mono text-slate-400">
          <span>Ready for GitHub Pages</span>
          <button
            onClick={scrollToTop}
            className="p-2 text-slate-400 hover:text-cyan-400 bg-slate-900 border border-slate-800 rounded-lg hover:border-cyan-500/40 transition-all flex items-center gap-1"
            title="Scroll to Top"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
};
