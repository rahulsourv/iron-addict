"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

/**
 * Site-wide smooth scrolling, mounted once in the root layout. Lenis is driven by GSAP's ticker,
 * so scroll position, ScrollTrigger scrubs and GSAP tweens all update in the same frame, at the
 * display's own refresh rate. Touch scrolling stays native (it is already smooth on phones and
 * Lenis-on-touch feels laggy). The admin area keeps plain scrolling for its forms and tables.
 */
export default function SmoothScroll() {
  const pathname = usePathname();
  const enabled = !pathname.startsWith("/admin");

  useEffect(() => {
    if (!enabled || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({
      autoRaf: false,
      lerp: 0.1, // eased per frame, scaled by frame time, so it feels the same at 60, 120 or 144 Hz
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 1,
      anchors: { offset: -80 },
    });
    window.__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    // Don't let GSAP "catch up" after a slow frame by jumping; keep motion continuous.
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      delete window.__lenis;
    };
  }, [enabled]);

  // After a page change Next moves the window itself (to the top, or to a #section), behind Lenis's
  // back. Lenis would keep its old position, so the first wheel tick would jump and scrollTo would
  // aim wrong. Re-sync it, then, for /#section links from another page (navbar tabs on /gallery),
  // land the section below the fixed header once pinned sections have been measured.
  useEffect(() => {
    const sync = () => {
      const lenis = window.__lenis;
      if (!lenis) return;
      lenis.resize();
      lenis.scrollTo(window.scrollY, { immediate: true, force: true });
    };
    sync();
    // Read the hash inside the timer: on a client navigation Next writes it to the URL after this runs.
    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
      sync();
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (id) scrollToId(id, true);
    }, 400);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  return null;
}

/**
 * The on-screen element with this id. Next keeps the previous page mounted but hidden after a
 * client navigation, so the same id (#trial, #top…) can exist twice; only a visible one counts.
 */
export function findSection(id: string): HTMLElement | null {
  const all = document.querySelectorAll<HTMLElement>(`[id="${CSS.escape(id)}"]`);
  return [...all].find((el) => el.getClientRects().length > 0) ?? null;
}

export function scrollToId(id: string, instant = false) {
  const el = findSection(id);
  if (!el) return;
  if (window.__lenis) window.__lenis.scrollTo(el, { offset: -80, duration: 1.4, immediate: instant, force: true });
  else el.scrollIntoView({ behavior: instant ? "auto" : "smooth" });
}
