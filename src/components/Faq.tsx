"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import { faqs } from "@/lib/data";
import { Eyebrow, SplitHeading } from "./ui";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="mx-auto max-w-[1440px] px-[8.5vw] md:px-8 pb-12 md:pb-28 lg:py-[clamp(2.5rem,7svh,4.5rem)]">
      <div className="grid gap-5 md:gap-12 lg:grid-cols-[1fr_1.6fr]">
        <div>
          <Eyebrow n="10">FAQ</Eyebrow>
          <SplitHeading
            text="Good questions."
            italic={["questions."]}
            className="mt-4 font-display text-[clamp(2rem,4.6vw,4.2rem)] md:mt-6 font-semibold uppercase leading-[1] tracking-[-0.04em] lg:text-[min(3.6vw,7svh)]"
          />
        </div>
        <div className="border-t border-line">
          {faqs.map((f, i) => {
            const on = open === i;
            return (
              <div key={f.q} className="border-b border-line">
                <button
                  onClick={() => setOpen(on ? null : i)}
                  className="flex w-full items-center justify-between gap-4 py-4 text-left md:gap-6 md:py-6"
                  aria-expanded={on}
                >
                  <span className="font-display text-[15px] font-medium tracking-tight md:text-xl">{f.q}</span>
                  <motion.span
                    animate={{ rotate: on ? 45 : 0, backgroundColor: on ? "#d9261c" : "#111111" }}
                    transition={{ duration: 0.4 }}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white md:h-9 md:w-9"
                  >
                    <Plus className="h-4 w-4" />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-4 text-[14px] leading-relaxed text-muted md:pb-6 md:text-[16px]">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
