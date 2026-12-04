"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { cloudinary } from "@/lib/cloudinary";
import { photoLabel, useGalleryPhotos } from "@/lib/gallery";
import GalleryLightbox from "./GalleryLightbox";
import { Eyebrow, SplitHeading } from "./ui";

const ease = [0.16, 1, 0.3, 1] as const;

// Bento shape for the first six photos; the grid packs densely, so fewer photos still fit.
// Phones show the first four, so the teaser fits one screen; the rest are a tap away on /gallery.
const tiles = [
  "col-span-2 row-span-2",
  "",
  "row-span-2",
  "",
  "",
  "col-span-2",
];

/**
 * Home-page teaser: the admin's top six photos in a bento grid, plus a tile that
 * opens the full gallery at /gallery. Hidden until there is a published photo.
 */
export default function Gallery() {
  const { photos } = useGalleryPhotos();
  const [open, setOpen] = useState<number | null>(null);

  if (photos.length === 0) return null;

  const shown = photos.slice(0, tiles.length);

  return (
    <section id="gallery" className="mx-auto max-w-[1440px] px-[8.5vw] md:px-8 pb-12 md:pb-28 lg:py-[clamp(2.5rem,7svh,4.5rem)]">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between md:gap-6">
        <div>
          <Eyebrow n="09">Gallery</Eyebrow>
          <SplitHeading
            text="Inside Iron Addicts."
            italic={["Iron", "Addicts."]}
            className="mt-4 font-display text-[clamp(2rem,4.6vw,4.2rem)] md:mt-6 font-semibold uppercase leading-[1] tracking-[-0.04em]"
          />
        </div>
        <p className="max-w-xs text-sm text-muted md:text-base">The floor, the iron and the people who show up — straight from the gym.</p>
      </div>

      <div className="mt-6 grid grid-flow-row-dense auto-rows-[min(150px,13svh)] grid-cols-2 gap-2.5 sm:auto-rows-[200px] md:mt-12 md:auto-rows-[220px] md:grid-cols-4 md:gap-4 lg:mt-8 lg:auto-rows-[min(220px,calc((100svh-17rem)/3))]">
        {shown.map((photo, i) => (
          <motion.button
            key={photo.id}
            onClick={() => setOpen(i)}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-8% 0px" }}
            transition={{ duration: 0.9, delay: (i % 4) * 0.07, ease }}
            className={`group relative overflow-hidden rounded-[20px] bg-paper-2 md:rounded-[24px] ${tiles[i]} ${i >= 4 ? "max-md:hidden" : ""}`}
            aria-label={`Open photo: ${photoLabel(photo, i)}`}
          >
            <Image
              src={cloudinary(photo.url, i === 0 ? "c_fill,g_auto,w_1400,h_1400" : "c_fill,g_auto,w_900,h_900")}
              alt={photoLabel(photo, i)}
              fill
              unoptimized
              sizes={i === 0 ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"}
              className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.05]"
            />
            {photo.caption && (
              <span className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-ink/80 to-transparent p-3 pt-10 text-left text-xs font-medium text-white opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100 md:p-4 md:pt-12 md:text-sm">
                {photo.caption}
              </span>
            )}
          </motion.button>
        ))}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-8% 0px" }}
          transition={{ duration: 0.9, delay: 0.2, ease }}
          className="col-span-2 md:col-span-1"
        >
          <Link
            href="/gallery"
            className="group flex h-full flex-col justify-between rounded-[20px] bg-ink p-5 text-white transition-colors duration-500 hover:bg-red md:rounded-[24px] md:p-6"
          >
            <span className="flex items-center justify-between text-sm text-white/60 transition-colors group-hover:text-white/80">
              Full gallery
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-ink transition-transform duration-500 ease-out-expo group-hover:rotate-45">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </span>
            <span>
              <span className="block font-display text-4xl font-semibold tabular-nums tracking-[-0.04em] md:text-5xl">{photos.length}</span>
              <span className="mt-1 block text-sm text-white/70">{photos.length === 1 ? "photo" : "photos"} from the floor</span>
            </span>
          </Link>
        </motion.div>
      </div>

      <GalleryLightbox photos={photos} index={open} onChange={setOpen} />
    </section>
  );
}
