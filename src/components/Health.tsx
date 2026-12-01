"use client";

import { motion } from "framer-motion";
import { HeartPulse, Stethoscope } from "lucide-react";
import { conditions, photos } from "@/lib/data";
import { Eyebrow, MaskImage, Reveal, SplitHeading } from "./ui";

/** Dark bento grid for the lifestyle-disorder program, with self-drawing trend lines. */
export default function Health() {
  return (
    <section className="bg-ink py-24 text-white md:py-40">
      <div className="mx-auto max-w-[1440px] px-4 md:px-8">
        <div className="mb-12 grid gap-6 md:mb-14 md:grid-cols-[220px_1fr] md:gap-8">
          <Eyebrow n="05" light>
            Lifestyle disorders
          </Eyebrow>
          <SplitHeading
            text="Exercise is medicine. We prescribe it properly."
            italic={["medicine.", "properly."]}
            className="font-display text-[clamp(2rem,5vw,4.8rem)] font-semibold uppercase leading-[1] tracking-[-0.04em]"
          />
        </div>

        <div className="grid auto-rows-[minmax(220px,auto)] gap-4 md:grid-cols-4">
          <div className="relative overflow-hidden rounded-[28px] max-md:min-h-[400px] md:col-span-2 md:row-span-2">
            <MaskImage id={photos.coach} alt="Coach guiding a member" className="absolute inset-0 h-full" sizes="50vw" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 md:p-9">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-xs backdrop-blur">
                <Stethoscope className="h-3.5 w-3.5" /> Works alongside your doctor
              </span>
              <p className="mt-4 max-w-md text-[15px] leading-relaxed text-white/80">
                Programs are built around your latest reports and re-tested every cycle — complementing your
                treatment, never replacing it.
              </p>
            </div>
          </div>

          {conditions.map((c, i) => (
            <Reveal key={c.key} delay={i * 0.08} className="h-full">
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className="group flex h-full flex-col rounded-[28px] border border-white/10 bg-ink-2 p-6 transition-colors hover:border-red"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-display text-2xl font-semibold uppercase tracking-tight">{c.key}</h3>
                    <p className="mt-1 text-xs text-white/50">{c.full}</p>
                  </div>
                  <HeartPulse className="h-5 w-5 text-red transition-transform duration-500 group-hover:scale-125" />
                </div>
                <svg viewBox="0 0 200 76" className="my-5 h-16 w-full overflow-visible">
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
                <p className="text-[13px] leading-relaxed text-white/60">{c.text}</p>
                <p className="mt-auto pt-4 text-[11px] uppercase tracking-[0.15em] text-white/40">Tracked · {c.metric}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
