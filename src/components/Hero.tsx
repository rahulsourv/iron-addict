"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion } from "motion/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { img, photos } from "@/lib/data";
import Plate from "./Plate";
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

/** A photo pill inside the headline. `lead` drops its left gap so a line that starts with one stays flush. */
function Pill({ id, d, lead = false }: { id: string; d: number; lead?: boolean }) {
  const ready = useReady();
  return (
    <motion.span
      className={`relative ${lead ? "mr-[0.12em]" : "mx-[0.12em]"} hidden h-[0.78em] overflow-hidden rounded-full align-[-0.02em] md:inline-block`}
      initial={{ width: 0 }}
      animate={ready ? { width: "1.9em" } : undefined}
      transition={{ duration: 1.1, delay: d, ease: [0.76, 0, 0.24, 1] }}
    >
      <Image src={img(id, 400)} alt="" fill sizes="200px" className="object-cover [filter:url(#ia-tritone)]" priority />
    </motion.span>
  );
}

/**
 * One floating plate at the side of the hero. Position and size come from `className`;
 * `dir` says which edge it belongs to (it rolls in from and out toward that edge), and
 * `small` makes it a blurred background plate that moves further, for depth.
 */
function SidePlate({ dir, tone, small = false, className }: { dir: -1 | 1; tone: "black" | "red"; small?: boolean; className: string }) {
  return (
    <div
      aria-hidden
      data-side-plate
      data-dir={dir}
      data-depth={small ? 1.6 : 1}
      className={`pointer-events-none absolute aspect-square will-change-transform ${small ? "z-0 blur-[3px]" : "z-[1]"} ${className}`}
    >
      <div data-plate-in className="absolute inset-0 will-change-transform">
        <div data-plate-float className="absolute inset-0 will-change-transform">
          {/* Soft floor shadow: a plain gradient, so it costs nothing to move (a CSS drop-shadow
              filter would be recomputed on every frame of the spin). */}
          <div className="absolute inset-[4%] translate-y-[9%] rounded-full bg-[radial-gradient(closest-side,rgba(0,0,0,0.32),rgba(0,0,0,0.12)_60%,transparent)]" />
          <div data-plate-tilt className="absolute inset-0 will-change-transform [transform:perspective(1100px)]">
            <Plate tone={tone} className="h-full w-full" />
          </div>
        </div>
      </div>
    </div>
  );
}

// Phones: two full-width pills, stacked, big enough to tap comfortably.
const phoneBtn = "max-md:w-full max-md:justify-between max-md:py-2 max-md:pl-6 max-md:text-[15px] max-md:font-semibold";

const chips = [
  {
    title: "Open 7 days a week",
    sub: "Morning & evening batches",
    pos: "left-[6%] top-[6%] md:left-[8%] md:top-[12%]",
    align: "left",
  },
  {
    title: "6 coached programs",
    sub: "From strength to health",
    pos: "right-[6%] top-[36%] md:right-[8%] md:top-[34%]",
    align: "right",
  },
  {
    title: "Unisex floor",
    sub: "Everyone welcome",
    pos: "left-[6%] bottom-[19%] md:left-[14%] md:bottom-[16%]",
    align: "left",
  },
];

