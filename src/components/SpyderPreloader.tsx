"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RotateCw, ArrowRight, Sparkles } from "lucide-react";

const LETTERS = ["S", "P", "Y", "D", "E", "R"];
const SESSION_KEY = "spyder_intro_seen";

export function SpyderPreloader() {
  const [phase, setPhase] = useState<"hidden" | "ready" | "spinning">("hidden");
  const [lettersDone, setLettersDone] = useState(false);

  useEffect(() => {
    const seen = sessionStorage.getItem(SESSION_KEY);
    if (!seen) {
      const startTimer = setTimeout(() => setPhase("ready"), 0);
      const doneTimer = setTimeout(() => setLettersDone(true), 1250);
      return () => {
        clearTimeout(startTimer);
        clearTimeout(doneTimer);
      };
    }
  }, []);

  useEffect(() => {
    function handleReplay() {
      sessionStorage.removeItem(SESSION_KEY);
      setLettersDone(false);
      setPhase("ready");
      setTimeout(() => setLettersDone(true), 1250);
    }
    window.addEventListener("spyder:replay-intro", handleReplay);
    return () => window.removeEventListener("spyder:replay-intro", handleReplay);
  }, []);

  function triggerSpinEnter() {
    if (phase !== "ready") return;
    setPhase("spinning");
    sessionStorage.setItem(SESSION_KEY, "1");
    setTimeout(() => {
      setPhase("hidden");
    }, 950);
  }

  function skipIntro() {
    sessionStorage.setItem(SESSION_KEY, "1");
    setPhase("hidden");
  }

  return (
    <AnimatePresence>
      {phase !== "hidden" && (
        <motion.div
          key="spyder-preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.06 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] bg-zinc-950 flex flex-col items-center justify-center overflow-hidden select-none"
        >
          {/* Ambient radial glow & grid */}
          <div className="absolute inset-0 bg-grid-industrial opacity-60 pointer-events-none" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(245,158,11,0.18)_0%,_rgba(9,9,11,0.92)_62%)] pointer-events-none" />

          {/* Top bar */}
          <div className="absolute top-6 inset-x-6 flex items-center justify-between z-20 text-xs font-mono text-zinc-500">
            <span className="inline-flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
              SPYDER &amp; CO // INFRASTRUCTURE &amp; MOBILITY
            </span>
            <button
              onClick={skipIntro}
              className="text-zinc-400 hover:text-amber-400 transition-colors px-3 py-1.5 rounded-lg border border-zinc-800 hover:border-amber-500/40 cursor-pointer"
            >
              Skip Intro →
            </button>
          </div>

          {/* Rotating outer geometric ring */}
          <motion.div
            animate={
              phase === "spinning"
                ? { rotate: 540, scale: 2.8, opacity: 0 }
                : { rotate: 360, scale: 1, opacity: 1 }
            }
            transition={
              phase === "spinning"
                ? { duration: 0.9, ease: [0.22, 1, 0.36, 1] }
                : { duration: 28, repeat: Infinity, ease: "linear" }
            }
            className="absolute w-[320px] h-[320px] sm:w-[480px] sm:h-[480px] rounded-full border border-dashed border-amber-500/25 pointer-events-none flex items-center justify-center"
          >
            <div className="w-[82%] h-[82%] rounded-full border border-zinc-800/80" />
          </motion.div>

          {/* Center interactive spin stage */}
          <motion.div
            onClick={triggerSpinEnter}
            animate={
              phase === "spinning"
                ? { rotate: 360, scale: 1.45, opacity: 0 }
                : { rotate: 0, scale: 1, opacity: 1 }
            }
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex flex-col items-center cursor-pointer px-4 group"
          >
            {/* Letter by letter S-P-Y-D-E-R */}
            <div className="flex items-center gap-2 sm:gap-4 md:gap-5">
              {LETTERS.map((letter, index) => (
                <motion.div
                  key={letter + index}
                  initial={{ opacity: 0, y: 40, rotateX: -85, scale: 0.7 }}
                  animate={
                    phase === "spinning"
                      ? {
                          opacity: 0,
                          rotateY: 360,
                          rotateZ: (index - 2.5) * 35,
                          y: -30,
                          scale: 1.25,
                        }
                      : { opacity: 1, y: 0, rotateX: 0, scale: 1 }
                  }
                  transition={
                    phase === "spinning"
                      ? { duration: 0.7, delay: index * 0.04, ease: "easeInOut" }
                      : {
                          duration: 0.55,
                          delay: 0.14 * index,
                          type: "spring",
                          stiffness: 180,
                          damping: 16,
                        }
                  }
                  whileHover={{ y: -6, scale: 1.08 }}
                  className="relative"
                >
                  <div className="w-12 h-16 sm:w-16 sm:h-24 md:w-20 md:h-28 rounded-2xl border border-amber-500/30 bg-zinc-900/90 backdrop-blur-md shadow-[0_0_30px_rgba(245,158,11,0.12)] flex flex-col items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-amber-400 to-transparent" />
                    <span className="font-display text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight bg-gradient-to-b from-white via-zinc-100 to-amber-400 bg-clip-text text-transparent">
                      {letter}
                    </span>
                    <span className="text-[9px] font-mono text-amber-500/70 mt-0.5">
                      0{index + 1}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Subtitle & & Co badge */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.95, duration: 0.5 }}
              className="mt-6 text-center"
            >
              <p className="text-xs sm:text-sm uppercase tracking-[0.38em] text-amber-400 font-semibold">
                &amp; CO ENTERPRISES
              </p>
              <p className="text-xs text-zinc-400 mt-2 max-w-md">
                Tippers • Excavators • Own Crusher Unit • Solid Blocks • Spyderzlink Bus
              </p>
            </motion.div>

            {/* Interactive Click & Spin CTA */}
            <motion.button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                triggerSpinEnter();
              }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: lettersDone ? 1 : 0.4, scale: 1 }}
              transition={{ delay: 1.05, duration: 0.4 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold px-7 py-3.5 text-sm shadow-[0_0_40px_rgba(245,158,11,0.35)] transition-all cursor-pointer"
            >
              <RotateCw className="w-4 h-4 group-hover:rotate-180 transition-transform duration-500" />
              <span>Click &amp; Spin to Enter Site</span>
              <ArrowRight className="w-4 h-4" />
            </motion.button>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              transition={{ delay: 1.35 }}
              className="mt-3 text-[11px] font-mono text-zinc-500 flex items-center gap-1.5"
            >
              <Sparkles className="w-3 h-3 text-amber-400" />
              Tap anywhere on the emblem to launch
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
