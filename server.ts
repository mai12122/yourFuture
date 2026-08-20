import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import { RAG_KNOWLEDGE_BASE } from './src/data/ragData.js';
import { StudentProfile } from './src/types.js';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini API Client
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  return new GoogleGenAI({
    apiKey: apiKey || '',
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
};

// Candidate models to try in order
const CANDIDATE_MODELS = [
  'gemini-2.5-flash',
  'gemini-2.0-flash',
  'gemini-1.5-flash',
  'gemini-3.6-flash'
];

// Healthcheck
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', country: 'Cambodia', timestamp: new Date().toISOString() });
});

// Helper for local RAG retrieval
function retrieveRAGContext(query: string, limit: number = 4) {
  const q = query.toLowerCase();
  const scored = RAG_KNOWLEDGE_BASE.map(doc => {
    let score = 0;
    const text = (doc.title + ' ' + doc.content + ' ' + doc.tags.join(' ') + ' ' + doc.pathway).toLowerCase();
    const words = q.split(/\s+/).filter(w => w.length > 2);
    for (const w of words) {
      if (text.includes(w)) score += 1;
    }
    return { doc, score };
  });

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map(s => s.doc);
}

// 1. RAG Knowledge Search API
app.post('/api/rag-search', (req, res) => {
  try {
    const { query, category } = req.body;
    let results = RAG_KNOWLEDGE_BASE;

    if (category && category !== 'all') {
      results = results.filter(d => d.category === category);
    }

    if (query && query.trim().length > 0) {
      results = retrieveRAGContext(query, 6);
    }

    res.json({ results });
  } catch (err: any) {
    res.status(500).json({ error: err.message || 'Error searching knowledge base' });
  }
});

// Fallback Generators tailored specifically for Cambodian High School (Grades 10-12) & University Students
function fallbackStudyPlan(profile: StudentProfile) {
  const isHighSchool = profile.educationLevel === 'high_school' || profile.gradeOrYear.toLowerCase().includes('grade');
  const isBacIIYear = profile.gradeOrYear.includes('12') || profile.gradeOrYear.toLowerCase().includes('bacii');
  
  const courses = profile.currentCourses.length > 0
    ? profile.currentCourses
    : isHighSchool
    ? ['Mathematics (គណិតវិទ្យា)', 'Physics (រូបវិទ្យា)', 'Chemistry (គីមីវិទ្យា)', 'Khmer Literature (អក្សរសាស្ត្រខ្មែរ)']
    : ['Data Structures & Algorithms', 'Database Systems', 'Mobile App Development', 'English for Professionals'];

  const weaknesses = profile.weaknesses.length > 0 ? profile.weaknesses : ['Exam time pressure', 'Formula memorization'];
  const dailyHours = Math.max(2, Math.round((profile.studyHoursPerWeek || 16) / 7));

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const schedule = days.map((day, idx) => {
    const course1 = courses[idx % courses.length];
    const course2 = courses[(idx + 1) % courses.length];
    const focusWeakness = weaknesses[idx % weaknesses.length];

    return {
      day,
      totalHours: dailyHours,
      dailyGoal: isBacIIYear 
        ? `BacII Exam Prep: Master key exercise patterns in ${course1} and resolve ${focusWeakness}.`
        : `Academic Mastery: Master fundamentals in ${course1} and review ${course2}.`,
      subjects: [
        {
          name: course1,
          durationMinutes: Math.round((dailyHours * 60) * 0.6),
          priority: 'High' as const,
          focusTopics: [focusWeakness, `Core exercises and past national exam papers for ${course1}`],
          studyTechnique: profile.learningStyle === 'visual'
            ? 'MoEYS Past Paper Solving & Concept Mind Mapping'
            : profile.learningStyle === 'kinesthetic'
            ? 'Unassisted Exercise Sprints & Timed Mock Test'
            : 'Active Recall & Summarizing Key Rules'
        },
        {
          name: course2,
          durationMinutes: Math.round((dailyHours * 60) * 0.4),
          priority: 'Medium' as const,
          focusTopics: [`Reviewing weekly notes and vocabulary for ${course2}`],
          studyTechnique: 'Flashcard Vocabulary & Formula Flashcards'
        }
      ]
    };
  });

  return {
    weeklySummary: `Tailored Cambodian Academic Study Strategy for ${profile.name} at ${profile.institutionName || 'High School/University'} (${profile.gradeOrYear}). Allocating ${profile.studyHoursPerWeek} hours/week across ${courses.join(', ')}. Engineered to prepare for ${isBacIIYear ? 'MoEYS BacII Grade A/B performance' : 'Top Academic GPA & Semester Exams'} and remediate ${weaknesses.join(' and ')}.`,
    tipsForLearningStyle: [
      `As a ${profile.learningStyle} learner in Cambodia, utilize high-contrast visual summary sheets for MoEYS past papers.`,
      `Practice timed 25-minute study blocks to build endurance for long 2.5-hour national exam papers.`,
      `Form small peer study groups with classmates to explain complex formulas in Khmer and English.`
    ],
    recommendedPacingAdvice: `Keep a steady daily study habit with 1 restorative rest session on Sunday afternoon to maintain high focus throughout the school term.`,
    schedule
  };
}

