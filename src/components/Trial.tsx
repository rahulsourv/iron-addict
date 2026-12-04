"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { Check, Clock, MapPin, Phone } from "lucide-react";
import { gym, MAPS_URL, services } from "@/lib/data";
import { PillButton } from "./ui";
import { scrollToId } from "./SmoothScroll";

function Field({ label, name, type = "text" }: { label: string; name: string; type?: string }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs text-white/70 md:mb-2">{label}</span>
      <input
        required
        name={name}
        type={type}
        className="w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-2.5 text-white md:py-3.5 outline-none transition-all placeholder:text-white/40 focus:border-white focus:bg-white/15"
      />
    </label>
  );
}

export default function Trial() {
  const ref = useRef<HTMLElement>(null);
  const [goal, setGoal] = useState<string>(services[0].id);
  const [sent, setSent] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.92, 1]);
  const radius = useTransform(scrollYProgress, [0, 1], [56, 28]);

  return (
    <footer ref={ref} id="trial" className="px-4 pb-4 md:px-3 md:pb-3">
      <motion.div style={{ scale, borderRadius: radius }} className="overflow-hidden bg-red text-white">
        <div className="mx-auto grid max-w-[1440px] gap-6 px-5 py-9 md:gap-14 md:px-10 md:py-28 lg:grid-cols-2 lg:items-center lg:py-[clamp(2.5rem,7svh,5rem)]">
          {/* min-w-0 on both columns: the one-line chip row must scroll, not widen the grid. */}
          <div className="min-w-0">
            <p className="text-sm text-white/70">Free trial · No commitment</p>
            <h2 className="mt-3 font-display text-[clamp(2.1rem,6vw,5.8rem)] md:mt-6 font-semibold uppercase leading-[0.95] tracking-[-0.04em] lg:mt-4 lg:text-[min(4.6vw,9svh)]">
              Your first session is <span className="serif-i text-[1.1em] text-ink">on us.</span>
            </h2>
            <ul className="mt-5 space-y-2 text-[14px] text-white/85 md:mt-10 md:space-y-3 md:text-base lg:mt-6">
              {["Movement screen & body-composition scan", "A full workout with the head coach", "A program recommendation"].map((t) => (
                <li key={t} className="flex items-center gap-3">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-red">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0 rounded-[24px] bg-red-2/60 p-4 ring-1 ring-white/15 md:rounded-[28px] md:p-9 lg:p-7">
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="ok"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex min-h-[380px] flex-col items-center justify-center text-center"
                >
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 260, damping: 14, delay: 0.1 }}
                    className="flex h-20 w-20 items-center justify-center rounded-full bg-white text-red"
                  >
                    <Check className="h-9 w-9" />
                  </motion.span>
                  <h3 className="mt-6 font-display text-3xl font-semibold uppercase">Booked in.</h3>
                  <p className="mt-2 text-white/80">The coach will call you within 24 hours.</p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  exit={{ opacity: 0, y: -10 }}
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSent(true);
                  }}
                  className="space-y-3 md:space-y-5 lg:space-y-4"
                >
                  <div className="grid grid-cols-2 gap-3 md:gap-5">
                    <Field label="Full name" name="name" />
                    <Field label="Phone" name="phone" type="tel" />
                  </div>
                  <Field label="Email" name="email" type="email" />
                  <div>
                    <span className="mb-2 block text-xs text-white/70">I&apos;m interested in</span>
                    <div className="-mx-4 flex gap-2 overflow-x-auto px-4 [scrollbar-width:none] md:mx-0 md:flex-wrap md:overflow-visible md:px-0">
                      {services.map((s) => (
                        <button
                          type="button"
                          key={s.id}
                          onClick={() => setGoal(s.id)}
                          className="relative shrink-0 rounded-full px-3.5 py-2 text-[13px] ring-1 ring-white/25"
                        >
                          {goal === s.id && (
                            <motion.span layoutId="goal" className="absolute inset-0 rounded-full bg-white" transition={{ type: "spring", stiffness: 400, damping: 32 }} />
                          )}
                          <span className={`relative ${goal === s.id ? "text-red" : ""}`}>{s.title}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                  <PillButton type="submit" variant="light" className="w-full justify-between">
                    Book my session
                  </PillButton>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="mx-auto max-w-[1440px] px-6 md:px-10">
          <div className="grid gap-8 border-t border-white/20 py-12 md:grid-cols-2 lg:grid-cols-[1fr_1.5fr_1fr_1.4fr]">
            <div>
              <Image src="/brand/iron-addicts-logo-white.svg" alt="Iron Addicts" width={633} height={290} className="h-16 w-auto" />
              <span className="mt-2 block text-xs text-white/70">Unisex Gym</span>
            </div>
            <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="flex gap-3 text-sm leading-relaxed text-white/85 hover:text-white">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" /> {gym.address}
            </a>
            <a href={gym.phoneHref} className="flex gap-3 text-sm text-white/85 hover:text-white">
              <Phone className="mt-0.5 h-4 w-4 shrink-0" /> {gym.phone}
            </a>
            <div className="flex gap-3 text-sm text-white/85">
              <Clock className="mt-0.5 h-4 w-4 shrink-0" />
              <span className="space-y-1">
                {gym.hours.map((h) => (
                  <span key={h.days} className="block">
                    <span className="font-medium text-white">{h.days}</span> · {h.time}
                  </span>
                ))}
              </span>
            </div>
          </div>
        </div>

        <div className="overflow-hidden px-6 md:px-3">
          <motion.p
            initial={{ y: "60%" }}
            whileInView={{ y: "0%" }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            className="select-none whitespace-nowrap text-center font-display text-[9.2vw] font-bold md:text-[11.2vw] uppercase leading-[0.8] tracking-[-0.06em] text-white/95"
          >
            Iron Addicts
          </motion.p>
        </div>
        <div className="flex flex-col items-center justify-between gap-3 px-6 py-6 text-xs text-white/70 md:flex-row md:px-10">
          <span>© Iron Addicts Unisex Gym</span>
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            <a href={gym.phoneHref} className="hover:text-white">Call</a>
            <a href={gym.whatsapp} target="_blank" rel="noopener noreferrer" className="hover:text-white">WhatsApp</a>
            <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="hover:text-white">Google reviews</a>
            <button onClick={() => scrollToId("top")} className="hover:text-white">Back to top ↑</button>
            <Link href="/admin/login" className="text-white/40 hover:text-white">Admin login</Link>
          </div>
        </div>
      </motion.div>
    </footer>
  );
}
