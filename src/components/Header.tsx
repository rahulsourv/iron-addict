"use client";

import Image from "next/image";
import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { MapPin, Menu, X } from "lucide-react";
import { HV_PROTEIN_URL, MAPS_URL } from "@/lib/data";
import { findSection, scrollToId } from "./SmoothScroll";
import { useReady } from "@/lib/ready";

// In the order the sections appear on the home page. `href` links go to their own page;
// the rest scroll to a section of the home page.
const links: { id: string; label: string; href?: string }[] = [
  { id: "about", label: "About" },
  { id: "coach", label: "Coach" },
  { id: "programs", label: "Programs" },
  { id: "calculator", label: "Calculator" },
  { id: "pricing", label: "Pricing" },
  { id: "gallery", label: "Gallery", href: "/gallery" },
  { id: "faq", label: "FAQ" },
];

/** Protein-tub outline for the HV Protein link; drawn in currentColor. */
function ProteinTubIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" className={className} aria-hidden>
      <rect x="5" y="2.75" width="14" height="4" rx="1.2" />
      <path d="M5.6 6.75h12.8l-.95 13a1.6 1.6 0 0 1-1.6 1.5H8.15a1.6 1.6 0 0 1-1.6-1.5Z" />
      <rect x="8.4" y="10.6" width="7.2" height="6.2" rx="1" />
      <path d="M10.4 13.7h3.2" />
    </svg>
  );
}

export default function Header() {
  const ready = useReady();
  const [compact, setCompact] = useState(false);
  const [hover, setHover] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => setCompact(y > 80));

  const router = useRouter();
  const pathname = usePathname();

  // Scroll if the section is on this page; otherwise go to it on the home page. The logo ("top")
  // always means the home page, so from /gallery it navigates instead of scrolling the gallery.
  const go = (id: string, href?: string) => {
    setOpen(false);
    if (href) router.push(href);
    else if ((id !== "top" || pathname === "/") && findSection(id)) scrollToId(id);
    else router.push(id === "top" ? "/" : `/#${id}`);
  };

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={ready ? { y: 0, opacity: 1 } : undefined}
        transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed inset-x-0 top-0 z-50 flex justify-center pt-3 ${compact ? "px-2 md:px-3" : ""}`}
      >
        <motion.div
          layout
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          className={`flex w-full items-center justify-between rounded-full transition-colors duration-500 ${
            compact
              ? "max-w-[1120px] bg-white/75 py-1.5 pl-1.5 pr-1.5 shadow-[0_10px_40px_-12px_rgba(0,0,0,0.25)] backdrop-blur-xl"
              : "max-w-[1440px] bg-transparent py-2 px-[8.5vw] md:px-8"
          }`}
        >
          <button onClick={() => go("top")} className={`flex items-center ${compact ? "pl-2" : ""}`} aria-label="Iron Addicts, back to top">
            <Image src="/brand/iron-addicts-logo-on-light.svg" alt="Iron Addicts" width={633} height={290} priority className="h-12 w-auto md:h-14" />
          </button>

          <nav className="hidden items-center lg:flex" onMouseLeave={() => setHover(null)}>
            {links.map((l) => (
              <button
                key={l.id}
                onMouseEnter={() => setHover(l.id)}
                onClick={() => go(l.id, l.href)}
                aria-current={l.href === pathname ? "page" : undefined}
                className="relative whitespace-nowrap px-3 py-2 text-[14px] xl:px-4"
              >
                {(hover ?? (l.href === pathname ? l.id : null)) === l.id && (
                  <motion.span
                    layoutId="nav-hover"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-ink/[0.07]"
                  />
                )}
                <span className="relative">{l.label}</span>
              </button>
            ))}
            <a
              href={HV_PROTEIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => setHover(null)}
              className="group ml-1 flex shrink-0 items-center gap-1.5 whitespace-nowrap px-3 py-2 text-[14px] font-semibold text-[#f2a900] transition-colors duration-300 hover:text-[#d99700] xl:px-4"
            >
              <ProteinTubIcon className="h-[18px] w-[18px] transition-transform duration-500 ease-out-expo group-hover:-rotate-12 group-hover:scale-110" />
              HV Protein
            </a>
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Get directions to Iron Addicts"
              className="group flex h-10 w-10 items-center justify-center gap-2 rounded-full border border-ink/15 bg-white/60 text-[14px] font-medium transition-colors hover:border-ink hover:bg-ink hover:text-white xl:w-auto xl:px-4"
            >
              <MapPin className="h-4 w-4 transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5 group-hover:scale-110" />
              <span className="hidden whitespace-nowrap xl:inline">Get directions</span>
            </a>
            <button
              onClick={() => go("trial")}
              className="hidden whitespace-nowrap rounded-full bg-red px-5 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-ink sm:block"
            >
              Free trial
            </button>
            <button
              aria-label="Open menu"
              onClick={() => setOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-white lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] bg-ink/40 backdrop-blur-sm lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            <motion.div
              onClick={(e) => e.stopPropagation()}
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
              className="absolute inset-x-2 bottom-2 max-h-[calc(100svh-1rem)] overflow-y-auto overscroll-contain rounded-[28px] bg-paper p-6 md:inset-x-auto md:right-3 md:w-[420px]"
            >
              <div className="mb-6 flex items-center justify-between">
                <span className="text-sm text-muted">Menu</span>
                <button aria-label="Close menu" onClick={() => setOpen(false)} className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-white">
                  <X className="h-4 w-4" />
                </button>
              </div>
              {links.map((l, i) => (
                <motion.button
                  key={l.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.05 }}
                  onClick={() => go(l.id, l.href)}
                  className="flex w-full items-center justify-between border-b border-line py-3.5 font-display text-2xl font-medium"
                >
                  {l.label}
                  <span className="text-sm text-muted">{String(i + 1).padStart(2, "0")}</span>
                </motion.button>
              ))}
              <a
                href={HV_PROTEIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="flex w-full items-center justify-between border-b border-line py-3.5 font-display text-2xl font-medium text-[#f2a900]"
              >
                <span className="flex items-center gap-2">
                  <ProteinTubIcon className="h-7 w-7" /> HV Protein
                </span>
                <span className="text-sm">Shop ↗</span>
              </a>
              <div className="mt-6 grid grid-cols-2 gap-2">
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-full border border-ink/20 py-4 font-medium"
                >
                  <MapPin className="h-4 w-4" /> Directions
                </a>
                <button onClick={() => go("trial")} className="rounded-full bg-red py-4 font-medium text-white">
                  Free trial
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
