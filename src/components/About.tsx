"use client";

import { useEffect, useRef } from "react";
import { animate, useInView } from "motion/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { gym, photos } from "@/lib/data";
import { swipeItem, swipeRow, Eyebrow, MaskImage, Reveal, SplitHeading } from "./ui";

gsap.registerPlugin(ScrollTrigger);

// Rating and review count from the gym's Google listing.
const stats = [
  { v: gym.rating, s: "★", l: "Google rating", d: 1 },
  { v: gym.reviews, s: "+", l: "Google reviews", d: 0 },
  { v: 7, s: "", l: "Days a week open", d: 0 },
];

function Count({ v, s, d = 0 }: { v: number; s: string; d?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, v, {
      duration: 2,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (x) => ref.current && (ref.current.textContent = x.toFixed(d) + s),
    });
    return () => c.stop();
  }, [inView, v, s, d]);
  return <span ref={ref}>0{s}</span>;
}

const features = [
  {
    photo: photos.floor,
    tag: "Equipment",
    title: "Competition-grade floor",
    text: "Calibrated plates, power racks, deadlift platforms and a full dumbbell run — everything a serious lifter needs.",
    speed: "0.2",
  },
  {
    photo: photos.rack,
    tag: "Coaching",
    title: "Coached by the owner",
    text: "The owner coaches the floor personally — form checks, spotting and program tweaks, not just a front desk.",
    speed: "0.6",
  },
  {
    photo: photos.women,
    tag: "Unisex",
    title: "One floor, one standard",
    text: "Chasing a 250kg deadlift or a normal HbA1c, you get the same attention.",
    speed: "0.35",
  },
];

export default function About() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        gsap.to("[data-speed]", {
          yPercent: (_, el) => Number((el as HTMLElement).dataset.speed) * -12,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section id="about" ref={root} className="mx-auto max-w-[1440px] px-[8.5vw] md:px-8 py-12 md:py-28 lg:py-[clamp(2.5rem,7svh,4.5rem)]">
      <div className="grid gap-4 md:grid-cols-[220px_1fr] md:gap-10">
        <Eyebrow n="01">About the gym</Eyebrow>
        <div>
          <SplitHeading
            text="A gym for people who take training seriously — and their health even more."
            italic={["seriously", "health"]}
            className="font-display text-[clamp(1.7rem,3.6vw,3.4rem)] font-medium leading-[1.1] tracking-[-0.03em] lg:text-[min(2.8vw,5.6svh)]"
          />
          <div className="mt-6 grid grid-cols-3 gap-4 border-t border-line pt-5 md:mt-14 md:pt-8 lg:mt-6 lg:pt-5">
            {stats.map((s, i) => (
              <Reveal key={s.l} delay={i * 0.1}>
                <p className="font-display text-[clamp(1.8rem,4vw,3.6rem)] font-semibold tracking-tight lg:text-[min(3vw,6svh)]">
                  <Count v={s.v} s={s.s} d={s.d} />
                </p>
                <p className="mt-1 text-sm text-muted">{s.l}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* Why Iron Addicts — each photo backs a concrete reason to join */}
      <div className={`mt-7 grid gap-3 md:mt-16 md:grid-cols-3 md:gap-4 lg:mt-[clamp(1.5rem,5svh,3rem)] ${swipeRow}`}>
        {features.map((f, i) => (
          <div key={f.title} data-speed={f.speed} className={`group ${swipeItem}`}>
            <div className="relative overflow-hidden rounded-[28px]">
              <MaskImage
                id={f.photo}
                alt={f.title}
                className="h-[40svh] transition-transform duration-700 ease-out-expo group-hover:scale-[1.03] md:aspect-auto md:h-[min(46svh,520px)]"
                sizes="(max-width: 768px) 100vw, 33vw"
                delay={i * 0.12}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
              <span className="absolute left-6 top-6 rounded-full bg-white/85 px-3 py-1 text-xs font-medium backdrop-blur">
                {f.tag}
              </span>
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <h3 className="font-display text-xl font-semibold uppercase leading-tight tracking-tight md:text-2xl">
                  {f.title}
                </h3>
                <p className="mt-2 max-h-0 overflow-hidden text-sm leading-relaxed text-white/80 opacity-0 transition-all duration-500 ease-out-expo group-hover:max-h-32 group-hover:opacity-100 max-md:max-h-32 max-md:opacity-100">
                  {f.text}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
