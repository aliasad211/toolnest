/* Background removal in the browser with transformers.js and MODNet (Apache-2.0, about 25 MB).
   The model downloads once from Hugging Face and is then cached by the browser. Images never leave the device.
   (BiRefNet was tried for objects but runs out of memory in the browser at its fixed 1024 px size.) */
// transformers.js 4.4.0 (Apache-2.0) from jsDelivr, pinned to an exact version.
import { pipeline, env, RawImage } from 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.4.0/dist/transformers.min.js';

env.allowLocalModels = false;
// WebGPU gave broken masks in testing (on a real AMD GPU too), so the CPU (WebAssembly) path is used: slower but correct.
const MODELS = {
  fast: { id: 'Xenova/modnet', dtype: 'fp32', device: 'wasm' },
};
const cache = {};


function loader(kind, onProgress) {
  if (!cache[kind]) {
    const m = MODELS[kind], files = {};
    cache[kind] = pipeline('background-removal', m.id, {
      device: m.device, dtype: m.dtype,
      progress_callback: p => {
        if (p.status === 'progress' && p.total) {
          files[p.file] = [p.loaded, p.total];
          const all = Object.values(files), got = all.reduce((s, f) => s + f[0], 0), tot = all.reduce((s, f) => s + f[1], 0);
          onProgress && onProgress(got / tot, tot);
        }
      },
    }).catch(err => { delete cache[kind]; throw err; });
  }
  return cache[kind];
}

/* Returns a canvas the same size as `canvas` whose alpha channel is the subject mask (opaque = keep). */
export async function subjectMask(canvas, kind = 'fast', onProgress) {
  const seg = await loader(kind, onProgress);
  // The models work at 512–1024 px, so a smaller copy is enough and much faster.
  const s = Math.min(1, 1600 / Math.max(canvas.width, canvas.height));
  let input = canvas;
  if (s < 1) { input = document.createElement('canvas'); input.width = Math.round(canvas.width * s); input.height = Math.round(canvas.height * s); const x = input.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(canvas, 0, 0, input.width, input.height); }
  const out = await seg(RawImage.fromCanvas(input));
  const small = (Array.isArray(out) ? out[0] : out).toCanvas();
  const mask = document.createElement('canvas'); mask.width = canvas.width; mask.height = canvas.height;
  const mx = mask.getContext('2d'); mx.imageSmoothingQuality = 'high';
  mx.drawImage(small, 0, 0, mask.width, mask.height);
  return mask;
}

/* Keeps the subject of `canvas` using `mask`, returns a new transparent canvas. */
export function cutout(canvas, mask) {
  const c = document.createElement('canvas'); c.width = canvas.width; c.height = canvas.height;
  const x = c.getContext('2d');
  x.drawImage(mask, 0, 0);
  x.globalCompositeOperation = 'source-in';
  x.drawImage(canvas, 0, 0);
  return c;
}