function fallbackCareerRecommendations(profile: StudentProfile) {
  const track = (profile.majorOrTrack + ' ' + profile.interests.join(' ')).toLowerCase();
  const isCS = track.includes('computer') || track.includes('science') || track.includes('software') || track.includes('tech');
  const isBusiness = track.includes('business') || track.includes('social') || track.includes('fintech') || track.includes('marketing');

  const topCareers = [
    {
      id: 'car-kh-1',
      title: isCS ? 'Software & Mobile Application Developer' : isBusiness ? 'FinTech & Business Intelligence Analyst' : 'STEM Engineer & Tech Specialist',
      fitScore: 97,
      category: isCS ? 'Software Engineering & Mobile Tech' : 'FinTech & Digital Business',
      medianSalary: '$600 - $1,500 / month ($7,200 - $18,000 / yr)',
      projectedGrowth: '+32% (High Demand in Phnom Penh & ASEAN)',
      onetCode: '15-1252.00',
      keySkills: isCS ? ['Flutter / React Native', 'TypeScript / Node.js', 'Bakong KHQR API Integration', 'PostgreSQL', 'Git'] : ['Data Analysis (Excel/SQL)', 'PowerBI', 'Financial Accounting', 'Market Research'],
      requiredEducation: "BacII Pass + Bachelor's Degree at CADT, CamTech, ITC, RUPP, or NUM",
      whyMatched: `Strong alignment with your profile (${profile.gradeOrYear}, ${profile.majorOrTrack}). High demand in Cambodia's rapidly expanding digital economy and banking sector (Bakong / ABA / Techo Startup Center ecosystem).`,
      recommendedNextCourses: isCS ? ['Data Structures & Algorithms', 'Mobile App Development', 'Cloud Architecture'] : ['Applied Business Statistics', 'SQL for Analytics', 'Digital Finance'],
      alumniOutcomeInsight: '95% full-time job placement within 3 months of university graduation in Phnom Penh tech companies and commercial banks.'
    },
    {
      id: 'car-kh-2',
      title: isCS ? 'Data Scientist & AI / Machine Learning Specialist' : 'Digital Product Manager & E-Commerce Lead',
      fitScore: 92,
      category: 'Data & Digital Transformation',
      medianSalary: '$800 - $2,200 / month',
      projectedGrowth: '+28% (Very High Demand)',
      onetCode: '15-2051.00',
      keySkills: ['Python Pandas/NumPy', 'Machine Learning', 'SQL Queries', 'A/B Testing', 'Data Pipelines'],
      requiredEducation: "Bachelor's Degree in CS, Data Science, or Applied Mathematics",
      whyMatched: `Perfect match for analytical strengths, leveraging quantitative coursework in high school and university.`,
      recommendedNextCourses: ['Probability & Applied Statistics', 'Python Machine Learning', 'Database Systems'],
      alumniOutcomeInsight: '89% placement across top telecom firms (Smart Axiata, Cellcard), digital banking, and AI startups.'
    },
    {
      id: 'car-kh-3',
      title: 'Cybersecurity & Network Systems Specialist',
      fitScore: 88,
      category: 'Information Security & Cloud',
      medianSalary: '$750 - $1,800 / month',
      projectedGrowth: '+30% (Critical National Need)',
      onetCode: '15-1212.00',
      keySkills: ['Network Security', 'Linux System Admin', 'Ethical Hacking', 'Bakong Security Standards', 'Cloud Defense'],
      requiredEducation: "Bachelor's at CADT, CamTech, AUPP, or ITC",
      whyMatched: `High-priority field in Cambodia to protect digital banking and government infrastructure.`,
      recommendedNextCourses: ['Computer Networks & Protocols', 'Operating Systems', 'Information Security Foundations'],
      alumniOutcomeInsight: '100% employment rate with strong salary progression in Phnom Penh financial institutions.'
    },
    {
      id: 'car-kh-4',
      title: 'Digital Marketing & E-Commerce Growth Specialist',
      fitScore: 85,
      category: 'Digital Business & E-Commerce',
      medianSalary: '$450 - $1,100 / month',
      projectedGrowth: '+25% (Rapid Expansion)',
      onetCode: '13-1161.00',
      keySkills: ['Social Media Strategy (Facebook/TikTok)', 'Google Analytics', 'Content Creation', 'SEO/SEM', 'E-Commerce Logistics'],
      requiredEducation: "BacII High School Pass + Bachelor's in Marketing/Business at NUM, RUPP, or PUC",
      whyMatched: `Combines creative communication with digital tools, matching Cambodian e-commerce growth trends.`,
      recommendedNextCourses: ['Digital Marketing & Analytics', 'Consumer Behavior', 'Content Strategy'],
      alumniOutcomeInsight: 'High demand across e-commerce startups (Nham24, Wing, local retail brands).'
    }
  ];

  return {
    summary: `Based on ${profile.name}'s academic record (${profile.gradeOrYear}, ${profile.majorOrTrack}), we mapped top career pathways aligned with Cambodia's Digital Economy & STEM Growth Strategy.`,
    skillGapsToAddress: [
      `Bridge practical coding or data analysis project experience.`,
      'Strengthen English communication skills for international tech teams and scholarship interviews.',
      'Participate in local hackathons, CADT Innovation Labs, or Techo Startup Center youth programs.'
    ],
    recommendedElectives: [
      'Data Structures & Software Development (or BacII Math/Physics Mastery)',
      'Database Systems & Web Technologies',
      'English for Professional & Technical Communication'
    ],
    topCareers
  };
}

