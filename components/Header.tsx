import React from 'react';
import { Moon, Sparkles, CloudMoon, Book } from 'lucide-react';
import { TranslationStrings } from '../types';

interface HeaderProps {
  t: TranslationStrings;
  onOpenHistory: () => void;
}

const Header: React.FC<HeaderProps> = ({ t, onOpenHistory }) => {
  return (
    <header className="w-full py-8 flex flex-col items-center justify-center relative">
      {/* Refined Background Gradients */}
      <div className="absolute inset-0 z-0 opacity-30 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-mystic-purple/40 via-night-900 to-night-900 pointer-events-none"></div>
      
      {/* History Button (Absolute positioned on desktop, relative on mobile if needed, but absolute is cleaner here) */}
      <button 
        onClick={onOpenHistory}
        className="absolute top-6 right-6 z-20 flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 hover:border-mystic-purple/50 transition-all group backdrop-blur-md"
      >
        <Book className="w-4 h-4 text-slate-300 group-hover:text-mystic-gold transition-colors" />
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-300 group-hover:text-white hidden md:inline-block">
          {t.historyBtn}
        </span>
      </button>

      <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-2xl">
        <div className="flex items-center gap-4 mb-4 animate-float">
          <Moon className="w-6 h-6 text-mystic-teal opacity-80" />
          <CloudMoon className="w-14 h-14 text-white drop-shadow-[0_0_15px_rgba(124,58,237,0.5)]" />
          <Sparkles className="w-6 h-6 text-mystic-gold animate-pulse" />
        </div>
        
        <h1 className="text-5xl md:text-6xl font-serif font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-white via-white to-mystic-purple/50 drop-shadow-2xl mb-4">
          {t.title}
        </h1>
        <p className="text-slate-300 text-sm md:text-lg font-light tracking-wide leading-relaxed border-t border-slate-700/50 pt-4">
          {t.subtitle}
        </p>
      </div>
    </header>
  );
};

export default Header;
