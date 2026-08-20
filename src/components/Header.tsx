import React from 'react';
import { 
  GraduationCap, 
  MessageSquare, 
  CalendarDays, 
  Briefcase, 
  BookOpenCheck, 
  Database, 
  UserCheck,
  Languages
} from 'lucide-react';
import { StudentProfile } from '../types';
import { TRANSLATIONS, Language } from '../data/translations';

interface HeaderProps {
  activeTab: 'chat' | 'planner' | 'careers' | 'tutor' | 'rag';
  setActiveTab: (tab: 'chat' | 'planner' | 'careers' | 'tutor' | 'rag') => void;
  profile: StudentProfile;
  onOpenProfileModal: () => void;
  language: Language;
  setLanguage: (lang: Language) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  profile,
  onOpenProfileModal,
  language,
  setLanguage,
}) => {
  const t = TRANSLATIONS[language];

  return (
    <header id="app-header" className="bg-slate-900 border-b border-slate-800 text-slate-100 sticky top-0 z-30 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Title */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('chat')}>
            <div id="app-logo-badge" className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-blue-500 to-emerald-400 flex items-center justify-center shadow-inner">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span id="app-title" className="font-bold text-lg tracking-tight text-white">{t.appTitle}</span>
                <span id="capstone-tag" className="bg-rose-950 text-rose-300 border border-rose-700/50 text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-full flex items-center gap-1">
                  {t.cambodiaBadge}
                </span>
              </div>
              <p className="text-xs text-slate-400 hidden sm:block">{t.tagline}</p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav id="main-navigation" className="hidden md:flex items-center space-x-1 bg-slate-950 p-1 rounded-xl border border-slate-800">
            <button
              id="nav-tab-chat"
              onClick={() => setActiveTab('chat')}
              className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'chat'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>{t.navChat}</span>
            </button>

            <button
              id="nav-tab-planner"
              onClick={() => setActiveTab('planner')}
              className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'planner'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              <CalendarDays className="w-3.5 h-3.5" />
              <span>{t.navPlanner}</span>
            </button>

            <button
              id="nav-tab-careers"
              onClick={() => setActiveTab('careers')}
              className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'careers'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              <Briefcase className="w-3.5 h-3.5" />
              <span>{t.navCareers}</span>
            </button>

            <button
              id="nav-tab-tutor"
              onClick={() => setActiveTab('tutor')}
              className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'tutor'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              <BookOpenCheck className="w-3.5 h-3.5" />
              <span>{t.navTutor}</span>
            </button>

            <button
              id="nav-tab-rag"
              onClick={() => setActiveTab('rag')}
              className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'rag'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              <Database className="w-3.5 h-3.5" />
              <span>{t.navRag}</span>
            </button>
          </nav>

          {/* Header Controls: Language Switcher & Student Profile */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            {/* Khmer / English Language Toggle */}
            <button
              id="lang-toggle-btn"
              onClick={() => setLanguage(language === 'km' ? 'en' : 'km')}
              className="flex items-center space-x-1.5 bg-slate-800 hover:bg-slate-700 text-indigo-300 border border-slate-700 px-2.5 py-1.5 rounded-xl text-xs font-semibold transition-all shadow-sm"
              title="Switch UI Language / ប្តូរភាសា"
            >
              <Languages className="w-3.5 h-3.5 text-amber-400" />
              <span>{language === 'km' ? '🇰🇭 ភាសាខ្មែរ' : '🇬🇧 English'}</span>
            </button>

            {/* Profile Button */}
            <button
              id="open-profile-btn"
              onClick={onOpenProfileModal}
              className="flex items-center space-x-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 px-3 py-1.5 rounded-xl text-xs transition-colors"
            >
              <div className="w-5 h-5 rounded-full bg-indigo-500/30 text-indigo-300 flex items-center justify-center font-bold text-[11px]">
                {profile.name.charAt(0)}
              </div>
              <div className="text-left hidden lg:block">
                <span className="font-semibold block leading-tight text-white">{profile.name}</span>
                <span className="text-[10px] text-slate-400 block leading-tight">{profile.gradeOrYear}</span>
              </div>
              <UserCheck className="w-3.5 h-3.5 text-emerald-400 ml-1" />
            </button>
          </div>
        </div>

        {/* Mobile Navigation Row */}
        <div id="mobile-navigation" className="flex md:hidden justify-between border-t border-slate-800 py-2 text-xs text-slate-400 overflow-x-auto gap-2">
          <button
            onClick={() => setActiveTab('chat')}
            className={`px-3 py-1 rounded-lg whitespace-nowrap ${activeTab === 'chat' ? 'bg-indigo-600 text-white font-medium' : ''}`}
          >
            {t.navChat}
          </button>
          <button
            onClick={() => setActiveTab('planner')}
            className={`px-3 py-1 rounded-lg whitespace-nowrap ${activeTab === 'planner' ? 'bg-indigo-600 text-white font-medium' : ''}`}
          >
            {t.navPlanner}
          </button>
          <button
            onClick={() => setActiveTab('careers')}
            className={`px-3 py-1 rounded-lg whitespace-nowrap ${activeTab === 'careers' ? 'bg-indigo-600 text-white font-medium' : ''}`}
          >
            {t.navCareers}
          </button>
          <button
            onClick={() => setActiveTab('tutor')}
            className={`px-3 py-1 rounded-lg whitespace-nowrap ${activeTab === 'tutor' ? 'bg-indigo-600 text-white font-medium' : ''}`}
          >
            {t.navTutor}
          </button>
          <button
            onClick={() => setActiveTab('rag')}
            className={`px-3 py-1 rounded-lg whitespace-nowrap ${activeTab === 'rag' ? 'bg-indigo-600 text-white font-medium' : ''}`}
          >
            {t.navRag}
          </button>
        </div>
      </div>
    </header>
  );
};
