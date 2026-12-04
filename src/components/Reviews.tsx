import { gym, MAPS_URL, reviews } from "@/lib/data";
import { Eyebrow, SplitHeading } from "./ui";

const cols = [reviews.slice(0, 3), reviews.slice(3, 6), reviews.slice(6, 9)];

function Card({ r }: { r: (typeof reviews)[number] }) {
  return (
    <figure className="rounded-[24px] border border-line bg-card p-6">
      <div className="mb-4 flex gap-0.5 text-red">{"★★★★★"}</div>
      <blockquote className="text-[17px] leading-snug">“{r.text}”</blockquote>
      <figcaption className="mt-6 flex items-center justify-between">
        <span className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink font-display text-xs text-white">
            {r.name.split(" ").map((w) => w[0]).join("")}
          </span>
          <span className="text-sm font-semibold">{r.name}</span>
        </span>
        <span className="rounded-full bg-paper-2 px-2.5 py-1 text-xs">{r.tag}</span>
      </figcaption>
    </figure>
  );
}

/** Three columns drifting in opposite directions; pauses on hover. */
export default function Reviews() {
  return (
    <section className="mx-auto max-w-[1440px] px-[8.5vw] md:px-8 py-12 md:py-28 lg:py-[clamp(2.5rem,7svh,4.5rem)]">
      <div className="grid gap-6 md:gap-12 lg:grid-cols-[1fr_1.6fr]">
        <div className="lg:pt-4">
          <Eyebrow n="08">Member stories</Eyebrow>
          <SplitHeading
            text="Results you can measure."
            italic={["measure."]}
            className="mt-4 font-display text-[clamp(2rem,4.6vw,4.2rem)] font-semibold uppercase leading-[1] tracking-[-0.04em] md:mt-6 lg:text-[min(3.6vw,7svh)]"
          />
          <p className="mt-3 max-w-sm text-sm text-muted md:mt-6 md:text-base">
            Totals, stage placings, HbA1c and lipid reports — our members bring receipts.
          </p>
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 flex max-w-sm items-center gap-4 rounded-[24px] bg-ink p-4 text-white md:mt-8 md:p-5 transition-transform hover:-translate-y-1"
          >
            <span className="font-display text-4xl font-semibold md:text-5xl">{gym.rating}</span>
            <span>
              <span className="block text-red">★★★★★</span>
              <span className="block text-sm text-white/70">{gym.reviews} reviews on Google →</span>
            </span>
          </a>
          <p className="mt-3 text-xs text-muted">Sample testimonials — replace with real member reviews.</p>
        </div>
        <div className="fade-y grid h-[40svh] md:h-[640px] lg:h-[min(640px,calc(100svh-9rem))] grid-cols-1 gap-4 overflow-hidden sm:grid-cols-2 xl:grid-cols-3">
          {cols.map((c, i) => (
            <div key={i} className={`group ${i === 1 ? "hidden sm:block" : ""} ${i === 2 ? "hidden xl:block" : ""}`}>
              <div
                className={`flex flex-col gap-4 group-hover:[animation-play-state:paused] ${
                  i % 2 ? "animate-scroll-down" : "animate-scroll-up"
                }`}
              >
                {[...c, ...c].map((r, j) => (
                  <Card key={j} r={r} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
