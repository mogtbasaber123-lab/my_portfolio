import React, { useState } from 'react';
import { Terminal, Send, Sparkles, X, ChevronUp, Code2 } from 'lucide-react';

export const DeveloperCLIBar = ({ onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputVal, setInputVal] = useState('');
  const [outputLog, setOutputLog] = useState([
    'Type a command or click a quick shortcut chip below:',
  ]);

  const handleCommand = (cmdText) => {
    const cleanCmd = (cmdText || inputVal).trim().toLowerCase();
    if (!cleanCmd) return;

    let newLog = `> ${cleanCmd}`;

    if (cleanCmd.includes('aura') || cleanCmd.includes('project')) {
      setOutputLog((prev) => [...prev, newLog, '🚀 Navigating to Aura & Darak Flutter Mobile Projects...']);
      if (onNavigate) onNavigate('projects');
    } else if (cleanCmd.includes('skills') || cleanCmd.includes('tech') || cleanCmd.includes('flutter')) {
      setOutputLog((prev) => [...prev, newLog, '⚡ Opening Flutter Architecture & Skills Matrix...']);
      if (onNavigate) onNavigate('skills');
    } else if (cleanCmd.includes('contact') || cleanCmd.includes('email') || cleanCmd.includes('hire')) {
      setOutputLog((prev) => [...prev, newLog, '📬 Opening Direct Contact Card...']);
      if (onNavigate) onNavigate('contact');
    } else if (cleanCmd.includes('bio') || cleanCmd.includes('about') || cleanCmd.includes('who')) {
      setOutputLog((prev) => [...prev, newLog, '🎓 Mogtaba Saber: Software Engineering Student & Flutter Developer']);
      if (onNavigate) onNavigate('hero');
    } else if (cleanCmd === 'clear') {
      setOutputLog(['Console cleared. Type a command or click a chip.']);
    } else {
      setOutputLog((prev) => [
        ...prev,
        newLog,
        `Unknown command "${cleanCmd}". Try "projects", "skills", "contact", or "clear".`,
      ]);
    }

    setInputVal('');
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 font-mono text-xs">
      {!isOpen ? (
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-full glass-panel border border-accent/40 text-accent font-semibold shadow-2xl hover:scale-105 active:scale-95 transition-all bg-surface/90 backdrop-blur-md"
        >
          <Terminal className="w-4 h-4 text-secondary animate-pulse" />
          <span>Interactive CLI</span>
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
        </button>
      ) : (
        <div className="w-80 sm:w-96 glass-card rounded-2xl border-2 border-accent/40 shadow-2xl overflow-hidden bg-surface/95 backdrop-blur-xl">
          {/* CLI macOS Header */}
          <div className="px-4 py-2.5 bg-surface-light/70 border-b border-accent/20 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Terminal className="w-3.5 h-3.5 text-accent" />
              <span className="text-[11px] font-bold text-textPrimary">mogtaba-cli v1.0</span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-lg text-textMuted hover:text-textPrimary hover:bg-accent/20 transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* CLI Logs Output */}
          <div className="p-3 h-36 overflow-y-auto space-y-1 text-[11px] text-textSecondary bg-background/80">
            {outputLog.map((log, i) => (
              <p key={i} className={log.startsWith('>') ? 'text-accent font-semibold' : 'text-textSecondary'}>
                {log}
              </p>
            ))}
          </div>

          {/* Quick Command Chips */}
          <div className="p-2 border-t border-accent/15 flex flex-wrap gap-1.5 bg-surface-light/30">
            <button
              onClick={() => handleCommand('projects')}
              className="px-2 py-0.5 rounded-md bg-accent/15 text-accent border border-accent/30 text-[10px] hover:bg-accent/30 transition-colors"
            >
              flutter run projects
            </button>
            <button
              onClick={() => handleCommand('skills')}
              className="px-2 py-0.5 rounded-md bg-secondary/15 text-secondary border border-secondary/30 text-[10px] hover:bg-secondary/30 transition-colors"
            >
              cat skills
            </button>
            <button
              onClick={() => handleCommand('contact')}
              className="px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-[10px] hover:bg-emerald-500/30 transition-colors"
            >
              contact me
            </button>
          </div>

          {/* Input Command Box */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleCommand();
            }}
            className="p-2 border-t border-accent/20 flex items-center gap-2 bg-surface/90"
          >
            <span className="text-accent font-bold pl-2">&gt;</span>
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="type 'projects', 'contact'..."
              className="flex-1 bg-transparent border-none outline-none text-textPrimary text-xs placeholder:text-textMuted"
            />
            <button
              type="submit"
              className="p-1.5 rounded-lg bg-accent/20 text-accent hover:bg-accent/30 transition-colors"
            >
              <Send className="w-3 h-3" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
