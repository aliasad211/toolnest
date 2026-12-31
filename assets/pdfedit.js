/* Page editor shared by Sign PDF and Edit PDF (needs pdf.js and pdf-lib on the page).
   Shows one page at a time and lets the user place, move, resize and delete items on it.
   Item positions are PDF points, measured from the top-left corner of the page as it is seen. */

/* Visual (what the reader shows) to PDF coordinates, for pages with /Rotate. */
function pageMapper(page) {
  const b = page.getCropBox(), r = ((page.getRotation().angle % 360) + 360) % 360;
  const vw = r % 180 ? b.height : b.width, vh = r % 180 ? b.width : b.height;
  const to = (vx, vy) => r === 90 ? [b.x + b.width - vy, b.y + vx] : r === 180 ? [b.x + b.width - vx, b.y + b.height - vy] : r === 270 ? [b.x + vy, b.y + b.height - vx] : [b.x + vx, b.y + vy];
  return { vw, vh, r, to };
}

const PE_FONT = 'Helvetica, Arial, sans-serif';
const PE_LINE = 1.2;          // line height used on screen and in the PDF
const PE_BASE = 0.946;        // first baseline, as a share of the font size (Arial/Helvetica metrics)
const winAnsiOk = s => /^[\x20-\x7E\u00A0-\u00FF\n]*$/.test(s);

class PdfPageEditor {
  constructor(el, opts = {}) {
    this.el = el; this.opts = opts; this.items = []; this.page = 0; this.sel = null; this.nextId = 1;
    el.classList.add('pe');
    el.innerHTML = `<div class="pe-nav">
        <button type="button" class="pe-btn pe-prev" aria-label="Previous page">${svgIcon('chevron-left', 18)}</button>
        <span class="pe-num" aria-live="polite"></span>
        <button type="button" class="pe-btn pe-next" aria-label="Next page">${svgIcon('chevron-right', 18)}</button>
      </div>
      <div class="pe-stage"><canvas class="pe-canvas"></canvas><div class="pe-layer"></div></div>`;
    this.canvas = el.querySelector('.pe-canvas');
    this.layer = el.querySelector('.pe-layer');
    this.stage = el.querySelector('.pe-stage');
    el.querySelector('.pe-prev').onclick = () => this.page > 0 && this.show(this.page - 1);
    el.querySelector('.pe-next').onclick = () => this.page < this.count - 1 && this.show(this.page + 1);
    this.layer.addEventListener('pointerdown', e => this.down(e));
    this.layer.addEventListener('pointermove', e => this.move(e));
    this.layer.addEventListener('pointerup', e => this.up(e));
    this.layer.addEventListener('pointercancel', e => this.up(e));
    this.layer.addEventListener('input', e => {
      const it = this.byEl(e.target); if (!it) return;
      it.text = e.target.closest('.pe-text').innerText.replace(/\n$/, '');
      this.measure(it);
    });
    this.layer.addEventListener('focusin', e => { const it = this.byEl(e.target); if (it) this.select(it); });
    this.stage.addEventListener('pointerdown', e => { if (e.target === this.layer || e.target === this.canvas) this.select(null); });
    addEventListener('keydown', e => {
      if (!this.sel || !this.el.isConnected) return;
      if ((e.key === 'Delete' || e.key === 'Backspace') && !e.target.closest('.pe-text, input, textarea, select')) { e.preventDefault(); this.remove(this.sel); }
    });
    let t; addEventListener('resize', () => { clearTimeout(t); t = setTimeout(() => this.pdf && this.show(this.page), 200); });
  }

  async load(bytes) {
    this.pdf = await pdfjsLib.getDocument({ data: bytes.slice(0) }).promise;
    this.count = this.pdf.numPages; this.items = []; this.sel = null;
    await this.show(0);
  }

