/**
 * Adds a Cloudinary delivery transformation to an image URL, e.g.
 * `c_limit,w_900` → resized on Cloudinary's CDN, served as AVIF/WebP when the
 * browser supports it. Non-Cloudinary URLs pass through unchanged.
 */
export function cloudinary(url: string, transform: string) {
  return url.includes("/image/upload/")
    ? url.replace("/image/upload/", `/image/upload/${transform},f_auto,q_auto/`)
    : url;
}

/** Square crop focused on the interesting part of the photo. */
export const cloudinaryThumb = (url: string, size: number) => cloudinary(url, `c_fill,g_auto,w_${size},h_${size}`);
