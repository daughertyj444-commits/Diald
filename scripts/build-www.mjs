// Builds the www/ folder that the iPhone app bundles.
// The website on GitHub Pages serves the same files straight from the repo root,
// so there is one codebase: edit index.html, then run `npm run sync` for the iPhone app.
import {cpSync, mkdirSync, readFileSync, rmSync, writeFileSync, existsSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {dirname, join} from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'www');
rmSync(out, {recursive: true, force: true});
mkdirSync(out, {recursive: true});

for (const f of ['config.js', 'manifest.webmanifest', 'privacy.html', 'icons']) {
  const src = join(root, f);
  if (existsSync(src)) cpSync(src, join(out, f), {recursive: true});
}

// Capacitor's JavaScript runtime, so the page can talk to native plugins such as Apple Health.
const core = join(root, 'node_modules/@capacitor/core/dist/capacitor.js');
if (!existsSync(core)) {
  console.error('Missing node_modules. Run `npm install` first.');
  process.exit(1);
}
cpSync(core, join(out, 'capacitor.js'));

// Same index.html as the website, with the Capacitor runtime loaded first.
let html = readFileSync(join(root, 'index.html'), 'utf8');
const tag = '<script src="config.js"></script>';
if (!html.includes(tag)) {
  console.error('Could not find the config.js script tag in index.html.');
  process.exit(1);
}
html = html.replace(tag, '<script src="capacitor.js"></script>\n' + tag);
writeFileSync(join(out, 'index.html'), html);
console.log('Built www/ for the iPhone app.');
