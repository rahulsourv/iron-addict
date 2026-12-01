"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, X } from "lucide-react";
import { scrollToId } from "./SmoothScroll";

const links = [
  { id: "programs", label: "Programs" },
  { id: "finder", label: "Find yours" },
  { id: "calculator", label: "Calculator" },
  { id: "pricing", label: "Pricing" },
  { id: "faq", label: "FAQ" },
];

export default function Header() {
  const [compact, setCompact] = useState(false);
  const [hover, setHover] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => setCompact(y > 80));

  const go = (id: string) => {
    setOpen(false);
    scrollToId(id);
  };

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3"
      >
        <motion.div
          layout
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          className={`flex w-full items-center justify-between rounded-full transition-colors duration-500 ${
            compact
              ? "max-w-[860px] bg-white/75 py-1.5 pl-1.5 pr-1.5 shadow-[0_10px_40px_-12px_rgba(0,0,0,0.25)] backdrop-blur-xl"
              : "max-w-[1440px] bg-transparent px-2 py-2"
          }`}
        >
          <button onClick={() => go("top")} className="flex items-center gap-2.5">
            <span className="relative h-10 w-10 overflow-hidden rounded-full bg-ink">
              <Image src="/images/logo.webp" alt="Iron Addicts" fill sizes="40px" className="scale-110 object-cover" />
            </span>
            <span className="font-display text-[13px] font-semibold uppercase tracking-tight">
              Iron&nbsp;Addicts
            </span>
          </button>

          <nav className="hidden items-center md:flex" onMouseLeave={() => setHover(null)}>
            {links.map((l) => (
              <button
                key={l.id}
                onMouseEnter={() => setHover(l.id)}
                onClick={() => go(l.id)}
                className="relative px-4 py-2 text-[14px]"
              >
                {hover === l.id && (
                  <motion.span
                    layoutId="nav-hover"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-ink/[0.07]"
                  />
                )}
                <span className="relative">{l.label}</span>
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => go("trial")}
              className="hidden rounded-full bg-red px-5 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-ink sm:block"
            >
              Free trial
            </button>
            <button
              aria-label="Open menu"
              onClick={() => setOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-white md:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] bg-ink/40 backdrop-blur-sm md:hidden"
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
              className="absolute inset-x-2 bottom-2 rounded-[28px] bg-paper p-6"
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
                  onClick={() => go(l.id)}
                  className="flex w-full items-center justify-between border-b border-line py-4 font-display text-2xl font-medium"
                >
                  {l.label}
                  <span className="text-sm text-muted">0{i + 1}</span>
                </motion.button>
              ))}
              <button onClick={() => go("trial")} className="mt-6 w-full rounded-full bg-red py-4 font-medium text-white">
                Book a free trial
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
