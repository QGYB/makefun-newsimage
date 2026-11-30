// Copy the entry image to the output directory and verify its SHA-256 digest.
import { createHash } from 'node:crypto';
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const sourcePath = new URL('./entry.png', import.meta.url);
const destinationPath = join(outputDir, 'entry.png');

try {
  mkdirSync(outputDir, { recursive: true });
  copyFileSync(sourcePath, destinationPath);

  // Read both files after copying so the check covers the bytes on disk.
  const source = readFileSync(sourcePath);
  const destination = readFileSync(destinationPath);
  const sourceHash = createHash('sha256').update(source).digest('hex');
  const destinationHash = createHash('sha256').update(destination).digest('hex');

  if (sourceHash !== destinationHash) {
    throw new Error(`SHA-256 mismatch for ${destinationPath}: expected ${sourceHash}, got ${destinationHash}`);
  }

  console.log(`wrote ${destinationPath} (${destination.length} bytes, sha256 ${destinationHash})`);
} catch (error) {
  console.error(`Could not copy and verify entry.png: ${error instanceof Error ? error.message : String(error)}`);
  process.exitCode = 1;
}
