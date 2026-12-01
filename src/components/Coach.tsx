"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MessageCircle, Quote } from "lucide-react";
import { coach, gym } from "@/lib/data";
import { Eyebrow, PillButton, Reveal, SplitHeading } from "./ui";
import { scrollToId } from "./SmoothScroll";

const ease = [0.16, 1, 0.3, 1] as const;

/** The gym is owner-run: one head coach who programs and coaches every member. */
export default function Coach() {
  return (
    <section id="coach" className="mx-auto max-w-[1440px] px-4 pb-24 md:px-8 md:pb-40">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
        {/* Portrait card */}
        {/* Observe an unclipped wrapper: a fully clipped element never registers as "in view". */}
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
        <motion.div
          variants={{
            hidden: { clipPath: "inset(100% 0% 0% 0% round 32px)" },
            show: { clipPath: "inset(0% 0% 0% 0% round 32px)" },
          }}
          transition={{ duration: 1.3, ease: [0.76, 0, 0.24, 1] }}
          className="relative aspect-[4/5] overflow-hidden rounded-[32px] bg-ink"
        >
          {coach.photo ? (
            <Image src={coach.photo} alt={coach.name || coach.role} fill sizes="(max-width: 1024px) 100vw, 45vw" className="object-cover object-[60%_center]" />
          ) : (
            <>
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(217,38,28,0.45),transparent_60%)]" />
              <motion.div
                initial={{ scale: 0.7, opacity: 0, rotate: -20 }}
                whileInView={{ scale: 1, opacity: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1.4, delay: 0.3, ease }}
                className="absolute left-1/2 top-[42%] aspect-square w-[62%] -translate-x-1/2 -translate-y-1/2"
              >
                <Image src="/images/logo.webp" alt="Iron Addicts" fill sizes="400px" className="object-contain [clip-path:circle(45.5%_at_50%_50%)]" />
              </motion.div>
            </>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-6 text-white md:p-9">
            <span className="inline-block rounded-full bg-red px-3 py-1 text-xs font-medium">{coach.role}</span>
            <p className="mt-3 font-display text-3xl font-semibold uppercase leading-none tracking-tight md:text-4xl">
              {coach.name || "Iron Addicts"}
            </p>
            <p className="serif-i mt-1 text-xl text-white/70">{gym.shortAddress}</p>
          </div>
        </motion.div>
        </motion.div>

        {/* Story */}
        <div>
          <Eyebrow n="02">Meet the coach</Eyebrow>
          <SplitHeading
            text="One coach. Every rep personally watched."
            italic={["personally"]}
            className="mt-6 font-display text-[clamp(2.1rem,4.8vw,4.6rem)] font-semibold uppercase leading-[1] tracking-[-0.04em]"
          />
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-muted">
              Iron Addicts is owner-run. The person who built this gym is the one on the floor with you — writing your
              program, correcting your form and checking your progress every week. No hand-offs, no junior trainers.
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <ul className="mt-8 flex flex-wrap gap-2">
              {coach.specialties.map((s) => (
                <li key={s} className="rounded-full border border-ink/15 bg-white px-4 py-2 text-sm font-medium">
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.3}>
            <figure className="relative mt-10 rounded-[28px] bg-ink p-6 text-white md:p-9">
              <Quote className="absolute -top-4 left-6 h-9 w-9 rounded-full bg-red p-2 md:left-9" />
              <blockquote className="serif-i text-2xl leading-snug md:text-3xl">{coach.quote}</blockquote>
              <figcaption className="mt-4 text-sm text-white/60">— {coach.name || "The owner"}, Iron Addicts</figcaption>
            </figure>
          </Reveal>

          <Reveal delay={0.4} className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <PillButton variant="red" onClick={() => scrollToId("trial")} className="max-sm:w-full max-sm:justify-between">
              Train with the coach
            </PillButton>
            <a
              href={gym.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-[52px] items-center justify-center gap-2 rounded-full border border-ink/15 px-6 text-[15px] font-medium transition-colors hover:bg-ink hover:text-white"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp the coach
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
