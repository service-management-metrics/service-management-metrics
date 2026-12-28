// Minify the stylesheets that Vite copies from static/ into the build as they
// are (the Lily themes and the site's own CSS). CSS under _app/ is Vite's own
// and already minified.
//
//   node scripts/optimize-build.mjs [build-directory]
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { transform } from 'lightningcss';

const root = process.argv[2] ?? 'build';

const files = readdirSync(root).map((name) => join(root, name));
for (const directory of ['assets', 'themes']) {
  const path = join(root, directory);
  if (existsSync(path)) {
    files.push(...readdirSync(path, { recursive: true }).map((name) => join(path, name)));
  }
}

let count = 0;
let before = 0;
let after = 0;
for (const file of files.filter((name) => name.endsWith('.css'))) {
  const source = readFileSync(file);
  const { code } = transform({ filename: file, code: source, minify: true });
  writeFileSync(file, code);
  count += 1;
  before += source.length;
  after += code.length;
}
console.log(`optimize-build: minified ${count} stylesheets, ${before} -> ${after} bytes`);
