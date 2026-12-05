"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ArrowLeft, Camera, Columns3, LayoutGrid } from "lucide-react";
import { cloudinary } from "@/lib/cloudinary";
import { photoLabel, useColumnCount, useGalleryPhotos, type Photo } from "@/lib/gallery";
import { markReady } from "@/lib/ready";
import GalleryLightbox from "./GalleryLightbox";
import { SplitHeading } from "./ui";

const ease = [0.16, 1, 0.3, 1] as const;
type Layout = "frame" | "grid";

/** The /gallery page body: every published photo, as full frames or a square grid. */
export default function GalleryWall() {
  const { photos, status } = useGalleryPhotos();
  const [layout, setLayout] = useState<Layout>("frame");
  const [open, setOpen] = useState<number | null>(null);

  // No preloader on this page, so let the header play its entrance right away.
  useEffect(() => markReady(), []);

  return (
    <main className="mx-auto max-w-[1440px] px-[8.5vw] pb-16 pt-28 md:px-8 md:pb-24 md:pt-32">
      {/* One compact header row, so the photos start well inside the first screen. */}
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-10">
        <div>
          {/* The red disc is the way back home; the label names the page. */}
          <Link href="/" aria-label="Back to home" className="group inline-flex items-center gap-3 text-sm font-medium">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-red text-white shadow-[0_6px_18px_-6px_rgba(217,38,28,0.7)] transition-transform duration-500 ease-out-expo group-hover:-translate-x-1">
              <ArrowLeft className="h-4 w-4" />
            </span>
            Gallery
          </Link>
          <SplitHeading
            as="h1"
            text="Every rep on record."
            italic={["on", "record."]}
            className="mt-4 font-display text-[clamp(2.2rem,5vw,4.6rem)] font-semibold uppercase leading-[0.95] tracking-[-0.045em]"
          />
        </div>

        <div className="flex flex-col gap-4 md:max-w-sm md:items-end md:text-right">
          <p className="text-sm text-muted md:text-[15px]">
            The floor, the iron and the people who show up at Iron Addicts, Uttarpara. Tap any photo to see it full size.
          </p>
          {status === "ready" && photos.length > 0 && (
            <div className="flex items-center gap-4">
              <span className="text-sm tabular-nums text-muted">
                {photos.length} {photos.length === 1 ? "photo" : "photos"}
              </span>
              <LayoutToggle value={layout} onChange={setLayout} />
            </div>
          )}
        </div>
      </div>

      <div className="mt-8 md:mt-10">
        {status === "loading" && <Skeleton />}
        {status !== "loading" && photos.length === 0 && <Empty failed={status === "error"} />}
        {photos.length > 0 &&
          (layout === "frame" ? (
            <FrameWall photos={photos} onOpen={setOpen} />
          ) : (
            <GridWall photos={photos} onOpen={setOpen} />
          ))}
      </div>

      <GalleryLightbox photos={photos} index={open} onChange={setOpen} />
    </main>
  );
}

function LayoutToggle({ value, onChange }: { value: Layout; onChange: (layout: Layout) => void }) {
  const options = [
    { id: "frame" as const, label: "Full frame", Icon: Columns3 },
    { id: "grid" as const, label: "Grid", Icon: LayoutGrid },
  ];
  return (
    <div role="radiogroup" aria-label="Photo layout" className="flex rounded-full bg-paper-2 p-1">
      {options.map(({ id, label, Icon }) => (
        <button
          key={id}
          role="radio"
          aria-checked={value === id}
          onClick={() => onChange(id)}
          className={`relative flex items-center gap-2 rounded-full px-4 py-2 text-[14px] transition-colors ${
            value === id ? "text-white" : "text-ink/70 hover:text-ink"
          }`}
        >
          {value === id && (
            <motion.span
              layoutId="gallery-layout"
              transition={{ type: "spring", stiffness: 400, damping: 34 }}
              className="absolute inset-0 rounded-full bg-ink"
            />
          )}
          <Icon className="relative h-4 w-4" />
          <span className="relative">{label}</span>
        </button>
      ))}
    </div>
  );
}

