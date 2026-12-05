"use client";

import { useRef } from "react";
import { motion } from "motion/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { HeartPulse, Stethoscope } from "lucide-react";
import { conditions, photos } from "@/lib/data";
import { Eyebrow, MaskImage, Reveal, SplitHeading } from "./ui";

gsap.registerPlugin(ScrollTrigger);

/** Dark bento grid for the lifestyle-disorder program, with self-drawing trend lines. */
export default function Health() {
  const root = useRef<HTMLElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  // Phones: the condition cards sit in one row wider than the screen. Once the whole section is
  // on screen it pins, and scrolling down slides the row sideways, card by card, before the
  // page carries on. No sideways swipe needed.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(max-width: 767px)", () => {
        const distance = () => Math.max(0, track.current!.scrollWidth - viewport.current!.clientWidth);
        // The row finishes sliding at SLIDE of the pinned stretch; the rest is a short hold, so a fast
        // flick can't release the section while the last card is still on its way in.
        const SLIDE = 0.8;
        // Rest points where a card's left edge lines up with the page gutter, plus the end of the hold.
        const stops = () => {
          const cards = [...track.current!.children] as HTMLElement[];
          const d = distance() || 1;
          const first = cards[0]?.offsetLeft ?? 0;
          return [...new Set(cards.map((c) => Math.min(1, (c.offsetLeft - first) / d) * SLIDE)), 1];
        };
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root.current,
            // Pin once the section's bottom reaches the screen's bottom, so heading, photo and row are all in view.
            start: "bottom bottom",
            end: () => `+=${distance() / SLIDE}`,
            pin: true,
            // Tied 1:1 to scroll (Lenis already smooths the wheel; touch scrolling is native), so the
            // row is always exactly where the scroll says, even on a fast flick.
            scrub: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            snap: {
              snapTo: (v: number) => stops().reduce((a, b) => (Math.abs(b - v) < Math.abs(a - v) ? b : a)),
              duration: { min: 0.2, max: 0.5 },
              delay: 0.1,
              inertia: false,
              ease: "power2.out",
            },
          },
        });
        tl.to(track.current, { x: () => -distance(), ease: "none", duration: SLIDE }).to({}, { duration: 1 - SLIDE });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="bg-ink py-12 text-white md:py-28 lg:py-[clamp(2.5rem,7svh,4.5rem)]">
      <div className="mx-auto px-[8.5vw] md:px-8 max-w-[1440px]">
        <div className="mb-6 grid gap-4 md:mb-14 md:grid-cols-[220px_1fr] md:gap-8 lg:mb-8">
          <Eyebrow n="04" light>
            Lifestyle disorders
          </Eyebrow>
          <SplitHeading
            text="Exercise is medicine. We prescribe it properly."
            italic={["medicine.", "properly."]}
            className="font-display text-[clamp(2rem,5vw,4.8rem)] font-semibold uppercase leading-[1] tracking-[-0.04em] lg:text-[min(4vw,7.5svh)]"
          />
        </div>

        <div className="grid gap-3 md:auto-rows-[minmax(220px,auto)] md:grid-cols-4 md:gap-4 lg:auto-rows-[minmax(min(220px,29svh),auto)]">
          <div className="relative overflow-hidden rounded-[28px] max-md:h-[29svh] md:col-span-2 md:row-span-2">
            <MaskImage id={photos.coach} alt="Coach guiding a member" className="absolute inset-0 h-full" sizes="50vw" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 md:p-9">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-xs backdrop-blur">
                <Stethoscope className="h-3.5 w-3.5" /> Works alongside your doctor
              </span>
              <p className="mt-3 max-w-md text-[14px] leading-relaxed text-white/80 md:mt-4 md:text-[15px]">
                Programs are built around your latest reports and re-tested every cycle — complementing your
                treatment, never replacing it.
              </p>
            </div>
          </div>

          {/* Phones: one row of the four conditions, moved sideways by scrolling (see above).
              From md up both wrappers dissolve into the grid. */}
          <div ref={viewport} className="max-md:-mx-[8.5vw] max-md:overflow-hidden md:contents">
          <div ref={track} className="max-md:flex max-md:w-max max-md:items-stretch max-md:gap-3 max-md:px-[8.5vw] max-md:will-change-transform md:contents">
          {conditions.map((c, i) => (
            <Reveal key={c.key} delay={i * 0.08} className="h-full max-md:flex max-md:h-auto max-md:w-[72vw] max-md:shrink-0">
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className="group flex h-full w-full flex-col rounded-[28px] border border-white/10 bg-ink-2 p-4 transition-colors hover:border-red md:p-6 lg:p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-xl font-semibold uppercase tracking-tight md:text-2xl lg:text-xl">{c.key}</h3>
                    <p className="mt-1 text-xs text-white/50">{c.full}</p>
                  </div>
                  <HeartPulse className="h-5 w-5 shrink-0 text-red transition-transform duration-500 group-hover:scale-125" />
                </div>
                <svg viewBox="0 0 200 76" className="my-3 h-12 w-full overflow-visible md:my-5 md:h-16 lg:my-2 lg:h-[min(4rem,4.5svh)]">
                  <path d="M0 75 H200" className="stroke-white/10" strokeWidth="1" fill="none" />
                  <motion.path
                    d={c.curve}
                    fill="none"
                    className="stroke-red"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.8, delay: 0.3 + i * 0.1, ease: [0.76, 0, 0.24, 1] }}
                  />
                </svg>
                <p className="text-[13px] leading-relaxed text-white/60 lg:leading-snug">{c.text}</p>
                <p className="mt-auto pt-4 lg:pt-2 text-[11px] uppercase tracking-[0.15em] text-white/40">Tracked · {c.metric}</p>
              </motion.div>
            </Reveal>
          ))}
          </div>
          </div>
        </div>
      </div>
    </section>
  );
}
