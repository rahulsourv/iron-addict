"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { img } from "@/lib/data";

const ease = [0.16, 1, 0.3, 1] as const;

/** Fades + lifts children in when scrolled into view. */
export function Reveal({
  children,
  delay = 0,
  className = "",
  y = 40,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-12% 0px" }}
      transition={{ duration: 1, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

/** Splits a heading into words that rise out of a mask. */
export function SplitHeading({
  text,
  className = "",
  as: Tag = "h2",
  italic = [],
}: {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3";
  italic?: string[];
}) {
  const words = text.split(" ");
  return (
    <Tag className={className}>
      <span className="sr-only">{text}</span>
      <motion.span
        aria-hidden
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-10% 0px" }}
        transition={{ staggerChildren: 0.06 }}
        className="block"
      >
        {words.map((w, i) => (
          <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
            <motion.span
              className={`inline-block ${italic.includes(w) ? "serif-i text-red" : ""}`}
              variants={{ hidden: { y: "110%", rotate: 6 }, show: { y: "0%", rotate: 0 } }}
              transition={{ duration: 0.9, ease }}
            >
              {w}
              {i < words.length - 1 ? " " : ""}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}

/** Image that unveils with a clip-path wipe and settles from a slight zoom. */
export function MaskImage({
  id,
  alt,
  className = "",
  sizes = "50vw",
  priority = false,
  delay = 0,
}: {
  id: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  delay?: number;
}) {
  return (
    // The unclipped outer box is what gets observed; a fully clipped element never registers as in view.
    <motion.div
      className={`relative overflow-hidden ${className}`}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
    >
      <motion.div
        className="absolute inset-0"
        variants={{ hidden: { clipPath: "inset(100% 0% 0% 0%)" }, show: { clipPath: "inset(0% 0% 0% 0%)" } }}
        transition={{ duration: 1.3, delay, ease: [0.76, 0, 0.24, 1] }}
      >
        <motion.div
          className="absolute inset-0"
          variants={{ hidden: { scale: 1.3 }, show: { scale: 1 } }}
          transition={{ duration: 1.8, delay, ease }}
        >
          <Image src={img(id)} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export function Eyebrow({ n, children, light = false }: { n: string; children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`flex h-fit items-center gap-3 self-start text-sm ${light ? "text-white/60" : "text-muted"}`}>
      <span className="rounded-full bg-red px-2.5 py-0.5 text-[11px] font-semibold tabular-nums text-white shadow-[0_4px_14px_-4px_rgba(217,38,28,0.6)]">
        {n}
      </span>
      {children}
    </p>
  );
}

/** Pill button that leans toward the cursor (magnetic) while its arrow-disc turns. */
export function PillButton({
  children,
  onClick,
  variant = "dark",
  type = "button",
  className = "",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: "dark" | "red" | "light";
  type?: "button" | "submit";
  className?: string;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 260, damping: 18, mass: 0.4 });
  const y = useSpring(useMotionValue(0), { stiffness: 260, damping: 18, mass: 0.4 });
  // The disc travels a little further than the button, so it reads as a handle being pulled.
  const discX = useTransform(x, (v) => v * 0.6);
  const discY = useTransform(y, (v) => v * 0.6);

  const pull = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.18);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.3);
  };
  const release = () => {
    x.set(0);
    y.set(0);
  };

  const v = {
    dark: "bg-ink text-white",
    red: "bg-red text-white",
    light: "bg-white text-ink",
  }[variant];
  const disc = variant === "light" ? "bg-ink text-white" : "bg-white text-ink";
  return (
    <motion.button
      ref={ref}
      type={type}
      onClick={onClick}
      onPointerMove={pull}
      onPointerLeave={release}
      style={{ x, y }}
      whileTap={{ scale: 0.95 }}
      className={`group relative inline-flex items-center gap-3 rounded-full py-2 pl-6 pr-2 text-[15px] font-medium ${v} ${className}`}
    >
      <span className="transition-transform duration-500 ease-out-expo group-hover:translate-x-1">{children}</span>
      <motion.span
        style={{ x: discX, y: discY }}
        className={`flex h-9 w-9 items-center justify-center overflow-hidden rounded-full transition-transform duration-500 ease-out-expo group-hover:rotate-45 ${disc}`}
      >
        <ArrowUpRight className="h-4 w-4" />
      </motion.span>
    </motion.button>
  );
}

/** Card that tilts toward the cursor in 3D, with a soft light following the pointer. */
export function TiltCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(py, [0, 1], [6, -6]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(px, [0, 1], [-6, 6]), { stiffness: 200, damping: 20 });
  const glow = useTransform(
    [px, py] as never,
    ([gx, gy]: number[]) => `radial-gradient(420px circle at ${gx * 100}% ${gy * 100}%, rgba(255,255,255,0.14), transparent 60%)`,
  );

  return (
    <motion.div
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        px.set((e.clientX - r.left) / r.width);
        py.set((e.clientY - r.top) / r.height);
      }}
      onPointerLeave={() => {
        px.set(0.5);
        py.set(0.5);
      }}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      className={`relative h-full ${className}`}
    >
      {children}
      <motion.span aria-hidden style={{ background: glow }} className="pointer-events-none absolute inset-0 rounded-[32px]" />
    </motion.div>
  );
}

/**
 * Phones only: turn a stack of cards into one horizontal swipe row that snaps card by card, so a
 * section fits a single screen. The row bleeds to the screen edges (cancelling the 8.5vw page gutter)
 * and the next card peeks in to show there is more. From md up these classes do nothing.
 */
export const swipeRow =
  "max-md:-mx-[8.5vw] max-md:flex max-md:snap-x max-md:snap-mandatory max-md:overflow-x-auto max-md:overflow-y-hidden max-md:overscroll-x-contain max-md:touch-pan-x max-md:touch-pan-y max-md:px-[8.5vw] max-md:scroll-px-[8.5vw] max-md:[scrollbar-width:none] max-md:[&::-webkit-scrollbar]:hidden";
export const swipeItem = "max-md:w-[78vw] max-md:shrink-0 max-md:snap-start";
