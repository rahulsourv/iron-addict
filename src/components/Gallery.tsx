"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { motion, useAnimationFrame, useMotionValue, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { cloudinary } from "@/lib/cloudinary";
import { photoLabel, useGalleryPhotos } from "@/lib/gallery";
import GalleryLightbox from "./GalleryLightbox";
import { Eyebrow, Reveal, SplitHeading } from "./ui";

// Tile shapes repeat along the strip so it doesn't read as a uniform row.
const shapes = ["aspect-[4/5]", "aspect-[1/1]", "aspect-[3/4]", "aspect-[5/4]"];
// The strip needs enough tiles to be wider than the screen, so a short gallery is repeated.
const MIN_TILES = 8;
const PX_PER_SECOND = 60;
// Soft fade at the top and bottom of the strip.
const fadeEdges = "linear-gradient(to bottom, transparent, #000 12%, #000 88%, transparent)";
// The home page shows the latest ten; the rest live on /gallery.
const TOP = 10;

/**
 * Home-page teaser: the admin's photos drifting left in an endless strip (like the member
 * stories), paused on hover. Tap a photo to open it; "View all photos" goes to /gallery.
 * Hidden until there is a published photo.
 */
export default function Gallery() {
  const { photos: all } = useGalleryPhotos();
  const photos = all.slice(0, TOP);
  const [open, setOpen] = useState<number | null>(null);
  const track = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const paused = useRef(false);
  const reduce = useReducedMotion();

  // Drift left at a steady speed; the list is rendered twice, so after half the track's width
  // it wraps back with no visible seam. Hover (or an open photo) pauses it.
  useAnimationFrame((_, delta) => {
    const el = track.current;
    if (!el || reduce || paused.current || open !== null) return;
    const half = el.scrollWidth / 2;
    let next = x.get() - (PX_PER_SECOND * delta) / 1000;
    if (next <= -half) next += half;
    x.set(next);
  });

  if (photos.length === 0) return null;

  const reps = Math.ceil(MIN_TILES / photos.length);
  const strip = Array.from({ length: reps }, () => photos.map((photo, i) => ({ photo, i }))).flat();

  return (
    <section id="gallery" className="py-12 md:py-28 lg:py-[clamp(2.5rem,7svh,4.5rem)]">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-4 px-[8.5vw] md:flex-row md:items-end md:justify-between md:gap-6 md:px-8">
        <div>
          <Eyebrow n="09">Gallery</Eyebrow>
          <SplitHeading
            text="Inside Iron Addicts."
            italic={["Iron", "Addicts."]}
            className="mt-4 font-display text-[clamp(2rem,4.6vw,4.2rem)] font-semibold uppercase leading-[1] tracking-[-0.04em] md:mt-6"
          />
        </div>
        <Reveal delay={0.1} y={20} className="flex flex-col gap-4 md:items-end md:text-right">
          <p className="max-w-xs text-sm text-muted md:text-base">The floor, the iron and the people who show up — straight from the gym.</p>
          <Link
            href="/gallery"
            className="group inline-flex w-fit items-center gap-3 rounded-full bg-ink py-2 pl-6 pr-2 text-[15px] font-medium text-white transition-colors duration-500 hover:bg-red"
          >
            View all photos
            <span className="rounded-full bg-white/15 px-2 py-0.5 text-xs tabular-nums">{all.length}</span>
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-ink transition-transform duration-500 ease-out-expo group-hover:rotate-45">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </Link>
        </Reveal>
      </div>

      <div
        className="mt-6 overflow-hidden md:mt-10 motion-reduce:overflow-x-auto"
        style={{ maskImage: fadeEdges, WebkitMaskImage: fadeEdges }}
        onPointerEnter={(e) => e.pointerType === "mouse" && (paused.current = true)}
        onPointerLeave={() => (paused.current = false)}
      >
        <motion.div ref={track} style={{ x }} className="flex w-max gap-3 pr-3 will-change-transform md:gap-4 md:pr-4">
          {[0, 1].map((copy) =>
            strip.map(({ photo, i }, k) => (
              <button
                key={`${copy}-${k}`}
                onClick={() => setOpen(i)}
                aria-hidden={copy === 1 || undefined}
                tabIndex={copy === 1 ? -1 : undefined}
                aria-label={`Open photo: ${photoLabel(photo, i)}`}
                className={`relative h-[min(42svh,380px)] shrink-0 overflow-hidden rounded-[20px] bg-paper-2 md:h-[min(46svh,440px)] md:rounded-[24px] ${shapes[k % shapes.length]}`}
              >
                <Image
                  src={cloudinary(photo.url, "c_fill,g_auto,w_800,h_900")}
                  alt={photoLabel(photo, i)}
                  fill
                  unoptimized
                  sizes="(min-width: 768px) 30vw, 70vw"
                  className="object-cover transition-transform duration-700 ease-out-expo hover:scale-[1.05]"
                />
                {photo.caption && (
                  <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent p-3 pt-10 text-left text-xs font-medium text-white md:p-4 md:pt-12 md:text-sm">
                    {photo.caption}
                  </span>
                )}
              </button>
            )),
          )}
        </motion.div>
      </div>

      <GalleryLightbox photos={photos} index={open} onChange={setOpen} />
    </section>
  );
}
