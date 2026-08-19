import React, { useEffect, useState } from 'react';
import { portfolioData, Project } from '../data/portfolioData';
import { FolderGit2, ExternalLink, Sparkles, Layers, Cpu, Database, Activity, Images, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { GithubIcon } from './Icons';

export const Projects: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<'All' | 'AI & ML' | 'Data Viz' | 'Full-Stack'>('All');
  const [activeGalleryProject, setActiveGalleryProject] = useState<Project | null>(null);
  const [galleryIndex, setGalleryIndex] = useState(0);

  useEffect(() => {
    if (!activeGalleryProject) return;

    const previousOverflow = document.body.style.overflow;
    const previousPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPaddingRight;
    };
  }, [activeGalleryProject]);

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

  const openGallery = (project: Project, startIndex = 0) => {
    setActiveGalleryProject(project);
    setGalleryIndex(startIndex);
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

                {/* Interactive AI Live GIF Banner */}
                {project.id === 'interactive-ai' && project.gif && (
                  <div className="rounded-2xl overflow-hidden border border-cyan-500/30 bg-slate-950/80 relative shadow-lg group/media">
                    <div className="absolute top-3 left-3 z-10 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-950/85 backdrop-blur-md border border-cyan-500/40 text-[10px] font-mono text-cyan-300">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                      <span>Live Interaction Demo</span>
                    </div>
                    <img
                      src={project.gif}
                      alt="Interactive AI Live Demo"
                      className="w-full h-48 sm:h-52 object-cover object-top"
                    />
                  </div>
                )}

                {/* GenomeLens Visual Banner with Gallery Button */}
                {project.id === 'genomelens' && project.image && (
                  <div
                    className="rounded-2xl overflow-hidden border border-slate-800/90 bg-slate-950/70 relative group/media cursor-pointer"
                    onClick={() => openGallery(project, 0)}
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-44 object-cover object-top group-hover/media:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent flex items-end p-3.5">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          openGallery(project, 0);
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cyan-500/90 hover:bg-cyan-400 text-black text-xs font-bold shadow-md transition-all"
                      >
                        <Images className="w-3.5 h-3.5" />
                        <span>View 3 Visual Figures & Plots</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* Foodi Visual Banner with Gallery Button */}
                {project.id === 'foodi' && project.image && (
                  <div
                    className="rounded-2xl overflow-hidden border border-slate-800/90 bg-slate-950/70 relative group/media cursor-pointer"
                    onClick={() => openGallery(project, 0)}
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-44 object-cover object-center group-hover/media:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent flex items-end p-3.5">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          openGallery(project, 0);
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cyan-500/90 hover:bg-cyan-400 text-black text-xs font-bold shadow-md transition-all"
                      >
                        <Images className="w-3.5 h-3.5" />
                        <span>View Visual Screenshots & Menu UI</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* Trajectory Visual Analytics Image Banner */}
                {project.id === 'trajectory-xai' && project.image && (
                  <div className="rounded-2xl overflow-hidden border border-slate-800/90 bg-slate-950/70 relative">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-44 object-cover object-top"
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
                  <div className="flex flex-wrap items-center gap-2.5">
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-400 hover:text-cyan-300 bg-cyan-950/40 border border-cyan-800/60 px-3.5 py-2 rounded-xl transition-colors"
                      >
                        <span>{project.id === 'trajectory-xai' ? 'arXiv Paper' : 'Live Platform'}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}

                    {project.gallery && (
                      <button
                        onClick={() => openGallery(project, 0)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-200 hover:text-cyan-300 bg-slate-900 border border-slate-800 hover:border-cyan-500/40 px-3.5 py-2 rounded-xl transition-colors"
                      >
                        <Images className="w-3.5 h-3.5 text-cyan-400" />
                        <span>Visual Gallery</span>
                      </button>
                    )}

                    {/* Foodi Dual Links */}
                    {project.githubFrontend && (
                      <a
                        href={project.githubFrontend}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-white bg-slate-900 border border-slate-800 px-3 py-2 rounded-xl transition-colors"
                      >
                        <GithubIcon className="w-3.5 h-3.5 text-cyan-400" />
                        <span>Frontend</span>
                      </a>
                    )}
                    {project.githubBackend && (
                      <a
                        href={project.githubBackend}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-white bg-slate-900 border border-slate-800 px-3 py-2 rounded-xl transition-colors"
                      >
                        <GithubIcon className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Backend</span>
                      </a>
                    )}

                    {/* Standard GitHub Link */}
                    {project.github && !project.githubFrontend && (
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

      {/* Interactive Project Gallery Modal (for GenomeLens and Foodi) */}
      {activeGalleryProject && activeGalleryProject.gallery && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-black/90 backdrop-blur-xl animate-fade-in">
          <div className="relative max-w-6xl w-full bg-slate-900 border border-slate-700 rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 text-xs font-mono font-semibold">
                  {activeGalleryProject.title} • {activeGalleryProject.gallery[galleryIndex].tag}
                </span>
                <span className="text-sm font-bold text-white hidden sm:inline">
                  {activeGalleryProject.gallery[galleryIndex].title}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() =>
                    setGalleryIndex(
                      (galleryIndex - 1 + activeGalleryProject.gallery!.length) %
                        activeGalleryProject.gallery!.length
                    )
                  }
                  className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white"
                  title="Previous Figure"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() =>
                    setGalleryIndex((galleryIndex + 1) % activeGalleryProject.gallery!.length)
                  }
                  className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white"
                  title="Next Figure"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setActiveGalleryProject(null)}
                  className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white"
                  title="Close Gallery"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Modal Image */}
            <div className="p-4 sm:p-6 flex-1 flex items-center justify-center overflow-auto bg-[#070a12]">
              <img
                src={activeGalleryProject.gallery[galleryIndex].src}
                alt={activeGalleryProject.gallery[galleryIndex].title}
                className="max-h-[65vh] w-auto max-w-full object-contain rounded-xl shadow-2xl"
              />
            </div>

            {/* Modal Footer / Thumbnail Strip & Caption */}
            <div className="px-6 py-4 bg-slate-950 border-t border-slate-800 space-y-3">
              <p className="text-xs text-slate-300 font-mono">
                {activeGalleryProject.gallery[galleryIndex].caption}
              </p>

              {/* Thumbnails */}
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                {activeGalleryProject.gallery.map((item, idx) => (
                  <button
                    key={item.tag}
                    onClick={() => setGalleryIndex(idx)}
                    className={`p-1 rounded-xl border transition-all text-left overflow-hidden bg-slate-900 ${
                      galleryIndex === idx
                        ? 'border-cyan-400 ring-2 ring-cyan-500/40'
                        : 'border-slate-800 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={item.src}
                      alt={item.title}
                      className="w-full h-10 object-cover rounded-lg mb-1"
                    />
                    <span className="block text-[10px] font-mono text-slate-300 truncate px-1">
                      {item.tag}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
