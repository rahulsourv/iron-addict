"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { Reorder, useDragControls } from "motion/react";
import {
  ArrowDown,
  ArrowUp,
  Check,
  Eye,
  EyeOff,
  GripVertical,
  ImagePlus,
  LoaderCircle,
  Trash2,
  TriangleAlert,
} from "lucide-react";
import { adminRequest, ApiError } from "@/lib/adminAuth";
import { cloudinaryThumb } from "@/lib/cloudinary";

export type GalleryImage = {
  id: string;
  url: string;
  alt: string;
  caption: string;
  position: number;
  isPublished: boolean;
  size: number;
};

type Upload = { id: string; name: string; status: "uploading" | "error"; message?: string };

const ACCEPTED = ["image/jpeg", "image/png", "image/webp", "image/avif"];
const MAX_BYTES = 8 * 1024 * 1024;
const MAX_EDGE = 2400;

/** Shrinks big phone photos before upload so they go up fast and stay under the size limit. */
async function prepare(file: File): Promise<Blob> {
  if (file.size < 1.5 * 1024 * 1024 || file.type === "image/avif") return file;
  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, MAX_EDGE / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.86));
    return blob && blob.size < file.size ? blob : file;
  } catch {
    return file;
  }
}

export default function GalleryManager({ onSignedOut }: { onSignedOut: () => void }) {
  const [images, setImages] = useState<GalleryImage[] | null>(null);
  const [storageReady, setStorageReady] = useState(true);
  const [uploads, setUploads] = useState<Upload[]>([]);
  const [dragging, setDragging] = useState(false);
  const [orderState, setOrderState] = useState<"idle" | "saving" | "saved">("idle");
  const [error, setError] = useState<string | null>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  const latest = useRef<GalleryImage[]>([]);
  const savedOrder = useRef("");

  const fail = useCallback(
    (err: unknown) => {
      if (err instanceof ApiError && err.status === 401) onSignedOut();
      else setError(err instanceof Error ? err.message : "Something went wrong. Try again.");
    },
    [onSignedOut],
  );

  const show = useCallback((list: GalleryImage[]) => {
    latest.current = list;
    savedOrder.current = list.map((image) => image.id).join();
    setImages(list);
  }, []);

  const load = useCallback(async () => {
    try {
      const data = await adminRequest<{ storageConfigured: boolean; images: GalleryImage[] }>("/admin/gallery");
      setStorageReady(data.storageConfigured);
      show(data.images);
    } catch (err) {
      fail(err);
    }
  }, [fail, show]);

  useEffect(() => {
    // Fetch on mount; state updates happen after the request resolves.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void load();
  }, [load]);

  // ---------- Upload ----------
  async function uploadFiles(files: File[]) {
    setError(null);
    for (const file of files) {
      const id = `${file.name}-${crypto.randomUUID()}`;
      if (!ACCEPTED.includes(file.type)) {
        setUploads((u) => [...u, { id, name: file.name, status: "error", message: "Only JPG, PNG, WebP or AVIF" }]);
        continue;
      }
      setUploads((u) => [...u, { id, name: file.name, status: "uploading" }]);
      try {
        const body = await prepare(file);
        if (body.size > MAX_BYTES) throw new ApiError(413, "PAYLOAD_TOO_LARGE", "Bigger than 8 MB");
        const image = await adminRequest<GalleryImage>("/admin/gallery", {
          method: "POST",
          headers: { "Content-Type": body.type || file.type },
          body,
        });
        show([...latest.current, image]);
        setUploads((u) => u.filter((item) => item.id !== id));
      } catch (err) {
        if (err instanceof ApiError && err.status === 401) return onSignedOut();
        const message = err instanceof Error ? err.message : "Upload failed";
        setUploads((u) => u.map((item) => (item.id === id ? { ...item, status: "error", message } : item)));
      }
    }
  }

  function onDrop(event: React.DragEvent) {
    event.preventDefault();
    setDragging(false);
    void uploadFiles([...event.dataTransfer.files]);
  }

  // ---------- Ranking ----------
  async function saveOrder() {
    const list = latest.current;
    const order = list.map((image) => image.id).join();
    if (order === savedOrder.current) return;
    setOrderState("saving");
    try {
      const saved = await adminRequest<GalleryImage[]>("/admin/gallery/order", {
        method: "PUT",
        body: JSON.stringify({ ids: list.map((image) => image.id) }),
      });
      show(saved);
      setOrderState("saved");
      setTimeout(() => setOrderState("idle"), 1500);
    } catch (err) {
      setOrderState("idle");
      fail(err);
      void load();
    }
  }

  function reorder(list: GalleryImage[]) {
    latest.current = list;
    setImages(list);
  }

  function move(index: number, by: number) {
    const list = [...latest.current];
    const [item] = list.splice(index, 1);
    list.splice(index + by, 0, item);
    reorder(list);
    void saveOrder();
  }

  // ---------- Per-photo edits ----------
  async function update(id: string, changes: Partial<Pick<GalleryImage, "caption" | "alt" | "isPublished">>) {
    try {
      const image = await adminRequest<GalleryImage>(`/admin/gallery/${id}`, {
        method: "PATCH",
        body: JSON.stringify(changes),
      });
      show(latest.current.map((item) => (item.id === id ? image : item)));
    } catch (err) {
      fail(err);
    }
  }

  async function remove(id: string) {
    if (!window.confirm("Delete this photo from the gallery? This also removes it from Cloudinary.")) return;
    try {
      await adminRequest(`/admin/gallery/${id}`, { method: "DELETE" });
      show(latest.current.filter((item) => item.id !== id));
    } catch (err) {
      fail(err);
    }
  }

  const visibleCount = images?.filter((image) => image.isPublished).length ?? 0;

  return (
    <section className="mt-8">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2 className="font-display text-lg font-semibold">Gallery</h2>
          <p className="text-sm text-muted">
            {images ? `${images.length} photos · ${visibleCount} shown on the website` : "Loading photos…"}
          </p>
        </div>
        <p className="h-5 text-sm text-muted" aria-live="polite">
          {orderState === "saving" && "Saving order…"}
          {orderState === "saved" && (
            <span className="inline-flex items-center gap-1 text-ink">
              <Check className="h-4 w-4" /> Order saved
            </span>
          )}
        </p>
      </div>

      {!storageReady && (
        <p className="mt-4 flex items-start gap-2 rounded-2xl bg-hv/20 px-4 py-3 text-sm">
          <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" />
          Cloudinary isn&apos;t set up on the backend, so uploads won&apos;t work yet.
        </p>
      )}
      {error && (
        <p className="mt-4 flex items-start justify-between gap-3 rounded-2xl bg-red/10 px-4 py-3 text-sm text-red">
          {error}
          <button onClick={() => setError(null)} className="shrink-0 underline">
            Dismiss
          </button>
        </p>
      )}

      {/* Drop zone */}
      <div
        role="button"
        tabIndex={0}
        onClick={() => fileInput.current?.click()}
        onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && fileInput.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        className={`mt-4 flex cursor-pointer flex-col items-center justify-center rounded-[28px] border-2 border-dashed px-6 py-10 text-center transition ${
          dragging ? "border-red bg-red/5" : "border-line bg-card hover:border-ink/30"
        }`}
      >
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ink text-white">
          <ImagePlus className="h-5 w-5" />
        </span>
        <p className="mt-3 font-medium">
          <span className="hidden sm:inline">Drag photos here or </span>
          <span className="text-red underline underline-offset-4">choose from your device</span>
        </p>
        <p className="mt-1 text-xs text-muted">JPG, PNG, WebP or AVIF · several at once · large photos are resized</p>
        <input
          ref={fileInput}
          type="file"
          accept={ACCEPTED.join(",")}
          multiple
          hidden
          onChange={(e) => {
            void uploadFiles([...(e.target.files ?? [])]);
            e.target.value = "";
          }}
        />
      </div>

      {uploads.length > 0 && (
        <ul className="mt-3 space-y-2">
          {uploads.map((upload) => (
            <li
              key={upload.id}
              className="flex items-center justify-between gap-3 rounded-2xl border border-line bg-card px-4 py-2.5 text-sm"
            >
              <span className="flex min-w-0 items-center gap-2">
                {upload.status === "uploading" ? (
                  <LoaderCircle className="h-4 w-4 shrink-0 animate-spin" />
                ) : (
                  <TriangleAlert className="h-4 w-4 shrink-0 text-red" />
                )}
                <span className="truncate">{upload.name}</span>
              </span>
              {upload.status === "error" && (
                <span className="flex shrink-0 items-center gap-3 text-red">
                  {upload.message}
                  <button
                    onClick={() => setUploads((u) => u.filter((item) => item.id !== upload.id))}
                    className="text-muted underline"
                  >
                    Clear
                  </button>
                </span>
              )}
            </li>
          ))}
        </ul>
      )}

      {/* Ranked list */}
      {images && images.length > 0 && (
        <>
          <p className="mt-6 text-sm text-muted">
            Drag <GripVertical className="inline h-4 w-4 align-text-bottom" /> to rank photos — #1 shows first on
            the website.
          </p>
          <Reorder.Group axis="y" values={images} onReorder={reorder} className="mt-3 space-y-2">
            {images.map((image, index) => (
              <PhotoRow
                key={image.id}
                image={image}
                rank={index + 1}
                isFirst={index === 0}
                isLast={index === images.length - 1}
                onDragEnd={() => void saveOrder()}
                onMove={(by) => move(index, by)}
                onUpdate={(changes) => update(image.id, changes)}
                onRemove={() => remove(image.id)}
              />
            ))}
          </Reorder.Group>
        </>
      )}
      {images && images.length === 0 && uploads.length === 0 && (
        <p className="mt-6 text-center text-sm text-muted">No photos yet — add the first ones above.</p>
      )}
    </section>
  );
}

