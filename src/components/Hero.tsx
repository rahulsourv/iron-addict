"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Clock, Dumbbell, Users } from "lucide-react";
import { img, photos } from "@/lib/data";
import { PillButton } from "./ui";
import { scrollToId } from "./SmoothScroll";

gsap.registerPlugin(ScrollTrigger);

const ease = [0.16, 1, 0.3, 1] as const;

function Word({ children, d, className = "" }: { children: React.ReactNode; d: number; className?: string }) {
  return (
    <span className="inline-block overflow-hidden pb-[0.06em] align-bottom">
      <motion.span
        className={`inline-block ${className}`}
        initial={{ y: "110%", rotate: 8 }}
        animate={{ y: "0%", rotate: 0 }}
        transition={{ duration: 1.1, delay: d, ease }}
      >
        {children}
      </motion.span>
    </span>
  );
}

function Pill({ id, d }: { id: string; d: number }) {
  return (
    <motion.span
      className="relative mx-[0.12em] inline-block h-[0.78em] overflow-hidden rounded-full align-[-0.02em]"
      initial={{ width: 0 }}
      animate={{ width: "1.9em" }}
      transition={{ duration: 1.1, delay: d, ease: [0.76, 0, 0.24, 1] }}
    >
      <Image src={img(id, 400)} alt="" fill sizes="200px" className="object-cover" priority />
    </motion.span>
  );
}

const chips = [
  { icon: Clock, title: "Open 5 AM – 11 PM", sub: "Mon to Sat", pos: "left-[4%] top-[12%] md:left-[9%]" },
  { icon: Dumbbell, title: "6 coached programs", sub: "Strength to health", pos: "right-[4%] top-[34%] md:right-[9%]" },
  { icon: Users, title: "Unisex floor", sub: "Everyone welcome", pos: "left-[6%] bottom-[14%] md:left-[14%]" },
];

export default function Hero() {
  const frame = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px)", () => {
      gsap.fromTo(
        frame.current,
        { clipPath: "inset(0% 7% 0% 7% round 48px)" },
        {
          clipPath: "inset(0% 0% 0% 0% round 0px)",
          ease: "none",
          scrollTrigger: { trigger: frame.current, start: "top 85%", end: "top 10%", scrub: true },
        }
      );
    });
    gsap.to("[data-hero-img]", {
      yPercent: 18,
      ease: "none",
      scrollTrigger: { trigger: frame.current, start: "top bottom", end: "bottom top", scrub: true },
    });
    return () => mm.revert();
  });

  return (
    <section id="top" className="relative pt-28 md:pt-36">
      <div className="mx-auto max-w-[1440px] px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-line bg-white/60 px-3 py-1.5 text-[13px]"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-red" />
          </span>
          Unisex gym · Now enrolling
        </motion.div>

        <h1 className="font-display text-[clamp(2.3rem,7.6vw,7.8rem)] font-semibold uppercase leading-[0.98] tracking-[-0.04em]">
          <span className="sr-only">Lift heavy. Live longer. Stay addicted.</span>
          <span aria-hidden className="block">
            <Word d={0.25}>Lift</Word>
            <Pill id={photos.pillA} d={0.7} />
            <Word d={0.33}>heavy.</Word>
          </span>
          <span aria-hidden className="block">
            <Pill id={photos.pillB} d={0.8} />
            <Word d={0.4}>Live&nbsp;</Word>
            <Word d={0.48} className="serif-i text-[1.12em] leading-[0.8] text-red">
              longer.
            </Word>
          </span>
          <span aria-hidden className="block">
            <Word d={0.55}>Stay</Word>
            <Pill id={photos.pillC} d={0.9} />
            <Word d={0.62}>addicted.</Word>
          </span>
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1, ease }}
          className="mt-10 flex flex-col gap-8 border-t border-line pt-8 md:flex-row md:items-end md:justify-between"
        >
          <p className="max-w-md text-[17px] leading-relaxed text-muted">
            Powerlifting, bodybuilding, fat loss and programs for diabetes, cholesterol, PCOD &amp; PCOS — coached by
            people who live under the bar.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <PillButton variant="red" onClick={() => scrollToId("trial")}>
              Book a free trial
            </PillButton>
            <PillButton variant="light" onClick={() => scrollToId("finder")}>
              Find your program
            </PillButton>
          </div>
        </motion.div>
      </div>

      <div className="mt-12 md:mt-16">
        <div ref={frame} className="relative h-[70svh] overflow-hidden max-md:mx-4 max-md:rounded-[28px] md:h-[92svh]">
          <motion.div
            className="absolute inset-0"
            initial={{ scale: 1.25, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.8, delay: 0.6, ease }}
          >
            <div data-hero-img className="absolute -top-[12%] h-[124%] w-full">
              <Image
                src={img(photos.heroMain, 2000)}
                alt="Athlete training at Iron Addicts"
                fill
                priority
                sizes="100vw"
                className="object-cover"
              />
            </div>
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />

          {chips.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.3 + i * 0.15, ease }}
              className={`absolute hidden sm:block ${c.pos}`}
            >
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 5 + i, repeat: Infinity, ease: "easeInOut" }}
                className="flex items-center gap-3 rounded-2xl bg-white/80 p-2.5 pr-5 shadow-xl backdrop-blur-md"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-ink text-white">
                  <c.icon className="h-4 w-4" />
                </span>
                <span>
                  <span className="block text-sm font-semibold">{c.title}</span>
                  <span className="block text-xs text-muted">{c.sub}</span>
                </span>
              </motion.div>
            </motion.div>
          ))}

          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 text-white md:p-10">
            <p className="font-display text-[11px] uppercase tracking-[0.2em] opacity-80">Est. — Iron Addicts</p>
            <p className="serif-i max-w-xs text-right text-2xl leading-tight md:text-4xl">
              Discipline over motivation.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