  async show(i) {
    this.page = i;
    const p = await this.pdf.getPage(i + 1);
    const v1 = p.getViewport({ scale: 1 });
    this.vw = v1.width; this.vh = v1.height;
    const cssW = Math.min(this.el.clientWidth || 760, 820);
    this.k = cssW / this.vw;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const vp = p.getViewport({ scale: this.k * dpr });
    if (this.task) this.task.cancel();
    const c = this.canvas;
    c.width = Math.round(vp.width); c.height = Math.round(vp.height);
    c.style.width = cssW + 'px'; c.style.height = Math.round(this.vh * this.k) + 'px';
    this.stage.style.width = cssW + 'px';
    this.task = p.render({ canvasContext: c.getContext('2d'), viewport: vp });
    try { await this.task.promise; } catch (err) { if (err && err.name === 'RenderingCancelledException') return; throw err; }
    this.el.querySelector('.pe-num').textContent = `Page ${i + 1} of ${this.count}`;
    this.el.querySelector('.pe-prev').disabled = i === 0;
    this.el.querySelector('.pe-next').disabled = i === this.count - 1;
    this.draw();
    this.opts.onPage && this.opts.onPage(i);
  }

  /* Adds an item to the current page. Without x/y it goes in the middle. */
  add(item) {
    const it = { id: this.nextId++, page: this.page, ...item };
    if (it.type === 'text') { it.size = it.size || 14; it.color = it.color || '#111111'; it.w = it.h = 0; }
    if (it.w && it.w > this.vw * 0.9) { const s = this.vw * 0.9 / it.w; it.w *= s; it.h *= s; }
    if (it.x == null) {
      it.x = (this.vw - (it.w || 120)) / 2; it.y = (this.vh - (it.h || 20)) / 2;
      // Step new items down a little so they do not land exactly on top of each other.
      while (this.items.some(o => o.page === it.page && Math.abs(o.x - it.x) < 4 && Math.abs(o.y - it.y) < 4)) { it.x += 14; it.y += 22; }
      it.x = Math.min(it.x, Math.max(0, this.vw - (it.w || 60))); it.y = Math.min(it.y, Math.max(0, this.vh - (it.h || 20)));
    }
    this.items.push(it);
    this.draw();
    if (it.type === 'text') this.measure(it);
    this.select(it);
    const node = this.elOf(it), r = node.getBoundingClientRect();
    if (r.top < 80 || r.bottom > innerHeight - 20) node.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    if (it.type === 'text') { const t = this.elOf(it).querySelector('.pe-text'); t.focus({ preventScroll: true }); document.getSelection().selectAllChildren(t); }
    return it;
  }

  remove(it) {
    this.items = this.items.filter(x => x !== it);
    if (this.sel === it) this.sel = null;
    this.draw(); this.opts.onSelect && this.opts.onSelect(null); this.changed();
  }

  update(it, props) {
    Object.assign(it, props);
    const el = this.elOf(it); if (el) this.style(it, el);
    if (it.type === 'text') this.measure(it);
    this.changed();
  }

  select(it) {
    this.sel = it;
    [...this.layer.children].forEach(d => d.classList.toggle('on', !!it && +d.dataset.id === it.id));
    this.opts.onSelect && this.opts.onSelect(it);
  }

  changed() { this.opts.onChange && this.opts.onChange(this.items); }
  elOf(it) { return this.layer.querySelector(`[data-id="${it.id}"]`); }
  byEl(node) { const d = node.closest && node.closest('.pe-item'); return d ? this.items.find(x => x.id === +d.dataset.id) : null; }

  draw() {
    this.layer.innerHTML = '';
    for (const it of this.items.filter(x => x.page === this.page)) {
      const d = document.createElement('div');
      d.className = 'pe-item pe-' + it.type + (this.sel === it ? ' on' : '');
      d.dataset.id = it.id;
      if (it.type === 'image') d.innerHTML = `<img src="${it.src}" alt="" draggable="false">`;
      if (it.type === 'text') { d.innerHTML = '<div class="pe-text" contenteditable="true" spellcheck="false"></div>'; d.firstChild.innerText = it.text || ''; }
      d.insertAdjacentHTML('beforeend', `<span class="pe-grip" title="Drag to move">${svgIcon('move', 14)}</span><button type="button" class="pe-del" aria-label="Remove">${svgIcon('trash-2', 14)}</button><span class="pe-rs" title="Drag to resize"></span>`);
      this.style(it, d);
      this.layer.appendChild(d);
    }
  }

