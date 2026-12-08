/**
 * Image loader for next/image.
 * Unsplash photos are resized by Unsplash's own image CDN at exactly the width
 * the browser asks for (including 2x/3x for sharp screens), at high quality and
 * in AVIF/WebP where supported. Any other image is served as it is.
 */
const DEFAULT_QUALITY = 90;

export default function imageLoader({ src, width, quality }) {
  if (!src.startsWith('https://images.unsplash.com/')) return src;

  const url = new URL(src);
  url.searchParams.set('w', String(width));
  url.searchParams.set('q', String(quality || DEFAULT_QUALITY));
  url.searchParams.set('auto', 'format');
  url.searchParams.set('fit', url.searchParams.get('fit') || 'crop');
  return url.toString();
}
