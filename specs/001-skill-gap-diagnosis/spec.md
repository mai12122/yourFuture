# Feature Specification: Skill-Gap Diagnosis & Adaptive Study Schedule

**Feature Branch**: `001-skill-gap-diagnosis`
**Feature Name**: Skill-Gap Diagnosis
**Project**: UrFuture (AI-Enabled Cambodian Student Career & Learning Platform)
**Status**: Clarified & Ready for Planning

---

## 1. Feature Description
Evaluates a student's academic profile (institution, major/track, GPA, completed courses, self-reported weaknesses, target career) to calculate missing competency gaps (`skillGapsToAddress`), recommend localized university electives, and generate an adaptive weekly study schedule (`schedule`) clamped within the student's study capacity.

---

## 2. User Stories & Acceptance Criteria

### User Story 1 - Diagnose Academic & Career Skill Gaps (Priority: P1)
As a high school or university student in Cambodia, I want to submit my current course history, weaknesses, and target career so that I can see the exact skill gaps preventing me from being job-ready.

- **Acceptance Scenario 1.1:**
  - **Given** a student profile with track "Science Track" and target career "Full-Stack Web Developer",
  - **When** the diagnostic engine runs,
  - **Then** it returns at least 3 concrete, actionable skill gaps (e.g., "Practical JavaScript/React coding experience", "Database systems", "Technical English communication").
- **Acceptance Scenario 1.2:**
  - **Given** an invalid or missing external Gemini API key,
  - **When** diagnosis is requested,
  - **Then** the system returns structured fallback diagnosis data with HTTP 200 without throwing an unhandled 500 error or crashing.

---

### User Story 2 - Generate Adaptive Weekly Study Schedule (Priority: P1)
As a student with limited study hours, I want an adaptive 7-day study schedule that prioritizes my diagnosed weaknesses while respecting my weekly time budget.

- **Acceptance Scenario 2.1:**
  - **Given** `studyHoursPerWeek: 14` and weaknesses in "Calculus" and "Physics",
  - **When** the study planner generates a schedule,
  - **Then** total daily hours across Monday-Sunday equal exactly 14 hours with high priority assigned to weak subjects.
- **Acceptance Scenario 2.2:**
  - **Given** an edge-case study hour input (e.g. 0 or 60 hours),
  - **When** the request is received,
  - **Then** the system clamps the value between 5 and 40 hours/week.

---

### User Story 3 - Bilingual Display Support (Priority: P2)
As a Cambodian high school student, I want to switch the interface language between English and Khmer so that I can understand my diagnostic report.

- **Acceptance Scenario 3.1:**
  - **Given** language setting `km` (Khmer),
  - **When** viewing the diagnostic badges and study planner,
  - **Then** labels render in Khmer (e.g., `ចំណុចដែលត្រូវបំពេញបន្ថែម:` for skill gaps).

---

## 3. Boundaries & Constraints

### Boundaries (What this feature does NOT do):
- Does NOT build a full video hosting/LMS platform.
- Does NOT perform web-scraping on unapproved external university websites.
- Does NOT process payments or student authentication.

### Constraints:
- Frontend: React 19 + TypeScript + Tailwind CSS.
- Backend: Express + Node.js (`server.ts`) / TypeScript.
- AI SDK: `@google/genai` Gemini 2.5 Flash with structured JSON output and deterministic offline fallbacks.
