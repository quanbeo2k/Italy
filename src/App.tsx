import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { AUTOMOTIVE_BRANDS } from './data/automotive';
import { CUISINE_DISHES } from './data/cuisine';
import { ITALY_MAP_LOCATIONS } from './data/landmarks';
import { QUIZ_QUESTIONS } from './data/quiz';
import { SEARCH_INDEX } from './data/searchIndex';
import { TOUR_STOPS } from './data/tourStops';
import { useFullscreen } from './hooks/useFullscreen';
import { useBackgroundMusic } from './hooks/useBackgroundMusic';
import { useTourGuide } from './hooks/useTourGuide';
import { calculateJourneyProgress, mergeVisitedChapters } from './lib/progress';
import { playTransitionChime } from './lib/soundEffects';
import type { ChapterId, TourStop } from './types/italy';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { InteractiveMapSection } from './components/InteractiveMapSection';
import { GeographyHistorySection } from './components/sections/GeographyHistorySection';
import { CulturePeopleSection } from './components/sections/CulturePeopleSection';
import { CuisineSection } from './components/sections/CuisineSection';
import { LandmarksSection } from './components/sections/LandmarksSection';
import { SupercarShowroomSection } from './components/sections/SupercarShowroomSection';
import { FashionSection } from './components/sections/FashionSection';
import { ScienceSection } from './components/sections/ScienceSection';
import { FunFactsSection } from './components/sections/FunFactsSection';
import { GallerySection } from './components/GallerySection';
import { QuizSection } from './components/QuizSection';
import { SearchModal } from './components/SearchModal';
import { TourGuideDock } from './components/TourGuideDock';
import { Footer } from './components/Footer';

const ALL_SECTION_IDS: ChapterId[] = [
  'home',
  'map',
  'history',
  'culture',
  'cuisine',
  'landmarks',
  'supercars',
  'fashion',
  'science',
  'facts',
  'gallery',
  'quiz',
];

function getScrollBehavior(): ScrollBehavior {
  if (
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  ) {
    return 'auto';
  }
  return 'smooth';
}

