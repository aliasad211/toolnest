/* Shared image helpers: high-quality resize, export, blur, pixelate, crop box and region editor. */

function newCanvas(w, h) { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; }

function srcSize(src) { return { w: src.naturalWidth || src.videoWidth || src.width, h: src.naturalHeight || src.videoHeight || src.height }; }

/* Draws any image or canvas into a new canvas of its own size. */
function toCanvas(src) {
  const { w, h } = srcSize(src);
  const c = newCanvas(w, h);
  c.getContext('2d').drawImage(src, 0, 0);
  return c;
}

/* Resizes in halving steps so small results stay sharp instead of jagged. */
function hqResize(src, w, h) {
  w = Math.max(1, Math.round(w)); h = Math.max(1, Math.round(h));
  let cur = src, { w: cw, h: ch } = srcSize(src);
  while (cw / 2 >= w * 1.05 && ch / 2 >= h * 1.05) {
    const c = newCanvas(cw / 2, ch / 2), x = c.getContext('2d');
    x.imageSmoothingQuality = 'high';
    x.drawImage(cur, 0, 0, c.width, c.height);
    cur = c; cw = c.width; ch = c.height;
  }
  const out = newCanvas(w, h), x = out.getContext('2d');
  x.imageSmoothingQuality = 'high';
  x.drawImage(cur, 0, 0, w, h);
  return out;
}

const EXT = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' };

/* JPG has no transparency, so fill the background first. */
function exportCanvas(canvas, type, quality = 0.92, bg = '#ffffff') {
  let c = canvas;
  if (type === 'image/jpeg') {
    c = newCanvas(canvas.width, canvas.height);
    const x = c.getContext('2d');
    x.fillStyle = bg; x.fillRect(0, 0, c.width, c.height);
    x.drawImage(canvas, 0, 0);
  }
  return new Promise(r => c.toBlob(r, type, quality));
}

const webpSupported = (() => { const c = newCanvas(1, 1); return c.toDataURL('image/webp').startsWith('data:image/webp'); })();

function typeOfFile(f) { return EXT[f.type] ? f.type : (/\.png$/i.test(f.name) ? 'image/png' : /\.webp$/i.test(f.name) ? 'image/webp' : 'image/jpeg'); }

/* Three passes of box blur look like a Gaussian blur. Works in place on RGBA data. */
function boxBlurData(data, w, h, r) {
  r = Math.round(r); if (r < 1) return;
  const tmp = new Uint8ClampedArray(data.length), div = 2 * r + 1;
  const pass = (src, dst, len, lines, step, lineStep) => {
    for (let l = 0; l < lines; l++) {
      const base = l * lineStep;
      let s0 = 0, s1 = 0, s2 = 0, s3 = 0;
      for (let i = -r; i <= r; i++) {
        const k = base + Math.min(len - 1, Math.max(0, i)) * step;
        s0 += src[k]; s1 += src[k + 1]; s2 += src[k + 2]; s3 += src[k + 3];
      }
      for (let i = 0; i < len; i++) {
        const o = base + i * step;
        dst[o] = s0 / div; dst[o + 1] = s1 / div; dst[o + 2] = s2 / div; dst[o + 3] = s3 / div;
        const a = base + Math.min(len - 1, i + r + 1) * step, b = base + Math.max(0, i - r) * step;
        s0 += src[a] - src[b]; s1 += src[a + 1] - src[b + 1]; s2 += src[a + 2] - src[b + 2]; s3 += src[a + 3] - src[b + 3];
      }
    }
  };
  for (let p = 0; p < 3; p++) {
    pass(data, tmp, w, h, 4, w * 4);
    pass(tmp, data, h, w, w * 4, 4);
  }
}

