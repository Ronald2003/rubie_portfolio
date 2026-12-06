import React, { useCallback, useEffect, useState } from 'react';
import { ambientAudio } from './audio/AmbientAudio';
import { ActivitiesOverlay } from './components/ActivitiesOverlay';
import { AuthorView } from './components/AuthorView';
import { BookReaderModal } from './components/BookReaderModal';
import { BottomBar } from './components/BottomBar';
import { CourseView } from './components/CourseView';
import { HomeView } from './components/HomeView';
import { IntroLoader } from './components/IntroLoader';
import { LightboxImage, MediaLightbox } from './components/MediaLightbox';
import { ReflectionView } from './components/ReflectionView';
import { TopNav } from './components/TopNav';
import { ACTIVITIES, NavTabId } from './data/portfolioData';
import { ThemeKey } from './data/themes';
import { NightshelfStage } from './three/NightshelfStage';

export const App: React.FC = () => {
  const [stageReady, setStageReady] = useState(false);
  const [activeTab, setActiveTab] = useState<NavTabId>('home');
  const [homeAura, setHomeAura] = useState(false);
  const [activeActivityIndex, setActiveActivityIndex] = useState(0);
  const [openBookId, setOpenBookId] = useState<number | null>(null);
  const [theme, setTheme] = useState<ThemeKey>('twilight');
  const [soundOn, setSoundOn] = useState(false);
  const [lightbox, setLightbox] = useState<{ images: LightboxImage[]; index: number } | null>(null);

  const isHomeStudio = activeTab === 'home' && !homeAura;

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    const timer = window.setTimeout(() => setStageReady(true), 1200);
    return () => window.clearTimeout(timer);
  }, []);

  const handleSelectTab = (tab: NavTabId) => {
    setOpenBookId(null);
    setActiveTab(tab);
  };

  const handleSelectActivity = useCallback((idx: number) => {
    setActiveActivityIndex((prev) => {
      if (prev !== idx) {
        ambientAudio.playWheelTick();
      }
      return idx;
    });
  }, []);

  const handleOpenBook = useCallback((activityId: number) => {
    const idx = ACTIVITIES.findIndex((a) => a.id === activityId);
    if (idx >= 0) setActiveActivityIndex(idx);
    setOpenBookId(activityId);
    ambientAudio.playPageTurn();
  }, []);

  const handleCloseBook = useCallback(() => {
    setOpenBookId(null);
    ambientAudio.playPageTurn();
  }, []);

  const handleToggleSound = () => {
    const next = ambientAudio.toggle();
    setSoundOn(next);
  };

  const handleInspectImages = useCallback((images: LightboxImage[], startIndex: number) => {
    if (images.length === 0) return;
    setLightbox({ images, index: startIndex });
  }, []);

  const openActivity =
    openBookId !== null ? ACTIVITIES.find((a) => a.id === openBookId) ?? null : null;

  return (
    <>
      <IntroLoader ready={stageReady} />

      <NightshelfStage
        activeTab={activeTab}
        activeIndex={activeActivityIndex}
        openBookId={openBookId}
        theme={theme}
        onSelectIndex={handleSelectActivity}
        onOpenBook={handleOpenBook}
        onReady={() => setStageReady(true)}
      />

      <div className="app-shell" data-home-studio={isHomeStudio ? 'true' : 'false'}>
        <TopNav activeTab={activeTab} isHomeStudio={isHomeStudio} onSelectTab={handleSelectTab} />

        <main
          className={`stage-main ${
            activeTab === 'activities'
              ? 'is-activities'
              : activeTab === 'home'
                ? 'is-home'
                : ''
          }`}
        >
          {activeTab === 'home' && (
            <HomeView
              homeAura={homeAura}
              onToggleAura={() => setHomeAura((prev) => !prev)}
              onNavigate={handleSelectTab}
            />
          )}
          {activeTab === 'course' && <CourseView onNavigate={handleSelectTab} />}
          {activeTab === 'activities' && (
            <ActivitiesOverlay
              activeIndex={activeActivityIndex}
              isBookOpen={openBookId !== null}
              onSelectIndex={handleSelectActivity}
              onOpenBook={handleOpenBook}
              onInspectImages={handleInspectImages}
            />
          )}
          {activeTab === 'reflection' && <ReflectionView onNavigate={handleSelectTab} />}
          {activeTab === 'author' && <AuthorView onInspectImages={handleInspectImages} />}
        </main>

        <BottomBar
          activeTab={activeTab}
          isHomeStudio={isHomeStudio}
          theme={theme}
          soundOn={soundOn}
          onChangeTheme={(next) => {
            setTheme(next);
            if (activeTab === 'home' && !homeAura) {
              setHomeAura(true);
            }
          }}
          onToggleSound={handleToggleSound}
        />
      </div>

      {openActivity && activeTab === 'activities' && (
        <BookReaderModal
          activity={openActivity}
          onClose={handleCloseBook}
          onPageTurn={() => ambientAudio.playPageTurn()}
          onInspectImages={handleInspectImages}
        />
      )}

      {lightbox && (
        <MediaLightbox
          images={lightbox.images}
          index={lightbox.index}
          onChangeIndex={(idx) => setLightbox((prev) => (prev ? { ...prev, index: idx } : null))}
          onClose={() => setLightbox(null)}
        />
      )}
    </>
  );
};
