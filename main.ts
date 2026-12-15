// The Product Photo Prompt Formula — make.fun entry.
// Node 22, standard library only. Writes the entry (a fill-in
// formula plus one filled example, under 120 words and within
// the 1-780 character gate) to $MAKEFUN_OUTPUT_DIR/entry.txt,
// or /output/entry.txt in the grader. Every photographic
// decision is a named slot a seller can swap without touching
// the rest: product, angle, background, light, lens, style,
// props. The example fills each slot for one small product so
// the template reads as copy-paste, not theory.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = [
  'FORMULA: Studio photo of [PRODUCT: item, material, color,',
  'size cue], centered, [ANGLE: straight-on/45-degree/top-down],',
  'on [BACKGROUND: seamless matte color, soft contact shadow],',
  '[LIGHT: big softbox upper-left, white fill card right, no',
  'harsh speculars], [LENS: 85mm, f/8, focus on front label],',
  '[STYLE: true color, crisp edges, wide negative space],',
  'props [NONE/one scale prop]; no hands, text, or watermark;',
  'square crop.',
  'EXAMPLE: Studio photo of a matte sage ceramic mug, 350 ml,',
  'centered, 45-degree, on seamless warm ivory, soft contact',
  'shadow, big softbox upper-left, white fill card right, no',
  'harsh speculars, 85mm, f/8, focus on front rim, true color,',
  'crisp edges, wide negative space, props none; no hands,',
  'text, or watermark; square crop.',
].join('\n');

// Gate guard, checked before writing: 1-780 characters, under
// 120 words, not only white space, no padding a judge would
// have to trim — exactly what the sealed scorer accepts.
const chars = [...entry].length;
const words = entry.split(/\s+/).filter(Boolean).length;
if (
  chars < 1 ||
  chars > 780 ||
  words >= 120 ||
  entry.trim() === '' ||
  entry !== entry.trim()
) {
  throw new Error(
    `entry must be 1-780 chars and under 120 words, ` +
      `got ${chars} chars and ${words} words`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, 'entry.txt');
writeFileSync(outFile, entry + '\n', 'utf8');

const written = readFileSync(outFile, 'utf8');
if (written !== entry + '\n') {
  throw new Error('entry.txt verification failed after write');
}
console.log(`wrote ${outFile}: ${chars} chars, ${words} words`);