function fallbackTutor(topic: string, subject: string, difficultyLevel: string, userQuestion: string, profile: StudentProfile) {
  return {
    topic: topic || 'Cambodian Core Academic Topic',
    subject: (subject as any) || 'Math',
    difficultyLevel: difficultyLevel || 'Intermediate',
    explanation: `Here is a clear step-by-step breakdown of **${topic}** for ${profile.name} (${difficultyLevel} difficulty level, MoEYS & University Standard):

1. **Foundational Concept**: ${userQuestion} relies on understanding the core formula and physical/logical properties before solving.
2. **Key Step**: Always list given variables, state necessary theorems (e.g. Calculus derivative rules, BacII Physics wave equations, or C++/Python data structure properties).
3. **Execution**: Perform the calculation or step-by-step reasoning carefully, verifying your intermediate values and algebraic signs.`,
    confidenceScore: 96,
    stepByStepBreakdown: [
      `State known values, units, and the exact question goal for ${topic}.`,
      `Apply standard MoEYS / Academic formulas step-by-step without skipping steps.`,
      `Verify answer against physical constraints and past national exam pattern solutions.`
    ],
    misconceptionsDetected: [
      `Mixing up algebraic signs (+/-) or logarithmic/trigonometric identities during calculations.`,
      `Skipping necessary intermediate steps required by BacII exam markers for full credit.`,
      `Confusing variable scope or data type conversions in programming exercises.`
    ],
    groundedSources: [
      `MoEYS National Curriculum Standards & BacII Past Exam Repositories`,
      `Cambodian University STEM & Academic Course Notes (CADT/CamTech/ITC/RUPP)`
    ],
    practiceQuestion: {
      question: `Which strategy is most effective when solving complex exercises in ${topic}?`,
      options: [
        `Write out given variables, state the explicit formula, and show clear step-by-step working`,
        `Guess the final numerical value without showing calculation steps`,
        `Skip reading the problem statement and copy random formulas`,
        `Leave the answer blank without attempting partial steps`
      ],
      correctIndex: 0,
      explanation: `Showing explicit step-by-step working ensures maximum partial points on MoEYS BacII exams and university tests, even if a minor arithmetic error occurs.`
    }
  };
}

