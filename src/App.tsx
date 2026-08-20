import React, { useState } from 'react';
import { Header } from './components/Header';
import { ProfileModal } from './components/ProfileModal';
import { ChatView } from './components/ChatView';
import { StudyPlanView } from './components/StudyPlanView';
import { CareerEngineView } from './components/CareerEngineView';
import { TutorView } from './components/TutorView';
import { RAGKnowledgeView } from './components/RAGKnowledgeView';
import { StudentProfile } from './types';
import { SAMPLE_PROFILES } from './data/mockProfiles';
import { Language } from './data/translations';

export default function App() {
  const [activeTab, setActiveTab] = useState<'chat' | 'planner' | 'careers' | 'tutor' | 'rag'>('chat');
  const [profile, setProfile] = useState<StudentProfile>(SAMPLE_PROFILES[0]); // Sothea Chan default
  const [language, setLanguage] = useState<Language>('km'); // Khmer default
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [initialTutorTopic, setInitialTutorTopic] = useState<string | undefined>(undefined);

  const handleTutorForCareer = (careerTitle: string, keySkill: string) => {
    setInitialTutorTopic(`${careerTitle}: ${keySkill}`);
    setActiveTab('tutor');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      {/* Top Application Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        profile={profile}
        onOpenProfileModal={() => setIsProfileModalOpen(true)}
        language={language}
        setLanguage={setLanguage}
      />

      {/* Main View Area */}
      <main className="flex-1 overflow-x-hidden">
        {activeTab === 'chat' && (
          <ChatView
            profile={profile}
            onNavigateTab={setActiveTab}
            onRequestStudyPlan={() => setActiveTab('planner')}
            onRequestCareers={() => setActiveTab('careers')}
            language={language}
          />
        )}

        {activeTab === 'planner' && (
          <StudyPlanView 
            profile={profile} 
            language={language}
          />
        )}

        {activeTab === 'careers' && (
          <CareerEngineView
            profile={profile}
            onTutorForCareer={handleTutorForCareer}
            language={language}
          />
        )}

        {activeTab === 'tutor' && (
          <TutorView
            profile={profile}
            initialTopic={initialTutorTopic}
            language={language}
          />
        )}

        {activeTab === 'rag' && (
          <RAGKnowledgeView />
        )}
      </main>

      {/* Student Profile Setup Modal */}
      <ProfileModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        profile={profile}
        onSaveProfile={(updated) => setProfile(updated)}
        language={language}
      />
    </div>
  );
}
