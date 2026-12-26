# Design Specification: CIAO ITALIA – Khám Phá Nước Ý

**Date:** 2026-12-26  
**Approach:** Single-Page Interactive Journey (React + Vite + TypeScript + Tailwind CSS + Framer Motion + Leaflet)

---

## 1. Intent & Why

Build **CIAO ITALIA**, an interactive Vietnamese-language web experience where the presenter acts as a live tour guide leading students, teachers, and travel/culture/technology enthusiasts on an immersive journey across Italy. Rather than reading static encyclopedia bullets, the audience experiences smooth transitions, storytelling narration, an interactive map, a luxury automotive showroom, rich cultural showcases, and an online-voice Tour Guide Mode built specifically for live online presentations and self-guided exploration.

---

## 2. Goals, Non-Goals, and Anti-Goals

### Goals
- **Guided Tour Experience:** Seamless **Tour Guide Mode** with warm, natural Vietnamese narration scripts, Play/Pause controls, online Vietnamese Text-to-Speech (`Web Speech API`), and Next/Previous stop transitions synced with page sections, landmarks, and map pins.
- **Complete 8-Chapter Coverage (A–H):** Deep, engaging Vietnamese storytelling across Geography & History, Culture & People, Cuisine, Landmarks & Travel, Luxury Supercars & Motorcycles, Fashion & Design, Science & Education, and Fun Facts.
- **European Renaissance + Modern Luxury Aesthetic:** Palette anchored on Italian flag accents (green `#008C45`, warm ivory `#FAF8F5`, crimson red `#CD212A`) paired with champagne gold (`#C9A84C`) and deep obsidian (`#0B0D10`) for the Supercar Showroom.
- **Rich Interactivity:** Zoomable/clickable Leaflet map of Italy, navigation menu, photo gallery with lightbox, search modal, fullscreen mode, back-to-home button, journey progress bar, "Did You Know?" callout boxes, and an interactive knowledge quiz.

### Non-Goals
- No backend server, database, user authentication, or CMS admin dashboard.
- No paid external TTS or map APIs requiring secret API keys.
- No multi-user real-time classroom sync over WebSockets.

### Anti-Goals
- **Broken media during live presentation:** Never rely on fragile unverified hotlinks that fail or 404 when presenting.
- **Dry bullet-point dumps:** Every topic must tell a story (origin, cultural context, human detail) in natural Vietnamese.
- **Audio interruption on navigation:** Switching sections or clicking map pins must never reset the app or break Tour Guide narration state.

---

## 3. Constraints

- **Online Presentation Context:** The site is presented online. Online Vietnamese voices provided by modern browsers via `window.speechSynthesis` (e.g., *Microsoft HoaiMy Online (Natural)*, *Microsoft NamMinh Online (Natural)* on Edge, or *Google Tiếng Việt* on Chrome) should be prioritized automatically, with a voice selector, speed slider, and an always-visible teleprompter/script panel in case a device lacks `vi-VN` voices.
- **Visual Assets:** Key section/hero/showroom/cuisine/landmark/fashion imagery will be stored locally in `public/images/` (generated or curated local assets) so every visual loads instantaneously and reliably without CORS or hotlink failures.
- **Responsive Design:** Must adapt cleanly across desktop (1280px+), tablet (768px), and mobile (375px) with no horizontal overflow.
- **Accessibility & Motion:** Respect `prefers-reduced-motion`, maintain WCAG AA text contrast in both light ivory sections and the dark Supercar Showroom, and provide `alt` text and keyboard navigation (including Escape to close modals).

---

## 4. Architectural Approaches Considered

1. **Approach 1 (Selected): Single-Page Interactive Journey (React + Vite + TypeScript + Tailwind CSS + Framer Motion + Leaflet)**
   - **Why chosen:** Zero-reload transitions preserve Tour Guide audio playback, journey progress, and Leaflet map state across every stop. Lightweight static bundle deploys easily and runs fast during online screen-sharing/presentations.
2. **Approach 2 (Rejected): Multi-Page Next.js App Router**
   - **Why rejected:** SSR adds complexity around client-only Leaflet maps and persistent global narration state without offering real value since there is no backend or SEO-driven multi-page requirement.

