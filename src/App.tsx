import React, { useState } from 'react';
import { BackgroundParticles } from './components/BackgroundParticles';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Publications } from './components/Publications';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Skills } from './components/Skills';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { TerminalWidget } from './components/TerminalWidget';
import { Terminal } from 'lucide-react';

export const App: React.FC = () => {
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 relative selection:bg-cyan-500 selection:text-black">
      {/* Background Interactive Particles Canvas */}
      <BackgroundParticles />

      {/* Navigation */}
      <Navbar onOpenTerminal={() => setIsTerminalOpen(true)} />

      {/* Main Content Sections */}
      <main className="relative z-10">
        <Hero />
        <About />
        <Publications />
        <Projects />
        <Experience />
        <Skills />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Interactive Terminal Trigger */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={() => setIsTerminalOpen(true)}
          className="group flex items-center gap-2.5 bg-slate-900/90 hover:bg-slate-800 text-cyan-400 border border-cyan-500/40 hover:border-cyan-400 px-4 py-3 rounded-2xl shadow-xl shadow-cyan-500/10 hover:shadow-cyan-500/25 backdrop-blur-xl transition-all duration-300 transform hover:-translate-y-1"
          title="Open Ahmad's Interactive Terminal CLI"
        >
          <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
          <Terminal className="w-4 h-4" />
          <span className="text-xs font-mono font-bold text-slate-200 group-hover:text-cyan-300">
            CLI Console
          </span>
        </button>
      </div>

      {/* Interactive Terminal Modal */}
      <TerminalWidget
        isOpen={isTerminalOpen}
        onClose={() => setIsTerminalOpen(false)}
      />
    </div>
  );
};

export default App;
