import React from 'react';
import { DreamHistoryItem, TranslationStrings, Language } from '../types';
import { X, Trash2, Calendar, BookOpen, ChevronRight, AlertCircle } from 'lucide-react';

interface HistoryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  history: DreamHistoryItem[];
  onSelect: (item: DreamHistoryItem) => void;
  onDelete: (id: string) => void;
  onClear: () => void;
  t: TranslationStrings;
  language: Language;
}

const HistoryDrawer: React.FC<HistoryDrawerProps> = ({ 
  isOpen, 
  onClose, 
  history, 
  onSelect, 
  onDelete, 
  onClear,
  t,
  language
}) => {
  const formatDate = (timestamp: number) => {
    try {
      return new Intl.DateTimeFormat(language, {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }).format(new Date(timestamp));
    } catch (e) {
      return new Date(timestamp).toLocaleDateString();
    }
  };

  return (
    <>
      {/* Backdrop */}
      <div 
        className={`fixed inset-0 bg-night-900/80 backdrop-blur-sm z-40 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />

      {/* Drawer */}
      <div 
        className={`fixed inset-y-0 right-0 w-full max-w-md bg-night-900 border-l border-white/10 shadow-2xl z-50 transform transition-transform duration-300 ease-out flex flex-col ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        {/* Header */}
        <div className="p-6 border-b border-white/10 flex items-center justify-between bg-night-800/50">
          <div className="flex items-center gap-3">
            <BookOpen className="w-5 h-5 text-mystic-purple" />
            <h2 className="text-xl font-serif font-bold text-slate-100">{t.historyTitle}</h2>
          </div>
          <button 
            onClick={onClose}
            className="p-2 rounded-full hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
          {history.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-slate-500 space-y-4">
              <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center">
                <Calendar className="w-8 h-8 opacity-50" />
              </div>
              <p className="font-light tracking-wide">{t.noHistory}</p>
            </div>
          ) : (
            history.map((item) => (
              <div 
                key={item.id}
                className="group relative bg-white/5 hover:bg-white/10 border border-white/5 hover:border-mystic-purple/30 rounded-xl p-4 transition-all duration-300 cursor-pointer overflow-hidden"
                onClick={() => onSelect(item)}
              >
                <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-mystic-purple/20 to-transparent blur-2xl -z-10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xs font-mono text-mystic-teal uppercase tracking-wider">
                    {formatDate(item.timestamp)}
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDelete(item.id);
                    }}
                    className="p-1.5 rounded-lg text-slate-500 hover:text-red-400 hover:bg-red-900/20 transition-colors opacity-0 group-hover:opacity-100"
                    title={t.delete}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <h3 className="text-lg font-serif font-semibold text-slate-200 mb-2 line-clamp-1 group-hover:text-mystic-gold transition-colors">
                  {item.result.title}
                </h3>
                
                <p className="text-sm text-slate-400 line-clamp-2 mb-3 font-light">
                  {item.input.content}
                </p>

                <div className="flex items-center text-xs text-indigo-300 font-medium">
                  {t.view} <ChevronRight className="w-3 h-3 ml-1 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {history.length > 0 && (
          <div className="p-4 border-t border-white/10 bg-night-800/50">
            <button
              onClick={onClear}
              className="w-full py-3 px-4 rounded-xl border border-white/10 text-slate-400 hover:text-red-300 hover:bg-red-900/10 hover:border-red-900/30 transition-all flex items-center justify-center gap-2 text-sm uppercase tracking-widest font-semibold"
            >
              <Trash2 className="w-4 h-4" />
              {t.clearHistory}
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default HistoryDrawer;
