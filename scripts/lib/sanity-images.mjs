// Підготовка та завантаження картинок у Sanity за правилами навички figma-images:
// ширина = ширина шару × 2, але не більше за оригінал і не більше 2560; фото — JPG, з прозорістю — PNG.
import sharp from 'sharp';

const MAX_WIDTH = 2560;

/**
 * @param {string} file — шлях до вихідного файлу
 * @param {number} layerWidth — ширина шару в макеті (px)
 * @param {{ keepAlpha?: boolean }} [options]
 */
export async function prepareImage(file, layerWidth, { keepAlpha = false } = {}) {
  const image = sharp(file);
  const { width = 0 } = await image.metadata();
  const targetWidth = Math.min(layerWidth * 2, width, MAX_WIDTH);
  const resized = image.resize({ width: targetWidth, withoutEnlargement: true });
  const buffer = keepAlpha
    ? await resized.png({ compressionLevel: 9 }).toBuffer()
    : await resized.flatten({ background: '#ffffff' }).jpeg({ quality: 85, mozjpeg: true }).toBuffer();
  return { buffer, width: targetWidth, sourceWidth: width, ext: keepAlpha ? 'png' : 'jpg' };
}

/**
 * Завантажує файл у Sanity і повертає значення для поля типу image.
 * @param {import('@sanity/client').SanityClient} client
 * @param {{ file: string, layerWidth: number, filename: string, alt?: string, hotspot?: { x: number, y: number } }} spec
 */
export async function uploadImage(client, { file, layerWidth, filename, alt, hotspot }) {
  const prepared = await prepareImage(file, layerWidth);
  const asset = await client.assets.upload('image', prepared.buffer, {
    filename: `${filename}.${prepared.ext}`,
  });
  console.log(
    `  ${filename}: шар ${layerWidth}px → ${prepared.width}px (оригінал ${prepared.sourceWidth}px)` +
      (prepared.sourceWidth < layerWidth * 2 ? ' ⚠ оригінал менший за x2' : ''),
  );
  return {
    _type: 'image',
    asset: { _type: 'reference', _ref: asset._id },
    ...(alt ? { alt } : {}),
    ...(hotspot ? { hotspot: { _type: 'sanity.imageHotspot', ...hotspot, width: 1, height: 1 } } : {}),
  };
}
