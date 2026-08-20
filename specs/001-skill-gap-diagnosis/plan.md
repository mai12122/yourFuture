# Technical Implementation Plan: Skill-Gap Diagnosis & Adaptive Study Schedule

**Feature Branch**: `001-skill-gap-diagnosis`
**Status**: Approved Plan

---

## 1. Technical Architecture & Tech Stack

- **Frontend**: React 19 + TypeScript + Vite (`src/components/CareerEngineView.tsx`, `src/components/StudyPlanView.tsx`, `src/types.ts`).
- **Backend API**: Express 4.x + TypeScript (`server.ts`).
- **LLM Integration**: `@google/genai` (Gemini 2.5 Flash) with structured JSON schemas and offline fallback functions.
- **Styling & Icons**: Tailwind CSS 4.x + Lucide React (`AlertTriangle`, `Calendar`, `Sparkles`, `Clock`).

---

## 2. Data Models & API Contracts

### Data Models (`src/types.ts`):
```typescript
export interface CareerRecommendationResponse {
  summary: string;
  topCareers: CareerMatch[];
  skillGapsToAddress: string[];
  recommendedElectives: string[];
}

export interface StudyPlanResponse {
  weeklySummary: string;
  schedule: StudyScheduleDayItem[];
  tipsForLearningStyle: string[];
  recommendedPacingAdvice: string;
}
```

### API Endpoints:
1. `POST /api/career-recommend`
   - **Request**: `{ profile: StudentProfile }`
   - **Response**: `CareerRecommendationResponse` (HTTP 200)
2. `POST /api/study-plan`
   - **Request**: `{ profile: StudentProfile }`
   - **Response**: `StudyPlanResponse` (HTTP 200)

---

## 3. Resilience & Fallback Strategy
- When `GEMINI_API_KEY` is not provided or API calls timeout, invoke `fallbackCareerRecommendations(profile)` and `fallbackStudyPlan(profile)`.
- Enforce input clamping for study hours ($5 \le \text{hours} \le 40$).
