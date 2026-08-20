# UrFuture Project Constitution

## Core Principles

### I. Structured AI & Deterministic Offline Fallbacks (NON-NEGOTIABLE)
Every generative AI capability (powered by `@google/genai`) MUST enforce structured JSON response schemas (using Gemini `Type` schemas) rather than raw, unvalidated text. All AI endpoints must provide robust deterministic offline fallbacks (`fallbackStudyPlan`, `fallbackCareerMatches`, `fallbackTutoring`). The application must never crash, hang, or return unhandled 500 errors when external LLM API keys are absent, exhausted, or rate-limited.

### II. Localized Cambodian Domain Grounding
All career matchmaking, study schedules, tutoring explanations, and diagnostic insights MUST be grounded in the Cambodian educational and labor context:
- MoEYS High School curriculum tracks (Science Track / Social Science Track, BacII exam topics).
- Cambodian higher education institutions (e.g., CADT, ITC, RUPP, CamTech) and local labor market compensation rates (USD/KHR).
- Knowledge retrieval (RAG) must prioritize verified educational resources, course catalogs, and alumni insights before generic LLM generation.

### III. End-to-End Type Safety & Separation of Concerns
Strict TypeScript typing must be maintained across the entire codebase:
- Shared domain types (`src/types.ts`) serve as the single source of truth for student profiles, schedules, diagnostic data, and RAG documents.
- Clear separation between presentation layers (`src/components/`), domain data & RAG knowledge (`src/data/`), and API orchestration (`server.ts`).
- No untyped `any` leaks in core business logic and API contracts.

### IV. Spec-Driven Traceability (NON-NEGOTIABLE)
No feature implementation is considered complete unless its acceptance criteria can be deterministically verified:
- Every feature must strictly follow the SDD chain: `spec.md` (What & Why) → `plan.md` (How) → `tasks.md` (Actionable units) → `analyze` (Traceability check) → `implement` (Execution).
- Unspecified features or out-of-scope boundaries must not be introduced arbitrarily without spec updates.

### V. Secure Secrets & Resilient Input Validation
- Sensitive credentials (e.g., `GEMINI_API_KEY`) must never be leaked to client bundles or committed to version control; they must remain isolated in `.env` and accessed strictly through server-side handlers.
- All user inputs (GPA, study hours per week, course histories) must be sanitized and bounded (e.g., study hours clamped between 5 and 40 hours/week) to prevent edge-case failures.

### VI. Modern, Bilingual & Accessible User Experience
- The interface must provide intuitive, responsive user experience supporting bilingual localization (Khmer and English).
- Rich visual hierarchy with clear priority indicators (High/Medium/Low), progress states, and smooth micro-animations using Motion.

---

## Technical Architecture & Constraints

- **Frontend Stack**: React 19, TypeScript, Tailwind CSS v4, Motion (`motion`), Lucide Icons (`lucide-react`), Vite 6.
- **Backend Stack**: Express 4.x, Node.js (`server.ts`), bundled with `esbuild`, executed with `tsx` in development.
- **AI Integration**: `@google/genai` (Gemini 2.5 Flash / 2.0 Flash / 1.5 Flash fallback chain) with schema validation.
- **Data Persistence**: In-memory state and curated local RAG knowledge repository (`src/data/ragData.ts`).
- **Build & Quality Standard**: Code must compile cleanly with `tsc --noEmit` (`npm run lint`) and build without warnings (`npm run build`).

---

## Quality Gates & Verification Standards

1. **Lint & Build Gate**: Every pull request and feature addition must pass `npm run lint` with 0 type errors.
2. **Deterministic Fallback Gate**: Any AI-powered endpoint must be tested with both active API keys and mocked/missing keys to verify offline fallback continuity.
3. **Boundary Clamping Gate**: Numeric inputs and edge-case form data must be validated and clamped against boundary definitions before invoking domain engines.
4. **Traceability Gate**: Code changes must correspond directly to an itemized task in `tasks.md` derived from `plan.md`.

---

## Governance

- The Constitution supersedes ad-hoc coding preferences and undocumented architectural drift.
- Any amendment or addition of new core libraries, breaking schema updates, or security policies requires updating this constitution with version incrementation.
- Spec Kit workflows (`/speckit.specify`, `/speckit.plan`, `/speckit.tasks`, `/speckit.implement`) must treat these principles as non-negotiable constraints.

**Version**: 1.0.0 | **Ratified**: 2026-08-20 | **Last Amended**: 2026-08-20
