import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

export const SmoothScrollContext = createContext(null);

export const useSmoothScroll = () => useContext(SmoothScrollContext);

/**
 * Provides a shared Lenis smooth-scrolling instance across routes while
 * respecting user reduced-motion preferences and open modals.
 */
const SmoothScroll = ({ paused = false, children }) => {
  const [lenis, setLenis] = useState(null);
  const location = useLocation();
  const prevPathRef = useRef(location.pathname);

  useEffect(() => {
    if (typeof window === "undefined") return undefined;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      setLenis(null);
      return undefined;
    }

    const instance = new Lenis({
      autoRaf: true,
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
      anchors: { offset: -80 },
      prevent: (node) =>
        Boolean(
          node?.closest?.(
            '[role="dialog"], .MuiModal-root, [data-lenis-prevent]'
          )
        ),
    });

    setLenis(instance);

    return () => {
      instance.destroy();
      setLenis(null);
    };
  }, []);

  useEffect(() => {
    if (!lenis) return;
    if (paused) {
      lenis.stop();
    } else {
      lenis.start();
      lenis.resize();
    }
  }, [lenis, paused]);

  useEffect(() => {
    if (!lenis) return;
    if (prevPathRef.current !== location.pathname) {
      prevPathRef.current = location.pathname;
      lenis.scrollTo(0, { immediate: true });
      lenis.resize();
    }
  }, [lenis, location.pathname]);

  return (
    <SmoothScrollContext.Provider value={lenis}>
      {children}
    </SmoothScrollContext.Provider>
  );
};

export default SmoothScroll;
