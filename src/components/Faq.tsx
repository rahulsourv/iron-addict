"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { faqs } from "@/lib/data";
import { Eyebrow, SplitHeading } from "./ui";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="mx-auto max-w-[1440px] px-4 pb-28 md:px-8 md:pb-36">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
        <div>
          <Eyebrow n="09">FAQ</Eyebrow>
          <SplitHeading
            text="Good questions."
            italic={["questions."]}
            className="mt-6 font-display text-[clamp(2rem,4.6vw,4.2rem)] font-semibold uppercase leading-[1] tracking-[-0.04em]"
          />
        </div>
        <div className="border-t border-line">
          {faqs.map((f, i) => {
            const on = open === i;
            return (
              <div key={f.q} className="border-b border-line">
                <button
                  onClick={() => setOpen(on ? null : i)}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left"
                  aria-expanded={on}
                >
                  <span className="font-display text-lg font-medium tracking-tight md:text-xl">{f.q}</span>
                  <motion.span
                    animate={{ rotate: on ? 45 : 0, backgroundColor: on ? "#d9261c" : "#111111" }}
                    transition={{ duration: 0.4 }}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white"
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
                      <p className="max-w-2xl pb-6 text-[16px] leading-relaxed text-muted">{f.a}</p>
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