/** Photos at their own shape, ranked across each row first (#1 #2 #3), then down. */
function FrameWall({ photos, onOpen }: { photos: Photo[]; onOpen: (i: number) => void }) {
  const columns = useColumnCount([2, 3, 4]);
  return (
    <div className="flex items-start gap-3 md:gap-4">
      {Array.from({ length: columns }, (_, c) => (
        <div key={c} className="flex min-w-0 flex-1 flex-col gap-3 md:gap-4">
          {photos.map((photo, i) =>
            i % columns === c ? (
              <Tile key={photo.id} photo={photo} i={i} delay={c * 0.06} onOpen={onOpen}>
                <Image
                  src={cloudinary(photo.url, "c_limit,w_900")}
                  alt={photoLabel(photo, i)}
                  width={900}
                  height={1200}
                  unoptimized
                  sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                  className="h-auto w-full transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]"
                />
              </Tile>
            ) : null,
          )}
        </div>
      ))}
    </div>
  );
}

/** Uniform square crops, centred on the subject by Cloudinary. */
function GridWall({ photos, onOpen }: { photos: Photo[]; onOpen: (i: number) => void }) {
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
      {photos.map((photo, i) => (
        <Tile key={photo.id} photo={photo} i={i} delay={(i % 4) * 0.05} onOpen={onOpen} className="aspect-square">
          <Image
            src={cloudinary(photo.url, "c_fill,g_auto,w_700,h_700")}
            alt={photoLabel(photo, i)}
            fill
            unoptimized
            sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
            className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.05]"
          />
        </Tile>
      ))}
    </div>
  );
}

function Tile({
  photo,
  i,
  delay,
  onOpen,
  className = "",
  children,
}: {
  photo: Photo;
  i: number;
  delay: number;
  onOpen: (i: number) => void;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <motion.button
      onClick={() => onOpen(i)}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-5% 0px" }}
      transition={{ duration: 0.8, delay, ease }}
      className={`group relative block w-full overflow-hidden rounded-[18px] bg-paper-2 md:rounded-[22px] ${className}`}
      aria-label={`Open photo: ${photoLabel(photo, i)}`}
    >
      {children}
      {photo.caption && (
        <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent p-3 pt-10 text-left text-xs font-medium text-white md:translate-y-2 md:p-4 md:pt-12 md:text-sm md:opacity-0 md:transition md:duration-500 md:group-hover:translate-y-0 md:group-hover:opacity-100">
          {photo.caption}
        </span>
      )}
    </motion.button>
  );
}

function Skeleton() {
  const heights = ["h-64", "h-80", "h-56", "h-72", "h-80", "h-60", "h-72", "h-56"];
  return (
    <div aria-label="Loading photos" className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
      {heights.map((h, i) => (
        <div key={i} className={`${h} animate-pulse rounded-[18px] bg-paper-2 md:rounded-[22px]`} />
      ))}
    </div>
  );
}

function Empty({ failed }: { failed: boolean }) {
  return (
    <div className="flex flex-col items-center rounded-[28px] border border-dashed border-ink/20 px-6 py-20 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-paper-2">
        <Camera className="h-6 w-6" />
      </span>
      <h2 className="mt-6 font-display text-2xl font-semibold uppercase tracking-[-0.03em]">
        {failed ? "Photos couldn't load" : "Photos coming soon"}
      </h2>
      <p className="mt-3 max-w-sm text-muted">
        {failed
          ? "Something went wrong fetching the gallery. Refresh the page to try again."
          : "We're picking the best shots from the floor. Check back soon — or come see it for yourself."}
      </p>
      <Link href="#trial" className="mt-8 rounded-full bg-red px-6 py-3 text-[15px] font-medium text-white transition-colors hover:bg-ink">
        Book a free trial
      </Link>
    </div>
  );
}
