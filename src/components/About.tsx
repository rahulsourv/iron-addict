"use client";

import { useEffect, useRef } from "react";
import { animate, useInView } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { photos } from "@/lib/data";
import { Eyebrow, MaskImage, Reveal, SplitHeading } from "./ui";

gsap.registerPlugin(ScrollTrigger);

// Placeholder figures — replace with the gym's real numbers.
const stats = [
  { v: 1200, s: "+", l: "Members trained" },
  { v: 15, s: "", l: "Certified coaches" },
  { v: 6, s: "", l: "Specialised programs" },
];

function Count({ v, s }: { v: number; s: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, v, {
      duration: 2,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (x) => ref.current && (ref.current.textContent = Math.round(x).toLocaleString("en-IN") + s),
    });
    return () => c.stop();
  }, [inView, v, s]);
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
    title: "Coaches on the floor",
    text: "Certified coaches during every open hour — form checks, spotting and program tweaks, not just a front desk.",
    speed: "0.6",
  },
  {
    photo: photos.women,
    tag: "Unisex",
    title: "One floor, one standard",
    text: "Chasing a 250kg deadlift or a normal HbA1c, you get the same attention. Women's strength sessions every Tuesday.",
    speed: "0.35",
  },
];

export default function About() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.to("[data-speed]", {
        yPercent: (_, el) => Number((el as HTMLElement).dataset.speed) * -12,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
      });
    },
    { scope: root }
  );

  return (
    <section ref={root} className="mx-auto max-w-[1440px] px-4 py-28 md:px-8 md:py-40">
      <div className="grid gap-10 md:grid-cols-[220px_1fr]">
        <Eyebrow n="01">About the gym</Eyebrow>
        <div>
          <SplitHeading
            text="A gym for people who take training seriously — and their health even more."
            italic={["seriously", "health"]}
            className="font-display text-[clamp(1.7rem,3.6vw,3.4rem)] font-medium leading-[1.1] tracking-[-0.03em]"
          />
          <div className="mt-14 grid grid-cols-3 gap-4 border-t border-line pt-8">
            {stats.map((s, i) => (
              <Reveal key={s.l} delay={i * 0.1}>
                <p className="font-display text-[clamp(1.8rem,4vw,3.6rem)] font-semibold tracking-tight">
                  <Count v={s.v} s={s.s} />
                </p>
                <p className="mt-1 text-sm text-muted">{s.l}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* Why Iron Addicts — each photo backs a concrete reason to join */}
      <div className="mt-20 grid gap-4 md:mt-28 md:grid-cols-3">
        {features.map((f, i) => (
          <div key={f.title} data-speed={f.speed} className="group">
            <div className="relative overflow-hidden rounded-[28px]">
              <MaskImage
                id={f.photo}
                alt={f.title}
                className="aspect-[4/5] transition-transform duration-700 ease-out-expo group-hover:scale-[1.03] md:aspect-auto md:h-[min(64vh,560px)]"
                sizes="(max-width: 768px) 100vw, 33vw"
                delay={i * 0.12}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
              <span className="absolute left-5 top-5 rounded-full bg-white/85 px-3 py-1 text-xs font-medium backdrop-blur">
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
