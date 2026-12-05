"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, RotateCcw } from "lucide-react";
import { img, quiz, services, type ServiceId } from "@/lib/data";
import { Eyebrow, PillButton, SplitHeading } from "./ui";
import { scrollToId } from "./SmoothScroll";

type Answers = { goal?: ServiceId; exp?: string; days?: string };

const steps = [
  { key: "goal", q: "What's your main goal?" },
  { key: "exp", q: "How long have you been training?" },
  { key: "days", q: "How many days a week can you train?" },
] as const;

function recommendPlan(a: Answers) {
  if (a.goal === "enhanced" || a.goal === "powerlifting" || a.exp === "Brand new") return "Personal";
  if (a.days === "2 – 3 days") return "Starter";
  return "Coached";
}

export default function Finder() {
  const [step, setStep] = useState(0);
  const [a, setA] = useState<Answers>({});
  const [dir, setDir] = useState(1);
  const done = step >= steps.length;
  const result = services.find((s) => s.id === a.goal);

  const pick = (key: keyof Answers, value: string) => {
    setA((p) => ({ ...p, [key]: value }));
    setDir(1);
    setStep((s) => s + 1);
  };
  const back = () => {
    setDir(-1);
    setStep((s) => Math.max(0, s - 1));
  };
  const reset = () => {
    setDir(-1);
    setA({});
    setStep(0);
  };

  const options =
    step === 0
      ? quiz.goals.map((g) => ({ label: g.label, value: g.service }))
      : step === 1
        ? quiz.experience.map((e) => ({ label: e, value: e }))
        : quiz.days.map((d) => ({ label: d, value: d }));

  return (
    <section id="finder" className="mx-auto max-w-[1440px] px-[8.5vw] md:px-8 pb-12 md:py-24 lg:py-[clamp(2.5rem,7svh,4.5rem)]">
      <div className="dot-bg relative overflow-hidden rounded-[32px] border border-line bg-card p-5 md:rounded-[36px] md:p-14 lg:p-10">
        <div className="grid gap-6 md:gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <Eyebrow n="05">Program finder</Eyebrow>
            <SplitHeading
              text="Not sure where to start? Ask the bar."
              italic={["Ask"]}
              className="mt-4 font-display text-[clamp(1.75rem,4.4vw,4rem)] md:mt-6 font-semibold uppercase leading-[1] tracking-[-0.04em] lg:text-[min(3.4vw,7svh)]"
            />
            <p className="mt-3 max-w-sm text-sm text-muted md:mt-6 md:text-base max-md:[@media(max-height:820px)]:hidden">Three quick questions. We&apos;ll match you to a program and a plan.</p>

            {/* progress */}
            <div className="mt-5 flex gap-2 md:mt-10">
              {steps.map((_, i) => (
                <div key={i} className="h-1.5 flex-1 overflow-hidden rounded-full bg-ink/10">
                  <motion.div
                    className="h-full bg-red"
                    initial={false}
                    animate={{ width: step > i ? "100%" : step === i ? "35%" : "0%" }}
                    transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="relative min-h-[300px] md:min-h-[440px] lg:min-h-[min(440px,56svh)]">
            <AnimatePresence mode="wait" custom={dir}>
              {!done ? (
                <motion.div
                  key={step}
                  custom={dir}
                  initial={{ opacity: 0, x: dir * 60 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: dir * -60 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="mb-3 flex items-center justify-between md:mb-6">
                    <p className="text-sm text-muted">
                      Question {step + 1} of {steps.length}
                    </p>
                    {step > 0 && (
                      <button onClick={back} className="flex items-center gap-1 text-sm text-muted hover:text-ink">
                        <ArrowLeft className="h-4 w-4" /> Back
                      </button>
                    )}
                  </div>
                  <h3 className="font-display text-xl font-medium tracking-tight md:text-3xl">{steps[step].q}</h3>
                  <div className="mt-4 grid gap-2 sm:grid-cols-2 md:mt-8 md:gap-3">
                    {options.map((o, i) => {
                      const selected = a[steps[step].key] === o.value;
                      return (
                        <motion.button
                          key={o.label}
                          initial={{ opacity: 0, y: 16 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.05 * i }}
                          whileHover={{ y: -3 }}
                          whileTap={{ scale: 0.97 }}
                          onClick={() => pick(steps[step].key, o.value)}
                          className={`group flex items-center justify-between rounded-2xl border px-4 py-3 max-md:[@media(max-height:820px)]:py-2.5 text-left text-[14px] font-medium md:px-5 md:py-4 md:text-[15px] transition-colors ${
                            selected ? "border-ink bg-ink text-white" : "border-line bg-white hover:border-ink"
                          }`}
                        >
                          {o.label}
                          <span className="flex h-6 w-6 items-center justify-center rounded-full border border-current text-xs opacity-40 transition-opacity group-hover:opacity-100">
                            {String.fromCharCode(65 + i)}
                          </span>
                        </motion.button>
                      );
                    })}
                  </div>
                </motion.div>
              ) : (
                result && (
                  <motion.div
                    key="result"
                    initial={{ opacity: 0, scale: 0.96, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="grid overflow-hidden rounded-[28px] bg-ink text-white sm:grid-cols-[1fr_1.1fr]"
                  >
                    <div className="relative h-56 sm:h-auto">
                      <Image src={img(result.photo, 900)} alt={result.title} fill sizes="400px" className="object-cover" />
                    </div>
                    <div className="p-6 md:p-7">
                      <p className="text-sm text-white/60">Your match</p>
                      <h3 className="mt-2 font-display text-3xl font-semibold uppercase leading-none tracking-tight">
                        {result.title}
                      </h3>
                      <p className="serif-i mt-2 text-2xl text-red">{result.tagline}</p>
                      <dl className="mt-6 space-y-2 border-t border-white/15 pt-5 text-sm">
                        <div className="flex justify-between"><dt className="text-white/60">Experience</dt><dd>{a.exp}</dd></div>
                        <div className="flex justify-between"><dt className="text-white/60">Schedule</dt><dd>{a.days} / week</dd></div>
                        <div className="flex justify-between"><dt className="text-white/60">Suggested plan</dt><dd className="font-semibold">{recommendPlan(a)}</dd></div>
                      </dl>
                      <div className="mt-7 flex flex-wrap items-center gap-3">
                        <PillButton variant="red" onClick={() => scrollToId("trial")}>Book trial</PillButton>
                        <button onClick={reset} className="flex items-center gap-1.5 text-sm text-white/60 hover:text-white">
                          <RotateCcw className="h-4 w-4" /> Retake
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
