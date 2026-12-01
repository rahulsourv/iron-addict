"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { animate, AnimatePresence, motion, useMotionValue } from "framer-motion";
import { markReady } from "@/lib/ready";

const WORDS = [
  { t: "Lift", serif: false },
  { t: "heavy.", serif: true },
  { t: "Live", serif: false },
  { t: "longer.", serif: true },
];

const SEEN_KEY = "ia-preloader-seen";
const curtain = [0.76, 0, 0.24, 1] as const;

/**
 * First-visit loading screen: counter + rotating words, then a two-layer curtain
 * (paper, then red) lifts to reveal the page. Shown once per browser session.
 */
export default function Preloader() {
  const [phase, setPhase] = useState<"loading" | "exit" | "done">("loading");
  const [word, setWord] = useState(0);
  const count = useRef<HTMLSpanElement>(null);
  const progress = useMotionValue(0);

  useEffect(() => {
    const html = document.documentElement;
    let seen = false;
    try {
      seen = sessionStorage.getItem(SEEN_KEY) === "1";
    } catch {}
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (seen || reduce) {
      markReady();
      const id = requestAnimationFrame(() => setPhase("done"));
      return () => cancelAnimationFrame(id);
    }

    html.style.overflow = "hidden";
    window.__lenis?.stop();

    const DURATION = 4.4;
    const start = performance.now();
    const ctrl = animate(0, 100, {
      duration: DURATION,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => {
        progress.set(v / 100);
        if (count.current) count.current.textContent = String(Math.round(v)).padStart(3, "0");
        // Words change on elapsed time, so each one gets an equal, unhurried slot.
        const t = (performance.now() - start) / (DURATION * 1000);
        setWord(Math.min(WORDS.length - 1, Math.floor(t * WORDS.length)));
      },
      onComplete: () => {
        setPhase("exit");
        markReady();
        try {
          sessionStorage.setItem(SEEN_KEY, "1");
        } catch {}
        setTimeout(() => {
          html.style.overflow = "";
          window.__lenis?.start();
          setPhase("done");
        }, 1300);
      },
    });

    return () => {
      ctrl.stop();
      html.style.overflow = "";
      window.__lenis?.start();
    };
  }, [progress]);

  if (phase === "done") return null;
  const exiting = phase === "exit";

  return (
    <div className="pointer-events-none fixed inset-0 z-[100]" aria-busy={!exiting} aria-label="Loading Iron Addicts">
      {/* Red under-layer, lifts second */}
      <motion.div
        className="absolute inset-0 bg-red"
        initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
        animate={exiting ? { clipPath: "inset(0% 0% 100% 0%)" } : {}}
        transition={{ duration: 0.9, delay: 0.28, ease: curtain }}
      />

      {/* Paper top-layer with the content, lifts first */}
      <motion.div
        className="pointer-events-auto absolute inset-0 flex flex-col bg-paper px-5 py-5 text-ink md:px-10 md:py-8"
        initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
        animate={exiting ? { clipPath: "inset(0% 0% 100% 0%)" } : {}}
        transition={{ duration: 0.9, ease: curtain }}
      >
        <motion.div
          className="flex h-full flex-col"
          animate={exiting ? { y: -60, opacity: 0 } : {}}
          transition={{ duration: 0.6, ease: curtain }}
        >
          {/* Top bar */}
          <div className="flex items-center justify-between">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-2.5"
            >
              <span className="relative h-10 w-10 overflow-hidden rounded-full bg-ink">
                <Image src="/images/logo.webp" alt="" fill sizes="40px" priority className="scale-110 object-cover" />
              </span>
              <span className="whitespace-nowrap font-display text-[13px] font-semibold uppercase tracking-tight">Iron Addicts</span>
            </motion.div>
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="hidden whitespace-nowrap font-display text-[10px] uppercase tracking-[0.25em] text-muted sm:inline"
            >
              Kotrung, Uttarpara
            </motion.span>
          </div>

          {/* Centre: logo + rotating word */}
          <div className="flex flex-1 flex-col items-center justify-center">
            <motion.div
              initial={{ scale: 0.5, opacity: 0, rotate: -30 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
              className="relative mb-6 h-24 w-24 md:h-32 md:w-32"
            >
              <motion.div
                className="absolute inset-0"
                animate={{ rotate: 360 }}
                transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
              >
                <svg viewBox="0 0 100 100" className="h-full w-full">
                  <circle cx="50" cy="50" r="48" fill="none" stroke="#d9261c" strokeWidth="1" strokeDasharray="2 6" />
                </svg>
              </motion.div>
              <Image
                src="/images/logo.webp"
                alt=""
                fill
                sizes="128px"
                priority
                className="object-contain p-2 [clip-path:circle(42%_at_50%_50%)]"
              />
            </motion.div>

            <div className="relative h-[1.05em] overflow-hidden font-display text-[clamp(3.6rem,13vw,12rem)] font-bold uppercase leading-none tracking-[-0.05em]">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={word}
                  initial={{ y: "105%" }}
                  animate={{ y: "0%" }}
                  exit={{ y: "-105%" }}
                  transition={{ duration: 0.9, ease: curtain }}
                  className={`block text-center ${WORDS[word].serif ? "serif-i normal-case text-red" : ""}`}
                >
                  {WORDS[word].t}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          {/* Bottom: counter + progress */}
          <div>
            <div className="flex items-end justify-between">
              <p className="font-display text-[clamp(3rem,9vw,7.5rem)] font-semibold leading-none tracking-[-0.05em] tabular-nums">
                <span ref={count}>000</span>
                <span className="text-red">%</span>
              </p>
              <p className="serif-i mb-2 text-xl text-muted md:text-2xl">Loading the floor…</p>
            </div>
            <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-ink/10">
              <motion.div className="h-full origin-left rounded-full bg-red" style={{ scaleX: progress }} />
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
