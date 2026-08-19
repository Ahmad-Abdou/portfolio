import React, { useEffect, useState } from 'react';
import { portfolioData, PaperFigure } from '../data/portfolioData';
import { BookOpen, ExternalLink, Award, CheckCircle2, Maximize2, X, ChevronLeft, ChevronRight, Image as ImageIcon } from 'lucide-react';
import { GithubIcon } from './Icons';

export const Publications: React.FC = () => {
  const pub = portfolioData.publications[0];
  const [selectedFigure, setSelectedFigure] = useState<PaperFigure>(pub.figures[0]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (!isModalOpen) return;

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
  }, [isModalOpen]);

  const handleNextFigure = () => {
    const currentIndex = pub.figures.findIndex((f) => f.id === selectedFigure.id);
    const nextIndex = (currentIndex + 1) % pub.figures.length;
    setSelectedFigure(pub.figures[nextIndex]);
  };

  const handlePrevFigure = () => {
    const currentIndex = pub.figures.findIndex((f) => f.id === selectedFigure.id);
    const prevIndex = (currentIndex - 1 + pub.figures.length) % pub.figures.length;
    setSelectedFigure(pub.figures[prevIndex]);
  };

  return (
    <section id="publications" className="py-24 relative z-10 border-t border-slate-800/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-emerald-400 bg-emerald-950/60 border border-emerald-800/50 px-3.5 py-1 rounded-full mb-3 flex items-center gap-1.5">
            <Award className="w-3.5 h-3.5" />
            <span>Research & Publications</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Peer-Reviewed & arXiv Published Research
          </h2>
          <p className="text-slate-400 max-w-2xl mt-3 text-sm sm:text-base">
            Exploring Explainable AI (XAI) algorithms and interactive visual analytics for complex real-world spatio-temporal datasets.
          </p>
        </div>

        {/* Highlighted Publication Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Publication Details */}
          <div className="lg:col-span-5 glass-panel p-8 rounded-3xl border border-slate-800/80 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-mono font-medium">
                  arXiv:2507.22899
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-400 text-xs font-mono">
                  {pub.year}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-cyan-950/50 text-cyan-400 border border-cyan-800/40 text-xs font-mono">
                  {pub.venue}
                </span>
              </div>

              <h3 className="text-2xl font-bold text-white leading-snug hover:text-cyan-400 transition-colors">
                {pub.title}
              </h3>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {pub.description}
              </p>

              {/* Case Studies */}
              <div className="space-y-2 pt-2">
                <span className="text-xs font-mono uppercase tracking-wider text-slate-400 block">
                  Empirical Case Studies Evaluated:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {pub.caseStudies.map((cs) => (
                    <div
                      key={cs}
                      className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800/80 text-xs text-slate-200 flex items-center gap-2"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                      <span>{cs}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Tech Stack & Links */}
            <div className="space-y-4 pt-6 border-t border-slate-800/80">
              <div className="flex flex-wrap gap-1.5">
                {pub.tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs font-mono px-2.5 py-1 rounded-md bg-slate-900/80 border border-slate-800 text-slate-300"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={pub.arxivUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-cyan-600 hover:from-emerald-400 hover:to-cyan-500 text-black font-semibold text-xs sm:text-sm px-5 py-2.5 rounded-xl shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/35 transition-all duration-300"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>View on arXiv</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <a
                  href={pub.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-700/80 text-xs sm:text-sm px-4 py-2.5 rounded-xl transition-all duration-300"
                >
                  <GithubIcon className="w-4 h-4 text-cyan-400" />
                  <span>Thesis Source Code</span>
                </a>
              </div>
            </div>
          </div>

          {/* Paper Figures Gallery & Viewer */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-4">
            {/* Main Active Figure Card */}
            <div className="glass-panel rounded-3xl border border-slate-800/90 overflow-hidden shadow-2xl relative group flex-1 flex flex-col">
              {/* Header Bar */}
              <div className="flex items-center justify-between px-5 py-3 border-b border-slate-800 bg-slate-900/70">
                <div className="flex items-center gap-2">
                  <ImageIcon className="w-4 h-4 text-cyan-400" />
                  <span className="text-xs font-mono font-semibold text-cyan-300">
                    {selectedFigure.tag}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handlePrevFigure}
                    className="p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors"
                    title="Previous Figure"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={handleNextFigure}
                    className="p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors"
                    title="Next Figure"
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className="p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-cyan-400 hover:bg-slate-700 transition-colors"
                    title="Expand High-Res"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Main Image Container */}
              <div
                onClick={() => setIsModalOpen(true)}
                className="relative bg-slate-950/80 p-3 flex items-center justify-center cursor-pointer min-h-[300px] overflow-hidden"
              >
                <img
                  src={selectedFigure.src}
                  alt={selectedFigure.title}
                  className="max-h-[320px] w-auto max-w-full object-contain rounded-lg group-hover:scale-[1.01] transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              </div>

              {/* Figure Caption */}
              <div className="p-4 bg-slate-900/90 border-t border-slate-800 space-y-1">
                <h4 className="text-xs sm:text-sm font-bold text-white">
                  {selectedFigure.title}
                </h4>
                <p className="text-xs text-slate-400 leading-relaxed font-mono">
                  {selectedFigure.caption}
                </p>
              </div>
            </div>

            {/* Thumbnails Navigation Row */}
            <div className="grid grid-cols-5 gap-2 pt-1">
              {pub.figures.map((fig) => (
                <button
                  key={fig.id}
                  onClick={() => setSelectedFigure(fig)}
                  className={`relative rounded-xl border p-1 overflow-hidden transition-all bg-slate-950/80 text-left ${
                    selectedFigure.id === fig.id
                      ? 'border-cyan-400 ring-2 ring-cyan-500/40 bg-cyan-950/20'
                      : 'border-slate-800 opacity-60 hover:opacity-100 hover:border-slate-700'
                  }`}
                >
                  <img
                    src={fig.src}
                    alt={fig.title}
                    className="w-full h-12 object-cover rounded-lg mb-1"
                  />
                  <span className="block text-[10px] font-mono text-slate-300 truncate px-1">
                    {fig.tag.split(' ')[0]}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen High-Res Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-black/90 backdrop-blur-xl animate-fade-in">
          <div className="relative max-w-6xl w-full bg-slate-900 border border-slate-700 rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 text-xs font-mono">
                  {selectedFigure.tag}
                </span>
                <span className="text-sm font-bold text-white hidden sm:inline">
                  {selectedFigure.title}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrevFigure}
                  className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={handleNextFigure}
                  className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Modal Image */}
            <div className="p-4 sm:p-6 flex-1 flex items-center justify-center overflow-auto bg-[#070a12]">
              <img
                src={selectedFigure.src}
                alt={selectedFigure.title}
                className="max-h-[70vh] w-auto max-w-full object-contain rounded-xl shadow-lg"
              />
            </div>

            {/* Modal Caption */}
            <div className="px-6 py-4 bg-slate-950 border-t border-slate-800 text-xs text-slate-300 font-mono">
              {selectedFigure.caption}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
