"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { Check, Clock, MapPin, Phone } from "lucide-react";
import { services } from "@/lib/data";
import { PillButton } from "./ui";
import { scrollToId } from "./SmoothScroll";

function Field({ label, name, type = "text" }: { label: string; name: string; type?: string }) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs text-white/70">{label}</span>
      <input
        required
        name={name}
        type={type}
        className="w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-3.5 text-white outline-none transition-all placeholder:text-white/40 focus:border-white focus:bg-white/15"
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
    <footer ref={ref} id="trial" className="px-2 pb-2 md:px-3 md:pb-3">
      <motion.div style={{ scale, borderRadius: radius }} className="overflow-hidden bg-red text-white">
        <div className="mx-auto grid max-w-[1440px] gap-14 px-5 py-20 md:px-10 md:py-28 lg:grid-cols-2">
          <div>
            <p className="text-sm text-white/70">Free trial · No commitment</p>
            <h2 className="mt-6 font-display text-[clamp(2.4rem,6vw,5.8rem)] font-semibold uppercase leading-[0.95] tracking-[-0.04em]">
              Your first session is <span className="serif-i text-[1.1em] text-ink">on us.</span>
            </h2>
            <ul className="mt-10 space-y-3 text-white/85">
              {["Movement screen & body-composition scan", "A full workout with a coach", "A program recommendation"].map((t) => (
                <li key={t} className="flex items-center gap-3">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-red">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[28px] bg-red-2/60 p-6 ring-1 ring-white/15 md:p-9">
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
                  <p className="mt-2 text-white/80">A coach will call you within 24 hours.</p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  exit={{ opacity: 0, y: -10 }}
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSent(true);
                  }}
                  className="space-y-5"
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Full name" name="name" />
                    <Field label="Phone" name="phone" type="tel" />
                  </div>
                  <Field label="Email" name="email" type="email" />
                  <div>
                    <span className="mb-2 block text-xs text-white/70">I&apos;m interested in</span>
                    <div className="flex flex-wrap gap-2">
                      {services.map((s) => (
                        <button
                          type="button"
                          key={s.id}
                          onClick={() => setGoal(s.id)}
                          className="relative rounded-full px-3.5 py-2 text-[13px] ring-1 ring-white/25"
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
                    Book my free session
                  </PillButton>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="mx-auto max-w-[1440px] px-5 md:px-10">
          <div className="grid gap-8 border-t border-white/20 py-12 md:grid-cols-4">
            <div className="flex items-center gap-3">
              <span className="relative h-14 w-14 overflow-hidden rounded-full bg-ink">
                <Image src="/images/logo.webp" alt="Iron Addicts logo" fill sizes="56px" className="scale-110 object-cover" />
              </span>
              <span className="font-display text-sm font-semibold uppercase leading-tight">
                Iron Addicts
                <span className="block text-xs font-normal normal-case text-white/70">Unisex Gym</span>
              </span>
            </div>
            <p className="flex gap-3 text-sm text-white/85"><MapPin className="h-4 w-4 shrink-0" /> Gym address, City — PIN</p>
            <p className="flex gap-3 text-sm text-white/85"><Phone className="h-4 w-4 shrink-0" /> +91 00000 00000</p>
            <p className="flex gap-3 text-sm text-white/85"><Clock className="h-4 w-4 shrink-0" /> Mon–Sat 5 AM – 11 PM</p>
          </div>
        </div>

        <div className="overflow-hidden px-3">
          <motion.p
            initial={{ y: "60%" }}
            whileInView={{ y: "0%" }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            className="select-none whitespace-nowrap text-center font-display text-[11.2vw] font-bold uppercase leading-[0.8] tracking-[-0.06em] text-white/95"
          >
            Iron Addicts
          </motion.p>
        </div>
        <div className="flex flex-col items-center justify-between gap-3 px-5 py-6 text-xs text-white/70 md:flex-row md:px-10">
          <span>© Iron Addicts Unisex Gym</span>
          <div className="flex gap-5">
            <a href="#" className="hover:text-white">Instagram</a>
            <a href="#" className="hover:text-white">YouTube</a>
            <a href="#" className="hover:text-white">WhatsApp</a>
            <button onClick={() => scrollToId("top")} className="hover:text-white">Back to top ↑</button>
          </div>
        </div>
      </motion.div>
    </footer>
  );
}