export default function App() {
  const [activeSection, setActiveSection] = useState<ChapterId>('home');
  const [visitedChapters, setVisitedChapters] = useState<ChapterId[]>([]);
  const [selectedMapLocationId, setSelectedMapLocationId] = useState('rome');
  const [selectedDishId, setSelectedDishId] = useState(CUISINE_DISHES[0].id);
  const [selectedBrandId, setSelectedBrandId] = useState(
    AUTOMOTIVE_BRANDS[0].id
  );
  const [searchOpen, setSearchOpen] = useState(false);

  const programmaticScrollUntilRef = useRef(0);
  const { isFullscreen, toggleFullscreen } = useFullscreen();

  const scrollToSection = useCallback((sectionId: ChapterId) => {
    programmaticScrollUntilRef.current = Date.now() + 900;
    setActiveSection(sectionId);
    setVisitedChapters((prev) => mergeVisitedChapters(prev, sectionId));
    const el = document.getElementById(sectionId);
    el?.scrollIntoView({ behavior: getScrollBehavior(), block: 'start' });
  }, []);

  const handleStopNavigate = useCallback(
    (stop: TourStop) => {
      playTransitionChime(stop.transitionTheme);
      if (stop.mapLocationId) {
        setSelectedMapLocationId(stop.mapLocationId);
      }
      if (
        stop.chapterId === 'supercars' &&
        stop.spotlightId &&
        AUTOMOTIVE_BRANDS.some((b) => b.id === stop.spotlightId)
      ) {
        setSelectedBrandId(stop.spotlightId);
      }
      scrollToSection(stop.chapterId);
    },
    [scrollToSection]
  );

  const tour = useTourGuide({
    stops: TOUR_STOPS,
    onNavigateToStop: handleStopNavigate,
  });

  const music = useBackgroundMusic({
    isNarrationPlaying: tour.isPlaying,
  });

  const handleStartJourney = useCallback(() => {
    void music.startMusic();
    tour.startTour();
  }, [music, tour]);

  // Track active section and visited progress as user scrolls naturally
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (Date.now() < programmaticScrollUntilRef.current) return;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.id as ChapterId;
            setActiveSection(id);
            setVisitedChapters((prev) => mergeVisitedChapters(prev, id));
          }
        }
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.05 }
    );

    for (const id of ALL_SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  // Global Ctrl+K shortcut for search (ignored if another modal dialog is already open)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        if (document.querySelector('dialog[open]')) return;
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleFocusMapLocation = useCallback(
    (mapLocationId: string) => {
      setSelectedMapLocationId(mapLocationId);
      scrollToSection('map');
    },
    [scrollToSection]
  );

  const handleNarrateLandmark = useCallback(
    (mapLocationId: string) => {
      const loc = ITALY_MAP_LOCATIONS.find((l) => l.id === mapLocationId);
      if (loc?.tourStopId) {
        tour.goToStopById(loc.tourStopId, true);
      }
    },
    [tour]
  );

  const handleSearchNavigate = useCallback(
    (section: ChapterId, itemId?: string) => {
      if (section === 'cuisine' && itemId) {
        setSelectedDishId(itemId);
      }
      if (section === 'supercars' && itemId) {
        setSelectedBrandId(itemId);
      }
      scrollToSection(section);
      if (itemId) {
        window.setTimeout(() => {
          const itemEl =
            document.getElementById(`landmark-${itemId}`) ??
            document.getElementById(`dish-${itemId}`);
          itemEl?.scrollIntoView({
            behavior: getScrollBehavior(),
            block: 'center',
          });
        }, 250);
      }
    },
    [scrollToSection]
  );

  const handleCloseSearch = useCallback(() => setSearchOpen(false), []);
  const handleOpenSearch = useCallback(() => setSearchOpen(true), []);

  const journeyProgress = calculateJourneyProgress(visitedChapters);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAF8F5] text-[#1A1A1A]">
        <Navbar
          activeSection={activeSection}
          journeyProgress={journeyProgress}
          isTourOpen={tour.isOpen}
          isFullscreen={isFullscreen}
          isMusicPlaying={music.isMusicPlaying}
          onNavigate={scrollToSection}
          onOpenSearch={handleOpenSearch}
          onToggleTour={tour.toggleOpen}
          onToggleMusic={music.toggleMusic}
          onToggleFullscreen={toggleFullscreen}
        />

        <main className={tour.isOpen ? 'pb-56' : ''}>
          <HeroSection
            onStartJourney={handleStartJourney}
            onJumpToMap={() => scrollToSection('map')}
          />

          <InteractiveMapSection
            locations={ITALY_MAP_LOCATIONS}
            selectedLocationId={selectedMapLocationId}
            onSelectLocation={setSelectedMapLocationId}
            onNavigateToChapter={scrollToSection}
            onNarrateStop={(stopId) => tour.goToStopById(stopId, true)}
          />

          <GeographyHistorySection
            onNarrate={(stopId) => tour.goToStopById(stopId, true)}
          />

          <CulturePeopleSection
            onNarrate={(stopId) => tour.goToStopById(stopId, true)}
          />

          <CuisineSection
            selectedDishId={selectedDishId}
            onSelectDish={setSelectedDishId}
            onNarrate={(stopId) => tour.goToStopById(stopId, true)}
          />

          <LandmarksSection
            onFocusMapLocation={handleFocusMapLocation}
            onNarrateLandmark={handleNarrateLandmark}
          />

          <SupercarShowroomSection
            brands={AUTOMOTIVE_BRANDS}
            selectedBrandId={selectedBrandId}
            onSelectBrand={setSelectedBrandId}
            onNarrateShowroom={(stopId) => tour.goToStopById(stopId, true)}
          />

          <FashionSection
            onNarrate={(stopId) => tour.goToStopById(stopId, true)}
          />

          <ScienceSection
            onNarrate={(stopId) => tour.goToStopById(stopId, true)}
          />

          <FunFactsSection
            onNarrate={(stopId) => tour.goToStopById(stopId, true)}
          />

          <GallerySection />

          <QuizSection questions={QUIZ_QUESTIONS} />
        </main>

        <Footer onBackToHome={() => scrollToSection('home')} />

        <SearchModal
          isOpen={searchOpen}
          entries={SEARCH_INDEX}
          onNavigate={handleSearchNavigate}
          onClose={handleCloseSearch}
        />

        <TourGuideDock
          isOpen={tour.isOpen}
          stops={TOUR_STOPS}
          currentStopIndex={tour.currentStopIndex}
          isPlaying={tour.isPlaying}
          autoAdvance={tour.autoAdvance}
          speechRate={tour.speechRate}
          voices={tour.voices}
          selectedVoiceURI={tour.selectedVoiceURI}
          ttsSupported={tour.ttsSupported}
          transitionBanner={tour.transitionBanner}
          onTogglePlay={tour.togglePlay}
          onNext={tour.nextStop}
          onPrev={tour.prevStop}
          onSelectStop={(idx) => tour.goToStop(idx, tour.isPlaying)}
          onToggleAutoAdvance={tour.setAutoAdvance}
          onChangeRate={tour.setSpeechRate}
          onChangeVoice={tour.setSelectedVoiceURI}
          onClose={tour.closeTour}
        />
      </div>
    </MotionConfig>
  );
}
