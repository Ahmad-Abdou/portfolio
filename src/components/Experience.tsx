import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import { Briefcase, GraduationCap, Calendar, MapPin, CheckCircle2, ChevronRight } from 'lucide-react';

export const Experience: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'work' | 'education'>('work');

  return (
    <section id="experience" className="py-24 relative z-10 border-t border-slate-800/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <span className="text-xs font-mono uppercase tracking-widest text-cyan-400 bg-cyan-950/60 border border-cyan-800/50 px-3.5 py-1 rounded-full mb-3 flex items-center gap-1.5">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Career & Academic Journey</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Experience & Education
          </h2>
          <p className="text-slate-400 max-w-2xl mt-3 text-sm sm:text-base">
            Professional track record across research institutions, university teaching, and software engineering.
          </p>
        </div>

        {/* Tab Toggle */}
        <div className="flex justify-center mb-12">
          <div className="bg-slate-900/90 p-1.5 rounded-2xl border border-slate-800 flex gap-2">
            <button
              onClick={() => setActiveTab('work')}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                activeTab === 'work'
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-black font-semibold shadow-md shadow-cyan-500/20'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Briefcase className="w-4 h-4" />
              <span>Work Experience</span>
            </button>
            <button
              onClick={() => setActiveTab('education')}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                activeTab === 'education'
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-black font-semibold shadow-md shadow-cyan-500/20'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <GraduationCap className="w-4 h-4" />
              <span>Education & Research</span>
            </button>
          </div>
        </div>

        {/* Timeline Content */}
        <div className="max-w-4xl mx-auto space-y-8">
          {activeTab === 'work' ? (
            <div className="space-y-6">
              {portfolioData.experience.map((exp) => (
                <div
                  key={exp.role + exp.period}
                  className="glass-panel p-7 sm:p-8 rounded-3xl border border-slate-800/80 glass-panel-hover relative overflow-hidden"
                >
                  {/* Timeline indicator badge */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
                      <span className="text-lg sm:text-xl font-bold text-white">
                        {exp.role}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs font-mono text-cyan-400 bg-cyan-950/40 border border-cyan-800/50 px-3 py-1 rounded-full">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{exp.period}</span>
                    </div>
                  </div>

                  <div className="text-sm font-semibold text-cyan-300 mb-4 flex items-center gap-2">
                    <span>{exp.organization}</span>
                    {exp.location && (
                      <span className="text-xs text-slate-500 font-mono flex items-center gap-1">
                        • <MapPin className="w-3 h-3" /> {exp.location}
                      </span>
                    )}
                  </div>

                  <p className="text-slate-300 text-sm leading-relaxed mb-5">
                    {exp.description}
                  </p>

                  {/* Achievements */}
                  <div className="space-y-2 mb-6">
                    {exp.achievements.map((item) => (
                      <div key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech stack */}
                  <div className="pt-4 border-t border-slate-800/80 flex flex-wrap gap-1.5">
                    {exp.tech.map((t) => (
                      <span
                        key={t}
                        className="text-xs font-mono px-2.5 py-0.5 rounded-md bg-slate-900/80 border border-slate-800 text-slate-400"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-6">
              {portfolioData.education.map((edu) => (
                <div
                  key={edu.degree}
                  className="glass-panel p-7 sm:p-8 rounded-3xl border border-slate-800/80 glass-panel-hover relative"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-violet-400" />
                      <span className="text-lg sm:text-xl font-bold text-white">
                        {edu.degree}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs font-mono text-violet-400 bg-violet-950/40 border border-violet-800/50 px-3 py-1 rounded-full">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{edu.period}</span>
                    </div>
                  </div>

                  <div className="text-sm font-semibold text-violet-300 mb-4 flex items-center gap-2">
                    <span>{edu.institution}</span>
                    <span className="text-xs text-slate-500 font-mono flex items-center gap-1">
                      • <MapPin className="w-3 h-3" /> {edu.location}
                    </span>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-slate-900/60 border border-slate-800/80 mb-4 space-y-1">
                    <span className="text-xs font-mono text-slate-400 uppercase tracking-wider block">
                      Curriculum & Focus Areas:
                    </span>
                    <p className="text-xs sm:text-sm text-slate-200 font-medium">
                      {edu.focus}
                    </p>
                  </div>

                  {edu.highlight && (
                    <div className="flex items-center gap-2 text-xs text-cyan-400 font-mono">
                      <ChevronRight className="w-3.5 h-3.5" />
                      <span>{edu.highlight}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
