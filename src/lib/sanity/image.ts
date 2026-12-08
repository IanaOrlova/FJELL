// Посилання на картинки через CDN Sanity (формат, ширина, crop і hotspot)
import { createImageUrlBuilder } from '@sanity/image-url';
import { sanityClient } from 'sanity:client';
import type { SanityImageData } from './types';

const builder = createImageUrlBuilder(sanityClient);

/** Ширини для srcset; більше за 2560 не віддаємо */
const WIDTHS = [320, 480, 640, 768, 1024, 1280, 1536, 1920, 2560];

/** Розміри картинки з урахуванням crop, який клієнт задав у Studio */
export function imageSize(image: SanityImageData) {
  const dims = image.asset?.metadata?.dimensions;
  if (!dims) return { width: undefined, height: undefined };
  const crop = image.crop ?? { top: 0, bottom: 0, left: 0, right: 0 };
  return {
    width: Math.round(dims.width * (1 - crop.left - crop.right)),
    height: Math.round(dims.height * (1 - crop.top - crop.bottom)),
  };
}

/**
 * srcset: ширини не більші за оригінал. auto=format — CDN сам віддає avif, webp або jpg
 * залежно від того, що підтримує браузер (заміна <picture> з кількома source).
 */
export function imageSrcset(image: SanityImageData) {
  const { width = 2560 } = imageSize(image);
  const widths = WIDTHS.filter((w) => w < width);
  widths.push(Math.min(width, 2560));
  return widths.map((w) => `${builder.image(image).width(w).auto('format').quality(80).url()} ${w}w`).join(', ');
}

/** Звичайне посилання (src, og:image) */
export function imageUrl(image: SanityImageData, width = 1600) {
  return builder.image(image).width(width).format('jpg').quality(80).url();
}

/** object-position з hotspot, щоб точка фокуса лишалася в кадрі при object-fit: cover */
export function imagePosition(image: SanityImageData) {
  if (!image.hotspot) return undefined;
  const crop = image.crop ?? { top: 0, bottom: 0, left: 0, right: 0 };
  const x = (image.hotspot.x - crop.left) / (1 - crop.left - crop.right);
  const y = (image.hotspot.y - crop.top) / (1 - crop.top - crop.bottom);
  return `${(x * 100).toFixed(1)}% ${(y * 100).toFixed(1)}%`;
}