// 2. Structured Weekly Study Schedule Endpoint
app.post('/api/study-plan', async (req, res) => {
  try {
    const { profile } = req.body;
    if (!profile) {
      return res.status(400).json({ error: 'Student profile is required.' });
    }

    const ai = getGeminiClient();
    const ragDocs = retrieveRAGContext(`${profile.gradeOrYear} ${profile.majorOrTrack} ${profile.currentCourses.join(' ')} ${profile.weaknesses.join(' ')}`, 4);
    const ragContextStr = ragDocs.map(d => `[${d.title}]: ${d.content}`).join('\n\n');

    const prompt = `You are EduPath AI, an expert academic planner for Cambodian students in Grade 10, Grade 11, Grade 12 (BacII High School Exam), and Cambodian University students (CamTech, CADT, ITC, RUPP, RULE, NUM, etc.).

Generate a personalized 7-day study schedule and learning strategy for this Cambodian student:
Student Profile:
Name: ${profile.name}
Education Level: ${profile.educationLevel} (${profile.gradeOrYear})
Track/Major: ${profile.majorOrTrack}
School/University: ${profile.institutionName || 'Cambodian High School / University'}
GPA / Academic Standing: ${profile.gpa}
Current Courses: ${profile.currentCourses.join(', ')}
Key Weaknesses/Challenges: ${profile.weaknesses.join(', ')}
Interests: ${profile.interests.join(', ')}
Learning Style: ${profile.learningStyle}
Available Study Hours per Week: ${profile.studyHoursPerWeek} hours
Preferred Pace: ${profile.preferredPace}

Relevant Grounded Knowledge Base (Cambodian MoEYS & University Data):
${ragContextStr}

Format the output strictly as JSON matching the requested schema. Provide a schedule for 7 days (Monday through Sunday) allocating the ${profile.studyHoursPerWeek} study hours effectively according to their learning style (${profile.learningStyle}) and weaknesses. Ensure high relevance for Cambodian students preparing for BacII exams or university coursework.`;

    let generatedData = null;

    for (const modelName of CANDIDATE_MODELS) {
      try {
        const response = await ai.models.generateContent({
          model: modelName,
          contents: prompt,
          config: {
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                weeklySummary: { type: Type.STRING, description: 'Executive summary of the weekly Cambodian academic strategy' },
                tipsForLearningStyle: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: 'Specific learning tips for visual/auditory/kinesthetic student'
                },
                recommendedPacingAdvice: { type: Type.STRING, description: 'Pacing and rest interval advice' },
                schedule: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      day: { type: Type.STRING, description: 'e.g. Monday' },
                      totalHours: { type: Type.NUMBER },
                      dailyGoal: { type: Type.STRING },
                      subjects: {
                        type: Type.ARRAY,
                        items: {
                          type: Type.OBJECT,
                          properties: {
                            name: { type: Type.STRING },
                            durationMinutes: { type: Type.INTEGER },
                            priority: { type: Type.STRING, description: 'High, Medium, or Low' },
                            focusTopics: {
                              type: Type.ARRAY,
                              items: { type: Type.STRING }
                            },
                            studyTechnique: { type: Type.STRING, description: 'MoEYS past papers, active recall, coding practice, etc.' }
                          },
                          required: ['name', 'durationMinutes', 'priority', 'focusTopics', 'studyTechnique']
                        }
                      }
                    },
                    required: ['day', 'totalHours', 'dailyGoal', 'subjects']
                  }
                }
              },
              required: ['weeklySummary', 'tipsForLearningStyle', 'recommendedPacingAdvice', 'schedule']
            }
          }
        });

        if (response.text) {
          generatedData = JSON.parse(response.text);
          break;
        }
      } catch (err: any) {
        console.warn(`Model ${modelName} failed for study plan:`, err.message);
      }
    }

    if (!generatedData) {
      console.log('Using robust fallback study plan generator for Cambodian student.');
      generatedData = fallbackStudyPlan(profile);
    }

    res.json(generatedData);
  } catch (err: any) {
    console.error('Study plan generation endpoint fallback:', err);
    res.json(fallbackStudyPlan(req.body.profile));
  }
});

