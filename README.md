# Toolnest – free online tools website

Plain HTML/CSS/JS. No build step, no database. Every tool runs in the visitor's browser,
so the server only serves static files.

## Run on your computer

```bash
cd ~/toolkaro
python3 -m http.server 8765
# open http://localhost:8765
```

(Opening the files by double-click does not work for PDF and video tools. Use a server.)

## Files

| Path | What it is |
|---|---|
| `index.html` | Home page; tool cards come from the `TOOLS` list in `assets/common.js` |
| PDF tools | `merge-pdf`, `split-pdf`, `compress-pdf`, `rotate-pdf`, `pdf-to-image`, `image-to-pdf`, `pdf-watermark`, `add-page-numbers-pdf`, `protect-pdf`, `pdf-to-text`, `edit-pdf`, `sign-pdf`, `organize-pdf`, `crop-pdf`, `unlock-pdf` (qpdf), `grayscale-pdf`, `ocr-pdf` (Tesseract) (pdf-lib, pdf.js) |
| Image tools | `image-compressor`, `image-resizer`, `crop-image`, `jpg-to-png`, `png-to-jpg`, `webp-converter`, `image-watermark`, `blur-image`, `face-blur`, `image-color-picker`, `favicon-generator`, `image-to-base64`, `add-film-grain` |
| AI image tools | `background-remover`, `passport-photo-maker`, `image-to-text` (Urdu/English OCR) |
| `ai-image-metadata-remover.html`, `video-metadata-remover.html` | AI/C2PA/EXIF cleaners (ffmpeg.wasm for video) |
| `word-counter.html`, `sample-size-calculator.html` | Student / research tools |
| `about/privacy/terms/contact.html` | Pages AdSense needs |
| `assets/imgkit.js` | Shared image code: resize, blur, crop box, region editor |
| `assets/pdf-encrypt.js` | AES-256 PDF password protection |
| `assets/pdfedit.js` | Page editor for Sign PDF and Edit PDF: place, move and resize text, images and signatures |
| `assets/bgremove.js` | Background removal (transformers.js) |
| `assets/fonts/` | Inter and Inter Tight (SIL OFL), Latin only, served locally |
| `favicon.ico`, `favicon.svg`, `apple-touch-icon.png`, `icon-512.png` | Site icons (green logo) |
| `assets/vendor/` | Libraries stored locally (pdf-lib, pdf.js, JSZip, exifr, ffmpeg, tesseract + Urdu/English data, MediaPipe face detector, qpdf for Unlock PDF) |

### Downloaded at run time (not stored here)

- Background remover and passport photo: the AI models load once from huggingface.co
  (MODNet, Apache-2.0, ~25 MB); transformers.js 4.4.0 and the ONNX runtime load from cdn.jsdelivr.net.
  (transformers.js is not stored here: GitHub's secret scanner flags a false "API key" in its minified file.)
  The browser caches them. Users' photos are never uploaded.
- Everything else works with only the files in this folder, fonts included (no Google Fonts request).

## Add a new tool

1. Copy an existing tool page (for example `word-counter.html`) and rename it.
2. Change `<title>` (keep it under 60 characters), the meta description, the `<h1>`, the tool box and the script.
3. Add one line to `TOOLS` in `assets/common.js`, so it shows on the home page and in "Related tools".
4. Add the URL to `sitemap.xml`.

The newer tool pages were generated from one template (header, ad slots, FAQ and JSON-LD schema),
so each page already has a canonical link and FAQ structured data for Google.

## Before going live

- The site is live on Vercel at https://toolnest-pk.vercel.app (each push to `main` deploys).
  After buying a domain, replace that address everywhere (canonical links, `sitemap.xml`, `robots.txt`):
  `grep -rl toolnest-pk.vercel.app --include=*.html --include=*.xml --include=*.txt . | xargs sed -i '' 's/toolnest-pk.vercel.app/YOUR-DOMAIN.com/g'`
- Put your real email in `contact.html`.
- To rename the site, change `SITE_NAME` and the logo in `assets/common.js`, and "Toolnest" in each page `<title>`.

## AdSense

1. After approval, paste the AdSense `<script>` tag where each page says
   `<!-- Google AdSense: paste your AdSense <script> tag here -->`.
2. Put ad units (`<ins class="adsbygoogle">…`) inside the `<div class="ad-slot">` blocks.
   On tool pages the slots are below the tool and below the article, so the tool is the first thing people see.
3. Put your publisher line in `ads.txt`.

## Deploy to the Hostinger VPS (nginx)

```bash
rsync -avz ~/toolkaro/ root@YOUR_VPS_IP:/var/www/toolnest/
```

nginx server block:

```nginx
server {
    server_name yourdomain.com www.yourdomain.com;
    root /var/www/toolnest;
    index index.html;
    location / { try_files $uri $uri.html $uri/ =404; }
    location ~* \.wasm$ { types { application/wasm wasm; } expires 30d; }
    location /assets/ { expires 7d; }
    gzip on;
    gzip_types text/css application/javascript application/wasm;
}
```

Then `certbot --nginx -d yourdomain.com` for HTTPS.
Cloudflare Pages also works (free). Note that its single-file limit is 25 MB and the ffmpeg wasm file is 31 MB,
so on Cloudflare load `ffmpeg-core.wasm` from unpkg instead.
