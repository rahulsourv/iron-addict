"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { cloudinary, cloudinaryThumb } from "@/lib/cloudinary";
import { photoLabel, type Photo } from "@/lib/gallery";

const ease = [0.16, 1, 0.3, 1] as const;

/** Full-screen photo viewer: arrows, swipe, Esc, and a thumbnail strip to jump around. */
export default function GalleryLightbox({
  photos,
  index,
  onChange,
}: {
  photos: Photo[];
  index: number | null;
  onChange: (index: number | null) => void;
}) {
  const isOpen = index !== null;
  const strip = useRef<HTMLDivElement>(null);
  const go = useCallback(
    (by: number) => index !== null && onChange((index + by + photos.length) % photos.length),
    [index, onChange, photos.length],
  );

  useEffect(() => {
    if (!isOpen) return;
    window.__lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onChange(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      window.__lenis?.start();
    };
  }, [isOpen, go, onChange]);

  // Keep the current thumbnail in view as the viewer moves through the photos.
  useEffect(() => {
    if (index === null) return;
    strip.current
      ?.querySelector<HTMLElement>(`[data-index="${index}"]`)
      ?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }, [index]);

  const photo = index !== null ? photos[index] : null;

  return (
    <AnimatePresence>
      {photo && index !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[100] flex flex-col bg-ink/95 text-white backdrop-blur-sm"
          onClick={() => onChange(null)}
        >
          <div className="flex items-center justify-between px-4 py-4 md:px-8">
            <span className="text-sm tabular-nums text-white/60">
              {index + 1} / {photos.length}
            </span>
            <button
              onClick={() => onChange(null)}
              aria-label="Close"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 transition hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 md:px-20">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={photo.id}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.35, ease }}
                drag={photos.length > 1 ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.4}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -60) go(1);
                  else if (info.offset.x > 60) go(-1);
                }}
                onClick={(e) => e.stopPropagation()}
                className="flex h-full max-h-full w-full items-center justify-center"
              >
                <Image
                  src={cloudinary(photo.url, "c_limit,w_2000")}
                  alt={photoLabel(photo, index)}
                  width={2000}
                  height={1500}
                  unoptimized
                  draggable={false}
                  className="max-h-full w-auto max-w-full rounded-[16px] object-contain"
                />
              </motion.div>
            </AnimatePresence>

            {photos.length > 1 && (
              <>
                <NavButton side="left" onClick={() => go(-1)} />
                <NavButton side="right" onClick={() => go(1)} />
              </>
            )}
          </div>

          <div onClick={(e) => e.stopPropagation()} className="pb-4">
            <p className="min-h-14 px-6 pt-4 pb-3 text-center text-sm text-white/80 md:text-base">{photo.caption}</p>
            {photos.length > 1 && (
              <div ref={strip} className="flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] md:justify-center md:px-8">
                {photos.map((p, i) => (
                  <button
                    key={p.id}
                    data-index={i}
                    onClick={() => onChange(i)}
                    aria-label={`Show photo ${i + 1}`}
                    aria-current={i === index}
                    className={`relative h-14 w-14 shrink-0 overflow-hidden rounded-[10px] transition duration-300 md:h-16 md:w-16 ${
                      i === index ? "opacity-100 ring-2 ring-white ring-offset-2 ring-offset-ink" : "opacity-40 hover:opacity-80"
                    }`}
                  >
                    <Image src={cloudinaryThumb(p.url, 160)} alt="" fill unoptimized sizes="64px" className="object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function NavButton({ side, onClick }: { side: "left" | "right"; onClick: () => void }) {
  const Icon = side === "left" ? ChevronLeft : ChevronRight;
  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      aria-label={side === "left" ? "Previous photo" : "Next photo"}
      className={`absolute top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 transition hover:bg-white/20 md:flex ${
        side === "left" ? "left-5" : "right-5"
      }`}
    >
      <Icon className="h-6 w-6" />
    </button>
  );
}