function PhotoRow({
  image,
  rank,
  isFirst,
  isLast,
  onDragEnd,
  onMove,
  onUpdate,
  onRemove,
}: {
  image: GalleryImage;
  rank: number;
  isFirst: boolean;
  isLast: boolean;
  onDragEnd: () => void;
  onMove: (by: number) => void;
  onUpdate: (changes: Partial<Pick<GalleryImage, "caption" | "isPublished">>) => void;
  onRemove: () => void;
}) {
  const controls = useDragControls();
  const [caption, setCaption] = useState(image.caption);

  return (
    <Reorder.Item
      value={image}
      dragListener={false}
      dragControls={controls}
      onDragEnd={onDragEnd}
      whileDrag={{ scale: 1.02, boxShadow: "0 20px 40px -20px rgba(17,17,17,0.35)" }}
      className={`flex select-none items-center gap-2 rounded-2xl border border-line bg-card p-2 sm:gap-3 ${
        image.isPublished ? "" : "opacity-60"
      }`}
    >
      <button
        aria-label={`Drag to move photo ${rank}`}
        onPointerDown={(e) => controls.start(e)}
        className="flex h-10 w-7 shrink-0 cursor-grab touch-none items-center justify-center text-muted active:cursor-grabbing"
      >
        <GripVertical className="h-5 w-5" />
      </button>
      <span className="w-7 shrink-0 text-center font-display text-sm font-semibold tabular-nums">#{rank}</span>
      <Image
        src={cloudinaryThumb(image.url, 160)}
        alt={image.alt || image.caption || `Gallery photo ${rank}`}
        width={56}
        height={56}
        unoptimized
        draggable={false}
        className="h-14 w-14 shrink-0 rounded-xl object-cover"
      />
      <input
        value={caption}
        maxLength={200}
        placeholder="Add a caption"
        onChange={(e) => setCaption(e.target.value)}
        onBlur={() => caption.trim() !== image.caption && onUpdate({ caption: caption.trim() })}
        onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()}
        className="min-w-0 flex-1 rounded-xl border border-transparent bg-transparent px-2 py-2 text-sm outline-none transition hover:border-line focus:border-ink focus:bg-white"
      />
      <div className="flex shrink-0 items-center">
        <IconButton label="Move up" disabled={isFirst} onClick={() => onMove(-1)} className="hidden sm:flex">
          <ArrowUp className="h-4 w-4" />
        </IconButton>
        <IconButton label="Move down" disabled={isLast} onClick={() => onMove(1)} className="hidden sm:flex">
          <ArrowDown className="h-4 w-4" />
        </IconButton>
        <IconButton
          label={image.isPublished ? "Hide from website" : "Show on website"}
          onClick={() => onUpdate({ isPublished: !image.isPublished })}
        >
          {image.isPublished ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
        </IconButton>
        <IconButton label="Delete photo" onClick={onRemove} className="hover:text-red">
          <Trash2 className="h-4 w-4" />
        </IconButton>
      </div>
    </Reorder.Item>
  );
}

function IconButton({
  label,
  onClick,
  disabled,
  className = "",
  children,
}: {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <button
      aria-label={label}
      title={label}
      onClick={onClick}
      disabled={disabled}
      className={`flex h-9 w-9 items-center justify-center rounded-full text-muted transition hover:bg-paper-2 hover:text-ink disabled:pointer-events-none disabled:opacity-30 ${className}`}
    >
      {children}
    </button>
  );
}
