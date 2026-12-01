"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { gym, img, MAPS_URL, photos } from "@/lib/data";
import { PillButton } from "./ui";
import { scrollToId } from "./SmoothScroll";
import { useReady } from "@/lib/ready";

gsap.registerPlugin(ScrollTrigger);

const ease = [0.16, 1, 0.3, 1] as const;

function Word({ children, d, className = "" }: { children: React.ReactNode; d: number; className?: string }) {
  const ready = useReady();
  return (
    <span className="inline-block overflow-hidden pb-[0.06em] align-bottom">
      <motion.span
        className={`inline-block ${className}`}
        initial={{ y: "110%", rotate: 8 }}
        animate={ready ? { y: "0%", rotate: 0 } : undefined}
        transition={{ duration: 1.1, delay: d, ease }}
      >
        {children}
      </motion.span>
    </span>
  );
}

function Pill({ id, d }: { id: string; d: number }) {
  const ready = useReady();
  return (
    <motion.span
      className="relative mx-[0.12em] inline-block h-[0.78em] overflow-hidden rounded-full align-[-0.02em]"
      initial={{ width: 0 }}
      animate={ready ? { width: "1.9em" } : undefined}
      transition={{ duration: 1.1, delay: d, ease: [0.76, 0, 0.24, 1] }}
    >
      <Image src={img(id, 400)} alt="" fill sizes="200px" className="object-cover" priority />
    </motion.span>
  );
}

const chips = [
  {
    title: "Open 7 days a week",
    sub: "Morning & evening batches",
    pos: "left-[4%] top-[12%] md:left-[8%]",
    align: "left",
  },
  {
    title: "6 coached programs",
    sub: "From strength to health",
    pos: "right-[4%] top-[34%] md:right-[8%]",
    align: "right",
  },
  {
    title: "Unisex floor",
    sub: "Everyone welcome",
    pos: "left-[6%] bottom-[16%] md:left-[14%]",
    align: "left",
  },
];

export default function Hero() {
  const frame = useRef<HTMLDivElement>(null);
  const ready = useReady();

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
    <section id="top" className="relative pt-32 md:pt-40">
      <div className="mx-auto max-w-[1440px] px-4 md:px-8">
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
          animate={ready ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 1, delay: 1, ease }}
          className="mt-10 flex flex-col gap-8 border-t border-line pt-8 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="max-w-md text-[17px] leading-relaxed text-muted">
              Powerlifting, bodybuilding, fat loss and programs for diabetes, cholesterol, PCOD &amp; PCOS — coached personally by
              the owner, a lifter who lives under the bar.
            </p>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-sm shadow-sm transition-shadow hover:shadow-md"
            >
              <span className="text-red">★★★★★</span>
              <span className="font-semibold">{gym.rating}</span>
              <span className="text-muted">· {gym.reviews} Google reviews</span>
            </a>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <PillButton variant="red" onClick={() => scrollToId("trial")} className="max-sm:w-full max-sm:justify-between">
              Book a free trial
            </PillButton>
            <PillButton variant="light" onClick={() => scrollToId("finder")} className="max-sm:w-full max-sm:justify-between">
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
            animate={ready ? { scale: 1, opacity: 1 } : undefined}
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
          <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-ink/10 to-ink/30" />

          {/* Three editorial call-outs in red */}
          {chips.map((c, i) => (
            <motion.div
              key={c.title}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              transition={{ staggerChildren: 0.1, delayChildren: 0.3 + i * 0.2 }}
              className={`absolute hidden sm:block ${c.pos}`}
            >
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 6 + i, repeat: Infinity, ease: "easeInOut" }}
                className={`max-w-[26rem] text-flame [text-shadow:0_2px_18px_rgba(0,0,0,0.55)] ${
                  c.align === "right" ? "text-right" : ""
                }`}
              >
                <span className="block overflow-hidden">
                  <motion.span
                    variants={{ hidden: { y: "110%" }, show: { y: "0%" } }}
                    transition={{ duration: 0.9, ease }}
                    className="block font-display text-[clamp(2.1rem,3.4vw,3.6rem)] font-black uppercase leading-[0.9] tracking-[-0.045em]"
                  >
                    {c.title}
                  </motion.span>
                </span>
                <motion.span
                  variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }}
                  transition={{ duration: 0.8 }}
                  className="serif-i mt-2 block text-2xl font-medium text-flame/90 md:text-3xl"
                >
                  {c.sub}
                </motion.span>
              </motion.div>
            </motion.div>
          ))}

          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 text-white md:p-10">
            <p className="font-display text-[11px] uppercase tracking-[0.2em] opacity-80">{gym.shortAddress}</p>
            <p className="serif-i max-w-xs text-right text-2xl leading-tight md:text-4xl">
              Discipline over motivation.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
