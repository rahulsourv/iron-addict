"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion } from "framer-motion";
import { Check } from "lucide-react";
import { plans } from "@/lib/data";
import { Eyebrow, PillButton, Reveal, SplitHeading } from "./ui";
import { scrollToId } from "./SmoothScroll";

function Price({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const prev = useRef(value);
  useEffect(() => {
    const c = animate(prev.current, value, {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => ref.current && (ref.current.textContent = Math.round(v).toLocaleString("en-IN")),
    });
    prev.current = value;
    return () => c.stop();
  }, [value]);
  return <span ref={ref}>{value.toLocaleString("en-IN")}</span>;
}

export default function Pricing() {
  const [annual, setAnnual] = useState(false);

  return (
    <section id="pricing" className="bg-paper-2/60 py-24 md:py-36">
      <div className="mx-auto max-w-[1440px] px-4 md:px-8">
        <div className="mb-12 flex flex-col items-start justify-between gap-6 md:mb-14 md:flex-row md:items-end md:gap-8">
          <div>
            <Eyebrow n="07">Membership</Eyebrow>
            <SplitHeading
              text="Simple pricing. Serious results."
              italic={["Serious"]}
              className="mt-6 font-display text-[clamp(2rem,5vw,4.6rem)] font-semibold uppercase leading-[1] tracking-[-0.04em]"
            />
          </div>
          <button
            onClick={() => setAnnual((v) => !v)}
            className="flex shrink-0 items-center gap-3 whitespace-nowrap rounded-full bg-white p-1.5 pr-4 text-sm font-medium shadow-sm"
            aria-pressed={annual}
          >
            <span className={`relative flex h-8 w-14 items-center rounded-full p-1 transition-colors ${annual ? "bg-red" : "bg-ink/15"}`}>
              <motion.span
                layout
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                className={`h-6 w-6 rounded-full bg-white shadow ${annual ? "ml-auto" : ""}`}
              />
            </span>
            Pay yearly <span className="rounded-full bg-red/10 px-2 py-0.5 text-xs text-red">Save 20%</span>
          </button>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {plans.map((p, i) => {
            const price = annual ? Math.round((p.monthly * 0.8) / 10) * 10 : p.monthly;
            const f = p.featured;
            return (
              <Reveal key={p.name} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -8 }}
                  transition={{ type: "spring", stiffness: 260, damping: 22 }}
                  className={`relative flex h-full flex-col rounded-[32px] p-6 md:p-10 ${f ? "bg-ink text-white" : "bg-card"}`}
                >
                  {f && (
                    <span className="absolute right-6 top-6 rounded-full bg-red px-3 py-1 text-xs font-medium">Popular</span>
                  )}
                  <h3 className="font-display text-2xl font-semibold uppercase tracking-tight">{p.name}</h3>
                  <p className={`mt-1 text-sm ${f ? "text-white/60" : "text-muted"}`}>{p.note}</p>
                  <p className="mt-10 flex items-baseline gap-1">
                    <span className="text-2xl">₹</span>
                    <span className="font-display text-6xl font-semibold tracking-tight tabular-nums">
                      <Price value={price} />
                    </span>
                    <span className={`text-sm ${f ? "text-white/60" : "text-muted"}`}>/mo</span>
                  </p>
                  <p className={`mt-1 h-5 text-xs ${f ? "text-white/50" : "text-muted"}`}>
                    {annual ? `Billed ₹${(price * 12).toLocaleString("en-IN")} yearly` : "Billed monthly"}
                  </p>
                  <ul className={`mt-8 space-y-3 border-t pt-8 text-[15px] ${f ? "border-white/15" : "border-line"}`}>
                    {p.features.map((ft) => (
                      <li key={ft} className="flex items-center gap-3">
                        <span className={`flex h-5 w-5 items-center justify-center rounded-full ${f ? "bg-red" : "bg-ink text-white"}`}>
                          <Check className="h-3 w-3" />
                        </span>
                        {ft}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-10">
                    <PillButton variant={f ? "red" : "dark"} onClick={() => scrollToId("trial")} className="w-full justify-between">
                      Choose {p.name}
                    </PillButton>
                  </div>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
        <p className="mt-5 text-sm text-muted">Placeholder prices — confirm with the gym before launch.</p>
      </div>
    </section>
  );
}
