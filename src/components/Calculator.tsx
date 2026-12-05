"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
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
        className="mt-2 h-2 w-full cursor-pointer md:mt-3 appearance-none rounded-full outline-none [&::-moz-range-thumb]:h-6 [&::-moz-range-thumb]:w-6 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-4 [&::-moz-range-thumb]:border-white [&::-moz-range-thumb]:bg-red [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-4 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:bg-red [&::-webkit-slider-thumb]:shadow-md [&::-webkit-slider-thumb]:transition-transform active:[&::-webkit-slider-thumb]:scale-125"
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
          className="relative flex-1 whitespace-nowrap rounded-full px-1.5 py-2 max-md:[@media(max-height:820px)]:py-1.5 text-[12px] font-medium min-[360px]:px-2.5 min-[360px]:text-[13px]"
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
  // Never suggest eating below a safe floor, however small the person.
  const floor = sex === "male" ? 1500 : 1200;
  const target = Math.max(floor, Math.round((maintenance * (1 + g.adj)) / 10) * 10);
  // Protein is set per kg of a healthy reference weight, not total weight: for someone carrying
  // extra fat, grams per kg of total weight overshoots badly (120 kg would mean 240 g a day).
  // Reference = your weight, capped at a BMI of 25 for your height. g/kg from sports-nutrition
  // guidance: higher in a deficit to protect muscle, 1.6 to maintain, 1.8 to build.
  const refWeight = Math.min(weight, 25 * (height / 100) ** 2);
  const proteinPerKg = { lose: 2, maintain: 1.6, gain: 1.8 }[goal];
  const protein = Math.round((refWeight * proteinPerKg) / 5) * 5;
  // Gauge position across 15–35 BMI.
  const marker = Math.min(100, Math.max(0, ((bmi - 15) / 20) * 100));

  const program = goal === "gain" ? "Natural Bodybuilding" : bmi >= 23 || goal === "lose" ? "Fat Loss" : "Strength Lifting";

  return (
    <section id="calculator" className="mx-auto max-w-[1440px] px-[8.5vw] md:px-8 py-12 md:py-28 lg:py-[clamp(2.5rem,7svh,4.5rem)]">
      <div className="mb-5 grid gap-3 max-md:[@media(max-height:820px)]:mb-3 md:mb-12 md:grid-cols-[1fr_auto] md:items-end md:gap-8 lg:mb-6">
        <div>
          <Eyebrow n="06">Know your numbers</Eyebrow>
          <SplitHeading
            text="Your body, by the numbers."
            italic={["numbers."]}
            className="mt-4 font-display text-[clamp(2rem,5vw,4.6rem)] font-semibold uppercase leading-[1] tracking-[-0.04em] md:mt-6 lg:mt-4 lg:text-[min(4vw,7.5svh)]"
          />
        </div>
        <p className="max-w-sm text-sm text-muted max-md:hidden md:text-base">
          Move the sliders. Get your BMI, daily calories and protein target instantly — the same numbers the head coach starts from.
        </p>
      </div>

      <div className="grid gap-3 md:gap-4 lg:grid-cols-[1fr_1.15fr]">
        {/* Inputs */}
        <div className={`min-w-0 space-y-3.5 rounded-[28px] border border-line bg-card p-4 max-md:[@media(max-height:820px)]:space-y-2 md:space-y-7 md:rounded-[32px] md:p-10 lg:space-y-[min(1.75rem,1.8svh)] lg:p-6`}>
          <div className="grid gap-3 sm:grid-cols-[0.8fr_1.4fr] md:gap-4">
            <div>
              <p className="mb-2 text-sm text-muted max-md:sr-only">Sex</p>
              <Segmented id="calc-sex" value={sex} onChange={setSex} options={[{ value: "male", label: "Male" }, { value: "female", label: "Female" }]} />
            </div>
            <div>
              <p className="mb-2 text-sm text-muted max-md:sr-only">Goal</p>
              <Segmented id="calc-goal" value={goal} onChange={setGoal} options={goals.map((x) => ({ value: x.id, label: x.label }))} />
            </div>
          </div>
          <Slider label="Age" unit="yrs" value={age} min={15} max={75} onChange={setAge} />
          <Slider label="Height" unit="cm" value={height} min={140} max={210} onChange={setHeight} />
          <Slider label="Weight" unit="kg" value={weight} min={40} max={160} onChange={setWeight} />
          <div>
            <p className="mb-2 text-sm text-muted max-md:sr-only">Activity level</p>
            <Segmented id="calc-act" value={act} onChange={setAct} options={activity.map((a, i) => ({ value: i, label: a.label }))} />
          </div>

          {/* Phones: the results live in the same box as the sliders, as one compact dark panel,
              so you see the numbers change while you drag. From md up the full result cards show. */}
          <div className="rounded-[24px] bg-ink p-4 text-white md:hidden max-md:[@media(max-height:820px)]:p-3.5">
            <div className="flex items-center justify-between">
              <div className="flex items-baseline gap-2">
                <span className="text-xs text-white/60">BMI</span>
                <span className="font-display text-3xl font-semibold tabular-nums max-md:[@media(max-height:820px)]:text-[26px]">
                  <Num value={bmi} decimals={1} />
                </span>
              </div>
              <span className="rounded-full px-2.5 py-1 text-xs font-medium" style={{ background: band.color }}>
                {band.label}
              </span>
            </div>
            <div className="relative mt-3 max-md:[@media(max-height:820px)]:mt-2">
              <div className="flex h-1.5 overflow-hidden rounded-full">
                <span className="w-[17.5%] bg-white/30" />
                <span className="w-[22.5%] bg-[#1f9d55]" />
                <span className="w-[10%] bg-[#e0a100]" />
                <span className="flex-1 bg-red" />
              </div>
              <motion.span
                className="absolute -top-1 h-3.5 w-1 -translate-x-1/2 rounded-full bg-white shadow-[0_0_0_2px_rgba(17,17,17,1)]"
                animate={{ left: `${marker}%` }}
                transition={{ type: "spring", stiffness: 200, damping: 24 }}
              />
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2 border-t border-white/10 pt-3 max-md:[@media(max-height:820px)]:mt-3 max-md:[@media(max-height:820px)]:pt-2.5">
              <div>
                <p className="text-[11px] text-white/55">Maintenance</p>
                <p className="mt-0.5 font-display text-base font-semibold tabular-nums">
                  <Num value={maintenance} />
                  <span className="ml-0.5 text-[10px] font-normal text-white/55">kcal</span>
                </p>
              </div>
              <div>
                <p className="text-[11px] text-white/55">Target</p>
                <p className="mt-0.5 font-display text-base font-semibold tabular-nums text-flame">
                  <Num value={target} />
                  <span className="ml-0.5 text-[10px] font-normal text-white/55">kcal</span>
                </p>
              </div>
              <div>
                <p className="text-[11px] text-white/55">Protein</p>
                <p className="mt-0.5 font-display text-base font-semibold tabular-nums">
                  <Num value={protein} />
                  <span className="ml-0.5 text-[10px] font-normal text-white/55">g/day</span>
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => scrollToId("trial")}
              className="mt-3 flex w-full items-center justify-between rounded-full bg-white py-1.5 max-md:[@media(max-height:820px)]:mt-2.5 pl-4 pr-1.5 text-[13px] font-medium text-ink"
            >
              <span>
                <span className="text-muted">Suggested:</span> {program}
              </span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-red text-white">
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </button>
          </div>
        </div>

        {/* Results */}
        <div className="grid grid-cols-2 content-start gap-3 max-md:hidden md:gap-4">
          <div className="col-span-2 rounded-[32px] bg-ink p-5 text-white md:p-9 lg:p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-white/60">Your BMI</p>
                <p className="mt-2 font-display text-5xl font-semibold tabular-nums md:text-7xl lg:text-[min(4.5rem,7svh)]">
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
            <div className="relative mt-5 md:mt-8 lg:mt-5">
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

          <div className="rounded-[28px] border border-line bg-card p-4 md:rounded-[32px] md:p-7 lg:p-5">
            <p className="text-sm text-muted">Maintenance</p>
            <p className="mt-2 font-display text-[1.6rem] font-semibold tabular-nums md:text-4xl">
              <Num value={maintenance} />
              <span className="ml-1 text-base font-normal text-muted">kcal</span>
            </p>
            <p className="mt-2 text-xs text-muted">Calories to stay at your current weight</p>
          </div>

          <div className="rounded-[28px] bg-red p-4 text-white md:rounded-[32px] md:p-7 lg:p-5">
            <p className="text-sm text-white/75">Target for “{g.label}”</p>
            <p className="mt-2 font-display text-[1.6rem] font-semibold tabular-nums md:text-4xl">
              <Num value={target} />
              <span className="ml-1 text-base font-normal text-white/75">kcal</span>
            </p>
            <p className="mt-2 text-xs text-white/75">
              {target === maintenance ? "Hold steady" : `${target > maintenance ? "+" : ""}${Math.round((target / maintenance - 1) * 100)}% vs maintenance`}
            </p>
          </div>

          <div className="col-span-2 flex flex-col justify-between gap-4 rounded-[32px] border border-line bg-card p-5 md:gap-6 sm:flex-row sm:items-center md:p-7 lg:px-6 lg:py-4">
            <div className="flex gap-6 md:gap-10">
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
      <p className="mt-3 text-[11px] leading-snug text-muted md:mt-4 md:text-xs md:leading-normal lg:mt-3">
        Estimates only (Mifflin-St Jeor formula, Asian BMI cut-offs). Not medical advice — if you have diabetes, PCOS or
        other conditions, consult your doctor.
      </p>
    </section>
  );
}
