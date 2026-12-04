"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { API_URL } from "@/lib/adminAuth";

export type Photo = { id: string; url: string; alt: string; caption: string };
export type GalleryStatus = "loading" | "ready" | "error";

// Kept for the life of the tab, so moving between the home page and /gallery
// shows the photos straight away instead of loading them again.
let cache: Photo[] | null = null;

/** Published photos, in the order the admin ranked them at /admin. */
export function useGalleryPhotos() {
  const [photos, setPhotos] = useState<Photo[]>(cache ?? []);
  const [status, setStatus] = useState<GalleryStatus>(cache ? "ready" : "loading");

  useEffect(() => {
    const controller = new AbortController();
    fetch(`${API_URL}/api/v1/gallery`, { signal: controller.signal })
      .then((response) => response.json())
      .then((body) => {
        if (!body?.success || !Array.isArray(body.data)) throw new Error("Unexpected gallery response");
        cache = body.data as Photo[];
        setPhotos(cache);
        setStatus("ready");
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        console.warn("Gallery unavailable:", error);
        if (!cache) setStatus("error");
      });
    return () => controller.abort();
  }, []);

  return { photos, status };
}

export const photoLabel = (photo: Photo, i: number) => photo.alt || photo.caption || `Iron Addicts gym photo ${i + 1}`;

/**
 * Number of columns for the current viewport: `[base, md, lg]`.
 * Renders `base` on the server and during hydration.
 */
export function useColumnCount([base, md, lg]: [number, number, number]) {
  return useSyncExternalStore(
    (onChange) => {
      window.addEventListener("resize", onChange);
      return () => window.removeEventListener("resize", onChange);
    },
    () => (window.matchMedia("(min-width: 1024px)").matches ? lg : window.matchMedia("(min-width: 768px)").matches ? md : base),
    () => base,
  );
}
