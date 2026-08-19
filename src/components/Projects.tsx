import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import { FolderGit2, ExternalLink, Sparkles, Layers, Cpu, Database, Activity } from 'lucide-react';
import { GithubIcon } from './Icons';

export const Projects: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<'All' | 'AI & ML' | 'Data Viz' | 'Full-Stack'>('All');

  const filteredProjects = portfolioData.projects.filter((p) => {
    if (activeFilter === 'All') return true;
    return p.category === activeFilter;
  });

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'AI & ML':
        return <Cpu className="w-4 h-4 text-violet-400" />;
      case 'Data Viz':
        return <Activity className="w-4 h-4 text-cyan-400" />;
      case 'Full-Stack':
        return <Database className="w-4 h-4 text-emerald-400" />;
      default:
        return <Layers className="w-4 h-4 text-slate-400" />;
    }
  };

  return (
    <section id="projects" className="py-24 relative z-10 border-t border-slate-800/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <span className="text-xs font-mono uppercase tracking-widest text-cyan-400 bg-cyan-950/60 border border-cyan-800/50 px-3.5 py-1 rounded-full mb-3 flex items-center gap-1.5">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>Featured Software Engineering</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Projects & Research Tools
          </h2>
          <p className="text-slate-400 max-w-2xl mt-3 text-sm sm:text-base">
            From national scientific research platforms deployed across Sweden to full-stack microservice systems and AI interfaces.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center justify-center gap-2 mb-12 flex-wrap">
          {(['All', 'AI & ML', 'Data Viz', 'Full-Stack'] as const).map((category) => (
            <button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-300 ${
                activeFilter === category
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-black font-semibold shadow-md shadow-cyan-500/25'
                  : 'bg-slate-900/60 text-slate-400 hover:text-slate-200 border border-slate-800/80 hover:border-slate-700'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="glass-panel rounded-3xl border border-slate-800/80 p-7 glass-panel-hover flex flex-col justify-between space-y-6 relative overflow-hidden group"
            >
              {/* Subtle Ambient Glow */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 blur-3xl rounded-full pointer-events-none group-hover:bg-cyan-500/10 transition-colors" />

              <div className="space-y-4">
                {/* Header */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="p-2 rounded-xl bg-slate-900/80 border border-slate-800">
                      {getCategoryIcon(project.category)}
                    </span>
                    <span className="text-xs font-mono text-cyan-400 font-medium">
                      {project.category}
                    </span>
                  </div>
                  <span className="text-xs font-mono text-slate-500 px-2.5 py-0.5 bg-slate-900/60 rounded-md border border-slate-800/60">
                    {project.year}
                  </span>
                </div>

                {/* Optional Project Screenshot / Banner */}
                {project.image && (
                  <div className="rounded-2xl overflow-hidden border border-slate-800/90 bg-slate-950/70 aspect-[16/9] max-h-48 flex items-center justify-center">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                )}

                {/* Title & Tagline */}
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-cyan-400 transition-colors flex items-center gap-2">
                    <span>{project.title}</span>
                    {project.featured && (
                      <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded-full bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
                        Featured
                      </span>
                    )}
                  </h3>
                  <p className="text-xs sm:text-sm text-cyan-400/90 font-medium mt-1">
                    {project.tagline}
                  </p>
                </div>

                {/* Description */}
                <p className="text-sm text-slate-300 leading-relaxed">
                  {project.description}
                </p>

                {/* Impact / Highlights */}
                {project.impact && (
                  <div className="p-3 rounded-xl bg-cyan-950/30 border border-cyan-900/50 text-xs text-cyan-200 flex items-start gap-2">
                    <Sparkles className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>{project.impact}</span>
                  </div>
                )}

                {/* Metrics */}
                {project.metrics && (
                  <div className="grid grid-cols-3 gap-2 pt-1">
                    {project.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800/60 text-center"
                      >
                        <span className="block text-xs sm:text-sm font-bold text-slate-200">
                          {metric.value}
                        </span>
                        <span className="text-[10px] text-slate-400 font-mono">
                          {metric.label}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Footer Tech Stack & Links */}
              <div className="space-y-4 pt-4 border-t border-slate-800/80">
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="text-[11px] font-mono px-2.5 py-0.5 rounded-md bg-slate-900/90 border border-slate-800 text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-2">
                  <div className="flex items-center gap-3">
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-400 hover:text-cyan-300 bg-cyan-950/40 border border-cyan-800/60 px-3.5 py-2 rounded-xl transition-colors"
                      >
                        <span>{project.id === 'trajectory-xai' ? 'View Paper' : 'Live Platform'}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-white bg-slate-900 border border-slate-800 px-3.5 py-2 rounded-xl transition-colors"
                      >
                        <GithubIcon className="w-3.5 h-3.5" />
                        <span>Code Repository</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
