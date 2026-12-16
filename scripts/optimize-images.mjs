/**
 * Converts the screenshots in src/assets to WebP at a display-appropriate size.
 *
 * Usage:
 *   node scripts/optimize-images.mjs            # convert and remove originals
 *   node scripts/optimize-images.mjs --keep     # keep the original files
 *
 * Originals remain recoverable from git history.
 */
import { readdir, unlink, stat } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ASSETS_DIR = path.resolve('src/assets');
const MAX_WIDTH = 1600;
const PORTRAIT_MAX_WIDTH = 900;
const QUALITY = 84;
const KEEP_ORIGINALS = process.argv.includes('--keep');

const IMAGE_PATTERN = /\.(jpe?g|png)$/i;

const kb = (bytes) => `${(bytes / 1024).toFixed(0)} KB`;

async function run() {
  const files = (await readdir(ASSETS_DIR)).filter((file) =>
    IMAGE_PATTERN.test(file)
  );

  if (files.length === 0) {
    console.log('No images found in src/assets.');
    return;
  }

  let beforeTotal = 0;
  let afterTotal = 0;

  for (const file of files) {
    const input = path.join(ASSETS_DIR, file);
    const output = path.join(
      ASSETS_DIR,
      `${path.parse(file).name}.webp`
    );

    const inputSize = (await stat(input)).size;
    const metadata = await sharp(input).metadata();
    const targetWidth = file.startsWith('profile-pic')
      ? PORTRAIT_MAX_WIDTH
      : MAX_WIDTH;

    await sharp(input)
      .resize({
        width: Math.min(metadata.width, targetWidth),
        withoutEnlargement: true,
      })
      .webp({ quality: QUALITY })
      .toFile(output);

    const outputSize = (await stat(output)).size;
    beforeTotal += inputSize;
    afterTotal += outputSize;

    console.log(
      `${file.padEnd(34)} ${kb(inputSize).padStart(8)} -> ${kb(
        outputSize
      ).padStart(8)}`
    );

    if (!KEEP_ORIGINALS) {
      await unlink(input);
    }
  }

  console.log(
    `\nTotal: ${(beforeTotal / 1024 / 1024).toFixed(2)} MB -> ${(
      afterTotal /
      1024 /
      1024
    ).toFixed(2)} MB (${Math.round(
      (1 - afterTotal / beforeTotal) * 100
    )}% smaller)`
  );
}

run().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
