import React, { useEffect, useRef, useState } from 'react';
import './InitialLoader.css';

interface InitialLoaderProps {
  onComplete?: () => void;
}

// The loader starts fading this long after navigation start (it is painted
// with the HTML, not when React mounts), and the fade takes FADE_MS — keep it
// in step with the opacity transition in InitialLoader.css.
const HOLD_MS = 1300;
const FADE_MS = 350;

/**
 * Drives the intro loader that index.html paints as #boot-loader. The markup
 * lives in the HTML so it is the first thing on screen; rendered from here it
 * only appeared once the JS bundle had loaded, so the hero photo flashed for a
 * moment first. index.html also decides whether it shows at all (home page,
 * once per browser session); if it isn't there, this does nothing.
 */
export const InitialLoader: React.FC<InitialLoaderProps> = ({ onComplete }) => {
  const [stage, setStage] = useState<'showing' | 'done'>(() =>
    typeof document !== 'undefined' && document.getElementById('boot-loader') ? 'showing' : 'done'
  );

  const onCompleteRef = useRef(onComplete);
  useEffect(() => { onCompleteRef.current = onComplete; }, [onComplete]);

  useEffect(() => {
    const boot = document.getElementById('boot-loader');
    if (!boot) {
      onCompleteRef.current?.();
      return;
    }
    const hold = Math.max(300, HOLD_MS - performance.now());
    const exitTimer = setTimeout(() => boot.classList.add('vihana-loader--exiting'), hold);
    const doneTimer = setTimeout(() => {
      boot.remove();
      setStage('done');
      onCompleteRef.current?.();
    }, hold + FADE_MS);
    return () => {
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  // Lock the page underneath while the full-screen overlay is up. `position:
  // fixed` on the body (rather than plain `overflow: hidden`) is used because
  // iOS Safari still allows rubber-band scrolling past an `overflow:hidden`
  // body. The unlock is driven by the `stage === 'done'` effect below, since
  // App.tsx renders this component unconditionally and it never unmounts.
  const restoreScrollRef = useRef<(() => void) | null>(null);
  useEffect(() => {
    if (stage === 'done') return; // no loader this visit: nothing to lock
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

  return null;
};
