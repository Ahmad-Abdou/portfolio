import React, { useState, useRef, useEffect } from 'react';
import { portfolioData } from '../data/portfolioData';
import { Terminal as TerminalIcon, X, CornerDownLeft } from 'lucide-react';

interface TerminalWidgetProps {
  isOpen: boolean;
  onClose: () => void;
}

interface CommandHistory {
  command: string;
  output: React.ReactNode;
}

export const TerminalWidget: React.FC<TerminalWidgetProps> = ({ isOpen, onClose }) => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<CommandHistory[]>([
    {
      command: 'welcome',
      output: (
        <div className="space-y-1 text-slate-300">
          <p className="text-cyan-400 font-bold">
            Welcome to Ahmad Abdou's Interactive Terminal CLI v1.0.0
          </p>
          <p className="text-slate-400 text-xs">
            Type <span className="text-emerald-400 font-mono">help</span> to see available commands or click quick suggestions below.
          </p>
        </div>
      ),
    },
  ]);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [history]);

  const handleCommand = (cmdStr: string) => {
    const cmd = cmdStr.trim().toLowerCase();
    let response: React.ReactNode = null;

    switch (cmd) {
      case 'help':
        response = (
          <div className="grid grid-cols-2 gap-2 text-xs py-1">
            <div><span className="text-cyan-400 font-mono font-semibold">bio</span>: Summary & Background</div>
            <div><span className="text-cyan-400 font-mono font-semibold">skills</span>: Technical Skills Radar</div>
            <div><span className="text-cyan-400 font-mono font-semibold">projects</span>: Featured Projects</div>
            <div><span className="text-cyan-400 font-mono font-semibold">arxiv</span>: arXiv Thesis & Paper</div>
            <div><span className="text-cyan-400 font-mono font-semibold">experience</span>: Work & Education</div>
            <div><span className="text-cyan-400 font-mono font-semibold">contact</span>: Email, Phone & Socials</div>
            <div><span className="text-cyan-400 font-mono font-semibold">clear</span>: Clear Screen</div>
          </div>
        );
        break;

      case 'bio':
        response = (
          <p className="text-slate-300 text-xs leading-relaxed">
            {portfolioData.personal.bio}
          </p>
        );
        break;

      case 'skills':
        response = (
          <div className="space-y-2 text-xs">
            <p className="text-slate-300"><span className="text-cyan-400 font-bold">AI & ML:</span> {portfolioData.skills['AI & ML'].join(', ')}</p>
            <p className="text-slate-300"><span className="text-cyan-400 font-bold">Data Viz:</span> {portfolioData.skills['Data Visualization'].join(', ')}</p>
            <p className="text-slate-300"><span className="text-cyan-400 font-bold">Full-Stack:</span> {portfolioData.skills['Web & Full-Stack'].join(', ')}</p>
            <p className="text-slate-300"><span className="text-cyan-400 font-bold">DevOps:</span> {portfolioData.skills['DevOps & Tools'].join(', ')}</p>
          </div>
        );
        break;

      case 'projects':
        response = (
          <div className="space-y-2 text-xs">
            {portfolioData.projects.map((p) => (
              <div key={p.id} className="border-l-2 border-cyan-500 pl-2">
                <span className="text-cyan-300 font-bold">{p.title}</span> ({p.year}) - {p.category}
                <p className="text-slate-400">{p.tagline}</p>
              </div>
            ))}
          </div>
        );
        break;

      case 'arxiv':
      case 'publication':
        response = (
          <div className="text-xs space-y-1.5">
            <p className="text-emerald-400 font-bold">{portfolioData.publications[0].title}</p>
            <p className="text-slate-300">{portfolioData.publications[0].description}</p>
            <p className="text-cyan-400">arXiv: <a href={portfolioData.publications[0].arxivUrl} target="_blank" rel="noreferrer" className="underline">{portfolioData.publications[0].arxivUrl}</a></p>
            <p className="text-slate-300">GitHub: <a href={portfolioData.publications[0].githubUrl} target="_blank" rel="noreferrer" className="text-cyan-400 underline">{portfolioData.publications[0].githubUrl}</a></p>
          </div>
        );
        break;

      case 'experience':
        response = (
          <div className="space-y-2 text-xs">
            {portfolioData.experience.map((e) => (
              <div key={e.role}>
                <span className="text-violet-300 font-bold">{e.role}</span> @ {e.organization} ({e.period})
                <p className="text-slate-400">{e.achievements[0]}</p>
              </div>
            ))}
          </div>
        );
        break;

      case 'contact':
        response = (
          <div className="text-xs space-y-1 text-slate-300">
            <p>📧 Email: <a href={`mailto:${portfolioData.personal.email}`} className="text-cyan-400 underline">{portfolioData.personal.email}</a></p>
            <p>📱 Phone: <span className="text-slate-200">{portfolioData.personal.phone}</span></p>
            <p>📍 Location: <span className="text-slate-200">{portfolioData.personal.location}</span></p>
            <p>🔗 GitHub: <a href={portfolioData.personal.github} target="_blank" rel="noreferrer" className="text-cyan-400 underline">{portfolioData.personal.github}</a></p>
            <p>💼 LinkedIn: <a href={portfolioData.personal.linkedin} target="_blank" rel="noreferrer" className="text-cyan-400 underline">{portfolioData.personal.linkedin}</a></p>
          </div>
        );
        break;

      case 'clear':
        setHistory([]);
        setInput('');
        return;

      default:
        response = (
          <p className="text-red-400 text-xs">
            Command not recognized: "{cmd}". Type <span className="text-cyan-400 font-bold">help</span> for available commands.
          </p>
        );
        break;
    }

    setHistory((prev) => [...prev, { command: cmdStr, output: response }]);
    setInput('');
  };

  const quickCommands = ['help', 'bio', 'skills', 'projects', 'arxiv', 'contact'];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-fade-in">
      <div className="w-full max-w-2xl bg-[#090d16] border border-cyan-500/40 rounded-2xl shadow-2xl shadow-cyan-500/20 overflow-hidden flex flex-col h-[520px]">
        {/* Terminal Header */}
        <div className="flex items-center justify-between px-4 py-3 bg-slate-900 border-b border-slate-800">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-red-500/80 cursor-pointer" onClick={onClose} />
            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <div className="w-3 h-3 rounded-full bg-green-500/80" />
            <span className="ml-2 text-xs font-mono text-slate-400 flex items-center gap-1.5">
              <TerminalIcon className="w-3.5 h-3.5 text-cyan-400" />
              ahmad-abdou@dev-box:~
            </span>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Output Window */}
        <div ref={scrollRef} className="flex-1 p-5 overflow-y-auto font-mono text-xs space-y-4">
          {history.map((item, idx) => (
            <div key={idx} className="space-y-1.5">
              <div className="flex items-center space-x-2 text-slate-400">
                <span className="text-cyan-400">➜</span>
                <span className="text-emerald-400">~</span>
                <span className="text-slate-100 font-semibold">{item.command}</span>
              </div>
              <div className="pl-4">{item.output}</div>
            </div>
          ))}
        </div>

        {/* Quick Suggestion Chips */}
        <div className="px-4 py-2 bg-slate-950/80 border-t border-slate-900 flex items-center gap-1.5 overflow-x-auto text-[11px] font-mono">
          <span className="text-slate-500 shrink-0">Quick run:</span>
          {quickCommands.map((qCmd) => (
            <button
              key={qCmd}
              onClick={() => handleCommand(qCmd)}
              className="px-2 py-0.5 rounded-md bg-slate-900 text-cyan-300 border border-slate-800 hover:border-cyan-500/50 hover:bg-cyan-950/40 transition-colors shrink-0"
            >
              {qCmd}
            </button>
          ))}
        </div>

        {/* Command Input */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (input.trim()) handleCommand(input);
          }}
          className="p-3 bg-slate-900/90 border-t border-slate-800 flex items-center space-x-2"
        >
          <span className="text-cyan-400 font-mono font-bold pl-2">➜</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a command (e.g. 'help', 'skills', 'projects')..."
            className="flex-1 bg-transparent font-mono text-xs text-white placeholder-slate-500 focus:outline-none"
          />
          <button
            type="submit"
            className="p-1.5 rounded-lg bg-cyan-500/20 text-cyan-400 hover:bg-cyan-500/30 transition-colors"
          >
            <CornerDownLeft className="w-3.5 h-3.5" />
          </button>
        </form>
      </div>
    </div>
  );
};
