// Exercise 4: read JSON without crashing on a missing file or broken JSON.
import { readFile } from 'node:fs/promises';

async function readJson(path) {
  try {
    return { ok: true, value: JSON.parse(await readFile(new URL(path, import.meta.url), 'utf8')) };
  } catch (error) {
    // ENOENT = the file is missing; SyntaxError = it exists but is not valid JSON.
    const reason = error.code === 'ENOENT' ? 'file not found' : `invalid JSON (${error.name})`;
    return { ok: false, reason };
  }
}

for (const path of ['../students.json', './missing.json', './broken.json']) {
  const result = await readJson(path);
  console.info(path.padEnd(18), result.ok ? `ok, ${result.value.length} items` : `failed: ${result.reason}`);
}
