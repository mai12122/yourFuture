import React, { useState } from 'react';
import { 
  BookOpenCheck, 
  Sparkles, 
  Brain, 
  AlertCircle, 
  RefreshCw, 
  ShieldCheck, 
  Award
} from 'lucide-react';
import { StudentProfile, TutoringExplanation } from '../types';
import { TRANSLATIONS, Language } from '../data/translations';

interface TutorViewProps {
  profile: StudentProfile;
  initialTopic?: string;
  language: Language;
}

export const TutorView: React.FC<TutorViewProps> = ({ profile, initialTopic, language }) => {
  const [subject, setSubject] = useState<'Math' | 'English' | 'Science' | 'Khmer' | 'ComputerScience'>('Math');
  const [difficultyLevel, setDifficultyLevel] = useState<'Beginner' | 'Intermediate' | 'Advanced'>('Intermediate');
  const [topic, setTopic] = useState(initialTopic || profile.weaknesses[0] || 'Grade 12 BacII Mathematics Integration');
  const [question, setQuestion] = useState('How do I solve integration by parts step-by-step for the MoEYS BacII exam, and what are common mistakes to avoid?');
  
  const [tutorOutput, setTutorOutput] = useState<TutoringExplanation | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const t = TRANSLATIONS[language];

  // Practice Quiz state
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);

  const handleAskTutor = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!topic || !question) return;

    setIsLoading(true);
    setError(null);
    setSelectedOption(null);
    setShowAnswer(false);

    try {
      const res = await fetch('/api/tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subject,
          topic,
          difficultyLevel,
          userQuestion: question,
          profile
        })
      });

      if (!res.ok) {
        throw new Error('Server returned an error for the tutoring request.');
      }

      const data = await res.json();
      setTutorOutput(data);
    } catch (err: any) {
      setError(err.message || 'Failed to generate tutoring response.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div id="tutor-view-container" className="max-w-5xl mx-auto px-4 py-6 space-y-6">
      {/* Header Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-slate-100 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 translate-x-8 -translate-y-8 w-48 h-48 bg-amber-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-amber-400 mb-1 text-xs font-semibold uppercase tracking-wider">
              <BookOpenCheck className="w-4 h-4 text-amber-400" />
              <span>{t.tutorTitle}</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-white">
              {language === 'km' ? 'តុជំនួយការសិក្សា AI ថ្នាក់វិទ្យាល័យ និងឧត្តមសិក្សា' : 'Grade 10–12 (BacII) & University Tutoring Desk'}
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-2xl">
              {t.tutorSubtitle} ({profile.name}, {profile.gradeOrYear})
            </p>
          </div>
        </div>
      </div>

      {/* Tutor Query Builder Card */}
      <form onSubmit={handleAskTutor} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">{t.lblSubject}</label>
            <select
              value={subject}
              onChange={(e) => setSubject(e.target.value as any)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
            >
              <option value="Math">Mathematics / Calculus (គណិតវិទ្យា)</option>
              <option value="Science">Physics / Chemistry / Biology (រូបវិទ្យា/គីមី/ជីវវិទ្យា)</option>
              <option value="English">English Grammar & Writing</option>
              <option value="Khmer">Khmer Literature (អក្សរសាស្ត្រខ្មែរ)</option>
              <option value="ComputerScience">Uni CS, Software Dev & AI</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">{t.lblDifficulty}</label>
            <select
              value={difficultyLevel}
              onChange={(e) => setDifficultyLevel(e.target.value as any)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
            >
              <option value="Beginner">{language === 'km' ? 'ថ្នាក់ទី១០ (មូលដ្ឋានគ្រឹះ)' : 'Grade 10 Foundational'}</option>
              <option value="Intermediate">{language === 'km' ? 'ថ្នាក់ទី១១ / ទី១២ បាក់ឌុប' : 'Grade 11 / Grade 12 BacII Preparation'}</option>
              <option value="Advanced">{language === 'km' ? 'កម្រិតឧត្តមសិក្សា' : 'University Degree Level'}</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">{t.lblTopic}</label>
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g. BacII Definite Integrals, Organic Chemistry, Tum Teav Analysis"
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1.5">{t.lblQuestion}</label>
          <textarea
            rows={2}
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder={language === 'km' ? 'សូមបញ្ចូលសំណួរ ឬលំហាត់ដែលអ្នកចង់ឲ្យគ្រូ AI បកស្រាយជំហានៗ...' : 'Ask a specific question or ask for a concept step-by-step breakdown...'}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-slate-100 focus:outline-none focus:border-indigo-500"
            required
          />
        </div>

        <div className="flex justify-end">
          <button
            id="submit-tutor-query-btn"
            type="submit"
            disabled={isLoading}
            className="flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white px-5 py-2.5 rounded-xl text-xs font-bold shadow-md shadow-indigo-600/30 transition-all"
          >
            <Sparkles className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
            <span>{isLoading ? 'កំពុងបកស្រាយ...' : t.btnAskTutor}</span>
          </button>
        </div>
      </form>

      {isLoading && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center text-slate-400 space-y-3">
          <RefreshCw className="w-8 h-8 animate-spin text-indigo-500 mx-auto" />
          <p className="text-sm font-medium text-slate-200">
            {language === 'km' ? 'គ្រូ AI កំពុងវិភាគ និងរៀបចំការបកស្រាយជំហានៗ...' : 'Generating step-by-step explanation & misconception evaluation...'}
          </p>
        </div>
      )}

      {error && (
        <div className="bg-rose-950/50 border border-rose-800/80 rounded-2xl p-6 text-rose-200 text-xs flex items-center space-x-3">
          <AlertCircle className="w-6 h-6 shrink-0 text-rose-400" />
          <div>
            <span className="font-bold block text-sm">Tutoring Error</span>
            <span>{error}</span>
          </div>
        </div>
      )}

      {/* Tutor Response Output Card */}
      {tutorOutput && !isLoading && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6 shadow-2xl">
          {/* Output Header */}
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div>
              <div className="flex items-center space-x-2 mb-1">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-400 bg-amber-950 px-2.5 py-0.5 rounded-full border border-amber-800">
                  {tutorOutput.subject} • {tutorOutput.difficultyLevel}
                </span>
                <span className="text-xs text-slate-400">Topic: {tutorOutput.topic}</span>
              </div>
              <h2 className="text-lg font-bold text-white">{language === 'km' ? 'ការបកស្រាយរបស់គ្រូ AI' : 'Tutoring Explanation'}</h2>
            </div>

            {/* Confidence Score Meter */}
            <div className="text-right">
              <div className="inline-flex items-center space-x-1 text-emerald-400 font-extrabold text-sm bg-emerald-950 border border-emerald-800/80 px-3 py-1 rounded-full">
                <ShieldCheck className="w-4 h-4" />
                <span>{tutorOutput.confidenceScore || 90}% Confidence</span>
              </div>
            </div>
          </div>

          {/* Explanation Text */}
          <div className="text-xs sm:text-sm text-slate-200 leading-relaxed bg-slate-950 border border-slate-800 p-4 rounded-xl">
            {tutorOutput.explanation}
          </div>

          {/* Step-by-Step Breakdown */}
          {tutorOutput.stepByStepBreakdown && tutorOutput.stepByStepBreakdown.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-300 flex items-center gap-1.5">
                <Brain className="w-4 h-4 text-indigo-400" /> {language === 'km' ? 'ដំណោះស្រាយតាមជំហាននីមួយៗ:' : 'Step-by-Step Problem Solving Breakdown'}
              </h3>
              <div className="space-y-2">
                {tutorOutput.stepByStepBreakdown.map((step, idx) => (
                  <div key={idx} className="flex items-start space-x-3 bg-slate-950/80 border border-slate-800 p-3 rounded-xl text-xs">
                    <span className="w-5 h-5 rounded-full bg-indigo-600 text-white font-bold text-[11px] flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <span className="text-slate-200 pt-0.5">{step}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Misconceptions Detected */}
          {tutorOutput.misconceptionsDetected && tutorOutput.misconceptionsDetected.length > 0 && (
            <div className="bg-rose-950/30 border border-rose-900/50 p-4 rounded-xl text-xs space-y-2">
              <span className="text-rose-300 font-bold flex items-center gap-1.5 text-xs uppercase tracking-wider">
                <AlertCircle className="w-4 h-4 text-rose-400" /> {language === 'km' ? 'ចំណុចច្រឡំញឹកញាប់ដែលត្រូវចៀសវាងក្នុងការប្រឡង:' : 'Common Misconceptions to Avoid in Exams:'}
              </span>
              <ul className="space-y-1 list-disc list-inside text-rose-200">
                {tutorOutput.misconceptionsDetected.map((misc, mIdx) => (
                  <li key={mIdx}>{misc}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Practice Question Quiz */}
          {tutorOutput.practiceQuestion && (
            <div className="bg-slate-950 border border-slate-800 p-5 rounded-xl space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Award className="w-4 h-4" /> {language === 'km' ? 'សំណួរតេស្តសមត្ថភាពអនុវត្ត:' : 'Practice Check Question'}
                </span>
              </div>

              <p className="text-xs font-semibold text-slate-100">{tutorOutput.practiceQuestion.question}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {tutorOutput.practiceQuestion.options?.map((optionText, oIdx) => (
                  <button
                    key={oIdx}
                    onClick={() => {
                      setSelectedOption(oIdx);
                      setShowAnswer(true);
                    }}
                    className={`p-3 rounded-xl text-left border transition-all ${
                      showAnswer
                        ? oIdx === tutorOutput.practiceQuestion.correctIndex
                          ? 'bg-emerald-950 border-emerald-500 text-emerald-200 font-bold'
                          : selectedOption === oIdx
                          ? 'bg-rose-950 border-rose-500 text-rose-200'
                          : 'bg-slate-900 border-slate-800 text-slate-400'
                        : 'bg-slate-900 border-slate-800 hover:border-slate-700 text-slate-200'
                    }`}
                  >
                    <span className="font-bold mr-2">{String.fromCharCode(65 + oIdx)}.</span>
                    {optionText}
                  </button>
                ))}
              </div>

              {showAnswer && (
                <div className={`p-3 rounded-xl text-xs ${
                  selectedOption === tutorOutput.practiceQuestion.correctIndex
                    ? 'bg-emerald-950/60 border border-emerald-800 text-emerald-200'
                    : 'bg-rose-950/60 border border-rose-800 text-rose-200'
                }`}>
                  <span className="font-bold block mb-1">
                    {selectedOption === tutorOutput.practiceQuestion.correctIndex ? '✅ Correct / ត្រឹមត្រូវ!' : '❌ Incorrect / មិនទាន់ត្រឹមត្រូវ។'}
                  </span>
                  <span>{tutorOutput.practiceQuestion.explanation}</span>
                </div>
              )}
            </div>
          )}

          {/* Grounded Sources */}
          {tutorOutput.groundedSources && tutorOutput.groundedSources.length > 0 && (
            <div className="text-[11px] text-slate-400 pt-2 border-t border-slate-800">
              <span className="font-semibold text-slate-300 block mb-1">MoEYS & Academic Grounded Sources:</span>
              <div className="flex flex-wrap gap-1.5">
                {tutorOutput.groundedSources.map((src, sIdx) => (
                  <span key={sIdx} className="bg-slate-950 border border-slate-800 text-slate-300 px-2.5 py-0.5 rounded">
                    {src}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
