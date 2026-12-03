import React, { useEffect, useRef, useState } from 'react';
import './InitialLoader.css';

interface InitialLoaderProps {
  onComplete?: () => void;
}

// How long the logo stays up before fading, and how long the fade takes
// (must match the opacity transition in InitialLoader.css).
const HOLD_MS = 1300;
const FADE_MS = 350;

export const InitialLoader: React.FC<InitialLoaderProps> = ({ onComplete }) => {
  // The intro is a brand flourish, not a loading screen — nothing is actually
  // being waited on — so it is kept short and shown once per browser session.
  const [stage, setStage] = useState<'showing' | 'exiting' | 'done'>(() => {
    try {
      if (sessionStorage.getItem('vihana-intro-seen')) return 'done';
      sessionStorage.setItem('vihana-intro-seen', '1');
    } catch { /* storage blocked — just play it */ }
    return 'showing';
  });

  useEffect(() => {
    if (stage === 'done') { if (onComplete) onComplete(); return; }
    const exitTimer = setTimeout(() => setStage('exiting'), HOLD_MS);
    const doneTimer = setTimeout(() => {
      setStage('done');
      if (onComplete) onComplete();
    }, HOLD_MS + FADE_MS);
    return () => {
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
    };
  }, [onComplete]);

  // Lock the page underneath while this full-screen overlay is up. `position:
  // fixed` on the body (rather than plain `overflow: hidden`) is used because
  // iOS Safari still allows rubber-band scrolling past an `overflow:hidden`
  // body. The unlock is driven by the `stage === 'done'` effect below, since
  // App.tsx renders this component unconditionally and it never unmounts.
  const restoreScrollRef = useRef<(() => void) | null>(null);
  useEffect(() => {
    if (stage === 'done') return; // returning visitor: nothing to lock
    const scrollY = window.scrollY;
    const { style } = document.body;
    const prevPosition = style.position;
    const prevTop = style.top;
    const prevWidth = style.width;

    style.position = 'fixed';
    style.top = `-${scrollY}px`;
    style.width = '100%';

    restoreScrollRef.current = () => {
      style.position = prevPosition;
      style.top = prevTop;
      style.width = prevWidth;
      window.scrollTo(0, scrollY);
    };
    // Defensive fallback — restores on a genuine unmount (HMR, future
    // conditional rendering) even if the 'done' transition never runs.
    return () => restoreScrollRef.current?.();
  }, []);

  useEffect(() => {
    if (stage !== 'done') return;
    restoreScrollRef.current?.();
    restoreScrollRef.current = null;
  }, [stage]);

  if (stage === 'done') return null;

  return (
    <div
      className={`vihana-loader${stage === 'exiting' ? ' vihana-loader--exiting' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Loading"
    >
      <div className="vihana-loader__content">
        <img
          className="vihana-loader__logo"
          src="/images/vihana-loader-logo.jpg"
          srcSet="/images/vihana-loader-logo-640.jpg 640w, /images/vihana-loader-logo.jpg 1080w"
          sizes="min(82vw, 540px)"
          alt="Vihana Dental Care — Designing Perfect Smile"
          width={1080}
          height={413}
          decoding="async"
        />
        <div className="vihana-loader__track" aria-hidden="true" />
      </div>
      <span className="vihana-loader__sr-only">Loading, please wait.</span>
    </div>
  );
};
