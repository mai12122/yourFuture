import React, { useState, useRef, useEffect } from 'react';
import { 
  Send, 
  Sparkles, 
  Bot, 
  CalendarDays, 
  Briefcase, 
  BookOpenCheck, 
  ExternalLink, 
  RefreshCw, 
  ShieldCheck, 
  HelpCircle 
} from 'lucide-react';
import { ChatMessage, StudentProfile } from '../types';
import { TRANSLATIONS, Language } from '../data/translations';

interface ChatViewProps {
  profile: StudentProfile;
  onNavigateTab: (tab: 'planner' | 'careers' | 'tutor' | 'rag') => void;
  onRequestStudyPlan: () => void;
  onRequestCareers: () => void;
  language: Language;
}

export const ChatView: React.FC<ChatViewProps> = ({
  profile,
  onRequestStudyPlan,
  onRequestCareers,
  language,
}) => {
  const t = TRANSLATIONS[language];

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-msg',
      sender: 'assistant',
      text: language === 'km' 
        ? `ជម្រាបសួរ ${profile.name}! 🇰🇭 👋

ខ្ញុំគឺជា **EduPath AI ប្រព័ន្ធប្រឹក្សាយោបល់ និងបង្រៀនផ្ទាល់ខ្លួនសម្រាប់សិស្ស/និស្សិតកម្ពុជា**។ ខ្ញុំត្រូវបានបង្កើតឡើងដើម្បីជួយសិស្សថ្នាក់ទី១០ ទី១១ ទី១២ (ប្រឡងបាក់ឌុប) និងនិស្សិតឧត្តមសិក្សានៅកម្ពុជាឲ្យទទួលបានជោគជ័យ។

ព័ត៌មានប្រវត្តិរូបសិស្ស **${profile.name}**:
• **កម្រិតសិក្សា & សាលា**: ${profile.gradeOrYear} • ${profile.institutionName || 'វិទ្យាល័យ / សាកលវិទ្យាល័យនៅកម្ពុជា'}
• **ថ្នាក់/ជំនាញ**: ${profile.majorOrTrack} | **ពិន្ទុមធ្យម**: ${profile.gpa}
• **មុខវិជ្ជាសខាន់ៗ**: ${profile.currentCourses.slice(0, 3).join(', ')}

តើខ្ញុំអាចជួយអ្វីអ្នកបានខ្លះនៅថ្ងៃនេះ?
1. 📅 **បង្កើតកាលវិភាគសិក្សា ៧ថ្ងៃ**: សម្រាប់ត្រៀមប្រឡងបាក់ឌុប ឬប្រឡងឆមាសសាកលវិទ្យាល័យ។
2. 💼 **តម្រង់ទិសអាជីពនៅកម្ពុជា**: ស្វែងរកអាជីពសមស្របនៅភ្នំពេញ ជាមួយប្រាក់ខែជា USD ($/ខែ)។
3. 🎓 **គ្រូបង្រៀន AI ពន្យល់ជំហានៗ**: សួរអំពីទីតាំងសាកលវិទ្យាល័យ (CamTech, CADT, ITC, RUPP...) លំហាត់ ឬមេរៀនផ្សេងៗ។`
        : `Choum Reab Suor (ជម្រាបសួរ) ${profile.name}! 🇰🇭 👋

I am your **EduPath AI Cambodian Guidance & Tutoring Agent**. Dedicated to helping Grade 10–12 (MoEYS BacII High School Exam) and University students in Cambodia succeed.

Loaded Profile for **${profile.name}**:
• **Level & School**: ${profile.gradeOrYear} • ${profile.institutionName || 'Cambodian High School / University'}
• **Track / Major**: ${profile.majorOrTrack} | **GPA**: ${profile.gpa}
• **Focus Subjects**: ${profile.currentCourses.slice(0, 3).join(', ')}

How can I help you today?
1. 📅 **Generate a 7-day Study Schedule**: Custom plan for BacII national exam prep or university semester exams.
2. 💼 **Cambodian Career Pathways**: Match your skills to Phnom Penh tech & business careers with salary estimates in USD ($/month).
3. 🎓 **Direct Answers on Majors & Locations**: Ask about any university major, admission details, and exact locations in Phnom Penh!`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMsg],
          profile
        })
      });

      if (!response.ok) {
        throw new Error('Failed to get response from server.');
      }

      const data = await response.json();
      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: 'assistant',
        text: data.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        groundingSources: data.groundingSources
      };

      setMessages(prev => [...prev, botMsg]);
    } catch (err: any) {
      const errorMsg: ChatMessage = {
        id: `err-${Date.now()}`,
        sender: 'assistant',
        text: language === 'km' 
          ? `⚠️ សូមអភ័យទោស មានបញ្ហាក្នុងការទាញយកចម្លើយ AI: ${err.message || 'Server error'}. សូមព្យាយាមម្តងទៀត។`
          : `⚠️ Apologies, I encountered an issue fetching AI guidance: ${err.message || 'Server error'}. Please try again.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div id="chat-view-container" className="flex flex-col h-[calc(100vh-4rem)] max-w-5xl mx-auto px-4 py-4">
      {/* Quick Action Prompt Chips */}
      <div id="chat-quick-actions" className="flex flex-wrap items-center gap-2 mb-3 bg-slate-900/60 p-2.5 rounded-2xl border border-slate-800 text-xs">
        <span className="text-slate-400 font-semibold text-[11px] uppercase tracking-wider flex items-center mr-1">
          <Sparkles className="w-3.5 h-3.5 text-amber-400 mr-1" /> {t.quickActions}
        </span>

        <button
          onClick={onRequestStudyPlan}
          className="flex items-center space-x-1.5 bg-indigo-950/80 hover:bg-indigo-900 text-indigo-300 border border-indigo-700/50 px-3 py-1 rounded-xl font-medium transition-colors"
        >
          <CalendarDays className="w-3.5 h-3.5" />
          <span>{t.studyPlanBtn}</span>
        </button>

        <button
          onClick={onRequestCareers}
          className="flex items-center space-x-1.5 bg-emerald-950/80 hover:bg-emerald-900 text-emerald-300 border border-emerald-700/50 px-3 py-1 rounded-xl font-medium transition-colors"
        >
          <Briefcase className="w-3.5 h-3.5" />
          <span>{t.careersBtn}</span>
        </button>

        <button
          onClick={() => handleSendMessage(
            language === 'km'
              ? `តើតម្រូវការ និងយុទ្ធសាស្ត្រប្រឡងបាក់ឌុប ${profile.majorOrTrack.includes('Social') ? 'ថ្នាក់វិទ្យាសាស្ត្រសង្គម' : 'ថ្នាក់វិទ្យាសាស្ត្រ'} យ៉ាងដូចម្តេច?`
              : `How can I prepare for the Grade 12 MoEYS BacII National Exam in ${profile.currentCourses[0] || 'Mathematics'}?`
          )}
          className="flex items-center space-x-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 px-3 py-1 rounded-xl font-medium transition-colors"
        >
          <BookOpenCheck className="w-3.5 h-3.5 text-amber-400" />
          <span>{t.baciiBtn}</span>
        </button>

        <button
          onClick={() => handleSendMessage(
            language === 'km'
              ? `ជម្រាបសួរ ខ្ញុំចង់ដឹងអំពីជំនាញ Computer Science និងទីតាំងសាកលវិទ្យាល័យ CamTech, CADT, ITC, RUPP នៅភ្នំពេញ សូមឆ្លើយឲ្យត្រង់ៗ`
              : `Hello, I wanna know about Computer Science major and where is the location of universities like CamTech, CADT, ITC, RUPP in Phnom Penh please answer it straight forward`
          )}
          className="flex items-center space-x-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 px-3 py-1 rounded-xl font-medium transition-colors"
        >
          <HelpCircle className="w-3.5 h-3.5 text-indigo-400" />
          <span>{t.uniAdmissionBtn}</span>
        </button>
      </div>

      {/* Messages Scroll Region */}
      <div id="chat-messages-box" className="flex-1 overflow-y-auto bg-slate-900/40 border border-slate-800/80 rounded-2xl p-4 sm:p-6 space-y-4 mb-3 shadow-inner">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-start space-x-3 ${
              msg.sender === 'user' ? 'justify-end' : 'justify-start'
            }`}
          >
            {msg.sender === 'assistant' && (
              <div className="w-8 h-8 rounded-xl bg-indigo-600/30 border border-indigo-500/40 text-indigo-300 flex items-center justify-center shrink-0 mt-0.5">
                <Bot className="w-4 h-4" />
              </div>
            )}

            <div
              className={`max-w-[85%] sm:max-w-[75%] rounded-2xl p-4 text-xs sm:text-sm leading-relaxed ${
                msg.sender === 'user'
                  ? 'bg-indigo-600 text-white rounded-tr-none shadow-md'
                  : 'bg-slate-900 border border-slate-800 text-slate-200 rounded-tl-none shadow-sm'
              }`}
            >
              <div className="whitespace-pre-wrap font-sans">{msg.text}</div>

              {/* Grounded Web & RAG Citations */}
              {msg.groundingSources && msg.groundingSources.length > 0 && (
                <div className="mt-3 pt-2 border-t border-slate-800 text-[11px] text-slate-400">
                  <span className="font-semibold text-slate-300 flex items-center gap-1 mb-1">
                    <ShieldCheck className="w-3 h-3 text-emerald-400" /> Grounded Web Citations:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {msg.groundingSources.map((src, i) => (
                      <a
                        key={i}
                        href={src.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center space-x-1 bg-slate-800/80 hover:bg-slate-800 text-indigo-300 px-2 py-0.5 rounded border border-slate-700/60 transition-colors"
                      >
                        <span className="truncate max-w-[180px]">{src.title}</span>
                        <ExternalLink className="w-3 h-3 shrink-0" />
                      </a>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-2 text-[10px] opacity-60 text-right">
                {msg.timestamp}
              </div>
            </div>

            {msg.sender === 'user' && (
              <div className="w-8 h-8 rounded-xl bg-slate-800 border border-slate-700 text-indigo-400 flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs">
                {profile.name.charAt(0)}
              </div>
            )}
          </div>
        ))}

        {isLoading && (
          <div className="flex items-center space-x-3 text-slate-400 text-xs py-2">
            <div className="w-8 h-8 rounded-xl bg-indigo-600/30 border border-indigo-500/40 text-indigo-300 flex items-center justify-center animate-pulse">
              <Bot className="w-4 h-4" />
            </div>
            <div className="flex items-center space-x-2 bg-slate-900 border border-slate-800 px-4 py-2.5 rounded-2xl">
              <RefreshCw className="w-3.5 h-3.5 animate-spin text-indigo-400" />
              <span>
                {language === 'km' 
                  ? 'EduPath AI កំពុងវិភាគព័ត៌មានប្រវត្តិរូប និងទិន្នន័យអប់រំកម្ពុជា...'
                  : 'EduPath AI is reasoning across your profile, MoEYS standards, and Cambodian labor market data...'}
              </span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Box */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage();
        }}
        className="flex items-center space-x-2 bg-slate-900 border border-slate-800 p-2 rounded-2xl focus-within:border-indigo-500/80 transition-colors shadow-lg"
      >
        <input
          id="chat-input-field"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t.inputPlaceholder}
          className="flex-1 bg-transparent px-3 py-2 text-xs sm:text-sm text-slate-100 focus:outline-none placeholder-slate-500"
          disabled={isLoading}
        />
        <button
          id="send-chat-msg-btn"
          type="submit"
          disabled={!input.trim() || isLoading}
          className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 disabled:hover:bg-indigo-600 text-white p-2.5 rounded-xl transition-all shadow-md flex items-center justify-center"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};
