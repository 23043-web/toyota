"use client";

import { useCallback, useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Entrance, type MuseumRoute } from './Entrance';
import { MuseumExperience } from './MuseumExperience';
import { SiteHeader } from './SiteHeader';
import { Hero } from './Hero';
import { Prologue } from './Prologue';
import { TimelineSection } from './TimelineSection';
import { ArchiveCollection } from './ArchiveCollection';
import { RoomsSection } from './RoomsSection';
import { CuriositiesSection } from './CuriositiesSection';
import { ManifestoPanel } from './ManifestoPanel';
import { Epilogue, SiteFooter } from './Epilogue';
import { GuidedTour } from './GuidedTour';
import { startSmoothScroll, stopSmoothScroll } from '../../lib/scroll';
import { isReducedMotion, subscribeReducedMotion } from '../../lib/motion';

gsap.registerPlugin(ScrollTrigger);

/**
 * The complete, sourced museum is the default visit. The continuous 3D walk
 * is an explicit enhancement; reduced motion and WebGL failure always keep
 * the complete editorial route available.
 */
export default function MuseumApp() {
  const [entered, setEntered] = useState(isReducedMotion);
  const [immersive, setImmersive] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(isReducedMotion());
  const [webglFailed, setWebglFailed] = useState(false);
  const [progress, setProgress] = useState(0);
  const [tourActive, setTourActive] = useState(false);
  const rafPending = useRef(false);

  const classic = !immersive || reducedMotion || webglFailed;
  const showMuseum = entered || reducedMotion || webglFailed;

  useEffect(() => subscribeReducedMotion(setReducedMotion), []);

  // Le contenu doit rester défilable lorsque l'introduction est ignorée.
  useEffect(() => {
    document.body.style.overflow = showMuseum ? '' : 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [showMuseum]);

  // Smooth scrolling + reading progress for the classic site
  // (the 3D visit owns its own scroll wiring).
  useEffect(() => {
    if (!showMuseum || !classic) return;
    if (reducedMotion) stopSmoothScroll();
    else startSmoothScroll();

    const trigger = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        if (!rafPending.current) {
          rafPending.current = true;
          requestAnimationFrame(() => {
            setProgress(self.progress);
            rafPending.current = false;
          });
        }
      },
    });

    window.scrollTo(0, 0);
    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 400);

    return () => {
      stopSmoothScroll();
      trigger.kill();
      window.clearTimeout(refresh);
    };
  }, [showMuseum, classic, reducedMotion]);

  const handleEntered = useCallback((route: MuseumRoute) => {
    setImmersive(route === 'immersive');
    setWebglFailed(false);
    setEntered(true);
  }, []);

  const startTour = useCallback(() => setTourActive(true), []);
  const closeTour = useCallback(() => setTourActive(false), []);
  const handleWebglFail = useCallback(() => setWebglFailed(true), []);
  const exitImmersive = useCallback(() => {
    setImmersive(false);
    setWebglFailed(false);
  }, []);

  return (
    <div id="contenu" className="relative min-h-svh">
      {!showMuseum && <Entrance onEntered={handleEntered} />}

      {showMuseum &&
        (classic ? (
          <>
            <SiteHeader progress={progress} onStartTour={startTour} />
            <main>
              <Hero onStartTour={startTour} />
              <Prologue />
              <TimelineSection />
              <ArchiveCollection />
              <RoomsSection />
              <CuriositiesSection />
              <ManifestoPanel />
              <Epilogue onStartTour={startTour} />
            </main>
            <SiteFooter />
            <GuidedTour active={tourActive} onClose={closeTour} />
          </>
        ) : (
          <MuseumExperience onFail={handleWebglFail} onExit={exitImmersive} />
        ))}
    </div>
  );
}
