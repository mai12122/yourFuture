# Tasks: Skill-Gap Diagnosis & Adaptive Study Schedule

**Feature Branch**: `001-skill-gap-diagnosis`
**Status**: Ready for Implementation

---

## Task Breakdown

### Phase 1: Setup & Data Contracts
- [x] **Task 1.1 (Data Types)**: Define `CareerRecommendationResponse`, `StudyScheduleDayItem`, and `StudyPlanResponse` in [`src/types.ts`](file:///d:/UrFuture/src/types.ts).
- [x] **Task 1.2 (Translations)**: Add Khmer and English translation strings for diagnostic warnings and study schedule headers in [`src/data/translations.ts`](file:///d:/UrFuture/src/data/translations.ts).

### Phase 2: Backend API & AI Diagnostic Engine
- [x] **Task 2.1 (Offline Fallback Handlers)**: Implement `fallbackCareerRecommendations` and `fallbackStudyPlan` in [`server.ts`](file:///d:/UrFuture/server.ts) to guarantee zero-crash execution.
- [x] **Task 2.2 (Gemini Structured Prompting)**: Implement `/api/career-recommend` and `/api/study-plan` endpoints in [`server.ts`](file:///d:/UrFuture/server.ts) using `@google/genai` with strict JSON response schemas.
- [x] **Task 2.3 (Input Clamping & Validation)**: Clamp `studyHoursPerWeek` between 5 and 40 hours in the backend route.

### Phase 3: Frontend UI Components
- [x] **Task 3.1 (Skill-Gap Diagnostic UI)**: Render `skillGapsToAddress` bullet items with `AlertTriangle` warning icons in [`src/components/CareerEngineView.tsx`](file:///d:/UrFuture/src/components/CareerEngineView.tsx).
- [x] **Task 3.2 (Adaptive Study Plan UI)**: Build the 7-day interactive study schedule table with daily subject breakdowns and JSON export in [`src/components/StudyPlanView.tsx`](file:///d:/UrFuture/src/components/StudyPlanView.tsx).
- [x] **Task 3.3 (Bilingual Switching)**: Verify all diagnostic labels switch between English and Khmer based on the active `language` state.

### Phase 4: Verification & Testing
- [x] **Task 4.1 (API Verification)**: Test `/api/career-recommend` and `/api/study-plan` with active and inactive API keys.
- [x] **Task 4.2 (UI Acceptance Tests)**: Verify that schedule hours sum correctly to the weekly target and skill gaps display properly on both mobile and desktop viewports.