/* Blurs one rectangle of a canvas. Big radii are done on a smaller copy, which is much faster and looks the same. */
function blurRegion(canvas, x, y, w, h, r) {
  const ctx = canvas.getContext('2d');
  x = Math.max(0, Math.floor(x)); y = Math.max(0, Math.floor(y));
  w = Math.min(canvas.width - x, Math.ceil(w)); h = Math.min(canvas.height - y, Math.ceil(h));
  if (w < 1 || h < 1 || r < 0.5) return;
  const pad = Math.ceil(r * 2);
  const px = Math.max(0, x - pad), py = Math.max(0, y - pad);
  const pw = Math.min(canvas.width, x + w + pad) - px, ph = Math.min(canvas.height, y + h + pad) - py;
  const f = r > 12 ? 12 / r : 1;
  const small = newCanvas(pw * f, ph * f), sx = small.getContext('2d');
  sx.imageSmoothingQuality = 'high';
  sx.drawImage(canvas, px, py, pw, ph, 0, 0, small.width, small.height);
  const id = sx.getImageData(0, 0, small.width, small.height);
  boxBlurData(id.data, small.width, small.height, Math.max(1, r * f));
  sx.putImageData(id, 0, 0);
  ctx.save();
  ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(small, 0, 0, small.width, small.height, px, py, pw, ph);
  ctx.restore();
}

function pixelateRegion(canvas, x, y, w, h, block) {
  const ctx = canvas.getContext('2d');
  x = Math.max(0, Math.floor(x)); y = Math.max(0, Math.floor(y));
  w = Math.min(canvas.width - x, Math.ceil(w)); h = Math.min(canvas.height - y, Math.ceil(h));
  if (w < 1 || h < 1) return;
  block = Math.max(2, Math.round(block));
  const small = newCanvas(Math.max(1, w / block), Math.max(1, h / block)), sx = small.getContext('2d');
  sx.imageSmoothingQuality = 'medium';
  sx.drawImage(canvas, x, y, w, h, 0, 0, small.width, small.height);
  ctx.save();
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(small, 0, 0, small.width, small.height, x, y, w, h);
  ctx.restore();
}

/* Shows a canvas inside a stage element and converts pointer positions to image pixels. */
class Stage {
  constructor(el) {
    this.el = el;
    el.classList.add('stage');
    this.view = document.createElement('canvas');
    this.view.className = 'stage-view';
    el.innerHTML = '';
    el.appendChild(this.view);
  }
  show(src, maxSide = 1400) {
    const { w, h } = srcSize(src);
    const s = Math.min(1, maxSide / Math.max(w, h));
    this.imgW = w; this.imgH = h;
    this.view.width = Math.round(w * s); this.view.height = Math.round(h * s);
    const x = this.view.getContext('2d');
    x.imageSmoothingQuality = 'high';
    x.clearRect(0, 0, this.view.width, this.view.height);
    x.drawImage(src, 0, 0, this.view.width, this.view.height);
  }
  toImage(e) {
    const r = this.view.getBoundingClientRect();
    return {
      x: Math.min(this.imgW, Math.max(0, (e.clientX - r.left) / r.width * this.imgW)),
      y: Math.min(this.imgH, Math.max(0, (e.clientY - r.top) / r.height * this.imgH)),
    };
  }
  pct(v, total) { return (v / total * 100) + '%'; }
  place(div, r) {
    div.style.left = this.pct(r.x, this.imgW); div.style.top = this.pct(r.y, this.imgH);
    div.style.width = this.pct(r.w, this.imgW); div.style.height = this.pct(r.h, this.imgH);
  }
}