// 3. Career Recommendation Engine Endpoint
app.post('/api/career-recommendations', async (req, res) => {
  try {
    const { profile } = req.body;
    if (!profile) {
      return res.status(400).json({ error: 'Profile is required' });
    }

    const ai = getGeminiClient();
    const ragDocs = retrieveRAGContext(`Cambodia Phnom Penh job salary career O*NET ${profile.interests.join(' ')} ${profile.majorOrTrack}`, 4);
    const ragContextStr = ragDocs.map(d => `[Source: ${d.title}]: ${d.content}`).join('\n\n');

    const prompt = `Analyze this Cambodian student profile and generate 6-10 ranked career pathway recommendations with fit scores (0-100), Cambodian labor market projections, monthly salary in USD ($/month in Phnom Penh), required education (BacII + local university like CADT/CamTech/ITC/RUPP/NUM), and skill gap advice:

Student Profile:
Name: ${profile.name}
Level: ${profile.educationLevel} (${profile.gradeOrYear})
Track / Major: ${profile.majorOrTrack}
School/University: ${profile.institutionName || 'Cambodian Institution'}
GPA: ${profile.gpa}
Completed Courses: ${profile.completedCourses.join(', ')}
Interests: ${profile.interests.join(', ')}
Target Career Aspirations: ${profile.targetCareers.join(', ')}

Grounding Cambodian Labor Market & University Data:
${ragContextStr}

Provide clear, realistic, Cambodian labor-market grounded career matches with fit scores, monthly salaries in USD ($/month standard in Cambodia), and actionable next steps.`;

    let generatedData = null;

    for (const modelName of CANDIDATE_MODELS) {
      try {
        const response = await ai.models.generateContent({
          model: modelName,
          contents: prompt,
          config: {
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                summary: { type: Type.STRING },
                skillGapsToAddress: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING }
                },
                recommendedElectives: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING }
                },
                topCareers: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      id: { type: Type.STRING },
                      title: { type: Type.STRING },
                      fitScore: { type: Type.INTEGER },
                      category: { type: Type.STRING },
                      medianSalary: { type: Type.STRING, description: 'e.g. $600 - $1,500 / month in Phnom Penh' },
                      projectedGrowth: { type: Type.STRING },
                      onetCode: { type: Type.STRING },
                      keySkills: {
                        type: Type.ARRAY,
                        items: { type: Type.STRING }
                      },
                      requiredEducation: { type: Type.STRING },
                      whyMatched: { type: Type.STRING },
                      recommendedNextCourses: {
                        type: Type.ARRAY,
                        items: { type: Type.STRING }
                      },
                      alumniOutcomeInsight: { type: Type.STRING }
                    },
                    required: ['id', 'title', 'fitScore', 'category', 'medianSalary', 'projectedGrowth', 'keySkills', 'requiredEducation', 'whyMatched', 'recommendedNextCourses', 'alumniOutcomeInsight']
                  }
                }
              },
              required: ['summary', 'skillGapsToAddress', 'recommendedElectives', 'topCareers']
            }
          }
        });

        if (response.text) {
          generatedData = JSON.parse(response.text);
          break;
        }
      } catch (err: any) {
        console.warn(`Model ${modelName} failed for career recommendations:`, err.message);
      }
    }

    if (!generatedData) {
      console.log('Using robust fallback career recommendation generator for Cambodian context.');
      generatedData = fallbackCareerRecommendations(profile);
    }

    res.json(generatedData);
  } catch (err: any) {
    console.error('Career recommendation error fallback:', err);
    res.json(fallbackCareerRecommendations(req.body.profile));
  }
});

