"use client";

import { motion } from "motion/react";
import { Check, MessageCircle } from "lucide-react";
import { outsideCoaching, plans } from "@/lib/data";
import { Eyebrow, PillButton, Reveal, SplitHeading, swipeItem, swipeRow, TiltCard } from "./ui";
import { scrollToId } from "./SmoothScroll";

const inr = (n: number) => n.toLocaleString("en-IN");

export default function Pricing() {
  return (
    <section id="pricing" className="bg-paper-2/60 py-12 md:py-28 lg:py-[clamp(2.5rem,7svh,4.5rem)]">
      <div className="mx-auto px-[8.5vw] md:px-8 max-w-[1440px]">
        <div className="mb-6 flex flex-col items-start justify-between gap-4 md:mb-14 md:flex-row md:items-end md:gap-8 lg:mb-6">
          <div>
            <Eyebrow n="07">Membership</Eyebrow>
            <SplitHeading
              text="Simple pricing. Serious results."
              italic={["Serious"]}
              className="mt-4 font-display text-[clamp(2rem,5vw,4.6rem)] font-semibold uppercase leading-[1] tracking-[-0.04em] md:mt-6 lg:mt-4 lg:text-[min(4vw,7.5svh)]"
            />
          </div>
        </div>

        <div className={`grid gap-3 md:gap-4 md:grid-cols-2 ${swipeRow}`}>
          {plans.map((p, i) => {
            const f = p.featured;
            return (
              <Reveal key={p.name} delay={i * 0.1} className={`h-full ${swipeItem} max-md:w-[80vw]`}>
                <TiltCard>
                <motion.div
                  whileHover={{ y: -8 }}
                  transition={{ type: "spring", stiffness: 260, damping: 22 }}
                  className={`relative flex h-full flex-col rounded-[32px] p-5 md:p-10 lg:p-7 ${f ? "bg-ink text-white" : "bg-card"}`}
                >
                  {f && (
                    <span className="absolute right-6 top-6 rounded-full bg-red px-3 py-1 text-xs font-medium">Best value</span>
                  )}
                  <h3 className="font-display text-2xl font-semibold uppercase tracking-tight">{p.name}</h3>
                  <p className={`mt-1 text-sm ${f ? "text-white/60" : "text-muted"}`}>{p.note}</p>
                  <p className="mt-4 flex items-baseline gap-1 md:mt-10 lg:mt-5">
                    <span className="text-2xl">₹</span>
                    <span className="font-display text-5xl font-semibold tracking-tight tabular-nums md:text-6xl lg:text-[min(3.75rem,8svh)]">
                      {inr(p.price)}
                    </span>
                    <span className={`text-sm ${f ? "text-white/60" : "text-muted"}`}>{p.per}</span>
                  </p>
                  <p className={`mt-1 h-5 text-xs ${f ? "text-white/50" : "text-muted"}`}>
                    {p.billing}
                  </p>
                  <ul className={`mt-4 space-y-2 border-t pt-4 text-[14px] md:mt-8 md:space-y-3 md:pt-8 md:text-[15px] lg:mt-5 lg:space-y-2 lg:pt-5 ${f ? "border-white/15" : "border-line"}`}>
                    {p.features.map((ft) => (
                      <li key={ft} className="flex items-center gap-3">
                        <span className={`flex h-5 w-5 items-center justify-center rounded-full ${f ? "bg-red" : "bg-ink text-white"}`}>
                          <Check className="h-3 w-3" />
                        </span>
                        {ft}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-5 md:pt-10 lg:pt-6">
                    <PillButton variant={f ? "red" : "dark"} onClick={() => scrollToId("trial")} className="w-full justify-between">
                      Choose {p.name}
                    </PillButton>
                  </div>
                </motion.div>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>

        {/* Not a membership: coaching for people who train somewhere else. */}
        <Reveal delay={0.2} className="mt-3 md:mt-4">
          <div className="flex flex-col gap-4 rounded-[32px] border border-ink/15 p-5 md:flex-row md:items-center md:justify-between md:gap-8 md:p-7">
            <div className="max-w-xl">
              <h3 className="font-display text-lg font-semibold uppercase tracking-tight md:text-xl">Training somewhere else?</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                If you live far away or use another gym, you can request the coach to come and train you there. Personal
                training isn&apos;t offered inside our gym.
              </p>
            </div>
            <div className="flex flex-col gap-4 md:shrink-0 md:flex-row md:items-center md:gap-8">
              <p>
                <span className="font-display text-3xl font-semibold tracking-tight">₹{inr(outsideCoaching.monthly)}</span>
                <span className="text-sm text-muted"> /month</span>
                <span className="block text-sm text-muted">+ travel costs</span>
              </p>
              <a
                href={outsideCoaching.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-[52px] items-center justify-center gap-2 whitespace-nowrap rounded-full border border-ink/15 bg-white px-6 text-[15px] font-medium transition-colors hover:bg-ink hover:text-white"
              >
                <MessageCircle className="h-4 w-4" /> Request the coach
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