---

## 5. System & UX Design

### 5.1 Global Navigation & Presentation Controls
- **Top Sticky Glassmorphic Navbar:**
  - Italian tricolor top hairline accent.
  - Brand mark (`CIAO ITALIA`) + Back-to-Home action.
  - Chapter quick-jump menu (Home + A–H + Map + Gallery + Quiz).
  - Action cluster: **Search** button (`Ctrl+K` shortcut), **Tour Guide Mode** toggle pill (highlighted in champagne gold when active), and **Fullscreen** toggle button (`requestFullscreen` / `exitFullscreen`).
  - **Journey Progress Bar:** Integrated progress indicator along the bottom of the navbar showing percentage of chapters/stops explored and current tour stop.

### 5.2 Hero & Home Experience
- Full-viewport hero showcasing an atmospheric Italian panorama with subtle motion overlay.
- Main headline: **`CIAO ITALIA – CHÀO MỪNG ĐẾN VỚI NƯỚC Ý`**.
- Warm **Tour Guide Greeting Card** featuring the opening welcome monologue.
- Primary CTA **`BẮT ĐẦU HÀNH TRÌNH`** (smoothly scrolls to the journey / activates Tour Guide Mode) + secondary CTA to jump to the interactive map.

### 5.3 Interactive Map of Italy (Leaflet)
- Embedded interactive map centered on Italy (`lat: 42.5, lng: 12.5`), using clean light/voyager OpenStreetMap/CartoDB tile layers with graceful container styling and zoom controls.
- Custom themed markers for key Italian regions and landmarks:
  - **Rome** (Colosseum & Capital), **Vatican City**, **Venice**, **Florence**, **Milan**, **Pisa**, **Amalfi Coast**, **Naples** (Pizza Napoli), **Maranello / Modena** (Ferrari & Pagani / Motor Valley), **Bologna** (University of Bologna & Ducati).
- Clicking any marker opens an interactive preview card (photo, region, quick highlight, "Khám phá chi tiết" jump button, and "Thuyết minh điểm này" Tour Guide trigger).
- Clicking "Xem trên bản đồ" from any Landmark card smoothly focuses/flies the map to that pin.

### 5.4 The 8 Exploration Chapters (A–H)

- **A. Địa lý & Lịch sử:**
  - Key national facts strip (Vị trí bán đảo hình chiếc ủng, diện tích ~301.340 km², dân số ~59 triệu, thủ đô Rome).
  - Interactive regional tabs/cards (Bắc Ý công nghiệp & dãy Alps, Trung Ý cái nôi Phục Hưng, Nam Ý & các đảo Sicily/Sardinia).
  - Interactive Historical Timeline: La Mã cổ đại → Đế chế La Mã → Thời kỳ Phục Hưng → Thống nhất nước Ý (Risorgimento) → Cộng hòa Ý hiện đại, plus spotlight cards on Julius Caesar, Augustus, Dante Alighieri, Marco Polo, Giuseppe Garibaldi.
- **B. Văn hóa & Con người:**
  - Language & expressive Italian hand gestures, traditional costumes, major festivals (Carnevale di Venezia, Palio di Siena), Music/Opera/Art (Vivaldi, Verdi, Puccini, Michelangelo), Architecture styles, and Italian lifestyle (*La Dolce Vita*, *Passeggiata*, family & espresso rituals).
- **C. Ẩm thực Ý:**
  - Interactive showcase for all 7 required specialties: **Pizza Napoli, Pasta, Lasagna, Risotto, Gelato, Tiramisu, Espresso & văn hóa cà phê**.
  - Each item displays: high-res photo, origin city/region, signature ingredients chips, and a rich cultural story + "Did You Know?" tidbit.
- **D. Du lịch & Danh lam thắng cảnh:**
  - Detailed destination cards + interactive detail view for all 7 required locations: **Rome & Colosseum, Venice & kênh đào, Florence & nghệ thuật Phục Hưng, Milan & thời trang, Pisa & Tháp nghiêng, Amalfi Coast, Vatican**.
  - Each includes photo, map coordinates (linked to the interactive map), historical narrative, and intriguing trivia.
