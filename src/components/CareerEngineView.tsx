import React, { useState, useEffect } from 'react';
import { 
  Briefcase, 
  TrendingUp, 
  DollarSign, 
  AlertTriangle, 
  BookOpen, 
  ChevronRight, 
  Users,
  RefreshCw
} from 'lucide-react';
import { StudentProfile, CareerRecommendationResponse, CareerMatch } from '../types';
import { TRANSLATIONS, Language } from '../data/translations';

interface CareerEngineViewProps {
  profile: StudentProfile;
  onTutorForCareer: (careerTitle: string, keySkill: string) => void;
  language: Language;
}

export const CareerEngineView: React.FC<CareerEngineViewProps> = ({
  profile,
  onTutorForCareer,
  language,
}) => {
  const [recommendations, setRecommendations] = useState<CareerRecommendationResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedCareer, setSelectedCareer] = useState<CareerMatch | null>(null);

  const t = TRANSLATIONS[language];

  const fetchCareerMatches = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/career-recommendations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ profile })
      });

      if (!res.ok) {
        throw new Error('Server error generating career recommendations.');
      }

      const data = await res.json();
      setRecommendations(data);
      if (data.topCareers && data.topCareers.length > 0) {
        setSelectedCareer(data.topCareers[0]);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to generate career matches.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCareerMatches();
  }, [profile.id]);

  return (
    <div id="career-engine-container" className="max-w-6xl mx-auto px-4 py-6 space-y-6">
      {/* Top Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-slate-100 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 translate-x-8 -translate-y-8 w-48 h-48 bg-emerald-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-emerald-400 mb-1 text-xs font-semibold uppercase tracking-wider">
              <Briefcase className="w-4 h-4 text-emerald-400" />
              <span>{t.careerTitle}</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-white">
              {language === 'km'
                ? `តម្រង់ទិសអាជីពសមស្របសម្រាប់ ${profile.name}`
                : `Career Recommendation Engine for ${profile.name}`}
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-2xl">
              {t.careerSubtitle}
            </p>
          </div>

          <button
            id="recalculate-careers-btn"
            onClick={fetchCareerMatches}
            disabled={isLoading}
            className="flex items-center space-x-1.5 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white px-4 py-2 rounded-xl text-xs font-semibold shadow-md shadow-emerald-600/30 transition-all shrink-0"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
            <span>{isLoading ? 'កំពុងវិភាគ...' : t.btnMatchCareers}</span>
          </button>
        </div>
      </div>

      {isLoading && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center text-slate-400 space-y-4">
          <RefreshCw className="w-8 h-8 animate-spin text-emerald-500 mx-auto" />
          <p className="text-sm font-medium text-slate-200">
            {language === 'km' 
              ? 'កំពុងវិភាគអាជីពសមស្រប និងទីផ្សារការងារភ្នំពេញ...'
              : 'Matching profile against labor databases and course requirements...'}
          </p>
        </div>
      )}

      {error && (
        <div className="bg-rose-950/50 border border-rose-800/80 rounded-2xl p-6 text-rose-200 text-xs flex items-center space-x-3">
          <AlertTriangle className="w-6 h-6 shrink-0 text-rose-400" />
          <div>
            <span className="font-bold block text-sm">Failed to generate career recommendations</span>
            <span>{error}</span>
          </div>
        </div>
      )}

      {recommendations && !isLoading && (
        <div className="space-y-6">
          {/* Skill Gaps & Elective Recommendations */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 text-xs text-slate-300 space-y-2">
              <span className="text-amber-400 font-bold text-sm flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4" /> {language === 'km' ? 'ចំណុចដែលត្រូវបំពេញបន្ថែម:' : 'Skill Gaps to Bridge:'}
              </span>
              <ul className="space-y-1 list-disc list-inside text-slate-300">
                {recommendations.skillGapsToAddress?.map((gap, idx) => (
                  <li key={idx}>{gap}</li>
                ))}
              </ul>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 text-xs text-slate-300 space-y-2">
              <span className="text-indigo-400 font-bold text-sm flex items-center gap-1.5">
                <BookOpen className="w-4 h-4" /> {language === 'km' ? 'មុខវិជ្ជាជ្រើសរើសដែលណែនាំ:' : 'Recommended Electives:'}
              </span>
              <ul className="space-y-1 list-disc list-inside text-slate-300">
                {recommendations.recommendedElectives?.map((elec, idx) => (
                  <li key={idx}>{elec}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Careers Grid & Detail Inspector */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column: Ranked Career List */}
            <div className="lg:col-span-1 space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 px-1">
                {language === 'km' ? 'អាជីពកំពូលទាំង ១០ ៖' : 'Top 10 Ranked Matches:'}
              </h3>

              <div className="space-y-2.5 max-h-[600px] overflow-y-auto pr-1">
                {recommendations.topCareers.map((career, idx) => (
                  <div
                    key={career.id || idx}
                    onClick={() => setSelectedCareer(career)}
                    className={`p-4 rounded-xl border cursor-pointer transition-all ${
                      selectedCareer?.id === career.id || selectedCareer?.title === career.title
                        ? 'bg-emerald-950/50 border-emerald-500 shadow-md ring-1 ring-emerald-500'
                        : 'bg-slate-900 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-bold text-sm text-white">{career.title}</span>
                      <span className="text-xs font-extrabold text-emerald-400 bg-emerald-950 border border-emerald-800 px-2 py-0.5 rounded-full">
                        {career.fitScore}% Match
                      </span>
                    </div>

                    <div className="flex items-center space-x-3 text-xs text-slate-400 mb-2">
                      <span className="flex items-center">
                        <DollarSign className="w-3 h-3 text-slate-500" />
                        {career.medianSalary}
                      </span>
                      <span className="flex items-center">
                        <TrendingUp className="w-3 h-3 text-emerald-400 mr-1" />
                        {career.projectedGrowth}
                      </span>
                    </div>

                    <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                      <div
                        className="bg-emerald-500 h-1.5 rounded-full"
                        style={{ width: `${career.fitScore}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Selected Career Deep-Dive */}
            {selectedCareer && (
              <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-5 shadow-xl">
                <div className="flex items-start justify-between border-b border-slate-800 pb-4">
                  <div>
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 bg-emerald-950 px-2.5 py-0.5 rounded-full border border-emerald-800">
                        {selectedCareer.category}
                      </span>
                      {selectedCareer.onetCode && (
                        <span className="text-[11px] text-slate-400 font-mono">
                          O*NET: {selectedCareer.onetCode}
                        </span>
                      )}
                    </div>
                    <h2 className="text-xl font-bold text-white">{selectedCareer.title}</h2>
                  </div>

                  <div className="text-right">
                    <span className="text-2xl font-black text-emerald-400">{selectedCareer.fitScore}%</span>
                    <span className="block text-[10px] uppercase font-bold text-slate-400">Match Fit</span>
                  </div>
                </div>

                {/* Metrics Bar */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs">
                    <span className="text-slate-400 block mb-0.5">{language === 'km' ? 'ប្រាក់ខែមធ្យម' : 'Median Salary'}</span>
                    <span className="font-bold text-slate-100 text-sm">{selectedCareer.medianSalary}</span>
                  </div>

                  <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs">
                    <span className="text-slate-400 block mb-0.5">{language === 'km' ? 'កំណើនទីផ្សារការងារ' : 'Market Growth'}</span>
                    <span className="font-bold text-emerald-400 text-sm flex items-center">
                      <TrendingUp className="w-3.5 h-3.5 mr-1" />
                      {selectedCareer.projectedGrowth}
                    </span>
                  </div>

                  <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs col-span-2 sm:col-span-1">
                    <span className="text-slate-400 block mb-0.5">{language === 'km' ? 'កម្រិតវប្បធម៌' : 'Required Degree'}</span>
                    <span className="font-bold text-slate-100 text-sm truncate block">{selectedCareer.requiredEducation}</span>
                  </div>
                </div>

                {/* Match Justification */}
                <div className="space-y-1.5 text-xs text-slate-300">
                  <h4 className="font-bold text-indigo-300 uppercase tracking-wider text-[11px]">
                    {language === 'km' ? 'មូលហេតុដែលអាជីពនេះសមស្របនឹងអ្នក:' : 'Why This Matches Your Profile:'}
                  </h4>
                  <p className="bg-slate-950 border border-slate-800 p-3.5 rounded-xl leading-relaxed text-slate-200">
                    {selectedCareer.whyMatched}
                  </p>
                </div>

                {/* Required Skills */}
                <div className="space-y-2 text-xs">
                  <h4 className="font-bold text-slate-300 uppercase tracking-wider text-[11px]">{language === 'km' ? 'ជំនាញដែលត្រូវការ:' : 'Key Skills Demanded:'}</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedCareer.keySkills?.map((skill, sIdx) => (
                      <span key={sIdx} className="bg-indigo-950/80 border border-indigo-800 text-indigo-300 px-2.5 py-1 rounded-lg text-xs font-medium">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Recommended Next Courses */}
                <div className="space-y-2 text-xs">
                  <h4 className="font-bold text-slate-300 uppercase tracking-wider text-[11px]">{language === 'km' ? 'មុខវិជ្ជាបន្តដែលណែនាំ:' : 'Recommended Next Courses:'}</h4>
                  <ul className="space-y-1 list-disc list-inside text-slate-300">
                    {selectedCareer.recommendedNextCourses?.map((crs, cIdx) => (
                      <li key={cIdx}>{crs}</li>
                    ))}
                  </ul>
                </div>

                {/* Alumni Outcomes */}
                {selectedCareer.alumniOutcomeInsight && (
                  <div className="bg-emerald-950/30 border border-emerald-900/40 p-3.5 rounded-xl text-xs text-emerald-200 space-y-1">
                    <div className="flex items-center space-x-1.5 font-bold text-emerald-300">
                      <Users className="w-4 h-4" />
                      <span>{language === 'km' ? 'បទពិសោធន៍រៀមច្បងនិស្សិត:' : 'Alumni Outcome Insight:'}</span>
                    </div>
                    <p>{selectedCareer.alumniOutcomeInsight}</p>
                  </div>
                )}

                {/* Action Button */}
                <div className="pt-3 border-t border-slate-800 flex justify-end">
                  <button
                    id="tutor-for-career-btn"
                    onClick={() => onTutorForCareer(selectedCareer.title, selectedCareer.keySkills[0] || 'Core Skills')}
                    className="flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-xl text-xs font-bold shadow-lg shadow-indigo-600/30 transition-all"
                  >
                    <BookOpen className="w-4 h-4" />
                    <span>{language === 'km' ? `បង្រៀនជំនាញសម្រាប់ ${selectedCareer.title}` : `Tutor Me for ${selectedCareer.title}`}</span>
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
