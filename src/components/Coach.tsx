"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion } from "motion/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { MessageCircle, Quote } from "lucide-react";
import { coach, gym } from "@/lib/data";
import { Eyebrow, PillButton, Reveal, SplitHeading } from "./ui";
import { scrollToId } from "./SmoothScroll";

gsap.registerPlugin(ScrollTrigger);

const ease = [0.16, 1, 0.3, 1] as const;

/** The gym is owner-run: one head coach who programs and coaches every member. */
export default function Coach() {
  const root = useRef<HTMLElement>(null);

  // The portrait settles from a slight zoom as you scroll in. A zoom (not a vertical drift)
  // keeps the coach's head inside the frame the whole time.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-coach-img]",
          { scale: 1.12 },
          { scale: 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "center center", scrub: true } },
        );
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section id="coach" ref={root} className="mx-auto max-w-[1440px] px-[8.5vw] md:px-8 pb-12 md:pb-28 lg:py-[clamp(2.5rem,7svh,4.5rem)]">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
        {/* Portrait card */}
        {/* Observe an unclipped wrapper: a fully clipped element never registers as "in view". */}
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} className="max-md:hidden">
        <motion.div
          variants={{
            hidden: { clipPath: "inset(100% 0% 0% 0% round 32px)" },
            show: { clipPath: "inset(0% 0% 0% 0% round 32px)" },
          }}
          transition={{ duration: 1.3, ease: [0.76, 0, 0.24, 1] }}
          className="relative aspect-[4/5] overflow-hidden rounded-[32px] bg-ink lg:aspect-auto lg:h-[min(84svh,760px)]"
        >
          {coach.photo ? (
            <div data-coach-img className="absolute inset-0 origin-top">
              <Image src={coach.photo} alt={coach.name || coach.role} fill sizes="(max-width: 1024px) 100vw, 45vw" className="object-cover object-[55%_top]" />
            </div>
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
                <Image src="/brand/iron-addicts-icon-tile.svg" alt="Iron Addicts" fill sizes="400px" className="object-contain" />
              </motion.div>
            </>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-6 text-white md:p-9">
            <span className="inline-block rounded-full bg-red px-3 py-1 text-xs font-medium">{coach.role}</span>
            <p className="mt-3 font-display text-3xl font-semibold uppercase leading-none tracking-tight md:text-4xl">
              {coach.name || "Iron Addicts"}
            </p>
            <p className="serif-i mt-1 text-xl text-white/70">Iron Addicts Unisex Gym</p>
          </div>
        </motion.div>
        </motion.div>

        {/* Story */}
        <div className="min-w-0">
          <Eyebrow n="02">Meet the coach</Eyebrow>
          <SplitHeading
            text="One coach. Every rep personally watched."
            italic={["personally"]}
            className="mt-3 font-display text-[clamp(1.75rem,4.8vw,4.6rem)] md:mt-6 font-semibold uppercase leading-[1] tracking-[-0.04em] lg:mt-4 lg:text-[min(3.4vw,7svh)]"
          />
          {/* Phones: a big portrait (about half the screen) with name, role and the coach's line
              on top of it, so the section reads as a profile and still fits one screen. */}
          <Reveal delay={0.05} className="mt-4 md:hidden">
            <div className="relative h-[46svh] overflow-hidden rounded-[28px] bg-ink shadow-[0_18px_40px_-20px_rgba(0,0,0,0.6)]">
              <Image
                src={coach.photo || "/brand/iron-addicts-icon-tile.svg"}
                alt={coach.name || coach.role}
                fill
                sizes="100vw"
                className={coach.photo ? "object-cover object-[55%_15%]" : "object-contain p-10"}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                <span className="inline-block rounded-full bg-red px-2.5 py-1 text-[11px] font-medium">{coach.role}</span>
                <p className="mt-2 font-display text-[28px] font-semibold uppercase leading-[0.95] tracking-tight">{coach.name || "Iron Addicts"}</p>
                <p className="serif-i mt-1.5 text-[16px] leading-snug text-white/85">&ldquo;{coach.shortQuote}&rdquo;</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-4 max-w-xl text-[14px] leading-relaxed text-muted md:mt-6 md:text-[17px] lg:mt-4 lg:text-[16px]">
              <span className="md:hidden">Owner-run: he writes your program, fixes your form and checks your progress every week.</span>
              <span className="max-md:hidden">
                Iron Addicts is owner-run. The person who built this gym is the one on the floor with you — writing your
                program, correcting your form and checking your progress every week. No hand-offs, no junior trainers.
              </span>
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <ul className="mt-4 flex flex-wrap gap-2 max-md:[@media(max-height:820px)]:mt-3 md:mt-8 lg:mt-5">
              {coach.specialties.map((s) => (
                <li key={s} className="rounded-full border border-ink/15 bg-white px-3.5 py-1.5 text-[13px] font-medium md:px-4 md:py-2 md:text-sm">
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.3} className="max-md:hidden">
            <figure className="relative mt-7 rounded-[24px] bg-ink p-5 pt-6 max-md:[@media(max-height:820px)]:mt-6 max-md:[@media(max-height:820px)]:p-4 max-md:[@media(max-height:820px)]:pt-5 text-white md:mt-10 md:rounded-[28px] md:p-9 lg:mt-7 lg:p-7">
              <Quote className="absolute -top-4 left-6 h-9 w-9 rounded-full bg-red p-2 md:left-9" />
              <blockquote className="serif-i text-[18px] leading-snug md:text-3xl lg:text-[min(2vw,4svh)]">{coach.quote}</blockquote>
              <figcaption className="mt-2 text-xs text-white/60 md:mt-4 md:text-sm">— {coach.name || "The owner"}, Iron Addicts</figcaption>
            </figure>
          </Reveal>

          <Reveal delay={0.4} className="mt-4 flex flex-row items-center gap-2 md:mt-8 md:gap-3 md:flex-wrap lg:mt-6">
            <PillButton variant="red" onClick={() => scrollToId("trial")} className="max-md:flex-1 max-md:justify-between max-md:whitespace-nowrap max-md:pl-5">
              Train with the coach
            </PillButton>
            <a
              href={gym.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp the coach"
              className="inline-flex h-[52px] w-[52px] shrink-0 items-center justify-center gap-2 rounded-full border border-ink/15 text-[15px] font-medium md:w-auto md:px-6 transition-colors hover:bg-ink hover:text-white"
            >
              <MessageCircle className="h-5 w-5 md:h-4 md:w-4" /> <span className="max-md:hidden">WhatsApp the coach</span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
