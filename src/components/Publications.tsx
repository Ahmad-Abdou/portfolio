import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { TrajectoryVisualizer } from './TrajectoryVisualizer';
import { BookOpen, ExternalLink, Award, FileCode, CheckCircle2 } from 'lucide-react';

export const Publications: React.FC = () => {
  const pub = portfolioData.publications[0];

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
          <div className="lg:col-span-6 glass-panel p-8 rounded-3xl border border-slate-800/80 flex flex-col justify-between space-y-6">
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

              <div className="flex items-center gap-3 pt-2">
                <a
                  href={pub.arxivUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-cyan-600 hover:from-emerald-400 hover:to-cyan-500 text-black font-semibold text-xs sm:text-sm px-5 py-2.5 rounded-xl shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/35 transition-all duration-300"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>View Paper on arXiv</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <a
                  href="https://github.com/Ahmad-abdou"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-700/80 text-xs sm:text-sm px-4 py-2.5 rounded-xl transition-all duration-300"
                >
                  <FileCode className="w-4 h-4 text-cyan-400" />
                  <span>Source / Thesis Artifacts</span>
                </a>
              </div>
            </div>
          </div>

          {/* Interactive Simulation Widget */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="space-y-2 mb-3">
              <span className="text-xs font-mono text-cyan-400 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                Live Thesis Artifact Simulator
              </span>
              <p className="text-xs text-slate-400">
                Interactive demonstration of taxonomy clustering across multi-trajectory coordinate streams.
              </p>
            </div>
            <TrajectoryVisualizer />
          </div>
        </div>
      </div>
    </section>
  );
};
