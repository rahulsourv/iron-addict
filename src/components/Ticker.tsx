"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const PHRASES = ["Lift heavy", "Live longer", "Stay disciplined", "Coached by the owner", "Stay strong", "Discipline over motivation"];

/**
 * A red tape that runs on its own and picks up speed while you scroll,
 * flipping direction with the scroll direction.
 */
export default function Ticker() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const loop = gsap.to("[data-ticker-track]", { xPercent: -50, duration: 28, ease: "none", repeat: -1 });
        const st = ScrollTrigger.create({
          trigger: root.current,
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => {
            const speed = Math.min(5, 1 + Math.abs(self.getVelocity()) / 350);
            const dir = self.direction === -1 ? -1 : 1;
            gsap.to(loop, { timeScale: speed * dir, duration: 0.25, overwrite: true });
            gsap.to(loop, { timeScale: dir, duration: 1.2, delay: 0.25 });
          },
        });
        return () => st.kill();
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const row = [...PHRASES, ...PHRASES];
  return (
    <div ref={root} className="relative z-10 -my-2 overflow-hidden py-8 md:py-12" aria-hidden>
      <div className="-rotate-[1.5deg] scale-[1.03] bg-red py-3 text-white shadow-[0_20px_40px_-20px_rgba(217,38,28,0.6)] md:py-4">
        <div data-ticker-track className="flex w-max">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center">
              {row.map((p, i) => (
                <span key={i} className="flex items-center gap-6 pr-6 font-display text-lg font-semibold uppercase tracking-tight md:text-2xl">
                  {p}
                  <span className="text-ink">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
