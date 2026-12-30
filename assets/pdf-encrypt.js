/* Password-protects a PDF with AES-256 (PDF 2.0 / Acrobat X security, V5 R6). Needs pdf-lib and WebCrypto. */
(() => {
  const subtle = crypto.subtle;
  const enc = new TextEncoder();
  const cat = (...a) => { const n = a.reduce((s, x) => s + x.length, 0), o = new Uint8Array(n); let p = 0; for (const x of a) { o.set(x, p); p += x.length; } return o; };
  const rand = n => crypto.getRandomValues(new Uint8Array(n));
  const hex = b => Array.from(b, x => x.toString(16).padStart(2, '0')).join('');
  const sha = async (alg, d) => new Uint8Array(await subtle.digest(alg, d));

  async function cbc(key, iv, data, pad) {
    const k = await subtle.importKey('raw', key, 'AES-CBC', false, ['encrypt']);
    const out = new Uint8Array(await subtle.encrypt({ name: 'AES-CBC', iv }, k, data));
    return pad ? out : out.slice(0, data.length); // WebCrypto always pads; drop the extra block when the spec wants none
  }

  // Algorithm 2.B from ISO 32000-2.
  async function hash2B(pw, salt, udata) {
    let K = await sha('SHA-256', cat(pw, salt, udata)), E;
    for (let i = 0; ; i++) {
      const unit = cat(pw, K, udata), K1 = new Uint8Array(unit.length * 64);
      for (let j = 0; j < 64; j++) K1.set(unit, j * unit.length);
      E = await cbc(K.slice(0, 16), K.slice(16, 32), K1, false);
      let sum = 0; for (let j = 0; j < 16; j++) sum += E[j];
      K = await sha(['SHA-256', 'SHA-384', 'SHA-512'][sum % 3], E);
      if (i >= 63 && E[E.length - 1] <= i - 31) break;
    }
    return K.slice(0, 32);
  }

  const pwBytes = s => enc.encode((s || '').normalize('NFKC')).slice(0, 127);

  /* perms: { print, copy, modify, annotate } booleans. */
  async function encryptPdf(bytes, { userPassword, ownerPassword, perms = {} }) {
    const L = PDFLib;
    const doc = await L.PDFDocument.load(bytes, { updateMetadata: false });
    const ctx = doc.context;
    const fek = rand(32);
    const upw = pwBytes(userPassword), opw = pwBytes(ownerPassword || hex(rand(16)));

    const uvs = rand(8), uks = rand(8);
    const U = cat(await hash2B(upw, uvs, new Uint8Array(0)), uvs, uks);
    const UE = await cbc(await hash2B(upw, uks, new Uint8Array(0)), new Uint8Array(16), fek, false);
    const ovs = rand(8), oks = rand(8);
    const O = cat(await hash2B(opw, ovs, U), ovs, oks);
    const OE = await cbc(await hash2B(opw, oks, U), new Uint8Array(16), fek, false);

    let P = 0xFFFFF0C0 | 512; // reserved bits + accessibility always allowed
    if (perms.print) P |= 4 | 2048;
    if (perms.modify) P |= 8 | 1024;
    if (perms.copy) P |= 16;
    if (perms.annotate) P |= 32 | 256;
    P |= 0;
    const permsBlock = cat(new Uint8Array([P & 255, (P >>> 8) & 255, (P >>> 16) & 255, (P >>> 24) & 255, 255, 255, 255, 255]), enc.encode('Tadb'), rand(4));
    const Perms = await cbc(fek, new Uint8Array(16), permsBlock, false);

    const key = await subtle.importKey('raw', fek, 'AES-CBC', false, ['encrypt']);
    const encData = async d => { const iv = rand(16); return cat(iv, new Uint8Array(await subtle.encrypt({ name: 'AES-CBC', iv }, key, d))); };

    const jobs = [];
    const walk = (obj, set) => {
      if (obj instanceof L.PDFString || obj instanceof L.PDFHexString) {
        jobs.push(encData(obj.asBytes()).then(b => set(L.PDFHexString.of(hex(b)))));
      } else if (obj instanceof L.PDFDict) {
        for (const [k, v] of obj.entries()) walk(v, nv => obj.set(k, nv));
      } else if (obj instanceof L.PDFArray) {
        for (let i = 0; i < obj.size(); i++) walk(obj.get(i), nv => obj.set(i, nv));
      }
    };
    for (const [ref, obj] of ctx.enumerateIndirectObjects()) {
      if (obj instanceof L.PDFStream) {
        const type = obj.dict.get(L.PDFName.of('Type'));
        if (type === L.PDFName.of('XRef')) { ctx.delete(ref); continue; }
        walk(obj.dict, () => {});
        const data = obj.getContents();
        jobs.push(encData(data).then(b => ctx.assign(ref, L.PDFRawStream.of(obj.dict, b))));
      } else {
        walk(obj, nv => ctx.assign(ref, nv));
      }
    }
    await Promise.all(jobs);

    const H = b => L.PDFHexString.of(hex(b));
    const encDict = ctx.obj({
      Filter: 'Standard', V: 5, R: 6, Length: 256,
      CF: { StdCF: { AuthEvent: 'DocOpen', CFM: 'AESV3', Length: 32 } },
      StmF: 'StdCF', StrF: 'StdCF', EncryptMetadata: true, P,
    });
    encDict.set(L.PDFName.of('O'), H(O)); encDict.set(L.PDFName.of('U'), H(U));
    encDict.set(L.PDFName.of('OE'), H(OE)); encDict.set(L.PDFName.of('UE'), H(UE));
    encDict.set(L.PDFName.of('Perms'), H(Perms));
    ctx.trailerInfo.Encrypt = ctx.register(encDict);
    if (!ctx.trailerInfo.ID) { const id = H(rand(16)); ctx.trailerInfo.ID = ctx.obj([id, id]); }
    return doc.save({ useObjectStreams: false, updateFieldAppearances: false, addDefaultPage: false });
  }

  window.encryptPdf = encryptPdf;
})();