  style(it, d) {
    const k = this.k;
    d.style.left = it.x * k + 'px'; d.style.top = it.y * k + 'px';
    if (it.type === 'text') {
      const t = d.querySelector('.pe-text');
      t.style.font = `${it.bold ? 700 : 400} ${it.size * k}px/${PE_LINE} ${PE_FONT}`;
      t.style.color = it.color;
      d.style.width = d.style.height = '';
    } else {
      d.style.width = it.w * k + 'px'; d.style.height = it.h * k + 'px';
      if (it.type === 'rect') d.style.background = it.color || '#ffffff';
    }
  }

  measure(it) {
    const d = this.elOf(it); if (!d) return;
    it.w = d.offsetWidth / this.k; it.h = d.offsetHeight / this.k;
    this.changed();
  }

  point(e) { const r = this.layer.getBoundingClientRect(); return { x: (e.clientX - r.left) / this.k, y: (e.clientY - r.top) / this.k }; }

  down(e) {
    const del = e.target.closest('.pe-del');
    const it = this.byEl(e.target); if (!it) return;
    if (del) { e.preventDefault(); this.remove(it); return; }
    const editingText = e.target.closest('.pe-text') && this.sel === it;
    this.select(it);
    if (editingText) return;               // let the user place the caret
    const mode = e.target.closest('.pe-rs') ? 'size' : 'move';
    e.preventDefault();
    if (document.activeElement && document.activeElement.blur && !this.elOf(it).contains(document.activeElement)) document.activeElement.blur();
    this.layer.setPointerCapture(e.pointerId);
    this.drag = { it, mode, p: this.point(e), start: { x: it.x, y: it.y, w: it.w, h: it.h, size: it.size } };
  }

  move(e) {
    const d = this.drag; if (!d) return;
    const p = this.point(e), dx = p.x - d.p.x, dy = p.y - d.p.y, it = d.it, s = d.start;
    if (Math.abs(dx) + Math.abs(dy) > 1) d.moved = true;
    if (d.mode === 'move') {
      it.x = Math.min(this.vw - Math.min(it.w, this.vw), Math.max(0, s.x + dx));
      it.y = Math.min(this.vh - Math.min(it.h, this.vh), Math.max(0, s.y + dy));
    } else if (it.type === 'text') {
      const f = Math.max(0.2, (s.h + dy) / s.h);
      it.size = Math.min(144, Math.max(5, Math.round(s.size * f * 2) / 2));
    } else if (it.keepRatio) {
      const w = Math.min(this.vw - it.x, Math.max(12, s.w + dx));
      it.w = w; it.h = w * s.h / s.w;
    } else {
      it.w = Math.min(this.vw - it.x, Math.max(6, s.w + dx));
      it.h = Math.min(this.vh - it.y, Math.max(4, s.h + dy));
    }
    this.style(it, this.elOf(it));
    if (it.type === 'text') this.measure(it);
  }

  up() {
    const d = this.drag; if (!d) return;
    this.drag = null;
    if (d.it.type === 'text' && !d.moved && d.mode === 'move') {
      const t = this.elOf(d.it).querySelector('.pe-text'); t.focus();
    }
    this.opts.onSelect && this.opts.onSelect(d.it);
    this.changed();
  }