/* Drag to draw rectangles, drag a rectangle to move it, ✕ to remove it. Coordinates are in image pixels. */
class RegionEditor extends Stage {
  constructor(el, onChange) {
    super(el);
    this.rects = []; this.onChange = onChange || (() => {});
    this.layer = document.createElement('div'); this.layer.className = 'regions';
    el.appendChild(this.layer);
    el.addEventListener('pointerdown', e => this.down(e));
    el.addEventListener('pointermove', e => this.move(e));
    el.addEventListener('pointerup', e => this.up(e));
    el.addEventListener('pointercancel', e => this.up(e));
  }
  setRects(r) { this.rects = r.map(o => ({ ...o })); this.draw(); }
  draw() {
    this.layer.innerHTML = '';
    this.rects.forEach((r, i) => {
      const d = document.createElement('div');
      d.className = 'region' + (r.auto ? ' auto' : '');
      d.dataset.i = i;
      d.innerHTML = '<button type="button" aria-label="Remove this area">✕</button>';
      this.place(d, r);
      this.layer.appendChild(d);
    });
  }
  down(e) {
    if (!this.imgW) return;
    const btn = e.target.closest('.region button');
    if (btn) { this.rects.splice(+btn.parentNode.dataset.i, 1); this.draw(); this.onChange(this.rects); return; }
    const p = this.toImage(e);
    const reg = e.target.closest('.region');
    this.el.setPointerCapture(e.pointerId);
    if (reg) { const r = this.rects[+reg.dataset.i]; this.drag = { mode: 'move', r, dx: p.x - r.x, dy: p.y - r.y }; }
    else { const r = { x: p.x, y: p.y, w: 0, h: 0 }; this.rects.push(r); this.drag = { mode: 'new', r, ox: p.x, oy: p.y }; this.draw(); }
    e.preventDefault();
  }
  move(e) {
    if (!this.drag) return;
    const p = this.toImage(e), d = this.drag, r = d.r;
    if (d.mode === 'move') {
      r.x = Math.min(this.imgW - r.w, Math.max(0, p.x - d.dx));
      r.y = Math.min(this.imgH - r.h, Math.max(0, p.y - d.dy));
    } else {
      r.x = Math.min(d.ox, p.x); r.y = Math.min(d.oy, p.y);
      r.w = Math.abs(p.x - d.ox); r.h = Math.abs(p.y - d.oy);
    }
    const div = this.layer.children[this.rects.indexOf(r)];
    if (div) this.place(div, r);
  }
  up() {
    if (!this.drag) return;
    const r = this.drag.r; this.drag = null;
    const min = Math.max(this.imgW, this.imgH) * 0.01;
    if (r.w < min || r.h < min) this.rects.splice(this.rects.indexOf(r), 1);
    this.draw(); this.onChange(this.rects);
  }
}

/* A crop rectangle with handles. aspect = width / height, or 0 for free. */
class CropBox extends Stage {
  constructor(el, onChange) {
    super(el);
    this.onChange = onChange || (() => {});
    this.aspect = 0;
    this.sel = document.createElement('div'); this.sel.className = 'crop-sel';
    this.sel.innerHTML = ['nw', 'n', 'ne', 'e', 'se', 's', 'sw', 'w'].map(h => `<span class="h ${h}" data-h="${h}"></span>`).join('');
    el.appendChild(this.sel);
    el.addEventListener('pointerdown', e => this.down(e));
    el.addEventListener('pointermove', e => this.move(e));
    el.addEventListener('pointerup', () => { this.drag = null; });
    el.addEventListener('pointercancel', () => { this.drag = null; });
  }
  load(src) { this.show(src); this.reset(); }
  reset() {
    const W = this.imgW, H = this.imgH;
    let w = W * 0.8, h = H * 0.8;
    if (this.aspect) { if (w / h > this.aspect) w = h * this.aspect; else h = w / this.aspect; }
    this.set({ x: (W - w) / 2, y: (H - h) / 2, w, h });
  }
  setAspect(a) { this.aspect = a || 0; this.el.classList.toggle('locked', !!this.aspect); if (this.imgW) this.reset(); }
  set(r) {
    const W = this.imgW, H = this.imgH;
    r.w = Math.min(W, Math.max(4, r.w)); r.h = Math.min(H, Math.max(4, r.h));
    r.x = Math.min(W - r.w, Math.max(0, r.x)); r.y = Math.min(H - r.h, Math.max(0, r.y));
    this.r = r; this.place(this.sel, r); this.onChange(this.get());
  }
  get() { const r = this.r; return { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.w), h: Math.round(r.h) }; }
  down(e) {
    if (!this.imgW) return;
    const p = this.toImage(e), h = e.target.dataset.h;
    this.el.setPointerCapture(e.pointerId);
    e.preventDefault();
    if (h) this.drag = { mode: h, start: { ...this.r }, p };
    else if (e.target === this.sel) this.drag = { mode: 'move', start: { ...this.r }, p };
    else { this.drag = { mode: 'se', start: { x: p.x, y: p.y, w: 1, h: 1 }, p }; this.set({ x: p.x, y: p.y, w: 4, h: 4 }); }
  }
  move(e) {
    const d = this.drag; if (!d) return;
    const p = this.toImage(e), s = d.start, dx = p.x - d.p.x, dy = p.y - d.p.y;
    if (d.mode === 'move') { this.set({ x: s.x + dx, y: s.y + dy, w: s.w, h: s.h }); return; }
    let x1 = s.x, y1 = s.y, x2 = s.x + s.w, y2 = s.y + s.h;
    if (d.mode.includes('w')) x1 = Math.min(x2 - 4, Math.max(0, s.x + dx));
    if (d.mode.includes('e')) x2 = Math.max(x1 + 4, Math.min(this.imgW, x2 + dx));
    if (d.mode.includes('n')) y1 = Math.min(y2 - 4, Math.max(0, s.y + dy));
    if (d.mode.includes('s')) y2 = Math.max(y1 + 4, Math.min(this.imgH, y2 + dy));
    let w = x2 - x1, h = y2 - y1;
    if (this.aspect) {
      // Corner handles only: keep the opposite corner fixed.
      if (w / h > this.aspect) h = w / this.aspect; else w = h * this.aspect;
      const maxW = d.mode.includes('w') ? s.x + s.w : this.imgW - s.x;
      const maxH = d.mode.includes('n') ? s.y + s.h : this.imgH - s.y;
      if (w > maxW) { w = maxW; h = w / this.aspect; }
      if (h > maxH) { h = maxH; w = h * this.aspect; }
      x1 = d.mode.includes('w') ? s.x + s.w - w : s.x;
      y1 = d.mode.includes('n') ? s.y + s.h - h : s.y;
    }
    this.set({ x: x1, y: y1, w, h });
  }
}

