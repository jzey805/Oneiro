import React, { useState } from 'react';
import { DreamInput, Gender, Framework, Language, Religion, TranslationStrings } from '../types';
import { Send, BookOpen, User, Globe, Sparkles, Scroll } from 'lucide-react';

interface InputFormProps {
  onSubmit: (data: DreamInput) => void;
  isLoading: boolean;
  language: Language;
  setLanguage: (lang: Language) => void;
  t: TranslationStrings;
}

const InputForm: React.FC<InputFormProps> = ({ onSubmit, isLoading, language, setLanguage, t }) => {
  const [content, setContent] = useState('');
  const [gender, setGender] = useState<Gender>(Gender.PREFER_NOT_TO_SAY);
  const [religion, setReligion] = useState<Religion>(Religion.NONE);
  const [framework, setFramework] = useState<Framework>(Framework.ZHOUGONG);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (content.trim().length < 5) return;
    onSubmit({ content, gender, religion, framework, language });
  };

  return (
    <div className="w-full max-w-3xl mx-auto backdrop-blur-xl bg-night-800/40 rounded-3xl p-6 md:p-10 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] border border-white/5 relative overflow-hidden transition-all duration-300 hover:border-white/10">
      
      {/* Background decorations */}
      <div className="absolute -top-24 -right-24 w-64 h-64 bg-mystic-purple/20 rounded-full blur-[80px] pointer-events-none"></div>
      <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-mystic-teal/10 rounded-full blur-[80px] pointer-events-none"></div>
      
      <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
        
        {/* Language Selection - Top Right */}
        <div className="flex justify-end mb-2">
            <div className="inline-flex items-center gap-2 bg-night-900/50 rounded-full px-4 py-1.5 border border-white/10 hover:border-mystic-purple/50 transition-colors">
              <Globe className="w-4 h-4 text-mystic-teal" />
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as Language)}
                className="bg-transparent border-none text-xs md:text-sm text-slate-300 focus:ring-0 cursor-pointer appearance-none pr-4 font-medium"
                style={{ backgroundImage: 'none' }}
              >
                {Object.values(Language).map((l) => (
                  <option key={l} value={l} className="bg-night-900 text-slate-200">
                    {l === Language.ENGLISH ? 'English' : 
                     l === Language.CHINESE_SIMPLIFIED ? '中文 (简体)' :
                     l === Language.CHINESE_TRADITIONAL ? '中文 (繁體)' :
                     l === Language.JAPANESE ? '日本語' :
                     l === Language.KOREAN ? '한국어' :
                     l === Language.SPANISH ? 'Español' :
                     l === Language.FRENCH ? 'Français' :
                     l === Language.GERMAN ? 'Deutsch' :
                     l === Language.RUSSIAN ? 'Русский' :
                     l === Language.PORTUGUESE ? 'Português' :
                     l === Language.ARABIC ? 'العربية' :
                     l === Language.HINDI ? 'हिन्दी' :
                     l === Language.ITALIAN ? 'Italiano' :
                     l === Language.TURKISH ? 'Türkçe' :
                     l === Language.VIETNAMESE ? 'Tiếng Việt' :
                     l === Language.THAI ? 'ไทย' :
                     l === Language.INDONESIAN ? 'Bahasa Indonesia' : l}
                  </option>
                ))}
              </select>
            </div>
        </div>

        {/* Text Input */}
        <div className="space-y-3 group">
          <label htmlFor="dream-content" className="block text-sm font-semibold tracking-wide text-slate-300 ml-1 group-focus-within:text-mystic-teal transition-colors">
            {t.describeLabel}
          </label>
          <div className="relative">
            <textarea
              id="dream-content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder={t.placeholder}
              className="w-full h-44 bg-night-900/60 border border-slate-700/50 rounded-2xl p-5 text-slate-100 placeholder-slate-500 focus:ring-2 focus:ring-mystic-purple/50 focus:border-mystic-purple/50 transition-all resize-none font-serif text-lg leading-relaxed shadow-inner"
              required
              minLength={5}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-6">
          
          {/* Framework Selection */}
          <div className="space-y-2 group">
            <label className="flex items-center text-xs font-bold uppercase tracking-wider text-slate-400 gap-2 mb-1 group-focus-within:text-mystic-gold transition-colors">
              <BookOpen className="w-4 h-4" />
              {t.methodLabel}
            </label>
            <div className="relative">
              <select
                value={framework}
                onChange={(e) => setFramework(e.target.value as Framework)}
                className="w-full appearance-none bg-night-900/60 border border-slate-700/50 rounded-xl py-3.5 px-4 text-slate-200 focus:ring-2 focus:ring-mystic-purple/50 focus:border-transparent cursor-pointer shadow-sm hover:bg-night-800/60 transition-colors"
              >
                {Object.values(Framework).map((f) => (
                  <option key={f} value={f} className="bg-night-900">{f}</option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-500">
                <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
              </div>
            </div>
          </div>

          {/* Religion Selection */}
          <div className="space-y-2 group">
            <label className="flex items-center text-xs font-bold uppercase tracking-wider text-slate-400 gap-2 mb-1 group-focus-within:text-emerald-400 transition-colors">
              <Scroll className="w-4 h-4" />
              {t.backgroundLabel}
            </label>
            <div className="relative">
              <select
                value={religion}
                onChange={(e) => setReligion(e.target.value as Religion)}
                className="w-full appearance-none bg-night-900/60 border border-slate-700/50 rounded-xl py-3.5 px-4 text-slate-200 focus:ring-2 focus:ring-mystic-purple/50 focus:border-transparent cursor-pointer shadow-sm hover:bg-night-800/60 transition-colors"
              >
                {Object.values(Religion).map((r) => (
                  <option key={r} value={r} className="bg-night-900">{r}</option>
                ))}
              </select>
               <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-500">
                <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
              </div>
            </div>
          </div>

          {/* Gender Selection */}
          <div className="space-y-2 group md:col-span-2">
            <label className="flex items-center text-xs font-bold uppercase tracking-wider text-slate-400 gap-2 mb-1 group-focus-within:text-pink-400 transition-colors">
              <User className="w-4 h-4" />
              {t.genderLabel}
            </label>
            <div className="relative">
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value as Gender)}
                className="w-full appearance-none bg-night-900/60 border border-slate-700/50 rounded-xl py-3.5 px-4 text-slate-200 focus:ring-2 focus:ring-mystic-purple/50 focus:border-transparent cursor-pointer shadow-sm hover:bg-night-800/60 transition-colors"
              >
                {Object.values(Gender).map((g) => (
                  <option key={g} value={g} className="bg-night-900">{g}</option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-500">
                <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
              </div>
            </div>
          </div>

        </div>

        <div className="pt-4">
          <button
            type="submit"
            disabled={isLoading || content.trim().length < 5}
            className="w-full group relative flex items-center justify-center gap-3 py-4 px-6 rounded-xl bg-gradient-to-r from-mystic-purple to-indigo-600 hover:from-mystic-purple/90 hover:to-indigo-600/90 text-white font-semibold text-lg transition-all duration-300 shadow-[0_0_20px_rgba(124,58,237,0.3)] hover:shadow-[0_0_30px_rgba(124,58,237,0.5)] disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden active:scale-[0.98]"
          >
            {isLoading ? (
              <>
                <Sparkles className="w-5 h-5 animate-spin" />
                <span>{t.loading}</span>
              </>
            ) : (
              <>
                <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
                <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                <span>{t.interpretBtn}</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default InputForm;