  /* Draws every item into a pdf-lib document. */
  async apply(doc) {
    if (!this.sizes) await this.readSizes();
    const fonts = {}, images = new Map();
    const font = async bold => fonts[bold] || (fonts[bold] = await doc.embedFont(bold ? PDFLib.StandardFonts.HelveticaBold : PDFLib.StandardFonts.Helvetica));
    const png = async src => {
      if (!images.has(src)) images.set(src, await doc.embedPng(await (await fetch(src)).arrayBuffer()));
      return images.get(src);
    };
    for (const it of this.items) {
      const page = doc.getPage(it.page), m = pageMapper(page);
      const sx = m.vw / this.pageSize(it.page).w, sy = m.vh / this.pageSize(it.page).h;
      const x = it.x * sx, y = it.y * sy, w = it.w * sx, h = it.h * sy;
      const rot = PDFLib.degrees(m.r);
      if (it.type === 'rect') {
        const [px, py] = m.to(x, m.vh - y - h);
        page.drawRectangle({ x: px, y: py, width: w, height: h, color: hexRgb(it.color || '#ffffff'), rotate: rot });
      } else if (it.type === 'image') {
        const [px, py] = m.to(x, m.vh - y - h);
        page.drawImage(await png(it.src), { x: px, y: py, width: w, height: h, rotate: rot });
      } else if (it.type === 'text' && it.text && it.text.trim()) {
        if (winAnsiOk(it.text)) {
          const f = await font(!!it.bold), size = it.size * sy;
          it.text.split('\n').forEach((line, i) => {
            const [px, py] = m.to(x, m.vh - (y + size * PE_BASE + i * size * PE_LINE));
            if (line) page.drawText(line, { x: px, y: py, size, font: f, color: hexRgb(it.color), rotate: rot });
          });
        } else {
          const [px, py] = m.to(x, m.vh - y - h);
          page.drawImage(await png(textToPng(it)), { x: px, y: py, width: w, height: h, rotate: rot });
        }
      }
    }
  }

  pageSize(i) { return this.sizes ? this.sizes[i] : { w: this.vw, h: this.vh }; }

  /* Page sizes for every page, so items on pages other than the one on screen export correctly. */
  async readSizes() {
    this.sizes = [];
    for (let i = 1; i <= this.count; i++) { const v = (await this.pdf.getPage(i)).getViewport({ scale: 1 }); this.sizes.push({ w: v.width, h: v.height }); }
  }
}

function hexRgb(hex) {
  const n = parseInt(hex.replace('#', ''), 16);
  return PDFLib.rgb((n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255);
}

/* Text in any language (Urdu too) as a sharp PNG, for text the standard PDF font cannot show. */
function textToPng(it) {
  const S = 4, size = it.size * S, lines = it.text.split('\n');
  const c = document.createElement('canvas'), x = c.getContext('2d');
  const font = `${it.bold ? 700 : 400} ${size}px ${PE_FONT}, "Noto Nastaliq Urdu", "Noto Naskh Arabic", sans-serif`;
  x.font = font;
  c.width = Math.max(1, Math.ceil(it.w * S)); c.height = Math.max(1, Math.ceil(it.h * S));
  x.font = font; x.fillStyle = it.color; x.textBaseline = 'alphabetic';
  const rtl = /[\u0600-\u06FF]/.test(it.text);
  if (rtl) { x.direction = 'rtl'; x.textAlign = 'right'; }
  lines.forEach((l, i) => x.fillText(l, rtl ? c.width : 0, size * PE_BASE + i * size * PE_LINE));
  return c.toDataURL('image/png');
}

/* Crops transparent or white space around a drawing and returns a PNG data URL. */
function trimCanvas(src, pad = 6) {
  const w = src.width, h = src.height, d = src.getContext('2d').getImageData(0, 0, w, h).data;
  let x1 = w, y1 = h, x2 = -1, y2 = -1;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    if (d[(y * w + x) * 4 + 3] > 16) { if (x < x1) x1 = x; if (x > x2) x2 = x; if (y < y1) y1 = y; if (y > y2) y2 = y; }
  }
  if (x2 < 0) return null;
  x1 = Math.max(0, x1 - pad); y1 = Math.max(0, y1 - pad); x2 = Math.min(w - 1, x2 + pad); y2 = Math.min(h - 1, y2 + pad);
  const c = document.createElement('canvas'); c.width = x2 - x1 + 1; c.height = y2 - y1 + 1;
  c.getContext('2d').drawImage(src, x1, y1, c.width, c.height, 0, 0, c.width, c.height);
  return { src: c.toDataURL('image/png'), w: c.width, h: c.height };
}
