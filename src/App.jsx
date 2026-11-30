import React, { useCallback, useEffect, useRef, useState } from 'react';
import { COPY } from './data/weddingData.js';
import { weddingAudio } from './utils/audio.js';
import PetalsCanvas from './components/PetalsCanvas.jsx';
import CurtainCover from './components/CurtainCover.jsx';
import Navbar from './components/Navbar.jsx';
import HeroSection from './components/HeroSection.jsx';
import NimantranSection from './components/NimantranSection.jsx';
import CoupleSection from './components/CoupleSection.jsx';
import EventsSection from './components/EventsSection.jsx';
import VenueSection from './components/VenueSection.jsx';
import FamilySection from './components/FamilySection.jsx';
import RsvpSection from './components/RsvpSection.jsx';
import FooterAndDock from './components/FooterAndDock.jsx';
import MusicPlayerBar from './components/MusicPlayerBar.jsx';

export default function App() {
  const [lang, setLang] = useState('hi');
  const [curtainStage, setCurtainStage] = useState('closed');
  const [audioState, setAudioState] = useState(() => weddingAudio.getState());
  const [musicDrawerOpen, setMusicDrawerOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const toastTimerRef = useRef(null);

  const t = COPY[lang];

  const showToast = useCallback((msg) => {
    setToastMsg(msg);
    clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMsg(''), 2800);
  }, []);

  useEffect(() => {
    const unsub = weddingAudio.subscribe(setAudioState);
    weddingAudio.tryDefaultMp3();
    return unsub;
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const locked = curtainStage === 'closed';
    document.body.classList.toggle('curtain-locked', locked);
    return () => document.body.classList.remove('curtain-locked');
  }, [curtainStage]);

  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleOpenInvitation = () => {
    setCurtainStage('opening');
    weddingAudio.start();
    setTimeout(() => setCurtainStage('opened'), 1100);
  };

  const handleTogglePlay = () => {
    if (audioState.isPlaying) {
      weddingAudio.stop();
      showToast(lang === 'hi' ? 'संगीत बंद किया गया' : 'Music paused');
    } else if (weddingAudio.start()) {
      showToast(lang === 'hi' ? 'बॉलीवुड विवाह संगीत प्रारंभ' : 'Bollywood wedding music playing');
    }
  };

  const handleNavbarMusicClick = () => {
    setMusicDrawerOpen((prev) => !prev);
    if (!audioState.isPlaying) {
      weddingAudio.start();
    }
  };

  const handleToggleLang = () => {
    setLang((prev) => (prev === 'hi' ? 'en' : 'hi'));
  };

  return (
    <>
      <PetalsCanvas />

      <CurtainCover t={t.curtain} stage={curtainStage} onOpen={handleOpenInvitation} />

      <Navbar
        lang={lang}
        t={t}
        isPlaying={audioState.isPlaying}
        onToggleLang={handleToggleLang}
        onToggleMusic={handleNavbarMusicClick}
      />

      <main>
        <HeroSection t={t.hero} />
        <NimantranSection t={t.nimantran} lang={lang} />
        <CoupleSection t={t.couple} />
        <EventsSection t={t.events} lang={lang} onNotify={showToast} />
        <VenueSection t={t.venue} lang={lang} onNotify={showToast} />
        <FamilySection t={t.family} />
        <RsvpSection t={t.rsvp} lang={lang} onNotify={showToast} />
      </main>

      <MusicPlayerBar
        lang={lang}
        open={musicDrawerOpen}
        audioState={audioState}
        onClose={() => setMusicDrawerOpen(false)}
        onTogglePlay={handleTogglePlay}
        onNotify={showToast}
      />

      <FooterAndDock
        tFooter={t.footer}
        tDock={t.dock}
        lang={lang}
        isPlaying={audioState.isPlaying}
        onOpenMusic={() => setMusicDrawerOpen((prev) => !prev)}
        onNotify={showToast}
      />

      <div className={`toast ${toastMsg ? 'show' : ''}`} role="status" aria-live="polite">
        {toastMsg}
      </div>
    </>
  );
}
