"use client";

import Image from "next/image";
import { Fragment, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Check } from "lucide-react";
import { img, services } from "@/lib/data";
import { Eyebrow, PillButton, SplitHeading } from "./ui";
import { scrollToId } from "./SmoothScroll";

gsap.registerPlugin(ScrollTrigger);

const tones = {
  light: { card: "bg-card text-ink", muted: "text-muted", chip: "border-line", btn: "dark" as const },
  dark: { card: "bg-ink text-white", muted: "text-white/60", chip: "border-white/20", btn: "light" as const },
  red: { card: "bg-red text-white", muted: "text-white/75", chip: "border-white/30", btn: "light" as const },
};

/** Sticky stacking cards: each card pins and gets pushed back as the next slides over it. */
export default function Programs() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // Triggers use the non-sticky markers: sticky elements report their stuck position,
      // which made ScrollTrigger compute wrong start/end values.
      const markers = gsap.utils.toArray<HTMLElement>("[data-marker]");
      const cards = gsap.utils.toArray<HTMLElement>("[data-stack]");
      cards.forEach((card, i) => {
        const tl = { trigger: markers[i + 1], start: "top bottom", end: "top 15%", scrub: true };
        if (i < cards.length - 1) {
          gsap.fromTo(
            card.querySelector("[data-inner]"),
            { scale: 1, rotate: 0 },
            { scale: 0.92, rotate: i % 2 ? 1.2 : -1.2, ease: "none", scrollTrigger: tl }
          );
          gsap.fromTo(card.querySelector("[data-shade]"), { opacity: 0 }, { opacity: 0.45, ease: "none", scrollTrigger: tl });
        }
        gsap.fromTo(
          card.querySelector("[data-photo]"),
          { scale: 1.25 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: { trigger: markers[i], start: "top bottom", end: "top 15%", scrub: true },
          }
        );
      });
      ScrollTrigger.refresh();
    },
    { scope: root }
  );

  return (
    <section id="programs" ref={root} className="relative mx-auto max-w-[1440px] px-[8.5vw] md:px-8 pb-12 md:pb-32 lg:pt-[clamp(2.5rem,7svh,4.5rem)]">
      <div className="mb-6 flex flex-col justify-between gap-3 md:mb-20 md:gap-6 md:flex-row md:items-end lg:mb-10">
        <div className="max-w-3xl">
          <Eyebrow n="03">Programs</Eyebrow>
          <SplitHeading
            text="Six ways to get stronger."
            italic={["stronger."]}
            className="mt-4 font-display text-[clamp(2.2rem,5.6vw,5.4rem)] md:mt-6 font-semibold uppercase leading-[1] tracking-[-0.04em] lg:text-[min(4.4vw,8svh)]"
          />
        </div>
        <p className="max-w-sm text-sm text-muted md:text-base">Pick the program that fits your goal, with the coach on the floor to guide you.</p>
      </div>

      <div className="relative">
        {services.map((s, i) => {
          const t = tones[s.tone];
          return (
            <Fragment key={s.id}>
            <div data-marker aria-hidden className="h-0" />
            <div
              data-stack
              // Phones: sit just under the header with a tighter peek; desktop keeps the 12vh offset.
              className="sticky top-[calc(4.75rem+var(--i)*6px)] mb-4 md:top-[calc(12vh+var(--i)*14px)] md:mb-10"
              style={{ "--i": i } as React.CSSProperties}
            >
              {/* Phones: card fills the screen below the header so the whole card is visible while
                  stacked; the photo absorbs whatever height the text doesn't need. */}
              <article
                data-inner
                className={`relative flex h-[calc(100svh-7.5rem)] origin-top flex-col overflow-hidden rounded-[32px] will-change-transform md:grid md:h-[76vh] md:grid-cols-2 ${t.card}`}
              >
                <div className="flex shrink-0 flex-col p-6 md:p-12 lg:p-10">
                  <div className="flex items-center justify-between">
                    <span className={`rounded-full border px-3 py-1 text-xs ${t.chip}`}>Program {s.no}</span>
                    <span className={`text-sm ${t.muted}`}>{s.no} / 06</span>
                  </div>
                  <h3 className="mt-5 font-display text-[min(7.4vw,2rem)] md:text-[clamp(2rem,4.2vw,4rem)] [overflow-wrap:anywhere] font-semibold uppercase leading-[0.95] tracking-[-0.04em] md:mt-auto lg:text-[min(3.6vw,7svh)]">
                    {s.title}
                  </h3>
                  <p className="serif-i mt-2 text-2xl md:mt-3 md:text-3xl">{s.tagline}</p>
                  <p className={`mt-4 max-w-md text-[14px] leading-relaxed md:mt-5 md:text-[15px] ${t.muted}`}>{s.blurb}</p>
                  {/* Dropped on short phones so the card still fits the screen with a photo. */}
                  <ul className="mt-5 flex flex-wrap gap-2 max-md:[@media(max-height:720px)]:hidden md:mt-6">
                    {s.points.map((p) => (
                      <li key={p} className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[13px] ${t.chip}`}>
                        <Check className="h-3.5 w-3.5" /> {p}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 md:mt-8">
                    <PillButton variant={t.btn} onClick={() => scrollToId("trial")} className="max-sm:w-full max-sm:justify-between">
                      Start {s.title}
                    </PillButton>
                  </div>
                </div>
                <div className="relative order-first min-h-0 flex-1 overflow-hidden md:order-none md:m-3 md:rounded-[24px]">
                  <div data-photo className="absolute inset-0 will-change-transform">
                    {/* Eager, so a photo is decoded before its card slides in rather than mid-scroll (a hitch). */}
                    <Image src={img(s.photo)} alt={s.title} fill loading="eager" sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
                  </div>
                </div>
                <div data-shade aria-hidden className="pointer-events-none absolute inset-0 z-10 bg-black opacity-0 will-change-[opacity]" />
              </article>
            </div>
            </Fragment>
          );
        })}
      </div>
    </section>
  );
}
