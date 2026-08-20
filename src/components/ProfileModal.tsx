import React, { useState } from 'react';
import { X, Sparkles, Check, School } from 'lucide-react';
import { StudentProfile, LearningStyle, EducationLevel } from '../types';
import { SAMPLE_PROFILES } from '../data/mockProfiles';
import { TRANSLATIONS, Language } from '../data/translations';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: StudentProfile;
  onSaveProfile: (updated: StudentProfile) => void;
  language: Language;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({
  isOpen,
  onClose,
  profile,
  onSaveProfile,
  language,
}) => {
  const [formData, setFormData] = useState<StudentProfile>(profile);
  const [activeTab, setActiveTab] = useState<'edit' | 'presets'>('edit');

  const t = TRANSLATIONS[language];

  if (!isOpen) return null;

  const handlePresetSelect = (preset: StudentProfile) => {
    setFormData(preset);
    onSaveProfile(preset);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProfile(formData);
    onClose();
  };

  return (
    <div id="profile-modal-backdrop" className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div id="profile-modal-container" className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-2xl text-slate-100 shadow-2xl overflow-hidden my-8">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950/50">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-xl bg-indigo-600/20 text-indigo-400 flex items-center justify-center border border-indigo-500/30">
              <School className="w-5 h-5" />
            </div>
            <div>
              <h2 id="profile-modal-title" className="text-base font-bold text-white flex items-center gap-2">
                {t.modalTitle}
              </h2>
              <p className="text-xs text-slate-400">{t.modalSubtitle}</p>
            </div>
          </div>
          <button
            id="close-profile-modal-btn"
            onClick={onClose}
            className="text-slate-400 hover:text-slate-200 p-1.5 rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Top Tab Bar */}
        <div className="flex border-b border-slate-800 px-6 bg-slate-900/50">
          <button
            onClick={() => setActiveTab('edit')}
            className={`py-3 px-4 text-xs font-semibold border-b-2 transition-colors ${
              activeTab === 'edit'
                ? 'border-indigo-500 text-indigo-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            {t.tabEdit}
          </button>
          <button
            onClick={() => setActiveTab('presets')}
            className={`py-3 px-4 text-xs font-semibold border-b-2 transition-colors flex items-center space-x-1.5 ${
              activeTab === 'presets'
                ? 'border-indigo-500 text-indigo-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>{t.tabPresets}</span>
          </button>
        </div>

        {/* Content */}
        <div className="p-6 max-h-[75vh] overflow-y-auto space-y-6">
          {activeTab === 'presets' ? (
            <div className="space-y-4">
              <p className="text-xs text-slate-300">
                {language === 'km'
                  ? 'ជ្រើសរើសគំរូប្រវត្តិរូបសិស្សកម្ពុជាដើម្បីធ្វើតេស្តការបង្កើតកាលវិភាគសិក្សា AI, ការត្រៀមបាក់ឌុប និងអាជីពនៅកម្ពុជា:'
                  : 'Select a sample Cambodian student persona to instantly test AI study schedule generation, MoEYS BacII prep, and Cambodian career pathways:'}
              </p>
              <div className="grid grid-cols-1 gap-4">
                {SAMPLE_PROFILES.map((sample) => (
                  <div
                    key={sample.id}
                    onClick={() => handlePresetSelect(sample)}
                    className={`p-4 rounded-xl border cursor-pointer transition-all hover:scale-[1.01] ${
                      formData.id === sample.id
                        ? 'bg-indigo-950/60 border-indigo-500 ring-1 ring-indigo-500'
                        : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-sm text-white">{sample.name}</span>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-800 text-indigo-300 font-medium">
                          {sample.gradeOrYear}
                        </span>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-800/50">
                          GPA {sample.gpa}
                        </span>
                      </div>
                      {formData.id === sample.id && (
                        <span className="text-xs text-emerald-400 flex items-center font-medium">
                          <Check className="w-3.5 h-3.5 mr-1" /> Active
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-400 mb-2">
                      <strong className="text-slate-300">{language === 'km' ? 'សាលា/សាកលវិទ្យាល័យ:' : 'School/Uni:'}</strong> {sample.institutionName} • <strong className="text-slate-300">{language === 'km' ? 'ថ្នាក់/ជំនាញ:' : 'Track:'}</strong> {sample.majorOrTrack}
                    </p>
                    <div className="flex flex-wrap gap-1.5 text-[11px]">
                      {sample.currentCourses.slice(0, 3).map((c, i) => (
                        <span key={i} className="bg-slate-800 text-slate-300 px-2 py-0.5 rounded">
                          {c}
                        </span>
                      ))}
                      {sample.weaknesses.slice(0, 2).map((w, i) => (
                        <span key={i} className="bg-rose-950/60 text-rose-300 px-2 py-0.5 rounded border border-rose-900/40">
                          {language === 'km' ? 'ចំណុចប្រឈម:' : 'Focus:'} {w}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              {/* Basic Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-300 mb-1 font-medium">{t.lblFullName}</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-slate-100 focus:outline-none focus:border-indigo-500"
                    placeholder="e.g. Sothea Chan (ចាន់ សុធា)"
                    required
                  />
                </div>

                <div>
                  <label className="block text-slate-300 mb-1 font-medium">{t.lblEducationLevel}</label>
                  <select
                    value={formData.educationLevel}
                    onChange={(e) => setFormData({ ...formData, educationLevel: e.target.value as EducationLevel })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-slate-100 focus:outline-none focus:border-indigo-500"
                  >
                    <option value="high_school">{t.levelHighSchool}</option>
                    <option value="undergrad">{t.levelUndergrad}</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-300 mb-1 font-medium">{t.lblSchoolName}</label>
                  <input
                    type="text"
                    value={formData.institutionName || ''}
                    onChange={(e) => setFormData({ ...formData, institutionName: e.target.value })}
                    placeholder="e.g. Hun Sen High School, CamTech, CADT, ITC, RUPP"
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-slate-100 focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 mb-1 font-medium">{t.lblGradeOrYear}</label>
                  <select
                    value={formData.gradeOrYear}
                    onChange={(e) => setFormData({ ...formData, gradeOrYear: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-slate-100 focus:outline-none focus:border-indigo-500"
                  >
                    <option value="Grade 10">{t.grade10}</option>
                    <option value="Grade 11">{t.grade11}</option>
                    <option value="Grade 12 (BacII Exam Year)">{t.grade12BacII}</option>
                    <option value="University Year 1 (Freshman)">University Year 1 (Freshman / ឆ្នាំទី១)</option>
                    <option value="University Year 2 (Sophomore)">University Year 2 (Sophomore / ឆ្នាំទី២)</option>
                    <option value="University Year 3 (Junior)">University Year 3 (Junior / ឆ្នាំទី៣)</option>
                    <option value="University Year 4 (Senior)">University Year 4 (Senior / ឆ្នាំទី៤)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-300 mb-1 font-medium">{t.lblTrackOrMajor}</label>
                  <select
                    value={formData.majorOrTrack}
                    onChange={(e) => setFormData({ ...formData, majorOrTrack: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-slate-100 focus:outline-none focus:border-indigo-500"
                  >
                    <option value="Science Class (ថ្នាក់វិទ្យាសាស្ត្រ: គណិត, រូប, គីមី, ជីវ)">
                      {t.scienceTrack}
                    </option>
                    <option value="Social Science Class (ថ្នាក់វិទ្យាសាស្ត្រសង្គម: អក្សរសាស្ត្រខ្មែរ, ប្រវត្តិ, ភូមិ, ពលរដ្ឋ)">
                      {t.socialTrack}
                    </option>
                    <option value="Computer Science & Software Engineering">Uni: Computer Science & Software Dev (វិទ្យាសាស្ត្រកុំព្យូទ័រ)</option>
                    <option value="Data Science & Artificial Intelligence">Uni: Data Science & AI (វិទ្យាសាស្ត្រទិន្នន័យ & AI)</option>
                    <option value="Cybersecurity & Computer Networks">Uni: Cybersecurity & Networking (សន្តិសុខបច្ចេកវិទ្យា)</option>
                    <option value="Civil / Electrical Engineering">Uni: Engineering (វិស្វកម្មសំណង់ស៊ីវិល/អគ្គិសនី)</option>
                    <option value="FinTech & Digital Business">Uni: FinTech & Digital Business (បច្ចេកវិទ្យាហិរញ្ញវត្ថុ)</option>
                    <option value="International Business & Economics">Uni: Business Administration & Law (គ្រប់គ្រង និងច្បាប់)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-300 mb-1 font-medium">{t.lblGPA}</label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    max="4.0"
                    value={formData.gpa}
                    onChange={(e) => setFormData({ ...formData, gpa: parseFloat(e.target.value) || 3.0 })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-slate-100 focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              {/* Courses & Weaknesses */}
              <div className="space-y-3 pt-2 border-t border-slate-800">
                <div>
                  <label className="block text-slate-300 mb-1 font-medium">{t.lblCurrentCourses}</label>
                  <input
                    type="text"
                    value={formData.currentCourses.join(', ')}
                    onChange={(e) => setFormData({ ...formData, currentCourses: e.target.value.split(',').map(s => s.trim()).filter(Boolean) })}
                    placeholder={
                      formData.majorOrTrack.includes('Social')
                        ? 'អក្សរសាស្ត្រខ្មែរ, ប្រវត្តិវិទ្យា, ភូមិវិទ្យា, ពលរដ្ឋវិជ្ជា, គណិតវិទ្យា'
                        : 'គណិតវិទ្យា, រូបវិទ្យា, គីមីវិទ្យា, ជីវវិទ្យា, អង់គ្លេស'
                    }
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-slate-100 focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 mb-1 font-medium">{t.lblWeaknesses}</label>
                  <input
                    type="text"
                    value={formData.weaknesses.join(', ')}
                    onChange={(e) => setFormData({ ...formData, weaknesses: e.target.value.split(',').map(s => s.trim()).filter(Boolean) })}
                    placeholder="BacII Integration, Organic chemistry, Khmer essay writing time management"
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-slate-100 focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 mb-1 font-medium">{t.lblInterests}</label>
                  <input
                    type="text"
                    value={formData.interests.join(', ')}
                    onChange={(e) => setFormData({ ...formData, interests: e.target.value.split(',').map(s => s.trim()).filter(Boolean) })}
                    placeholder="Software Engineering, Bakong FinTech, CADT Scholarships"
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-slate-100 focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-300 mb-1 font-medium">{t.lblLearningStyle}</label>
                    <select
                      value={formData.learningStyle}
                      onChange={(e) => setFormData({ ...formData, learningStyle: e.target.value as LearningStyle })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-slate-100 focus:outline-none focus:border-indigo-500"
                    >
                      <option value="visual">Visual (រូបភាព គំនូសបំរួញ និងសង្ខេបមេរៀន)</option>
                      <option value="kinesthetic">Kinesthetic (អនុវត្តផ្ទាល់ ដោះស្រាយលំហាត់ & បង្កើតគម្រោង)</option>
                      <option value="auditory">Auditory (ស្ដាប់ការបកស្រាយ & ស្តាប់បាឋកថា)</option>
                      <option value="reading_writing">Reading & Writing (អានសៀវភៅ និងកត់ត្រាសង្ខេប)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-slate-300 mb-1 font-medium">{t.lblStudyHours}</label>
                    <input
                      type="number"
                      min="1"
                      max="60"
                      value={formData.studyHoursPerWeek}
                      onChange={(e) => setFormData({ ...formData, studyHoursPerWeek: parseInt(e.target.value) || 14 })}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-slate-100 focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                </div>
              </div>

              {/* Submit Buttons */}
              <div className="flex items-center justify-end space-x-3 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium"
                >
                  {t.btnCancel}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-medium shadow-md shadow-indigo-600/30"
                >
                  {t.btnSaveProfile}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
