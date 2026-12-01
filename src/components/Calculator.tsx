"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion } from "framer-motion";
import { Eyebrow, PillButton, SplitHeading } from "./ui";
import { scrollToId } from "./SmoothScroll";

type Sex = "male" | "female";
type Goal = "lose" | "maintain" | "gain";

const activity = [
  { label: "Desk job", f: 1.2 },
  { label: "Light", f: 1.375 },
  { label: "Active", f: 1.55 },
  { label: "Athlete", f: 1.725 },
];

const goals: { id: Goal; label: string; adj: number }[] = [
  { id: "lose", label: "Lose fat", adj: -0.2 },
  { id: "maintain", label: "Maintain", adj: 0 },
  { id: "gain", label: "Build muscle", adj: 0.1 },
];

// Asian-Indian BMI cut-offs (lower than the WHO global ones).
const bands = [
  { max: 18.5, label: "Underweight", color: "#6e6a63" },
  { max: 23, label: "Healthy", color: "#1f9d55" },
  { max: 25, label: "Overweight", color: "#e0a100" },
  { max: Infinity, label: "Obese", color: "#d9261c" },
];

function Num({ value, decimals = 0 }: { value: number; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const prev = useRef(value);
  useEffect(() => {
    const c = animate(prev.current, value, {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => ref.current && (ref.current.textContent = v.toLocaleString("en-IN", { maximumFractionDigits: decimals, minimumFractionDigits: decimals })),
    });
    prev.current = value;
    return () => c.stop();
  }, [value, decimals]);
  return <span ref={ref}>{value.toFixed(decimals)}</span>;
}

function Slider({
  label,
  unit,
  value,
  min,
  max,
  onChange,
}: {
  label: string;
  unit: string;
  value: number;
  min: number;
  max: number;
  onChange: (v: number) => void;
}) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <label className="block">
      <span className="flex items-baseline justify-between">
        <span className="text-sm text-muted">{label}</span>
        <span className="font-display text-xl font-semibold tabular-nums">
          {value}
          <span className="ml-1 text-sm font-normal text-muted">{unit}</span>
        </span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-full outline-none [&::-moz-range-thumb]:h-6 [&::-moz-range-thumb]:w-6 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-4 [&::-moz-range-thumb]:border-white [&::-moz-range-thumb]:bg-red [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-4 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:bg-red [&::-webkit-slider-thumb]:shadow-md [&::-webkit-slider-thumb]:transition-transform active:[&::-webkit-slider-thumb]:scale-125"
        style={{ background: `linear-gradient(to right, #111 ${pct}%, rgba(17,17,17,0.12) ${pct}%)` }}
      />
    </label>
  );
}

function Segmented<T extends string | number>({
  id,
  options,
  value,
  onChange,
}: {
  id: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div className="flex gap-1 rounded-full bg-paper-2 p-1">
      {options.map((o) => (
        <button
          key={String(o.value)}
          type="button"
          onClick={() => onChange(o.value)}
          className="relative flex-1 whitespace-nowrap rounded-full px-1.5 py-2 text-[12px] font-medium min-[360px]:px-2.5 min-[360px]:text-[13px]"
        >
          {value === o.value && (
            <motion.span
              layoutId={id}
              className="absolute inset-0 rounded-full bg-ink"
              transition={{ type: "spring", stiffness: 400, damping: 32 }}
            />
          )}
          <span className={`relative transition-colors ${value === o.value ? "text-white" : "text-muted"}`}>{o.label}</span>
        </button>
      ))}
    </div>
  );
}

