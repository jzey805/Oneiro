import React, { useState, useMemo, useEffect } from 'react';
import Header from './components/Header';
import InputForm from './components/InputForm';
import ResultCard from './components/ResultCard';
import HistoryDrawer from './components/HistoryDrawer';
import { interpretDream } from './services/geminiService';
import { getHistory, saveToHistory, deleteFromHistory, clearHistory } from './services/storageService';
import { DreamInput, InterpretationResult, Language, DreamHistoryItem } from './types';
import { translations } from './translations';

const App: React.FC = () => {
  const [result, setResult] = useState<InterpretationResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [language, setLanguage] = useState<Language>(Language.ENGLISH);
  
  // History State
  const [history, setHistory] = useState<DreamHistoryItem[]>([]);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);

  // Load history on mount
  useEffect(() => {
    setHistory(getHistory());
  }, []);

  // Memoize translation object for current language
  const t = useMemo(() => {
    return translations[language] || translations[Language.ENGLISH];
  }, [language]);

  const handleDreamSubmit = async (input: DreamInput) => {
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = await interpretDream(input);
      setResult(data);
      
      // Save to history automatically
      const updatedHistory = saveToHistory(input, data);
      setHistory(updatedHistory);
      
    } catch (err: any) {
      setError(t.error + (err.message ? ` (${err.message})` : ""));
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectHistoryItem = (item: DreamHistoryItem) => {
    setResult(item.result);
    // Optionally set language to the one used in the history item, or keep current UI language
    // setLanguage(item.input.language); 
    setIsHistoryOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteHistoryItem = (id: string) => {
    const updated = deleteFromHistory(id);
    setHistory(updated);
  };

  const handleClearHistory = () => {
    const updated = clearHistory();
    setHistory(updated);
  };

  const reset = () => {
    setResult(null);
    setError(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#050a14] text-slate-100 font-sans selection:bg-mystic-purple selection:text-white overflow-x-hidden relative">
      {/* Enhanced Ambient Background Lights */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-0 left-1/4 w-[800px] h-[800px] bg-indigo-900/20 rounded-full blur-[120px] mix-blend-screen animate-pulse-slow"></div>
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-fuchsia-900/10 rounded-full blur-[100px] mix-blend-screen animate-float"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-teal-900/10 rounded-full blur-[150px] mix-blend-screen"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 flex flex-col min-h-screen">
        <Header t={t} onOpenHistory={() => setIsHistoryOpen(true)} />

        <main className="flex-grow py-6 flex flex-col items-center justify-center">
          {!result ? (
            <div className="w-full transition-all duration-700 ease-out transform translate-y-0 opacity-100">
              <InputForm 
                onSubmit={handleDreamSubmit} 
                isLoading={isLoading} 
                language={language}
                setLanguage={setLanguage}
                t={t}
              />
              
              {isLoading && (
                 <div className="mt-8 text-center space-y-3 animate-pulse">
                   <p className="text-mystic-purple font-serif text-lg tracking-wider">{t.loading}</p>
                 </div>
              )}
            </div>
          ) : (
             <ResultCard result={result} onReset={reset} t={t} />
          )}

          {error && (
            <div className="mt-8 p-4 bg-red-950/60 border border-red-500/30 rounded-xl text-red-200 max-w-lg text-center backdrop-blur-md shadow-lg animate-fade-in-up">
              {error}
              <button 
                onClick={() => setError(null)}
                className="block mx-auto mt-3 text-xs uppercase tracking-widest text-white/70 hover:text-white transition-colors"
              >
                {t.dismiss}
              </button>
            </div>
          )}
        </main>
        
        <footer className="w-full text-center py-8 text-slate-600 text-xs font-light tracking-wide">
          <p>© {new Date().getFullYear()} Oneiro AI. Interpretations are for entertainment and self-reflection only.</p>
        </footer>
      </div>

      {/* History Drawer */}
      <HistoryDrawer 
        isOpen={isHistoryOpen} 
        onClose={() => setIsHistoryOpen(false)}
        history={history}
        onSelect={handleSelectHistoryItem}
        onDelete={handleDeleteHistoryItem}
        onClear={handleClearHistory}
        t={t}
        language={language}
      />
    </div>
  );
};

export default App;
