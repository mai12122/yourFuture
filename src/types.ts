export type LearningStyle = 'visual' | 'auditory' | 'kinesthetic' | 'reading_writing';
export type EducationLevel = 'high_school' | 'undergrad';

export interface StudentProfile {
  id: string;
  name: string;
  educationLevel: EducationLevel;
  gradeOrYear: string; // e.g. "Grade 12 (BacII Exam Year)", "University Year 2 (Sophomore)"
  majorOrTrack: string; // e.g., "Science Track (ថ្នាក់វិទ្យាសាស្ត្រ)", "Social Science Track", "Computer Science", "FinTech"
  institutionName: string; // e.g. "Hun Sen High School", "CamTech", "CADT", "ITC", "RUPP"
  gpa: number; // e.g., 3.8 / Grade A
  completedCourses: string[];
  currentCourses: string[];
  weaknesses: string[];
  interests: string[];
  targetCareers: string[];
  learningStyle: LearningStyle;
  studyHoursPerWeek: number;
  preferredPace: 'slow_thorough' | 'balanced' | 'fast_paced';
}

export interface StudyScheduleDayItem {
  day: string; // e.g., "Monday"
  subjects: {
    name: string;
    durationMinutes: number;
    priority: 'High' | 'Medium' | 'Low';
    focusTopics: string[];
    studyTechnique: string;
  }[];
  totalHours: number;
  dailyGoal: string;
}

export interface StudyPlanResponse {
  weeklySummary: string;
  schedule: StudyScheduleDayItem[];
  tipsForLearningStyle: string[];
  recommendedPacingAdvice: string;
}

export interface CareerMatch {
  id: string;
  title: string;
  fitScore: number; // 0-100
  category: string;
  medianSalary: string; // Monthly salary in USD in Cambodia, e.g., "$800 - $1,500 / month"
  projectedGrowth: string;
  onetCode?: string;
  keySkills: string[];
  requiredEducation: string; // e.g., "BacII Grade A/B + Bachelor's in CS at CADT/ITC/CamTech"
  whyMatched: string;
  recommendedNextCourses: string[];
  alumniOutcomeInsight: string;
}

export interface CareerRecommendationResponse {
  summary: string;
  topCareers: CareerMatch[];
  skillGapsToAddress: string[];
  recommendedElectives: string[];
}

export interface TutoringExplanation {
  topic: string;
  subject: 'Math' | 'English' | 'Science' | 'Khmer Literature' | 'General';
  difficultyLevel: 'Beginner' | 'Intermediate' | 'Advanced';
  explanation: string;
  stepByStepBreakdown: string[];
  misconceptionsDetected: string[];
  practiceQuestion: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
  confidenceScore: number; // 0 - 100%
  groundedSources: string[];
}

export interface RAGDocument {
  id: string;
  title: string;
  category: 'course_catalog' | 'job_market' | 'study_material' | 'alumni_data';
  pathway: string;
  content: string;
  tags: string[];
  source: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant' | 'system';
  text: string;
  timestamp: string;
  type?: 'general' | 'study_plan' | 'career_recommendation' | 'tutoring';
  structuredData?: {
    studyPlan?: StudyPlanResponse;
    careerMatches?: CareerMatch[];
    tutoringDetails?: TutoringExplanation;
    sources?: string[];
  };
  groundingSources?: { title: string; url: string }[];
}