/* Puts several blobs into one ZIP (needs jszip.min.js on the page). */
async function zipBlobs(entries, zipName) {
  const zip = new JSZip(), used = new Set();
  for (const e of entries) {
    let n = e.name, i = 2;
    while (used.has(n)) n = e.name.replace(/(\.[^.]+)?$/, `-${i++}$1`);
    used.add(n);
    zip.file(n, e.blob);
  }
  downloadBlob(await zip.generateAsync({ type: 'blob' }), zipName);
}

/* Blur / pixelate / black-out effect used by Blur Image and Face Blur. Strength 1–100 is relative to image size,
   so a small preview and the full-size export look the same. rects are scaled by k. */
function effectCanvas(c, effect, strength) {
  const big = Math.max(c.width, c.height), out = toCanvas(c);
  if (effect === 'pixelate') pixelateRegion(out, 0, 0, out.width, out.height, Math.max(3, strength / 100 * 0.05 * big));
  else if (effect === 'black') { const x = out.getContext('2d'); x.fillStyle = '#111'; x.fillRect(0, 0, out.width, out.height); }
  else blurRegion(out, 0, 0, out.width, out.height, Math.max(1, strength / 100 * 0.035 * big));
  return out;
}
function regionPath(x, rects, k, oval) {
  x.beginPath();
  for (const q of rects) {
    const rx = q.w * k / 2, ry = q.h * k / 2, cx = q.x * k + rx, cy = q.y * k + ry;
    if (oval) { x.moveTo(cx + rx, cy); x.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2); }
    else x.rect(q.x * k, q.y * k, q.w * k, q.h * k);
  }
}
function applyEffect(c, rects, { mode = 'areas', effect = 'blur', strength = 50, oval = false, k = 1 }) {
  const x = c.getContext('2d');
  if (mode !== 'all' && !rects.length) { if (mode === 'except') x.drawImage(effectCanvas(c, effect, strength), 0, 0); return c; }
  const fx = effectCanvas(c, effect, strength);
  if (mode === 'all') { x.drawImage(fx, 0, 0); return c; }
  if (mode === 'areas') { x.save(); regionPath(x, rects, k, oval); x.clip(); x.drawImage(fx, 0, 0); x.restore(); return c; }
  const orig = toCanvas(c);
  x.drawImage(fx, 0, 0);
  x.save(); regionPath(x, rects, k, oval); x.clip(); x.drawImage(orig, 0, 0); x.restore();
  return c;
}
