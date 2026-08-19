import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import { Wrench, Search, Sparkles, Code, Cpu, Database, Cloud, Activity } from 'lucide-react';

export const Skills: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const categoryIcons: Record<string, React.ReactNode> = {
    'AI & ML': <Cpu className="w-5 h-5 text-violet-400" />,
    'Data Visualization': <Activity className="w-5 h-5 text-cyan-400" />,
    'Web & Full-Stack': <Code className="w-5 h-5 text-blue-400" />,
    'DevOps & Tools': <Cloud className="w-5 h-5 text-emerald-400" />,
    'Programming Languages': <Database className="w-5 h-5 text-amber-400" />,
  };

  return (
    <section id="skills" className="py-24 relative z-10 border-t border-slate-800/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <span className="text-xs font-mono uppercase tracking-widest text-violet-400 bg-violet-950/60 border border-violet-800/50 px-3.5 py-1 rounded-full mb-3 flex items-center gap-1.5">
            <Wrench className="w-3.5 h-3.5" />
            <span>Technical Capabilities</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Skills & Tech Stack Radar
          </h2>
          <p className="text-slate-400 max-w-2xl mt-3 text-sm sm:text-base">
            Comprehensive skill set across machine learning architectures, scientific visualization tools, and full-stack software development.
          </p>
        </div>

        {/* Quick Search */}
        <div className="max-w-md mx-auto mb-12 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search skill (e.g. PyTorch, React, Gosling.js, Spring Boot, Docker)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-900/80 border border-slate-800 rounded-2xl pl-11 pr-4 py-3 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500/80 focus:ring-1 focus:ring-cyan-500/50 backdrop-blur-md"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="text-xs font-mono text-slate-500 hover:text-slate-300 absolute right-4 top-1/2 -translate-y-1/2"
            >
              Clear
            </button>
          )}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Object.entries(portfolioData.skills).map(([category, items]) => {
            const filteredItems = items.filter((item) =>
              item.toLowerCase().includes(searchTerm.toLowerCase())
            );

            if (searchTerm && filteredItems.length === 0) return null;

            return (
              <div
                key={category}
                className="glass-panel p-6 rounded-3xl border border-slate-800/80 glass-panel-hover flex flex-col justify-between space-y-5"
              >
                <div className="space-y-4">
                  {/* Category Title */}
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-2xl bg-slate-900 border border-slate-800">
                      {categoryIcons[category] || <Sparkles className="w-5 h-5 text-cyan-400" />}
                    </div>
                    <h3 className="font-bold text-white text-base sm:text-lg">
                      {category}
                    </h3>
                  </div>

                  {/* Skills Cloud */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {filteredItems.map((skill) => (
                      <span
                        key={skill}
                        className={`text-xs font-mono px-3 py-1.5 rounded-xl border transition-all duration-200 flex items-center gap-1.5 ${
                          searchTerm && skill.toLowerCase().includes(searchTerm.toLowerCase())
                            ? 'bg-cyan-500/20 text-cyan-200 border-cyan-400 ring-2 ring-cyan-500/30'
                            : 'bg-slate-900/90 text-slate-300 border-slate-800/90 hover:border-cyan-500/40 hover:text-cyan-300'
                        }`}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400/80" />
                        <span>{skill}</span>
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-800/60 flex items-center justify-between text-[11px] font-mono text-slate-400">
                  <span>Verified Experience</span>
                  <span className="text-cyan-400">{filteredItems.length} technologies</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
