import React, { useRef, useEffect } from 'react';
import { InterpretationResult, TranslationStrings } from '../types';
import { Sparkles, Key, Brain, Flame, Feather, ArrowRightCircle } from 'lucide-react';

interface ResultCardProps {
  result: InterpretationResult;
  onReset: () => void;
  t: TranslationStrings;
}

const ResultCard: React.FC<ResultCardProps> = ({ result, onReset, t }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [result]);

  return (
    <div ref={containerRef} className="w-full max-w-4xl mx-auto space-y-8 animate-fade-in-up pb-12">
      
      {/* Main Analysis Card */}
      <div className="glass-panel backdrop-blur-xl bg-night-800/30 rounded-3xl p-8 md:p-12 relative overflow-hidden border border-white/10 shadow-2xl">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-mystic-teal via-mystic-purple to-mystic-gold opacity-70"></div>
        <div className="absolute top-0 right-0 w-32 h-32 bg-mystic-purple/20 blur-[50px] -z-10"></div>
        
        <div className="flex flex-col items-center mb-10 text-center">
          <div className="mb-6 p-3 rounded-full bg-white/5 border border-white/10 shadow-inner">
            <Sparkles className="w-8 h-8 text-mystic-gold animate-pulse-slow" />
          </div>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-300 mb-4">{result.title}</h2>
          <p className="text-indigo-200/80 italic max-w-2xl text-lg font-light leading-relaxed">{result.summary}</p>
        </div>

        <div className="prose prose-invert max-w-none text-slate-200 leading-8 font-light text-lg border-t border-white/5 pt-8">
          <p className="whitespace-pre-wrap">{result.detailedAnalysis}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Symbolism */}
        <div className="glass-panel backdrop-blur-lg bg-night-800/40 rounded-2xl p-6 border border-white/5 border-l-4 border-l-mystic-purple hover:bg-night-800/50 transition-colors">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-mystic-purple/10 rounded-lg">
              <Key className="w-5 h-5 text-mystic-purple" />
            </div>
            <h3 className="text-xl font-bold text-white tracking-wide">{t.symbolsLabel}</h3>
          </div>
          <ul className="space-y-4">
            {result.keySymbols.map((item, index) => (
              <li key={index} className="bg-night-900/40 rounded-xl p-4 border border-white/5 hover:border-mystic-purple/30 transition-colors">
                <span className="block text-mystic-teal font-bold text-sm uppercase tracking-wider mb-2">
                  {item.symbol}
                </span>
                <span className="text-slate-300 text-sm leading-relaxed">
                  {item.meaning}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Psychological & Spiritual */}
        <div className="space-y-6">
          <div className="glass-panel backdrop-blur-lg bg-night-800/40 rounded-2xl p-6 border border-white/5 border-l-4 border-l-blue-500 hover:bg-night-800/50 transition-colors">
             <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-blue-500/10 rounded-lg">
                <Brain className="w-5 h-5 text-blue-400" />
              </div>
              <h3 className="text-lg font-bold text-white tracking-wide">{t.psychLabel}</h3>
            </div>
            <p className="text-slate-300 text-sm leading-7">{result.psychologicalPerspective}</p>
          </div>

          <div className="glass-panel backdrop-blur-lg bg-night-800/40 rounded-2xl p-6 border border-white/5 border-l-4 border-l-amber-500 hover:bg-night-800/50 transition-colors">
             <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-amber-500/10 rounded-lg">
                <Flame className="w-5 h-5 text-amber-400" />
              </div>
              <h3 className="text-lg font-bold text-white tracking-wide">{t.spiritLabel}</h3>
            </div>
            <p className="text-slate-300 text-sm leading-7">{result.spiritualMessage}</p>
          </div>
        </div>
      </div>

      {/* Actionable Advice & Numbers */}
      <div className="glass-panel backdrop-blur-lg bg-gradient-to-br from-night-800/60 to-night-900/60 rounded-2xl p-8 flex flex-col md:flex-row gap-8 items-start border border-white/5 shadow-lg">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-emerald-500/10 rounded-lg">
              <Feather className="w-5 h-5 text-emerald-400" />
            </div>
            <h3 className="text-xl font-bold text-white tracking-wide">{t.guidanceLabel}</h3>
          </div>
          <p className="text-slate-200 leading-relaxed text-lg font-light">{result.actionableAdvice}</p>
        </div>

        {result.luckyNumbers && result.luckyNumbers.length > 0 && (
           <div className="md:w-auto w-full min-w-[200px] bg-night-900/50 rounded-2xl p-6 flex flex-col items-center justify-center border border-white/5">
            <span className="text-slate-400 text-xs uppercase tracking-widest mb-4 font-semibold">{t.numbersLabel}</span>
            <div className="flex flex-wrap gap-3 justify-center">
              {result.luckyNumbers.map((num, i) => (
                <span key={i} className="w-12 h-12 flex items-center justify-center rounded-full bg-gradient-to-b from-mystic-gold to-amber-600 text-white font-bold font-serif shadow-lg border border-amber-300/20">
                  {num}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="flex justify-center pt-4">
        <button 
          onClick={onReset}
          className="flex items-center gap-3 py-3 px-6 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white transition-all group"
        >
          <ArrowRightCircle className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500" />
          <span className="uppercase tracking-widest text-xs font-bold">{t.resetBtn}</span>
        </button>
      </div>

    </div>
  );
};

export default ResultCard;