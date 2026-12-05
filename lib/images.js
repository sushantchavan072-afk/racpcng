import fs from 'node:fs';
import path from 'node:path';

/** True when public/images/<src> exists. Server-only; refuses absolute paths and "..". */
export function imageExists(src) {
  if (!src || src.startsWith('/') || src.includes('..')) return false;
  return fs.existsSync(path.join(process.cwd(), 'public', 'images', src));
}