/** Interactive BMI + calorie + protein calculator (Mifflin-St Jeor). */
export default function Calculator() {
  const [sex, setSex] = useState<Sex>("male");
  const [age, setAge] = useState(28);
  const [height, setHeight] = useState(172);
  const [weight, setWeight] = useState(78);
  const [act, setAct] = useState(1);
  const [goal, setGoal] = useState<Goal>("lose");

  const bmi = weight / (height / 100) ** 2;
  const band = bands.find((b) => bmi < b.max)!;
  const bmr = 10 * weight + 6.25 * height - 5 * age + (sex === "male" ? 5 : -161);
  const maintenance = Math.round((bmr * activity[act].f) / 10) * 10;
  const g = goals.find((x) => x.id === goal)!;
  const target = Math.round((maintenance * (1 + g.adj)) / 10) * 10;
  const protein = Math.round(weight * (goal === "lose" ? 2 : 1.8));
  // Gauge position across 15–35 BMI.
  const marker = Math.min(100, Math.max(0, ((bmi - 15) / 20) * 100));

  const program = goal === "gain" ? "Natural Bodybuilding" : bmi >= 23 || goal === "lose" ? "Fat Loss" : "Strength Lifting";

  return (
    <section id="calculator" className="mx-auto max-w-[1440px] px-4 py-24 md:px-8 md:py-36">
      <div className="mb-12 grid gap-6 md:grid-cols-[1fr_auto] md:items-end md:gap-8">
        <div>
          <Eyebrow n="06">Know your numbers</Eyebrow>
          <SplitHeading
            text="Your body, by the numbers."
            italic={["numbers."]}
            className="mt-6 font-display text-[clamp(2rem,5vw,4.6rem)] font-semibold uppercase leading-[1] tracking-[-0.04em]"
          />
        </div>
        <p className="max-w-sm text-muted">
          Move the sliders. Get your BMI, daily calories and protein target instantly — the same numbers the head coach starts from.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1fr_1.15fr]">
        {/* Inputs */}
        <div className="min-w-0 space-y-7 rounded-[32px] border border-line bg-card p-6 md:p-10">
          <div className="grid gap-4 sm:grid-cols-[0.8fr_1.4fr]">
            <div>
              <p className="mb-2 text-sm text-muted">Sex</p>
              <Segmented id="calc-sex" value={sex} onChange={setSex} options={[{ value: "male", label: "Male" }, { value: "female", label: "Female" }]} />
            </div>
            <div>
              <p className="mb-2 text-sm text-muted">Goal</p>
              <Segmented id="calc-goal" value={goal} onChange={setGoal} options={goals.map((x) => ({ value: x.id, label: x.label }))} />
            </div>
          </div>
          <Slider label="Age" unit="yrs" value={age} min={15} max={75} onChange={setAge} />
          <Slider label="Height" unit="cm" value={height} min={140} max={210} onChange={setHeight} />
          <Slider label="Weight" unit="kg" value={weight} min={40} max={160} onChange={setWeight} />
          <div>
            <p className="mb-2 text-sm text-muted">Activity level</p>
            <Segmented id="calc-act" value={act} onChange={setAct} options={activity.map((a, i) => ({ value: i, label: a.label }))} />
          </div>
        </div>

        {/* Results */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-[32px] bg-ink p-6 text-white sm:col-span-2 md:p-9">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-white/60">Your BMI</p>
                <p className="mt-2 font-display text-6xl font-semibold tabular-nums md:text-7xl">
                  <Num value={bmi} decimals={1} />
                </p>
              </div>
              <motion.span
                key={band.label}
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="rounded-full px-3 py-1.5 text-sm font-medium"
                style={{ background: band.color }}
              >
                {band.label}
              </motion.span>
            </div>
            <div className="relative mt-8">
              <div className="flex h-2.5 overflow-hidden rounded-full">
                <span className="w-[17.5%] bg-white/30" />
                <span className="w-[22.5%] bg-[#1f9d55]" />
                <span className="w-[10%] bg-[#e0a100]" />
                <span className="flex-1 bg-red" />
              </div>
              <motion.span
                className="absolute -top-1.5 h-5.5 w-1.5 -translate-x-1/2 rounded-full bg-white shadow-[0_0_0_3px_rgba(17,17,17,1)]"
                animate={{ left: `${marker}%` }}
                transition={{ type: "spring", stiffness: 200, damping: 24 }}
              />
              <div className="mt-3 flex justify-between text-[11px] text-white/40">
                <span>15</span><span>18.5</span><span>23</span><span>25</span><span>35</span>
              </div>
            </div>
          </div>

          <div className="rounded-[32px] border border-line bg-card p-6 md:p-7">
            <p className="text-sm text-muted">Maintenance</p>
            <p className="mt-2 font-display text-4xl font-semibold tabular-nums">
              <Num value={maintenance} />
              <span className="ml-1 text-base font-normal text-muted">kcal</span>
            </p>
            <p className="mt-2 text-xs text-muted">Calories to stay at your current weight</p>
          </div>

          <div className="rounded-[32px] bg-red p-6 text-white md:p-7">
            <p className="text-sm text-white/75">Target for “{g.label}”</p>
            <p className="mt-2 font-display text-4xl font-semibold tabular-nums">
              <Num value={target} />
              <span className="ml-1 text-base font-normal text-white/75">kcal</span>
            </p>
            <p className="mt-2 text-xs text-white/75">
              {g.adj === 0 ? "Hold steady" : `${g.adj > 0 ? "+" : ""}${Math.round(g.adj * 100)}% vs maintenance`}
            </p>
          </div>

          <div className="flex flex-col justify-between gap-6 rounded-[32px] border border-line bg-card p-6 sm:col-span-2 sm:flex-row sm:items-center md:p-7">
            <div className="flex gap-10">
              <div>
                <p className="text-sm text-muted">Protein / day</p>
                <p className="mt-1 font-display text-3xl font-semibold tabular-nums">
                  <Num value={protein} />
                  <span className="ml-1 text-base font-normal text-muted">g</span>
                </p>
              </div>
              <div>
                <p className="text-sm text-muted">Suggested program</p>
                <motion.p key={program} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-1 font-display text-lg font-semibold uppercase leading-tight">
                  {program}
                </motion.p>
              </div>
            </div>
            <PillButton variant="dark" onClick={() => scrollToId("trial")} className="max-sm:justify-between">
              Get a coach plan
            </PillButton>
          </div>
        </div>
      </div>
      <p className="mt-4 text-xs text-muted">
        Estimates only (Mifflin-St Jeor formula, Asian BMI cut-offs). Not medical advice — if you have diabetes, PCOS or
        other conditions, consult your doctor.
      </p>
    </section>
  );
}
