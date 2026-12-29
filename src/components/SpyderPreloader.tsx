"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { INTRO_KEY, REPLAY_EVENT } from "@/lib/intro";

/** Cinematic brand opening. Plays once per visit, then hands over to the page. */
export function SpyderPreloader() {
  // Rendered by the server so the page never flashes first; CSS hides it on repeat visits
  const [open, setOpen] = useState(true);
  const [run, setRun] = useState(0);
  const [title, setTitle] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [is3d, setIs3d] = useState(false);
  const hostRef = useRef<HTMLDivElement>(null);

  function close() {
    sessionStorage.setItem(INTRO_KEY, "1");
    document.documentElement.dataset.intro = "seen";
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    let scene: { dispose: () => void } | null = null;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const later = (ms: number, fn: () => void) => timers.push(setTimeout(fn, ms));

    if (sessionStorage.getItem(INTRO_KEY)) {
      later(0, () => setOpen(false));
    } else {
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      // Never trap the visitor if 3D is slow or unsupported
      later(still ? 1500 : 9000, close);
      const fallback = () => {
        later(600, () => setTitle(true));
        later(2400, close);
      };
      import("@/lib/three/intro-scene")
        .then(async ({ mountIntro }) => {
          if (cancelled || !hostRef.current) return;
          scene = await mountIntro(
            hostRef.current,
            {
              onTitle: () => setTitle(true),
              onExit: () => setLeaving(true),
              onDone: close,
            },
            () => cancelled
          );
          if (cancelled) scene?.dispose();
          else if (scene) setIs3d(true);
          else fallback();
        })
        .catch(fallback);
    }

    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => {
      cancelled = true;
      scene?.dispose();
      timers.forEach(clearTimeout);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, run]);

  useEffect(() => {
    function replay() {
      sessionStorage.removeItem(INTRO_KEY);
      document.documentElement.dataset.intro = "play";
      setTitle(false);
      setLeaving(false);
      setIs3d(false);
      setRun((n) => n + 1);
      setOpen(true);
    }
    window.addEventListener(REPLAY_EVENT, replay);
    return () => window.removeEventListener(REPLAY_EVENT, replay);
  }, []);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="spyder-intro"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="intro-overlay fixed inset-0 z-[100] bg-black items-center justify-center overflow-hidden select-none"
        >
          <div ref={hostRef} aria-hidden="true" className="absolute inset-0" />

          <p
            className={
              is3d
                ? "sr-only"
                : "font-display text-6xl sm:text-8xl font-extrabold tracking-[0.12em] text-white"
            }
          >
            SPYDER
          </p>

          <motion.div
            initial={false}
            animate={{ opacity: title && !leaving ? 1 : 0 }}
            transition={{ duration: 0.45 }}
            className="absolute inset-x-0 top-[64%] flex flex-col items-center gap-3 px-4"
          >
            <motion.span
              animate={{ scaleX: title ? 1 : 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="h-[3px] w-56 sm:w-96 bg-gradient-to-r from-transparent via-amber-500 to-transparent"
            />
            <p className="text-center text-sm sm:text-lg font-semibold uppercase tracking-[0.5em] text-white">
              Group of Companies
            </p>
          </motion.div>

          {/* Light burst as the camera passes through the letters */}
          <motion.div
            initial={false}
            animate={{ opacity: leaving ? [0, 0.85, 0] : 0 }}
            transition={{ duration: 0.9, times: [0, 0.7, 1] }}
            className="pointer-events-none absolute inset-0 bg-amber-50"
          />

          <button
            type="button"
            onClick={close}
            className="absolute bottom-6 right-6 text-xs uppercase tracking-widest text-slate-400 hover:text-white cursor-pointer"
          >
            Skip
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
