import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { ArrowRight, BookOpen, Mail, CheckCircle2 } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

export const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-36 md:pb-28 overflow-hidden">
      {/* Background Glow Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[380px] bg-gradient-to-tr from-cyan-500/20 via-blue-600/15 to-violet-600/20 blur-[130px] pointer-events-none rounded-full" />
      <div className="absolute top-1/3 -left-32 w-80 h-80 bg-emerald-500/10 blur-[100px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center max-w-6xl mx-auto">
          {/* Text Content */}
          <div className="lg:col-span-8 space-y-6 text-center lg:text-left">
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-cyan-500/30 text-xs font-mono backdrop-blur-md shadow-lg shadow-cyan-500/10">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-slate-300">Based in {portfolioData.personal.location}</span>
              <span className="text-slate-600">•</span>
              <span className="text-cyan-400 font-semibold">{portfolioData.personal.status}</span>
            </div>

            {/* Main Headline */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white">
                Hi, I'm <span className="text-gradient font-black">{portfolioData.personal.name}</span>
              </h1>
              <p className="text-xl sm:text-2xl md:text-3xl font-medium text-slate-300">
                Software Engineer specializing in <span className="text-cyan-400">Applied AI</span>, <span className="text-violet-400">XAI</span> & <span className="text-emerald-400">Data Visualization</span>
              </p>
            </div>

            {/* Narrative Summary */}
            <p className="text-base sm:text-lg text-slate-400 max-w-2xl leading-relaxed">
              Building software at the intersection of machine learning and research. Creator of tools for Sweden's national e-science infrastructure (<span className="text-slate-200 font-semibold">InfraVis / GenomeLens</span>) and author of arXiv-published work on trajectory analytics.
            </p>

            {/* Quick Credential Badges */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 pt-1">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-900/70 border border-slate-800 text-xs text-slate-300">
                <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                MSc Computer Science (Linnaeus Univ)
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-900/70 border border-slate-800 text-xs text-slate-300">
                <CheckCircle2 className="w-3.5 h-3.5 text-violet-400" />
                InfraVis Application Expert
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-900/70 border border-slate-800 text-xs text-slate-300">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                arXiv Published Author
              </span>
            </div>

            {/* Action CTAs */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-black font-semibold px-6 py-3 rounded-xl shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-all duration-300 group text-sm"
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#publications"
                className="inline-flex items-center gap-2 bg-slate-900/90 hover:bg-slate-800 text-slate-200 border border-slate-700/80 px-6 py-3 rounded-xl backdrop-blur-md hover:border-cyan-500/50 transition-all duration-300 text-sm"
              >
                <BookOpen className="w-4 h-4 text-cyan-400" />
                <span>Read arXiv Thesis</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 bg-slate-900/50 hover:bg-slate-800/80 text-slate-300 border border-slate-800 px-5 py-3 rounded-xl backdrop-blur-md transition-all duration-300 text-sm"
              >
                <Mail className="w-4 h-4 text-slate-400" />
                <span>Contact Me</span>
              </a>
            </div>
          </div>

          {/* Profile Photo Card */}
          <div className="lg:col-span-4 flex justify-center">
            <div className="relative group">
              {/* Outer Glowing Ring */}
              <div className="absolute -inset-1.5 bg-gradient-to-r from-cyan-500 via-blue-600 to-violet-600 rounded-3xl blur-md opacity-70 group-hover:opacity-100 transition-all duration-500 animate-pulse-slow" />
              
              {/* Card Container */}
              <div className="relative bg-[#0b101b] p-3 rounded-3xl border border-slate-700/70 shadow-2xl backdrop-blur-xl max-w-[290px] sm:max-w-[320px]">
                <div className="overflow-hidden rounded-2xl relative aspect-[3/4] bg-slate-900">
                  <img
                    src={portfolioData.personal.profileImage}
                    alt={portfolioData.personal.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                  {/* Subtle bottom gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090d16] via-transparent to-transparent opacity-80" />
                  
                  {/* Floating Overlay Badge */}
                  <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-slate-950/85 backdrop-blur-md border border-slate-800/80 text-center">
                    <span className="text-xs font-bold text-white block">
                      {portfolioData.personal.name}
                    </span>
                    <span className="text-[11px] font-mono text-cyan-400">
                      Växjö, Sweden
                    </span>
                  </div>
                </div>

                {/* Social Quick Links Bar Under Photo */}
                <div className="flex items-center justify-center gap-3 pt-3">
                  <a
                    href={portfolioData.personal.github}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 transition-colors"
                    aria-label="GitHub Profile"
                  >
                    <GithubIcon className="w-4 h-4" />
                  </a>
                  <a
                    href={portfolioData.personal.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-[#0a66c2] hover:border-slate-700 transition-colors"
                    aria-label="LinkedIn Profile"
                  >
                    <LinkedinIcon className="w-4 h-4" />
                  </a>
                  <a
                    href={`mailto:${portfolioData.personal.email}`}
                    className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-cyan-400 hover:border-slate-700 transition-colors"
                    aria-label="Email"
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 max-w-5xl mx-auto">
          {portfolioData.stats.map((stat) => (
            <div
              key={stat.label}
              className="glass-panel p-5 rounded-2xl border border-slate-800/80 text-center hover:border-cyan-500/30 transition-all duration-300 group"
            >
              <div className="text-3xl sm:text-4xl font-extrabold text-gradient group-hover:scale-105 transition-transform">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm text-slate-400 mt-1 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
