"use client";

import Image from "next/image";
import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { MapPin, Menu, X } from "lucide-react";
import { HV_PROTEIN_URL, MAPS_URL } from "@/lib/data";
import { scrollToId } from "./SmoothScroll";
import { useReady } from "@/lib/ready";

// `href` links go to their own page; the rest scroll to a section of the home page.
const links: { id: string; label: string; href?: string }[] = [
  { id: "programs", label: "Programs" },
  { id: "coach", label: "Coach" },
  { id: "calculator", label: "Calculator" },
  { id: "pricing", label: "Pricing" },
  { id: "gallery", label: "Gallery", href: "/gallery" },
  { id: "faq", label: "FAQ" },
];

/** Small protein-tub glyph for the HV Protein link. */
function ProteinTubIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <rect x="5" y="2.5" width="14" height="4" rx="1.2" fill="#111" />
      <path d="M5.5 7.5h13l-.9 12.6a1.6 1.6 0 0 1-1.6 1.4H8a1.6 1.6 0 0 1-1.6-1.4Z" fill="#111" />
      <rect x="8.2" y="10.5" width="7.6" height="6.5" rx="1" fill="#ffb300" />
      <path d="M10 13.7h4" stroke="#111" strokeWidth="1.3" strokeLinecap="round" />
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

  // Scroll if the section is on this page; otherwise jump to it on the home page.
  const go = (id: string, href?: string) => {
    setOpen(false);
    if (href) router.push(href);
    else if (document.getElementById(id)) scrollToId(id);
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
              className="group ml-2 flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#ffb300] py-1.5 pl-2.5 pr-4 text-[14px] font-semibold text-ink shadow-[0_6px_18px_-8px_rgba(255,179,0,0.9)] transition-transform duration-300 hover:-translate-y-0.5"
            >
              <ProteinTubIcon className="h-5 w-5 transition-transform duration-500 ease-out-expo group-hover:-rotate-12 group-hover:scale-110" />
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
              className="absolute inset-x-2 bottom-2 rounded-[28px] bg-paper p-6 md:inset-x-auto md:right-3 md:w-[420px]"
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
                  className="flex w-full items-center justify-between border-b border-line py-4 font-display text-2xl font-medium"
                >
                  {l.label}
                  <span className="text-sm text-muted">0{i + 1}</span>
                </motion.button>
              ))}
              <a
                href={HV_PROTEIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="mt-3 flex w-full items-center justify-between rounded-2xl bg-[#ffb300] px-4 py-4 font-display text-2xl font-medium text-ink"
              >
                <span className="flex items-center gap-2">
                  <ProteinTubIcon className="h-7 w-7" /> HV Protein
                </span>
                <span className="rounded-full bg-ink px-2 py-0.5 text-xs text-[#ffb300]">Shop ↗</span>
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