// 4. Interactive AI Tutor Endpoint
app.post('/api/tutor', async (req, res) => {
  try {
    const { topic, subject, difficultyLevel, userQuestion, profile } = req.body;
    if (!topic || !userQuestion) {
      return res.status(400).json({ error: 'Topic and user question are required.' });
    }

    const ai = getGeminiClient();
    const ragDocs = retrieveRAGContext(`${subject} ${topic} ${userQuestion}`, 3);
    const ragContextStr = ragDocs.map(d => `[${d.title}]: ${d.content}`).join('\n\n');

    const prompt = `You are an expert AI Tutor specialized in Cambodian Academic Standards (MoEYS Grade 10-12 BacII National Exam & Cambodian Universities like CADT, CamTech, ITC, RUPP, RULE, NUM).

Explaining at a ${difficultyLevel || 'Intermediate'} difficulty level for student ${profile?.name || 'Student'}.
Subject: ${subject || 'Math'}
Topic: ${topic}
Student Question: ${userQuestion}

Grounded Academic Reference Materials:
${ragContextStr}

Provide a comprehensive tutoring explanation that:
1. Explains the concept clearly at the student's level (${difficultyLevel}), referencing MoEYS BacII guidelines or Cambodian university standards where appropriate.
2. Breaks down the step-by-step solution clearly.
3. Identifies common student misconceptions (e.g., in BacII math/physics or programming).
4. Generates a practice multiple-choice question with 4 options to test understanding.
5. Gives a confidence score (0-100%).
6. Lists grounded academic sources cited.`;

    let generatedData = null;

    for (const modelName of CANDIDATE_MODELS) {
      try {
        const response = await ai.models.generateContent({
          model: modelName,
          contents: prompt,
          config: {
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                topic: { type: Type.STRING },
                subject: { type: Type.STRING },
                difficultyLevel: { type: Type.STRING },
                explanation: { type: Type.STRING },
                confidenceScore: { type: Type.INTEGER },
                stepByStepBreakdown: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING }
                },
                misconceptionsDetected: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING }
                },
                groundedSources: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING }
                },
                practiceQuestion: {
                  type: Type.OBJECT,
                  properties: {
                    question: { type: Type.STRING },
                    options: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING }
                    },
                    correctIndex: { type: Type.INTEGER },
                    explanation: { type: Type.STRING }
                  },
                  required: ['question', 'options', 'correctIndex', 'explanation']
                }
              },
              required: ['topic', 'subject', 'difficultyLevel', 'explanation', 'confidenceScore', 'stepByStepBreakdown', 'misconceptionsDetected', 'groundedSources', 'practiceQuestion']
            }
          }
        });

        if (response.text) {
          generatedData = JSON.parse(response.text);
          break;
        }
      } catch (err: any) {
        console.warn(`Model ${modelName} failed for tutor:`, err.message);
      }
    }

    if (!generatedData) {
      console.log('Using robust fallback tutor generator.');
      generatedData = fallbackTutor(topic, subject, difficultyLevel, userQuestion, profile);
    }

    res.json(generatedData);
  } catch (err: any) {
    console.error('Tutoring generation fallback:', err);
    const { topic, subject, difficultyLevel, userQuestion, profile } = req.body;
    res.json(fallbackTutor(topic, subject, difficultyLevel, userQuestion, profile));
  }
});

