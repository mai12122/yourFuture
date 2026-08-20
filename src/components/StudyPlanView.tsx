import React, { useState, useEffect } from 'react';
import { 
  Calendar, 
  Clock, 
  Sparkles, 
  AlertCircle, 
  RefreshCw, 
  Copy, 
  Check, 
  BookOpen, 
  Lightbulb, 
  BarChart2 
} from 'lucide-react';
import { StudentProfile, StudyPlanResponse } from '../types';
import { TRANSLATIONS, Language } from '../data/translations';

interface StudyPlanViewProps {
  profile: StudentProfile;
  language: Language;
}

export const StudyPlanView: React.FC<StudyPlanViewProps> = ({ profile, language }) => {
  const [studyPlan, setStudyPlan] = useState<StudyPlanResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [selectedDayIndex, setSelectedDayIndex] = useState(0);

  const t = TRANSLATIONS[language];

  const fetchStudyPlan = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/study-plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ profile })
      });

      if (!res.ok) {
        throw new Error('Server returned an error generating study schedule.');
      }

      const data = await res.json();
      setStudyPlan(data);
    } catch (err: any) {
      setError(err.message || 'Failed to generate study schedule.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchStudyPlan();
  }, [profile.id]);

  const handleCopyJSON = () => {
    if (!studyPlan) return;
    navigator.clipboard.writeText(JSON.stringify(studyPlan, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div id="study-plan-container" className="max-w-6xl mx-auto px-4 py-6 space-y-6">
      {/* Top Header Card */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-slate-100 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 translate-x-8 -translate-y-8 w-48 h-48 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-indigo-400 mb-1 text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>{t.plannerTitle}</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-white">
              {language === 'km' 
                ? `កាលវិភាគសិក្សាផ្ទាល់ខ្លួនសម្រាប់ ${profile.name}`
                : `Adaptive Study Schedule for ${profile.name}`}
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-2xl">
              {t.plannerSubtitle} ({profile.studyHoursPerWeek} hrs/week, {profile.majorOrTrack})
            </p>
          </div>

          <div className="flex items-center space-x-3 shrink-0">
            {studyPlan && (
              <button
                id="copy-schedule-json-btn"
                onClick={handleCopyJSON}
                className="flex items-center space-x-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 px-3.5 py-2 rounded-xl text-xs font-medium transition-colors"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'Copied' : 'Export JSON'}</span>
              </button>
            )}

            <button
              id="regenerate-study-plan-btn"
              onClick={fetchStudyPlan}
              disabled={isLoading}
              className="flex items-center space-x-1.5 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white px-4 py-2 rounded-xl text-xs font-semibold shadow-md shadow-indigo-600/30 transition-all"
            >
              <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
              <span>{isLoading ? t.loadingSchedule : t.btnGenerateSchedule}</span>
            </button>
          </div>
        </div>
      </div>

      {isLoading && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center text-slate-400 space-y-4">
          <RefreshCw className="w-8 h-8 animate-spin text-indigo-500 mx-auto" />
          <p className="text-sm font-medium text-slate-200">{t.loadingSchedule}</p>
        </div>
      )}

      {error && (
        <div className="bg-rose-950/50 border border-rose-800/80 rounded-2xl p-6 text-rose-200 text-xs flex items-center space-x-3">
          <AlertCircle className="w-6 h-6 shrink-0 text-rose-400" />
          <div>
            <span className="font-bold block text-sm">Failed to generate study schedule</span>
            <span>{error}</span>
          </div>
        </div>
      )}

      {studyPlan && !isLoading && (
        <div className="space-y-6">
          {/* Executive Summary & Learning Strategy Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-5 text-xs text-slate-300 space-y-2 shadow-sm">
              <div className="flex items-center space-x-2 text-indigo-400 font-bold text-sm">
                <BarChart2 className="w-4 h-4" />
                <span>{language === 'km' ? 'ទិដ្ឋភាពទូទៅនៃយុទ្ធសាស្ត្រសិក្សា' : 'Weekly Strategy Overview'}</span>
              </div>
              <p className="text-slate-200 leading-relaxed">{studyPlan.weeklySummary}</p>
              <p className="text-slate-400 italic pt-1 border-t border-slate-800">
                <strong>{language === 'km' ? 'ការណែនាំអំពីល្បឿនសិក្សា:' : 'Pacing Advice:'}</strong> {studyPlan.recommendedPacingAdvice}
              </p>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 text-xs text-slate-300 space-y-2 shadow-sm">
              <div className="flex items-center space-x-2 text-amber-400 font-bold text-sm">
                <Lightbulb className="w-4 h-4" />
                <span>{profile.learningStyle.toUpperCase()} Tips</span>
              </div>
              <ul className="space-y-1.5 list-disc list-inside text-slate-300">
                {studyPlan.tipsForLearningStyle?.map((tip, idx) => (
                  <li key={idx} className="leading-tight">{tip}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Day Selector Tabs */}
          <div className="flex items-center space-x-2 overflow-x-auto pb-2 border-b border-slate-800">
            {studyPlan.schedule?.map((dayItem, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedDayIndex(idx)}
                className={`px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                  selectedDayIndex === idx
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
                }`}
              >
                <div className="flex items-center space-x-2">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{dayItem.day}</span>
                  <span className={`text-[10px] px-1.5 py-0.2 rounded ${
                    selectedDayIndex === idx ? 'bg-indigo-700 text-indigo-100' : 'bg-slate-800 text-slate-400'
                  }`}>
                    {dayItem.totalHours}h
                  </span>
                </div>
              </button>
            ))}
          </div>

          {/* Selected Day Schedule Card */}
          {studyPlan.schedule?.[selectedDayIndex] && (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div>
                  <h3 className="text-lg font-bold text-white flex items-center space-x-2">
                    <span>{studyPlan.schedule[selectedDayIndex].day} Plan</span>
                    <span className="text-xs bg-indigo-950 text-indigo-300 border border-indigo-800 px-2.5 py-0.5 rounded-full font-normal">
                      Total: {studyPlan.schedule[selectedDayIndex].totalHours} hours
                    </span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">
                    🎯 <strong>{t.weeklyGoal}</strong> {studyPlan.schedule[selectedDayIndex].dailyGoal}
                  </p>
                </div>
              </div>

              {/* Subject Schedule Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                {studyPlan.schedule[selectedDayIndex].subjects.map((sub, sIdx) => (
                  <div
                    key={sIdx}
                    className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-3 hover:border-slate-700 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-sm text-white flex items-center space-x-2">
                        <BookOpen className="w-4 h-4 text-indigo-400" />
                        <span>{sub.name}</span>
                      </h4>
                      <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full border ${
                        sub.priority === 'High'
                          ? 'bg-rose-950 text-rose-300 border-rose-800'
                          : sub.priority === 'Medium'
                          ? 'bg-amber-950 text-amber-300 border-amber-800'
                          : 'bg-emerald-950 text-emerald-300 border-emerald-800'
                      }`}>
                        {sub.priority} Priority
                      </span>
                    </div>

                    <div className="flex items-center space-x-2 text-xs text-slate-400">
                      <Clock className="w-3.5 h-3.5 text-indigo-400" />
                      <span>{language === 'km' ? 'រយៈពេល:' : 'Duration:'} <strong>{sub.durationMinutes} {language === 'km' ? 'នាទី' : 'minutes'}</strong></span>
                    </div>

                    <div className="space-y-1">
                      <span className="text-[11px] font-semibold text-slate-300 block">{language === 'km' ? 'ប្រធានបទសំខាន់:' : 'Focus Topics:'}</span>
                      <div className="flex flex-wrap gap-1">
                        {sub.focusTopics?.map((topic, tIdx) => (
                          <span key={tIdx} className="bg-slate-900 border border-slate-800 text-slate-300 px-2 py-0.5 rounded text-[11px]">
                            {topic}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="bg-indigo-950/40 border border-indigo-900/40 p-2.5 rounded-lg text-xs text-indigo-200">
                      <span className="font-semibold block text-[11px] text-indigo-300">{language === 'km' ? 'បច្ចេកទេសសិក្សាដែលណែនាំ:' : 'Recommended Technique:'}</span>
                      <span>{sub.studyTechnique}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
