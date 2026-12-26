# CIAO ITALIA Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build **CIAO ITALIA – Khám Phá Nước Ý**, an interactive Vietnamese-language travel presentation website featuring 8 deep cultural/scientific/automotive chapters, an interactive Leaflet map, online Vietnamese TTS Tour Guide Mode, search, gallery, and knowledge quiz.

**Architecture:** Single-Page Interactive Journey built on React 19 + Vite + TypeScript + Tailwind CSS + Framer Motion + Leaflet. Pure domain utilities (`search`, `tts`, `quiz`, `progress`) live in `src/lib/`, structured Vietnamese storytelling datasets live in `src/data/`, and modular UI sections + floating Tour Guide HUD live in `src/components/`.

**Tech Stack:** React, TypeScript, Vite, Tailwind CSS, Framer Motion, Lucide React, Leaflet, Web Speech API (`speechSynthesis`), Vitest, React Testing Library.

**Spec:** `docs/superpowers/specs/2026-12-26-ciao-italia-design.md`

## Global Constraints

- Primary language: Natural, storytelling-driven Vietnamese across all UI, scripts, and educational content.
- Palette: Italian tricolor green (`#008C45`), warm ivory (`#FAF8F5`), crimson red (`#CD212A`), champagne gold (`#C9A84C`), dark obsidian (`#0B0D10` for Supercar Showroom).
- Online presentation readiness: Local curated/generated imagery in `public/images/`, Web Speech API prioritizing online `vi-VN` neural voices (`Online`, `Natural`, `Google`), with full teleprompter script fallback.
- Native `<dialog>` with `showModal()`, `closedby="any"` + pointer light-dismiss fallback, `overscroll-behavior: contain`, and `prefers-reduced-motion` support.
- Responsive across desktop (1280px+), tablet (768px), and mobile (375px).

## Review Focus

- Vietnamese diacritics in search: searching `"hoang hon"` or `"thap nghieng"` without tone marks must still match `"Tháp nghiêng Pisa"` and `"Hoàng hôn"`.
- Missing/slow browser TTS voices: when `window.speechSynthesis` is undefined or `getVoices()` returns empty/no `vi-VN` voices, Tour Guide Mode must still display scripts, advance stops, and avoid throwing runtime errors.
- Map fly-to & section jumping: clicking "Xem trên bản đồ" from a landmark card must scroll to the map and select/focus the target pin cleanly even if Leaflet hasn't finished sizing.
- Modal dialog backdrop & keyboard dismiss: pressing `Esc` or clicking outside `<dialog>` in Search/Lightbox must close cleanly without leaving stale backdrop/scroll lock.
- Quiz edge cases: answering in arbitrary order, double-clicking options, or resetting quiz must keep score accurate between `0` and `questions.length`.

---

### Task 1: Project Scaffolding, Git Init & Test Runner Setup

**Files:**
- Create: `package.json`, `vite.config.ts`, `tsconfig.json`, `index.html`, `src/index.css`, `src/test/setup.ts`, `src/App.tsx`, `src/main.tsx`

**Interfaces:**
- Produces: Working Vite + React + TypeScript + Tailwind CSS + Vitest + Testing Library environment and git repo on branch `main`.

- [ ] **Step 1: Initialize git repository on `main` and remote `origin` (`https://github.com/quanbeo2k/Italy.git`)**
- [ ] **Step 2: Create `package.json`, `vite.config.ts`, `tsconfig.json`, `index.html` (Google Fonts: `Cormorant Garamond`, `Playfair Display`, `Plus Jakarta Sans`, Vietnamese subset), and `src/index.css` (Tailwind v4 + theme tokens + dialog/motion rules)**
- [ ] **Step 3: Install dependencies (`react`, `react-dom`, `framer-motion`, `lucide-react`, `leaflet`, `@types/leaflet`, `tailwindcss`, `@tailwindcss/vite`, `vitest`, `@testing-library/react`, `@testing-library/jest-dom`, `jsdom`, etc.)**
- [ ] **Step 4: Write a smoke test in `src/tests/app.smoke.test.tsx`, run `npm test`, verify fail then pass with minimal `App.tsx`**

---

### Task 2: Core Domain Types & Pure Utilities (TDD)

**Files:**
- Create: `src/types/italy.ts`, `src/lib/search.ts`, `src/lib/tts.ts`, `src/lib/quiz.ts`, `src/lib/progress.ts`
- Test: `src/tests/search.test.ts`, `src/tests/tts.test.ts`, `src/tests/quiz.test.ts`, `src/tests/progress.test.ts`

**Interfaces:**
- Produces:
  - `normalizeVietnamese(text: string): string`
  - `searchEntries(entries: SearchEntry[], query: string): SearchEntry[]`
  - `sortVietnameseVoices(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice[]`
  - `selectPreferredVietnameseVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null`
  - `calculateQuizResult(answers: Record<string, number>, questions: QuizQuestion[]): QuizResult`
  - `calculateJourneyProgress(visitedIds: ChapterId[], totalChapters: number): number`

- [ ] **Step 1: Write failing tests for Vietnamese accent-insensitive search (`src/tests/search.test.ts`), online voice prioritization & empty fallback (`src/tests/tts.test.ts`), quiz scoring & rank badges (`src/tests/quiz.test.ts`), and journey progress calculation (`src/tests/progress.test.ts`)**
- [ ] **Step 2: Run `npm test` to confirm all 4 test suites fail**
- [ ] **Step 3: Implement `src/types/italy.ts` and `src/lib/{search,tts,quiz,progress}.ts`**
- [ ] **Step 4: Run `npm test` and confirm all pass**

---

### Task 3: Curated Local Visual Assets Generation

