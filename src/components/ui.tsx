"use client";

import Image from "next/image";
import { motion } from "framer-motion";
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

/** Pill button whose arrow-disc slides across on hover. */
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
  const v = {
    dark: "bg-ink text-white",
    red: "bg-red text-white",
    light: "bg-white text-ink",
  }[variant];
  const disc = variant === "light" ? "bg-ink text-white" : "bg-white text-ink";
  return (
    <button
      type={type}
      onClick={onClick}
      className={`group relative inline-flex items-center gap-3 rounded-full py-2 pl-6 pr-2 text-[15px] font-medium transition-transform duration-300 active:scale-95 ${v} ${className}`}
    >
      <span className="transition-transform duration-500 ease-out-expo group-hover:translate-x-1">{children}</span>
      <span
        className={`flex h-9 w-9 items-center justify-center overflow-hidden rounded-full transition-transform duration-500 ease-out-expo group-hover:rotate-45 ${disc}`}
      >
        <ArrowUpRight className="h-4 w-4" />
      </span>
    </button>
  );
}
