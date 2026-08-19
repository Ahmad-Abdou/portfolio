import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { Brain, Cpu, Layers, Sparkles, Languages, CheckCircle } from 'lucide-react';

export const About: React.FC = () => {
  const pillars = [
    {
      icon: <Brain className="w-6 h-6 text-cyan-400" />,
      title: 'Applied & Explainable AI (XAI)',
      description:
        'Focusing on interpretable machine learning models, clustering taxonomy, deep neural networks, and LLM-driven interactive agentic pipelines.',
      tags: ['XAI', 'PyTorch', 'Scikit-learn', 'Transformers', 'FastAPI'],
    },
    {
      icon: <Layers className="w-6 h-6 text-violet-400" />,
      title: 'Scientific Data Visualization',
      description:
        'Designing interactive visual analytics tools for complex research datasets, from genomic sequences (GenomeLens) to spatial trajectories (Deck.gl/D3).',
      tags: ['D3.js', 'Gosling.js', 'Deck.gl', 'Plotly', 'Bioinformatics'],
    },
    {
      icon: <Cpu className="w-6 h-6 text-emerald-400" />,
      title: 'Robust Full-Stack Engineering',
      description:
        'Building maintainable, tested software with modern TypeScript, React, Java Spring Boot microservices, REST APIs, and scalable cloud architectures.',
      tags: ['React', 'TypeScript', 'Spring Boot', 'Node.js', 'Docker'],
    },
  ];

  return (
    <section id="about" className="py-24 relative z-10 border-t border-slate-800/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-cyan-400 bg-cyan-950/60 border border-cyan-800/50 px-3.5 py-1 rounded-full mb-3">
            Profile & Philosophy
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Engineering at the Intersection of AI & Research
          </h2>
          <p className="text-slate-400 max-w-2xl mt-3 text-sm sm:text-base">
            Bridging complex algorithmic models with user-centric scientific software tools.
          </p>
        </div>

        {/* 2-Column Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          {/* Main Story */}
          <div className="lg:col-span-7 glass-panel p-8 rounded-3xl border border-slate-800/80 space-y-6">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-cyan-400" />
              <span>Background & Mission</span>
            </h3>

            <p className="text-slate-300 leading-relaxed">
              {portfolioData.personal.bio}
            </p>

            <div className="pt-4 border-t border-slate-800/80 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
              <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800/60">
                <span className="text-slate-500 block mb-1">Current Academic Track:</span>
                <span className="text-slate-200 font-semibold">MSc Computer Science @ Linnaeus Univ</span>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800/60">
                <span className="text-slate-500 block mb-1">Research Infrastructure:</span>
                <span className="text-cyan-300 font-semibold">InfraVis Sweden Application Expert</span>
              </div>
            </div>
          </div>

          {/* Languages & Quick Facts */}
          <div className="lg:col-span-5 space-y-6">
            {/* Languages Card */}
            <div className="glass-panel p-6 rounded-3xl border border-slate-800/80 space-y-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Languages className="w-5 h-5 text-cyan-400" />
                <span>Languages</span>
              </h3>

              <div className="space-y-4 pt-1">
                {portfolioData.languages.map((lang) => (
                  <div key={lang.name} className="space-y-1.5">
                    <div className="flex justify-between text-sm">
                      <span className="font-medium text-slate-200">{lang.name}</span>
                      <span className="text-cyan-400 text-xs font-mono">{lang.proficiency}</span>
                    </div>
                    <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full transition-all duration-1000"
                        style={{ width: `${lang.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Core Values / Work Ethic */}
            <div className="glass-panel p-6 rounded-3xl border border-slate-800/80 space-y-3">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400 font-mono">
                Key Engineering Principles
              </h3>
              <ul className="space-y-2.5 text-xs text-slate-300">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Code designed for testability, continuous integration, and long-term maintainability.</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>Human-in-the-loop Explainable AI (XAI) for scientific credibility.</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-violet-400 shrink-0" />
                  <span>Seamless full-stack pipelines from model backend to interactive canvas frontend.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Pillars Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="glass-panel p-7 rounded-3xl border border-slate-800/80 glass-panel-hover flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="p-3 bg-slate-900/80 border border-slate-800 w-fit rounded-2xl">
                  {pillar.icon}
                </div>
                <h4 className="text-lg font-bold text-white">{pillar.title}</h4>
                <p className="text-sm text-slate-400 leading-relaxed">{pillar.description}</p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-6 mt-4 border-t border-slate-800/60">
                {pillar.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] font-mono px-2.5 py-0.5 rounded-md bg-slate-900/80 border border-slate-800 text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
