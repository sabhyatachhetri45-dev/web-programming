// Exercise 3: list the files in a folder with their sizes.
import { readdir, stat } from 'node:fs/promises';

const folder = new URL('../', import.meta.url);

const names = await readdir(folder);
for (const name of names.sort()) {
  const info = await stat(new URL(name, folder));
  // Folders like node_modules are skipped: only files have a meaningful size here.
  if (info.isFile()) {
    console.info(`${name.padEnd(18)} ${String(info.size).padStart(6)} bytes`);
  }
}