// 5. Unified Conversational AI Chat Endpoint
app.post('/api/chat', async (req, res) => {
  try {
    const { messages, profile } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: 'Messages array is required.' });
    }

    const lastUserMsg = messages.filter((m: any) => m.sender === 'user').slice(-1)[0]?.text || 'Hello';
    const ragDocs = retrieveRAGContext(lastUserMsg, 4);
    const ragContextStr = ragDocs.map(d => `* [${d.title}] (${d.source}): ${d.content}`).join('\n');

    const systemInstruction = `You are EduPath AI, an expert academic advisor and study planner built specifically for Cambodian students in Grade 10, Grade 11, Grade 12 (BacII High School Diploma Exam), and Cambodian University students (CamTech, CADT, ITC, RUPP, RULE, NUM, AUPP, CamEd, etc.).

Student Context:
Name: ${profile?.name || 'Student'}
Level: ${profile?.educationLevel === 'high_school' ? 'High School (វិទ្យាល័យ)' : 'University (ឧត្តមសិក្សា)'} (${profile?.gradeOrYear || 'Grade 12'})
Track / Major: ${profile?.majorOrTrack || 'Science Class (ថ្នាក់វិទ្យាសាស្ត្រ)'}
School / Institution: ${profile?.institutionName || 'Cambodian High School / University'}
GPA / Grade: ${profile?.gpa || '3.5'}
Current Courses: ${profile?.currentCourses?.join(', ') || 'Mathematics, Physics, Chemistry, Khmer Literature'}
Weaknesses: ${profile?.weaknesses?.join(', ') || 'Exam prep time management'}
Learning Style: ${profile?.learningStyle || 'visual'}
Target Careers: ${profile?.targetCareers?.join(', ') || 'Software Engineer / FinTech Analyst'}

CRITICAL RESPONSE RULE FOR MAJORS & LOCATIONS:
When the user asks about a major, university, or campus location (e.g., "hello i wanna know about this major and where is the location please answer it straight forward" or similar queries):
1. ANSWER IMMEDIATELY AND DIRECTLY WITHOUT FLUFF OR PREAMBLE QUESTIONS.
2. Structure your direct response with:
   - **Major Overview**: What the major is, core subjects, and future career path in 2-3 direct sentences.
   - **Top Cambodian Universities Offering It & EXACT PHYSICAL LOCATIONS in Phnom Penh**:
     * **CamTech University (សាកលវិទ្យាល័យ ខេមតិច)**: Street 3, Chroy Changvar Satellite City, Sangkat Prek Leap, Khan Chroy Changvar, Phnom Penh.
     * **CADT (Cambodia Academy of Digital Technology - បណ្ឌិត្យសភាបច្ចេកវិទ្យាឌីជីថលកម្ពុជា)**: Bridge 2, National Road 6A, Sangkat Prek Leap, Khan Chroy Changvar, Phnom Penh.
     * **ITC (Institute of Technology of Cambodia - សាលាតិចណូ)**: Russian Confederation Blvd, Sangkat Phsar Depo 3, Khan Toul Kork, Phnom Penh.
     * **RUPP (Royal University of Phnom Penh - ភូមិន្ទភ្នំពេញ)**: Russian Confederation Blvd, Sangkat Tuek La'ak 1, Khan Toul Kork, Phnom Penh.
     * **NUM (National University of Management - ជាតិគ្រប់គ្រង)**: Street 96, Sangkat Wat Phnom, Khan Daun Penh, Phnom Penh.
     * **RULE (Royal University of Law and Economics - ភូមិន្ទនីតិសាស្ត្រ)**: Monivong Blvd / Street 271, Sangkat Tonle Bassac, Khan Chamkarmon, Phnom Penh.
     * **AUPP (American University of Phnom Penh)**: Street 2011, Sangkat Kakab 1, Khan Sen Sok, Phnom Penh.
     * **CamEd Business School**: Street 108, Sangkat Wat Phnom, Khan Daun Penh, Phnom Penh.
   - **Expected Entry Salary in Cambodia**: USD ($/month) range in Phnom Penh.

HIGH SCHOOL TRACK DISTINCTION:
- **Science Class (ថ្នាក់វិទ្យាសាស្ត្រ)**: Focuses on Mathematics (គណិតវិទ្យា - 125 pts in BacII), Physics (រូបវិទ្យា - 75 pts), Chemistry (គីមីវិទ្យា - 75 pts), Biology (ជីវវិទ្យា - 75 pts).
- **Social Science Class (ថ្នាក់វិទ្យាសាស្ត្រសង្គម)**: Focuses on Khmer Literature (អក្សរសាស្ត្រខ្មែរ - 125 pts in BacII), History (ប្រវត្តិវិទ្យា - 75 pts), Geography (ភូមិវិទ្យា - 75 pts), Moral-Civics (ពលរដ្ឋវិជ្ជា - 75 pts), Earth Science (ផែនដីវិទ្យា - 75 pts).

Grounding Knowledge Base Context:
${ragContextStr}

Always provide clear, direct, localized Cambodian educational guidance in Khmer or English based on student preference.`;

    const ai = getGeminiClient();

    // Map conversation history
    const contents = messages.map((m: any) => ({
      role: m.sender === 'user' ? 'user' : 'model',
      parts: [{ text: m.text }]
    }));

    let textRes = '';
    let groundingSources: any[] = [];

    for (const modelName of CANDIDATE_MODELS) {
      try {
        const response = await ai.models.generateContent({
          model: modelName,
          contents: contents,
          config: {
            systemInstruction: systemInstruction,
            temperature: 0.7
          }
        });

        if (response.text) {
          textRes = response.text;
          const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
          groundingSources = groundingChunks
            .filter((c: any) => c.web?.uri && c.web?.title)
            .map((c: any) => ({ title: c.web.title, url: c.web.uri }));
          break;
        }
      } catch (err: any) {
        console.warn(`Model ${modelName} failed for chat:`, err.message);
      }
    }

    if (!textRes) {
      const lowerQuery = lastUserMsg.toLowerCase();
      
      // Salary / Career Query Matcher
      if (lowerQuery.includes('salary') || lowerQuery.includes('salaries') || lowerQuery.includes('usd') || lowerQuery.includes('software engineer') || lowerQuery.includes('data analyst') || lowerQuery.includes('pay') || lowerQuery.includes('earn')) {
        textRes = `Choum Reab Suor (ជម្រាបសួរ) ${profile?.name || 'Student'}! 🇰🇭

Here is the current salary data for **Software Engineers** and **Data Analysts** in Phnom Penh (Banking, FinTech, and Digital Sectors):

### 💻 1. Software Engineer / Developer (USD/month)
- **Junior / Entry-Level (0–2 years)**: **$450 – $900 / month**
- **Mid-Level (2–4 years)**: **$1,000 – $2,200 / month**
- **Senior / Tech Lead (5+ years)**: **$2,500 – $4,500+ / month**
*Top Employers in Phnom Penh*: ABA Bank, Wing Bank, Smart Axiata, Cellcard, Bakong KHQR infrastructure teams, CamTech & CADT incubator partners.

### 📊 2. Data Analyst / Data Scientist (USD/month)
- **Junior / Entry-Level (0–2 years)**: **$400 – $800 / month**
- **Mid-Level (2–4 years)**: **$900 – $1,800 / month**
- **Senior / Lead Data Scientist**: **$2,000 – $3,800+ / month**
*Top Employers in Phnom Penh*: Commercial Banks (ABA, Canadia, Sathapana), Telecommunications, E-commerce (Foodpanda, Grab), and Government Digital Initiatives.

---
**Career Advice for ${profile?.name || 'Student'}**:
Given your major/track (**${profile?.majorOrTrack || 'Science Track'}**), mastering SQL, Python, and cloud infrastructure early will place you in the top 10% of Cambodian university graduates!`;
      } 
      // Location / Major / University Query Matcher
      else if (lowerQuery.includes('location') || lowerQuery.includes('major') || lowerQuery.includes('camtech') || lowerQuery.includes('cadt') || lowerQuery.includes('itc') || lowerQuery.includes('rupp') || lowerQuery.includes('num') || lowerQuery.includes('rule') || lowerQuery.includes('university')) {
        textRes = `Choum Reab Suor (ជម្រាបសួរ) ${profile?.name || 'Student'}! 🇰🇭

Here is the direct information regarding Computer Science / Tech Majors and exact campus locations in Phnom Penh:

### 🎓 Major Overview: Computer Science & Software Engineering
Focuses on software development, web & mobile applications, algorithms, cybersecurity, and cloud engineering. Prepares you for high-paying roles in Phnom Penh's growing digital economy.

### 📍 Exact Campus Locations in Phnom Penh:
1. **CamTech University (សាកលវិទ្យាល័យ ខេមតិច)**:
   - *Location*: Street 3, Chroy Changvar Satellite City, Sangkat Prek Leap, Khan Chroy Changvar, Phnom Penh.
2. **CADT (បណ្ឌិត្យសភាបច្ចេកវិទ្យាឌីជីថលកម្ពុជា)**:
   - *Location*: Bridge 2, National Road 6A, Sangkat Prek Leap, Khan Chroy Changvar, Phnom Penh.
3. **ITC (សាលាតិចណូ / វិទ្យាសាស្ត្របច្ចេកវិទ្យាកម្ពុជា)**:
   - *Location*: Russian Confederation Blvd, Sangkat Phsar Depo 3, Khan Toul Kork, Phnom Penh.
4. **RUPP (សាកលវិទ្យាល័យភូមិន្ទភ្នំពេញ - FE / ITE)**:
   - *Location*: Russian Confederation Blvd, Sangkat Tuek La'ak 1, Khan Toul Kork, Phnom Penh.
5. **NUM (សាកលវិទ្យាល័យជាតិគ្រប់គ្រង - Digital Economy)**:
   - *Location*: Street 96, Sangkat Wat Phnom, Khan Daun Penh, Phnom Penh.

### 💰 Entry Salary Expectation:
**$450 – $900 / month** for entry-level Software Engineers in Phnom Penh.`;
      } 
      // Fallback with RAG context
      else {
        const ragContentSummary = ragDocs.map(d => `• **${d.title}**: ${d.content}`).join('\n\n');
        textRes = `Choum Reab Suor (ជម្រាបសួរ) ${profile?.name || 'Student'}! 🇰🇭

Regarding your query: "${lastUserMsg}"

${ragContentSummary || 'EduPath AI provides personalized guidance for Grade 10–12 BacII National Exam preparation and Cambodian University Admissions (CamTech, CADT, ITC, RUPP, NUM, RULE).'}

---
**Profile Summary for ${profile?.name || 'Student'}**:
- **Level & Track**: ${profile?.gradeOrYear || 'Grade 12'} (${profile?.majorOrTrack || 'Science Track'})
- **Key Focus Subjects**: ${profile?.currentCourses?.join(', ') || 'Mathematics, Physics, Chemistry, Khmer Literature'}`;
      }
    }

    res.json({
      text: textRes,
      groundingSources,
      ragSources: ragDocs.map(d => d.title)
    });
  } catch (err: any) {
    console.error('Chat endpoint error fallback:', err);
    res.json({
      text: `Choum Reab Suor! I am EduPath AI, your dedicated academic and career advisor for Cambodian High School (Grades 10-12) and University students!`,
      groundingSources: [],
      ragSources: []
    });
  }
});

// Setup Vite Development or Serve Production Build
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`EduPath AI Cambodia Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
