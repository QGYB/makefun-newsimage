import { createHash } from 'node:crypto';
import { copyFile, mkdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';

const source = new URL('./entry.png', import.meta.url);
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const destination = join(outputDirectory, 'entry.png');

async function sha256(file: string | URL): Promise<string> {
  return createHash('sha256').update(await readFile(file)).digest('hex');
}

const sourceHash = await sha256(source);
await mkdir(outputDirectory, { recursive: true });
await copyFile(source, destination);
const destinationHash = await sha256(destination);

if (sourceHash !== destinationHash) {
  throw new Error('SHA-256 mismatch after copying entry.png');
}

console.log(`Verified entry.png (SHA-256 ${destinationHash})`);
