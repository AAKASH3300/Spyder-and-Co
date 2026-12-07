"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RotateCw, ArrowRight } from "lucide-react";

const LETTERS = ["S", "P", "Y", "D", "E", "R"];
const SESSION_KEY = "spyder_intro_seen";

export function SpyderPreloader() {
  const [phase, setPhase] = useState<"hidden" | "ready" | "spinning">("hidden");
  const [lettersDone, setLettersDone] = useState(false);

  useEffect(() => {
    const seen = sessionStorage.getItem(SESSION_KEY);
    if (!seen) {
      const startTimer = setTimeout(() => setPhase("ready"), 0);
      const doneTimer = setTimeout(() => setLettersDone(true), 1200);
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
      setTimeout(() => setLettersDone(true), 1200);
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
    }, 900);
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
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] bg-[#070B14] flex flex-col items-center justify-center overflow-hidden select-none"
        >
          {/* Architectural blueprint grid */}
          <div className="absolute inset-0 bg-blueprint-grid opacity-70 pointer-events-none" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(30,41,59,0.5)_0%,_rgba(7,11,20,0.96)_68%)] pointer-events-none" />

          {/* Top corporate bar */}
          <div className="absolute top-6 inset-x-6 sm:inset-x-10 flex items-center justify-between z-20 text-[11px] font-mono tracking-widest uppercase text-slate-400">
            <span>SPYDER &amp; CO — INFRASTRUCTURE &amp; MOBILITY</span>
            <button
              onClick={skipIntro}
              className="text-slate-300 hover:text-white transition-colors px-3 py-1.5 rounded border border-slate-800 hover:border-slate-600 cursor-pointer"
            >
              Skip Intro
            </button>
          </div>

          {/* Precision geometric compass ring */}
          <motion.div
            animate={
              phase === "spinning"
                ? { rotate: 540, scale: 2.6, opacity: 0 }
                : { rotate: 360, scale: 1, opacity: 1 }
            }
            transition={
              phase === "spinning"
                ? { duration: 0.85, ease: [0.22, 1, 0.36, 1] }
                : { duration: 36, repeat: Infinity, ease: "linear" }
            }
            className="absolute w-[310px] h-[310px] sm:w-[480px] sm:h-[480px] rounded-full border border-slate-800 pointer-events-none flex items-center justify-center"
          >
            <div className="w-[84%] h-[84%] rounded-full border border-dashed border-slate-700/60" />
            <div className="absolute top-0 w-px h-3 bg-amber-600/80" />
            <div className="absolute bottom-0 w-px h-3 bg-amber-600/80" />
          </motion.div>

          {/* Center interactive spin emblem */}
          <motion.div
            onClick={triggerSpinEnter}
            animate={
              phase === "spinning"
                ? { rotate: 360, scale: 1.35, opacity: 0 }
                : { rotate: 0, scale: 1, opacity: 1 }
            }
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex flex-col items-center cursor-pointer px-4 group"
          >
            {/* Sequential S - P - Y - D - E - R Monolith Reveal */}
            <div className="flex items-center gap-2 sm:gap-4 border-y border-slate-800 py-5 px-4 sm:px-8 bg-[#0B1120]/70 backdrop-blur-md">
              {LETTERS.map((letter, index) => (
                <motion.div
                  key={letter + index}
                  initial={{ opacity: 0, y: 28, rotateX: -75 }}
                  animate={
                    phase === "spinning"
                      ? {
                          opacity: 0,
                          rotateY: 360,
                          y: -20,
                          scale: 1.15,
                        }
                      : { opacity: 1, y: 0, rotateX: 0 }
                  }
                  transition={
                    phase === "spinning"
                      ? { duration: 0.65, delay: index * 0.035, ease: "easeInOut" }
                      : {
                          duration: 0.5,
                          delay: 0.13 * index,
                          ease: [0.22, 1, 0.36, 1],
                        }
                  }
                  className="w-10 sm:w-14 md:w-16 flex flex-col items-center"
                >
                  <span className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white">
                    {letter}
                  </span>
                  <span className="w-4 h-px bg-amber-600/70 mt-2" />
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.45 }}
              className="mt-5 text-center"
            >
              <p className="text-xs sm:text-sm uppercase tracking-[0.42em] text-slate-300 font-semibold">
                SPYDER &amp; CO
              </p>
              <p className="text-xs text-slate-400 mt-2 tracking-wide">
                Heavy Logistics • Earthmoving • Stone Crusher • Solid Blocks • Spyderzlink
              </p>
            </motion.div>

            <motion.button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                triggerSpinEnter();
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: lettersDone ? 1 : 0.4 }}
              transition={{ delay: 1.0, duration: 0.4 }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="mt-9 inline-flex items-center gap-3 rounded-lg bg-white hover:bg-slate-100 text-slate-950 font-semibold px-7 py-3.5 text-sm shadow-xl transition-all cursor-pointer"
            >
              <RotateCw className="w-4 h-4 text-amber-700 group-hover:rotate-180 transition-transform duration-500" />
              <span>Enter Corporate Portal</span>
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