export default function Hero() {
  const frame = useRef<HTMLDivElement>(null);
  const root = useRef<HTMLElement>(null);
  const ready = useReady();

  // The side plates: each rolls in from its own edge, floats, tilts toward the pointer,
  // and as you scroll rolls back out toward its edge. Small blurred plates move further
  // (data-depth), which reads as being closer to the camera.
  useGSAP(
    () => {
      if (!ready) return;
      const plates = gsap.utils.toArray<HTMLElement>("[data-side-plate]");
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const loops: gsap.core.Tween[] = [];
        let onScreen = true;
        plates.forEach((el, i) => {
          const dir = Number(el.dataset.dir); // -1 = left side, 1 = right side
          const depth = Number(el.dataset.depth ?? 1);
          const inner = el.querySelector<HTMLElement>("[data-plate-in]");
          const roll = el.querySelector("[data-plate-roll]");
          const spin = el.querySelector("[data-plate-spin]");
          const float = el.querySelector("[data-plate-float]");

          // The blurred background plates only float; a spin under a blur is invisible but not free.
          const idle = depth > 1 ? null : gsap.to(spin, { rotation: 360 * -dir, duration: 70, ease: "none", repeat: -1, paused: true });
          gsap
            .timeline({
              delay: 0.3 + i * 0.08,
              onComplete: () => {
                // The spin joins the paused-offscreen loops only once the roll-in has finished.
                if (!idle) return;
                loops.push(idle);
                if (onScreen) idle.play();
              },
            })
            .from(inner, { xPercent: 110 * dir, duration: 1.9, ease: "expo.out", force3D: true })
            .from(roll, { rotation: 420 * dir, duration: 1.9, ease: "expo.out", force3D: true }, 0)
            .from(inner, { autoAlpha: 0, duration: 0.6 }, 0);

          const bob = gsap.to(float, {
            y: -16 * depth,
            duration: 3.2 + i * 0.4,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
            force3D: true,
          });
          loops.push(bob);

          // Scroll: roll outward and drift down as the hero leaves.
          const scrub = { trigger: root.current, start: "top top", end: "bottom top", scrub: 0.6 };
          gsap.to(el, {
            xPercent: 45 * dir * depth,
            // Phones: no downward drift, so the plates never slide over the photo below.
            yPercent: window.innerWidth < 768 ? 0 : 30 * depth,
            rotate: 18 * dir,
            ease: "none",
            force3D: true,
            scrollTrigger: scrub,
          });
          gsap.to(roll, { rotation: 260 * dir, ease: "none", force3D: true, scrollTrigger: scrub });
        });

        // Once the first screen has scrolled away, stop the endless loops so they cost nothing.
        const sync = (active: boolean) => {
          onScreen = active;
          loops.forEach((t) => (active ? t.resume() : t.pause()));
        };
        const watch = ScrollTrigger.create({
          trigger: root.current,
          start: "top bottom",
          end: "bottom top",
          onToggle: ({ isActive }) => sync(isActive),
        });
        sync(watch.isActive);
      });

      // Pointer depth, fine pointers only: plates tilt toward the cursor, near ones more.
      mm.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
        const movers = plates.map((el) => {
          const tilt = el.querySelector("[data-plate-tilt]");
          const depth = Number(el.dataset.depth ?? 1);
          return {
            depth,
            rx: gsap.quickTo(tilt, "rotationX", { duration: 1, ease: "power3.out" }),
            ry: gsap.quickTo(tilt, "rotationY", { duration: 1, ease: "power3.out" }),
            px: gsap.quickTo(tilt, "x", { duration: 1.2, ease: "power3.out" }),
            py: gsap.quickTo(tilt, "y", { duration: 1.2, ease: "power3.out" }),
          };
        });
        const move = (e: PointerEvent) => {
          if (window.scrollY > window.innerHeight * 1.2) return;
          const nx = e.clientX / window.innerWidth - 0.5;
          const ny = e.clientY / window.innerHeight - 0.5;
          movers.forEach((m) => {
            m.ry(nx * 22);
            m.rx(-ny * 18);
            m.px(nx * 26 * m.depth);
            m.py(ny * 20 * m.depth);
          });
        };
        window.addEventListener("pointermove", move);
        return () => window.removeEventListener("pointermove", move);
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [ready] },
  );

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
        },
      );
      // As you scroll away, the three headline lines slide apart in opposite directions.
      gsap.utils.toArray<HTMLElement>("[data-hline]").forEach((line) => {
        gsap.to(line, {
          xPercent: Number(line.dataset.hline),
          ease: "none",
          scrollTrigger: { trigger: "#top", start: "top top", end: "+=700", scrub: 0.5 },
        });
      });
    });
    gsap.to("[data-hero-img]", {
      yPercent: 18,
      ease: "none",
      scrollTrigger: { trigger: frame.current, start: "top bottom", end: "bottom top", scrub: true },
    });
    return () => mm.revert();
  });

  return (
    <section id="top" ref={root} className="relative overflow-x-clip">
      {/* Hero photos use a red / black / white gradient map: shadows go black, midtones the brand
          red, highlights white. Applied with [filter:url(#ia-tritone)]. */}
      <svg aria-hidden width="0" height="0" className="absolute">
        <filter id="ia-tritone" colorInterpolationFilters="sRGB">
          <feColorMatrix type="matrix" values="0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0 0 0 1 0" />
          <feComponentTransfer>
            <feFuncR type="table" tableValues="0.04 0.85 1" />
            <feFuncG type="table" tableValues="0.04 0.15 0.97" />
            <feFuncB type="table" tableValues="0.04 0.11 0.95" />
          </feComponentTransfer>
        </filter>
        {/* Red outline, no fill, for the call-out titles. A CSS text-stroke would trace the display
            font's overlapping contours (lines inside the letters); this grows the solid glyphs and
            keeps only the ring outside them. */}
        <filter id="ia-outline" x="-5%" y="-10%" width="110%" height="120%">
          <feMorphology in="SourceAlpha" operator="dilate" radius="1.6" result="grown" />
          <feComposite in="grown" in2="SourceAlpha" operator="out" result="ring" />
          <feFlood floodColor="#d9261c" />
          <feComposite in2="ring" operator="in" />
        </filter>
      </svg>
      {/* Phones: a big six-line headline (one word per line) and the buttons fill the left of the
          screen; the red plate sits top-right behind the headline and the black one rises from the
          bottom-left corner, each with a small blurred plate tucked behind it.
          From md up: everything centred, black plate left, red plate right. */}
      <div className="relative flex min-h-[100svh] flex-col items-start justify-start max-md:overflow-clip px-[8.5vw] md:px-8 pt-[max(7rem,15svh)] pb-[34svh] md:items-center md:justify-center md:pt-32 md:pb-16">
        <SidePlate dir={-1} tone="red" small className="bottom-[12svh] left-[62vw] w-[22vw] md:bottom-auto md:top-[12%] md:left-[9vw] md:w-[min(11vw,20svh)]" />
        <SidePlate
          dir={-1}
          tone="black"
          className="-bottom-[20vw] -left-[20vw] w-[82vw] md:bottom-auto md:top-1/2 md:-left-[15vw] md:w-[min(36vw,72svh)] md:-translate-y-1/2"
        />
        <SidePlate
          dir={1}
          tone="black"
          small
          className="top-[45svh] right-[6vw] w-[18vw] md:top-auto md:right-[9vw] md:bottom-[14%] md:left-auto md:w-[min(11vw,20svh)]"
        />
        <SidePlate
          dir={1}
          tone="red"
          className="top-[11svh] -right-[36vw] w-[72vw] md:top-1/2 md:-right-[15vw] md:w-[min(36vw,72svh)] md:-translate-y-1/2"
        />

        <div className="relative z-10 flex w-full max-w-[1000px] flex-col items-start text-left md:mx-auto md:items-center md:text-center">
          <h1 className="font-display text-[min(15vw,7.4svh)] font-semibold uppercase leading-[0.98] tracking-[-0.045em] md:text-[min(5.2vw,5.6rem)] md:leading-[0.98]">
            <span className="sr-only">Lift heavy. Live longer. Stay strong.</span>
            <span aria-hidden data-hline="-6" className="block will-change-transform">
              <Word d={0.25}>Lift</Word>
              <Pill id={photos.pillA} d={0.7} />
              {/* Phones have no photo pill: one word per line instead. */}
              <br className="md:hidden" />
              <Word d={0.33}>heavy.</Word>
            </span>
            <span aria-hidden data-hline="5" className="block will-change-transform">
              <Pill id={photos.pillB} d={0.8} />
              <Word d={0.4}>Live&nbsp;</Word>
              <br className="md:hidden" />
              <Word d={0.48} className="serif-i text-[1.12em] leading-[0.8] text-red">
                longer.
              </Word>
            </span>
            <span aria-hidden data-hline="-3" className="block will-change-transform">
              <Word d={0.55}>Stay</Word>
              <Pill id={photos.pillC} d={0.9} />
              <br className="md:hidden" />
              <Word d={0.62}>strong.</Word>
            </span>
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 1, delay: 1, ease }}
            className="mt-[4svh] flex w-full max-w-[340px] flex-col gap-2.5 md:mt-12 md:w-auto md:max-w-none md:flex-row md:items-center md:justify-center md:gap-3"
          >
            <PillButton variant="red" onClick={() => scrollToId("trial")} className={phoneBtn}>
              Book a free trial
            </PillButton>
            <PillButton variant="light" onClick={() => scrollToId("finder")} className={`${phoneBtn} max-md:shadow-[0_4px_14px_-6px_rgba(0,0,0,0.25)]`}>
              Find your program
            </PillButton>
          </motion.div>
        </div>
      </div>

      <div className="mt-12 md:mt-16">
        <div ref={frame} className="relative h-[70svh] overflow-hidden max-md:mx-4 max-md:rounded-[28px] md:h-[92svh]">
          <motion.div
            className="absolute inset-0 will-change-transform"
            initial={{ scale: 1.25, opacity: 0 }}
            animate={ready ? { scale: 1, opacity: 1 } : undefined}
            transition={{ duration: 1.8, delay: 0.6, ease }}
          >
            <div data-hero-img className="absolute -top-[12%] h-[124%] w-full will-change-transform">
              <Image
                src={img(photos.heroMain, 2000)}
                alt="Athlete training at Iron Addicts"
                fill
                priority
                sizes="100vw"
                className="object-cover grayscale contrast-[1.08]"
              />
            </div>
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-ink/10 to-ink/30" />

          {/* Three editorial call-outs: red outlined titles over the black-and-white photo */}
          {chips.map((c, i) => (
            <motion.div
              key={c.title}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              transition={{ staggerChildren: 0.1, delayChildren: 0.3 + i * 0.2 }}
              className={`absolute w-[72%] md:w-auto ${c.pos}`}
            >
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 6 + i, repeat: Infinity, ease: "easeInOut" }}
                className={`text-red will-change-transform md:max-w-[30rem] ${
                  c.align === "right" ? "text-right" : ""
                }`}
              >
                <span className="block overflow-hidden">
                  <motion.span
                    variants={{ hidden: { y: "110%" }, show: { y: "0%" } }}
                    transition={{ duration: 0.9, ease }}
                    className="block font-display text-[clamp(1.45rem,6.8vw,2.05rem)] font-bold uppercase leading-[0.92] tracking-[0.01em] [filter:url(#ia-outline)] [word-spacing:0.08em] md:text-[clamp(2.4rem,3.7vw,4rem)]"
                  >
                    {c.title}
                  </motion.span>
                </span>
                <motion.span
                  variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }}
                  transition={{ duration: 0.8 }}
                  className="serif-i mt-2 block text-[17px] leading-tight text-white/90 [text-shadow:0_2px_14px_rgba(0,0,0,0.6)] md:mt-3 md:text-[26px]"
                >
                  {c.sub}
                </motion.span>
              </motion.div>
            </motion.div>
          ))}

          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 text-white md:p-10">
            <p className="max-w-[11rem] font-display text-[10px] uppercase leading-relaxed tracking-[0.22em] text-white/70 md:max-w-none md:text-[11px]">Iron Addicts · Unisex Gym</p>
            <p className="serif-i max-w-[13rem] text-right text-[22px] leading-[1.05] md:max-w-sm md:text-[44px]">Discipline over motivation.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
