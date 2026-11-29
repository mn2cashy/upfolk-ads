// usage: node scripts/stills.mjs <CompId> <scale> <sec,sec,...>   -> out/_working/stills/<CompId>_<sec>.png
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import path from 'node:path';
import fs from 'node:fs';

const [id, scaleArg, secs] = process.argv.slice(2);
const scale = parseFloat(scaleArg || '0.5');
const entry = path.resolve('src/index.ts');
const outDir = path.resolve('out/_working/stills');
fs.mkdirSync(outDir, {recursive: true});
const serveUrl = await bundle({entryPoint: entry, publicDir: path.resolve('public')});
const comp = await selectComposition({serveUrl, id});
for (const s of secs.split(',')) {
  const frame = Math.min(comp.durationInFrames - 1, Math.round(parseFloat(s) * comp.fps));
  await renderStill({composition: comp, serveUrl, output: path.join(outDir, `${id}_${s}.png`), frame, scale});
  console.log('still', id, s);
}