**Files:**
- Create: `public/images/hero-italy.png`, `public/images/history-rome.png`, `public/images/culture-venice.png`, `public/images/food-pizza.png`, `public/images/food-pasta.png`, `public/images/food-dessert.png`, `public/images/landmark-florence.png`, `public/images/landmark-amalfi.png`, `public/images/landmark-pisa.png`, `public/images/landmark-vatican.png`, `public/images/supercar-ferrari.png`, `public/images/supercar-lambo.png`, `public/images/supercar-pagani.png`, `public/images/fashion-milan.png`, `public/images/science-renaissance.png`

**Interfaces:**
- Produces: Local high-resolution imagery in `public/images/` referenced by `src/data/*`.

- [ ] **Step 1: Dispatch `image-generator` subagents in parallel batches to generate bespoke editorial visuals for each Italian domain**
- [ ] **Step 2: Verify every file exists in `public/images/` with non-zero size**

---

### Task 4: Comprehensive Vietnamese Storytelling Datasets (Chapters A–H, Map, Tour Stops, Quiz, Gallery)

**Files:**
- Create: `src/data/geographyHistory.ts`, `src/data/culturePeople.ts`, `src/data/cuisine.ts`, `src/data/landmarks.ts`, `src/data/automotive.ts`, `src/data/fashion.ts`, `src/data/science.ts`, `src/data/funFacts.ts`, `src/data/tourStops.ts`, `src/data/quiz.ts`, `src/data/gallery.ts`, `src/data/searchIndex.ts`
- Test: `src/tests/dataIntegrity.test.ts`

**Interfaces:**
- Consumes: `src/types/italy.ts`, `src/lib/search.ts`
- Produces: Complete structured Vietnamese content for all 8 chapters, 10 map pins, 18 Tour Guide stops, 10 quiz questions, and searchable index.

- [ ] **Step 1: Write failing data integrity test checking required items (7 dishes, 7 landmarks, 6 automotive brands, 5 fashion houses, 10+ map pins, 10 quiz questions, non-empty tour scripts)**
- [ ] **Step 2: Run test to verify it fails**
- [ ] **Step 3: Author all `src/data/*.ts` files with vivid, accurate, natural Vietnamese storytelling**
- [ ] **Step 4: Run `npm test` to confirm data integrity passes**

---

### Task 5: Global Shell, Hero, Interactive Map & Tour Guide Engine

**Files:**
- Create: `src/hooks/useTourGuide.ts`, `src/hooks/useFullscreen.ts`, `src/components/Navbar.tsx`, `src/components/HeroSection.tsx`, `src/components/InteractiveMapSection.tsx`, `src/components/TourGuideDock.tsx`, `src/components/DidYouKnowBox.tsx`, `src/components/SearchModal.tsx`
- Test: `src/tests/tourGuideDock.test.tsx`, `src/tests/searchModal.test.tsx`

**Interfaces:**
- Consumes: `src/lib/{tts,search,progress}.ts`, `src/data/{tourStops,landmarks,searchIndex}.ts`
- Produces: Interactive navigation, journey progress bar, fullscreen mode, Leaflet Italy map with pin fly-to, Search `<dialog>`, and Tour Guide Mode HUD with online TTS.

- [ ] **Step 1: Write failing component tests for `TourGuideDock` (play/pause, next/prev stop, missing TTS graceful fallback) and `SearchModal` (accent-insensitive search + result jump)**
- [ ] **Step 2: Run `npm test` to verify fail**
- [ ] **Step 3: Implement hooks and components with Framer Motion & Modern Web Guidance `<dialog>` patterns**
- [ ] **Step 4: Run `npm test` to verify pass**

---

### Task 6: Exploration Chapters (A–H), Showroom, Gallery & Quiz

**Files:**
- Create: `src/components/sections/GeographyHistorySection.tsx`, `src/components/sections/CulturePeopleSection.tsx`, `src/components/sections/CuisineSection.tsx`, `src/components/sections/LandmarksSection.tsx`, `src/components/sections/SupercarShowroomSection.tsx`, `src/components/sections/FashionSection.tsx`, `src/components/sections/ScienceSection.tsx`, `src/components/sections/FunFactsSection.tsx`, `src/components/GallerySection.tsx`, `src/components/QuizSection.tsx`, `src/components/Footer.tsx`
- Modify: `src/App.tsx`
- Test: `src/tests/quizSection.test.tsx`, `src/tests/showroom.test.tsx`

**Interfaces:**
- Consumes: All `src/data/*.ts` modules, `useTourGuide`, `DidYouKnowBox`
- Produces: Full end-to-end **CIAO ITALIA** interactive journey experience.

- [ ] **Step 1: Write failing tests for `QuizSection` (answering, explanation reveal, score & retry) and `SupercarShowroomSection` (switching across all 6 Italian brands)**
- [ ] **Step 2: Run `npm test` to verify fail**
- [ ] **Step 3: Implement all 8 chapter sections (including luxury dark Supercar Showroom), Photo Gallery with Lightbox `<dialog>`, Quiz, Footer, and wire everything in `src/App.tsx`**
- [ ] **Step 4: Run `npm test` and `npm run build` to confirm all tests and TypeScript/Vite production build pass**

---

### Task 7: Final Verification, Visual Inspection, Code Review & GitHub Publish

- [ ] **Step 1: Run `npm test` and `npx tsc --noEmit` and `npm run build`**
- [ ] **Step 2: Launch dev server and visually inspect desktop & mobile layouts + interactive flows in browser subagent**
- [ ] **Step 3: Dispatch fresh reviewer subagent against spec + implementation**
- [ ] **Step 4: Commit all changes cleanly on `main` and push to `https://github.com/quanbeo2k/Italy.git`**