- **E. Siêu xe & Công nghiệp ô tô Ý (Luxury Showroom Mode):**
  - Distinct dark obsidian (`#0B0D10`) section with champagne-gold (`#C9A84C`) and racing-red (`#CD212A`) accents, spotlight gradients, and carbon-fiber/editorial typography.
  - Brand selector & interactive showroom stage for all 6 required marques: **Ferrari, Lamborghini, Maserati, Pagani, Alfa Romeo, Ducati (mô tô)**.
  - Each brand view includes: founding history, founder portrait/bio note, design philosophy, iconic models showcase, signature engineering technologies (e.g., V12 naturally aspirated, carbon-titanium monocoque, Desmodromic valves), animated performance/heritage spec gauges, and contribution to global automotive engineering.
- **F. Thời trang & Thiết kế:**
  - Spotlight on **Milan – Kinh đô thời trang**, interactive maison cards for **Gucci, Prada, Versace, Armani, Dolce & Gabbana**, and Italian design/fashion trends (*Alta Moda*, *Made in Italy*, tailoring heritage).
- **G. Khoa học, Giáo dục & Thành tựu:**
  - Deep dives on **Galileo Galilei** and **Leonardo da Vinci**, plus Italian scientific pioneers (Alessandro Volta, Guglielmo Marconi, Enrico Fermi), historic universities (**Đại học Bologna 1088, Padua, Sapienza**), and modern Italian aerospace, robotics, and industrial engineering.
- **H. Những điều thú vị về nước Ý:**
  - Interactive flip/expand cards & category filter featuring surprising facts, UNESCO World Heritage #1 record, unique traditions (e.g., coffee etiquette after 11 AM, coin toss at Trevi Fountain), and lesser-known stories.

### 5.5 Tour Guide Mode ("TOUR GUIDE MODE")
- **Guided Route:** A curated, ordered sequence of Tour Stops spanning Welcome → Geography & History → Culture → Cuisine highlights → Top Landmarks (synced with map pins) → Supercar Showroom → Milan Fashion → Science & Universities → Fun Facts → Quiz Finale (~16–20 distinct stops).
- **Floating Tour Guide Dock (HUD):**
  - Compact, collapsible bottom-docked glass panel so the presenter keeps full screen visibility.
  - Displays current stop badge, stop title, natural conversational Vietnamese tour-guide script (readable like a teleprompter with active reading indicator), and a **Transition Banner** flash/toast when jumping between stops.
  - **Controls:** Play/Pause TTS, Previous Stop, Next Stop, Auto-Advance toggle (automatically moves to next stop after narration finishes, or pauses for live presenter commentary), Voice selector (auto-picks best online `vi-VN` voice), and Speech Rate (`0.85x` – `1.25x`).
  - **Fallback Safety:** If `speechSynthesis` is unsupported or has no Vietnamese voice installed, displays a clear non-intrusive status note while keeping the full teleprompter script and manual/timed stop navigation 100% functional.

### 5.6 Search, Gallery, Did You Know & Quiz
- **Global Search Modal:** Searches across chapters, landmarks, dishes, car brands, fashion houses, scientists, and fun facts in Vietnamese (accent-insensitive matching supported), jumping directly to the matched item.
- **Photo Gallery:** Filterable gallery grid (Danh lam, Ẩm thực, Siêu xe, Văn hóa & Thời trang) with fullscreen lightbox viewer and prev/next navigation.
- **Did You Know? Boxes:** Styled champagne-gold/ivory callout cards embedded in chapters with quick facts.
- **Knowledge Quiz:** 10-question interactive Vietnamese quiz testing comprehension across all 8 chapters, with instant answer explanations, score tracking, Italian traveler rank badge, and replay.

---

## 6. Left to the Builder

- Exact Vite + React + TypeScript scaffolding, package versions, and Tailwind configuration.
- Internal component directory structure, state hooks, and TypeScript data interfaces.
- Specific visual asset generation/sourcing for `public/images/` covering all key topics.
- Exact CSS/Framer Motion animation curves and verification test/build setup.
