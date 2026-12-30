/* Shared helpers for every page. Change the site name here (and in page <title> tags). */
const SITE_NAME = 'Toolnest';

/* cat: pdf | ai | image | study. ic: key into ICONS. */
const TOOLS = [
  { href: 'image-to-pdf.html', ic: 'file-image', name: 'Image to PDF', cat: 'pdf', desc: 'Turn JPG, PNG or WebP photos into one neat PDF.' },
  { href: 'merge-pdf.html', ic: 'file-stack', name: 'Merge PDF', cat: 'pdf', desc: 'Bring several PDF files together in one file.' },
  { href: 'compress-pdf.html', ic: 'file-down', name: 'Compress PDF', cat: 'pdf', desc: 'Make a PDF small enough for any upload form.' },
  { href: 'edit-pdf.html', ic: 'file-pen-line', name: 'Edit PDF', cat: 'pdf', desc: 'Add text, images and ticks, white out mistakes and fill forms.' },
  { href: 'sign-pdf.html', ic: 'signature', name: 'Sign PDF', cat: 'pdf', desc: 'Draw, type or upload your signature and place it on a PDF.' },
  { href: 'pdf-to-image.html', ic: 'images', name: 'PDF to JPG / PNG', cat: 'pdf', desc: 'Save every PDF page as a sharp image.' },
  { href: 'split-pdf.html', ic: 'scissors', name: 'Split / Remove PDF Pages', cat: 'pdf', desc: 'Extract pages, remove pages or split every page.' },
  { href: 'organize-pdf.html', ic: 'grid-3x3', name: 'Organize PDF Pages', cat: 'pdf', desc: 'Reorder, rotate and delete pages, or mix pages from several PDFs.' },
  { href: 'rotate-pdf.html', ic: 'rotate-cw', name: 'Rotate PDF', cat: 'pdf', desc: 'Fix pages that came out sideways.' },
  { href: 'crop-pdf.html', ic: 'frame', name: 'Crop PDF', cat: 'pdf', desc: 'Trim white margins and scanner edges from PDF pages.' },
  { href: 'pdf-watermark.html', ic: 'stamp', name: 'Add Watermark to PDF', cat: 'pdf', desc: 'Stamp text or a logo on every page, in English or Urdu.' },
  { href: 'add-page-numbers-pdf.html', ic: 'list-ordered', name: 'Add Page Numbers to PDF', cat: 'pdf', desc: 'Number pages for assignments, theses and reports.' },
  { href: 'protect-pdf.html', ic: 'file-lock', name: 'Protect PDF with Password', cat: 'pdf', desc: 'Lock a PDF with strong AES-256 encryption.' },
  { href: 'unlock-pdf.html', ic: 'lock-open', name: 'Unlock PDF', cat: 'pdf', desc: 'Remove a PDF password you know, and lift print and copy limits.' },
  { href: 'grayscale-pdf.html', ic: 'contrast', name: 'Grayscale PDF', cat: 'pdf', desc: 'Make a colour PDF black and white to save printer ink.' },
  { href: 'ocr-pdf.html', ic: 'file-search', name: 'OCR PDF (Urdu)', cat: 'pdf', desc: 'Make scanned PDFs searchable, in English and Urdu.' },
  { href: 'pdf-to-text.html', ic: 'file-text', name: 'Extract Text from PDF', cat: 'pdf', desc: 'Copy all the text out of a PDF in one click.' },
  { href: 'image-compressor.html', ic: 'image-down', name: 'Compress Image to KB', cat: 'image', desc: 'Shrink a photo to 20KB, 50KB or 100KB for forms.' },
  { href: 'image-resizer.html', ic: 'scaling', name: 'Image Resizer', cat: 'image', desc: 'Resize to exact pixels, cm or inches, with handy presets.' },
  { href: 'crop-image.html', ic: 'crop', name: 'Crop Image', cat: 'image', desc: 'Cut out the part you need, free or in a fixed shape.' },
  { href: 'passport-photo-maker.html', ic: 'square-user', name: 'Passport Photo Maker', cat: 'image', desc: 'Pakistani and other passport sizes with a white background.' },
  { href: 'background-remover.html', ic: 'eraser', name: 'Background Remover', cat: 'image', desc: 'Remove the background and get a clean, transparent PNG.' },
  { href: 'image-to-text.html', ic: 'scan-text', name: 'Image to Text (OCR) Urdu', cat: 'image', desc: 'Read Urdu and English text from a photo or scanned PDF.' },
  { href: 'jpg-to-png.html', ic: 'arrow-right-left', name: 'JPG to PNG', cat: 'image', desc: 'Convert JPG photos to PNG, one or many at once.' },
  { href: 'png-to-jpg.html', ic: 'arrow-left-right', name: 'PNG to JPG', cat: 'image', desc: 'Convert PNG to smaller JPG files with a clean background.' },
  { href: 'webp-converter.html', ic: 'repeat-2', name: 'WebP Converter', cat: 'image', desc: 'WebP to JPG or PNG, and JPG or PNG to WebP.' },
  { href: 'image-watermark.html', ic: 'copyright', name: 'Add Watermark to Photo', cat: 'image', desc: 'Put your name or logo on photos before you share them.' },
  { href: 'blur-image.html', ic: 'blend', name: 'Blur Image', cat: 'image', desc: 'Blur or pixelate the whole photo or just some parts.' },
  { href: 'face-blur.html', ic: 'scan-face', name: 'Face Blur', cat: 'image', desc: 'Find faces automatically and blur them for privacy.' },
  { href: 'image-color-picker.html', ic: 'pipette', name: 'Image Color Picker', cat: 'image', desc: 'Pick any colour from a photo and get HEX, RGB and HSL.' },
  { href: 'favicon-generator.html', ic: 'app-window', name: 'Favicon Generator', cat: 'image', desc: 'Make favicon.ico and app icons from an image or text.' },
  { href: 'image-to-base64.html', ic: 'binary', name: 'Image to Base64', cat: 'image', desc: 'Turn an image into a Base64 data URI, and back again.' },
  { href: 'add-film-grain.html', ic: 'film', name: 'Add Film Grain', cat: 'image', desc: 'Give a smooth image a natural camera texture.' },
  { href: 'ai-image-metadata-remover.html', ic: 'sparkles', name: 'AI Image Metadata Remover', cat: 'ai', desc: 'Find and strip AI tags, C2PA and EXIF data from images.' },
  { href: 'word-counter.html', ic: 'whole-word', name: 'Word Counter', cat: 'study', desc: 'Count words, sentences and reading time (Urdu too).' },
];
/* Category names, used the same way everywhere: tabs, headings, cards, footer. */
const CATS = { pdf: 'PDF Tools', image: 'Image Tools', ai: 'AI & Video Tools', study: 'Study Tools' };

/* Icons: Lucide (lucide.dev, ISC licence), inner SVG markup. */
const ICONS = {
  'file-pen-line': '<path d="M14.364 13.634a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506l4.013-4.009a1 1 0 0 0-3.004-3.004z"/> <path d="M14.487 7.858A1 1 0 0 1 14 7V2"/> <path d="M20 19.645V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l2.516 2.516"/> <path d="M8 18h1"/>',
  'signature': '<path d="m21 17-2.156-1.868A.5.5 0 0 0 18 15.5v.5a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1c0-2.545-3.991-3.97-8.5-4a1 1 0 0 0 0 5c4.153 0 4.745-11.295 5.708-13.5a2.5 2.5 0 1 1 3.31 3.284"/> <path d="M3 21h18"/>',
  'grid-3x3': '<rect width="18" height="18" x="3" y="3" rx="2"/> <path d="M3 9h18"/> <path d="M3 15h18"/> <path d="M9 3v18"/> <path d="M15 3v18"/>',
  'frame': '<line x1="22" x2="2" y1="6" y2="6"/> <line x1="22" x2="2" y1="18" y2="18"/> <line x1="6" x2="6" y1="2" y2="22"/> <line x1="18" x2="18" y1="2" y2="22"/>',
  'lock-open': '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/> <path d="M7 11V7a5 5 0 0 1 9.9-1"/>',
  'contrast': '<circle cx="12" cy="12" r="10"/> <path d="M12 18a6 6 0 0 0 0-12z"/>',
  'file-search': '<path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/> <path d="M14 2v5a1 1 0 0 0 1 1h5"/> <circle cx="11.5" cy="14.5" r="2.5"/> <path d="M13.3 16.3 15 18"/>',
  'chevron-left': '<path d="m15 18-6-6 6-6"/>',
  'move': '<path d="M12 2v20"/> <path d="m15 19-3 3-3-3"/> <path d="m19 9 3 3-3 3"/> <path d="M2 12h20"/> <path d="m5 9-3 3 3 3"/> <path d="m9 5 3-3 3 3"/>',
  'trash-2': '<path d="M10 11v6"/> <path d="M14 11v6"/> <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/> <path d="M3 6h18"/> <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
  'sliders-horizontal': '<path d="M10 5H3"/> <path d="M12 19H3"/> <path d="M14 3v4"/> <path d="M16 17v4"/> <path d="M21 12h-9"/> <path d="M21 19h-5"/> <path d="M21 5h-7"/> <path d="M8 10v4"/> <path d="M8 12H3"/>',
  'download': '<path d="M12 15V3"/> <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/> <path d="m7 10 5 5 5-5"/>',
  'shield-check': '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/> <path d="m9 12 2 2 4-4"/>',
  'zap': '<path d="M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z"/>',
  'smartphone': '<rect x="6" y="2" width="12" height="20" rx="2" ry="2"/> <path d="M12 18h.01"/>',
  'badge-check': '<path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76"/> <path d="m16 9-5.5 5.5L8 12"/>',
  'mouse-pointer-click': '<path d="M14 4.1 12 6"/> <path d="m5.1 8-2.9-.8"/> <path d="m6 12-1.9 2"/> <path d="M7.2 2.2 8 5.1"/> <path d="M9.037 9.69a.498.498 0 0 1 .653-.653l11 4.5a.5.5 0 0 1-.074.949l-4.349 1.041a1 1 0 0 0-.74.739l-1.04 4.35a.5.5 0 0 1-.95.074z"/>',
  'mail': '<path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/> <rect x="2" y="4" width="20" height="16" rx="2"/>',
  'info': '<circle cx="12" cy="12" r="10"/> <path d="M12 16v-4"/> <path d="M12 8h.01"/>',
  'check': '<path d="M20 6 9 17l-5-5"/>',
  'sparkle': '<path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"/>',
  'lock': '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/> <path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  'arrow-up-right': '<path d="M7 7h10v10"/> <path d="M7 17 17 7"/>',
  'plus': '<path d="M5 12h14"/> <path d="M12 5v14"/>',
  'upload': '<path d="M12 3v12"/> <path d="m17 8-5-5-5 5"/> <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>',
  'chevron-right': '<path d="m9 18 6-6-6-6"/>',
  'arrow-right': '<path d="M5 12h14"/> <path d="m12 5 7 7-7 7"/>',
  'layout-grid': '<rect width="7" height="7" x="3" y="3" rx="1"/> <rect width="7" height="7" x="14" y="3" rx="1"/> <rect width="7" height="7" x="14" y="14" rx="1"/> <rect width="7" height="7" x="3" y="14" rx="1"/>',
  'graduation-cap': '<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/> <path d="M22 10v6"/> <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',
  'app-window': '<rect x="2" y="4" width="20" height="16" rx="2"/> <path d="M14 4v4"/> <path d="M18 4v4"/> <path d="M2 8h20"/>',
  'arrow-left-right': '<path d="M8 3 4 7l4 4"/> <path d="M4 7h16"/> <path d="m16 21 4-4-4-4"/> <path d="M20 17H4"/>',
  'arrow-right-left': '<path d="m16 3 4 4-4 4"/> <path d="M20 7H4"/> <path d="m8 21-4-4 4-4"/> <path d="M4 17h16"/>',
  'binary': '<rect x="14" y="14" width="4" height="6" rx="2"/> <rect x="6" y="4" width="4" height="6" rx="2"/> <path d="M6 20h4"/> <path d="M14 10h4"/> <path d="M6 14h2v6"/> <path d="M14 4h2v6"/>',
  'blend': '<circle cx="15" cy="9" r="7"/> <circle cx="9" cy="15" r="7"/>',
  'calculator': '<rect width="16" height="20" x="4" y="2" rx="2"/> <line x1="8" x2="16" y1="6" y2="6"/> <line x1="16" x2="16" y1="14" y2="18"/> <path d="M16 10h.01"/> <path d="M12 10h.01"/> <path d="M8 10h.01"/> <path d="M12 14h.01"/> <path d="M8 14h.01"/> <path d="M12 18h.01"/> <path d="M8 18h.01"/>',
  'clapperboard': '<path d="m12.296 3.464 3.02 3.956"/> <path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3z"/> <path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/> <path d="m6.18 5.276 3.1 3.899"/>',
  'copyright': '<path d="M15 9.354a4 4 0 1 0 0 5.292"/> <circle cx="12" cy="12" r="10"/>',
  'crop': '<path d="M6 2v14a2 2 0 0 0 2 2h14"/> <path d="M18 22V8a2 2 0 0 0-2-2H2"/>',
  'eraser': '<path d="M21 21H8a2 2 0 0 1-1.42-.587l-3.994-3.999a2 2 0 0 1 0-2.828l10-10a2 2 0 0 1 2.829 0l5.999 6a2 2 0 0 1 0 2.828L12.834 21"/> <path d="m5.082 11.09 8.828 8.828"/>',
  'file-down': '<path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/> <path d="M14 2v5a1 1 0 0 0 1 1h5"/> <path d="M12 18v-6"/> <path d="m9 15 3 3 3-3"/>',
  'file-image': '<path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/> <path d="M14 2v5a1 1 0 0 0 1 1h5"/> <circle cx="10" cy="12" r="2"/> <path d="m20 17-1.296-1.296a2.41 2.41 0 0 0-3.408 0L9 22"/>',
  'file-lock': '<path d="M4 9.8V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2h-3"/> <path d="M14 2v5a1 1 0 0 0 1 1h5"/> <path d="M9 17v-2a2 2 0 0 0-4 0v2"/> <rect width="8" height="5" x="3" y="17" rx="1"/>',
  'file-stack': '<path d="M11 21a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1"/> <path d="M16 16a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1"/> <path d="M21 6a2 2 0 0 0-.586-1.414l-2-2A2 2 0 0 0 17 2h-3a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1z"/>',
  'file-text': '<path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/> <path d="M14 2v5a1 1 0 0 0 1 1h5"/> <path d="M10 9H8"/> <path d="M16 13H8"/> <path d="M16 17H8"/>',
  'film': '<rect width="18" height="18" x="3" y="3" rx="2"/> <path d="M7 3v18"/> <path d="M3 7.5h4"/> <path d="M3 12h18"/> <path d="M3 16.5h4"/> <path d="M17 3v18"/> <path d="M17 7.5h4"/> <path d="M17 16.5h4"/>',
  'image-down': '<path d="M10.3 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10l-3.1-3.1a2 2 0 0 0-2.814.014L6 21"/> <path d="m14 19 3 3v-5.5"/> <path d="m17 22 3-3"/> <circle cx="9" cy="9" r="2"/>',
  'images': '<path d="m22 11-1.296-1.296a2.4 2.4 0 0 0-3.408 0L11 16"/> <path d="M4 8a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2"/> <circle cx="13" cy="7" r="1" fill="currentColor"/> <rect x="8" y="2" width="14" height="14" rx="2"/>',
  'list-ordered': '<path d="M11 5h10"/> <path d="M11 12h10"/> <path d="M11 19h10"/> <path d="M4 4h1v5"/> <path d="M4 9h2"/> <path d="M6.5 20H3.4c0-1 2.6-1.925 2.6-3.5a1.5 1.5 0 0 0-2.6-1.02"/>',
  'pipette': '<path d="m12 9-8.414 8.414A2 2 0 0 0 3 18.828v1.344a2 2 0 0 1-.586 1.414A2 2 0 0 1 3.828 21h1.344a2 2 0 0 0 1.414-.586L15 12"/> <path d="m18 9 .4.4a1 1 0 1 1-3 3l-3.8-3.8a1 1 0 1 1 3-3l.4.4 3.4-3.4a1 1 0 1 1 3 3z"/> <path d="m2 22 .414-.414"/>',
  'repeat-2': '<path d="m2 9 3-3 3 3"/> <path d="M13 18H7a2 2 0 0 1-2-2V6"/> <path d="m22 15-3 3-3-3"/> <path d="M11 6h6a2 2 0 0 1 2 2v10"/>',
  'rotate-cw': '<path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/> <path d="M21 3v5h-5"/>',
  'scaling': '<path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/> <path d="M14 15H9v-5"/> <path d="M16 3h5v5"/> <path d="M21 3 9 15"/>',
  'scan-face': '<path d="M3 7V5a2 2 0 0 1 2-2h2"/> <path d="M17 3h2a2 2 0 0 1 2 2v2"/> <path d="M21 17v2a2 2 0 0 1-2 2h-2"/> <path d="M7 21H5a2 2 0 0 1-2-2v-2"/> <path d="M8 14s1.5 2 4 2 4-2 4-2"/> <path d="M9 9h.01"/> <path d="M15 9h.01"/>',
  'scan-text': '<path d="M3 7V5a2 2 0 0 1 2-2h2"/> <path d="M17 3h2a2 2 0 0 1 2 2v2"/> <path d="M21 17v2a2 2 0 0 1-2 2h-2"/> <path d="M7 21H5a2 2 0 0 1-2-2v-2"/> <path d="M7 8h8"/> <path d="M7 12h10"/> <path d="M7 16h6"/>',
  'scissors': '<circle cx="6" cy="6" r="3"/> <path d="M8.12 8.12 12 12"/> <path d="M20 4 8.12 15.88"/> <circle cx="6" cy="18" r="3"/> <path d="M14.8 14.8 20 20"/>',
  'sparkles': '<path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"/> <path d="M20 2v4"/> <path d="M22 4h-4"/> <circle cx="4" cy="20" r="2"/>',
  'square-user': '<rect width="18" height="18" x="3" y="3" rx="2"/> <circle cx="12" cy="10" r="3"/> <path d="M7 21v-2a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2"/>',
  'stamp': '<path d="M14 13V8.5C14 7 15 7 15 5a3 3 0 0 0-6 0c0 2 1 2 1 3.5V13"/> <path d="M20 15.5a2.5 2.5 0 0 0-2.5-2.5h-11A2.5 2.5 0 0 0 4 15.5V17a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1z"/> <path d="M5 22h14"/>',
  'whole-word': '<circle cx="7" cy="12" r="3"/> <path d="M10 9v6"/> <circle cx="17" cy="12" r="3"/> <path d="M14 7v8"/> <path d="M22 17v1c0 .5-.5 1-1 1H3c-.5 0-1-.5-1-1v-1"/>',
  arrow: '<path d="M7 7h10v10"/> <path d="M7 17 17 7"/>',
  logo: '<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/> <path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"/> <path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"/>',
  file: '<path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/> <path d="M14 2v5a1 1 0 0 0 1 1h5"/> <path d="M10 9H8"/> <path d="M16 13H8"/> <path d="M16 17H8"/>',
  image: '<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/> <circle cx="9" cy="9" r="2"/> <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',
  video: '<path d="m12.296 3.464 3.02 3.956"/> <path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3z"/> <path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/> <path d="m6.18 5.276 3.1 3.899"/>',
  chart: '<path d="M3 3v16a2 2 0 0 0 2 2h16"/> <path d="M18 17V9"/> <path d="M13 17V5"/> <path d="M8 17v-3"/>',
};
/* Soft background / stroke pairs, used in turn for tool icons. */
const TINTS = [['#efe9fb', '#6d4bb8'], ['#e1effb', '#2c6aa8'], ['#fdebdc', '#b85a22'], ['#e2f4ea', '#1d7a52'], ['#fdf1d2', '#9a6b12'], ['#fce4ea', '#b3405f']];

function svgIcon(key, size = 24, stroke = 'currentColor') {
  return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${stroke}" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${ICONS[key] || ''}</svg>`;
}
/* One colour per category, so icons read as a set. */
const CAT_TINT = { pdf: 5, image: 1, ai: 0, study: 3 };
function toolTint(t) { return TINTS[CAT_TINT[t.cat] ?? 1]; }

function renderChrome() {
  const here = location.pathname.split('/').pop() || 'index.html';
  const h = document.getElementById('site-header');
  if (h) {
    h.className = 'site-header';
    h.innerHTML = `<div class="container">
      <a class="logo" href="index.html"><i>${svgIcon('logo', 22, '#fff')}</i>toolnest<span>.</span></a>
      <nav class="nav" aria-label="Main">
        <a href="index.html#tools">All tools</a>
        <a href="index.html#how">How it works</a>
        <a href="index.html#faq">FAQ</a>
        <a href="about.html">About</a>
      </nav>
      <a class="btn-ghost" href="index.html#tools">Explore tools ${svgIcon('arrow', 16)}</a></div>`;
  }
  const f = document.getElementById('site-footer');
  if (f) {
    f.className = 'site-footer';
    const col = (cats) => TOOLS.filter(t => cats.includes(t.cat)).slice(0, 5).map(t => `<li><a href="${t.href}">${t.name}</a></li>`).join('');
    f.innerHTML = `<div class="container">
      <div class="fgrid">
        <div><a class="logo" href="index.html"><i>${svgIcon('logo', 20, '#fff')}</i>toolnest<span>.</span></a>
          <p>Free, private tools for PDFs, AI images, videos, students and researchers. Files are processed in your browser.</p></div>
        <div><h4>${CATS.pdf}</h4><ul>${col(['pdf'])}</ul></div>
        <div><h4>${CATS.image}</h4><ul>${col(['image'])}</ul></div>
        <div><h4>AI &amp; Study Tools</h4><ul>${col(['ai', 'study'])}</ul></div>
        <div><h4>Company</h4><ul><li><a href="about.html">About</a></li><li><a href="privacy.html">Privacy Policy</a></li><li><a href="terms.html">Terms</a></li><li><a href="contact.html">Contact</a></li></ul></div>
      </div>
      <div class="fbottom"><span>© ${new Date().getFullYear()} ${SITE_NAME}. All rights reserved.</span><span class="quiet">A little more focus, a lot less fuss.</span></div>
    </div>`;
  }
  const rel = document.getElementById('related');
  if (rel) {
    const me = TOOLS.find(t => t.href === here);
    const others = TOOLS.filter(t => t.href !== here);
    const same = me ? others.filter(t => t.cat === me.cat) : [];
    rel.innerHTML = [...same, ...others.filter(t => !same.includes(t))].slice(0, 8)
      .map((t, i) => { const [bg, fg] = toolTint(t); return `<a href="${t.href}" style="--i:${i}"><i style="background:${bg}">${svgIcon(t.ic, 20, fg)}</i><span><b>${t.name}</b><small style="color:${fg}">${CATS[t.cat]}</small></span>${svgIcon('arrow-up-right', 16)}</a>`; }).join('');
  }
  enhanceToolPage(here);
}

/* Tool pages: breadcrumb, an icon in every drop zone, and smooth FAQ answers. */
function enhanceToolPage(here) {
  const me = TOOLS.find(t => t.href === here);
  const hero = document.querySelector('.tool-hero');
  if (me && hero && !hero.querySelector('.crumbs')) {
    const sep = svgIcon('chevron-right', 14);
    hero.insertAdjacentHTML('afterbegin', `<nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a>${sep}<a href="index.html#${me.cat}">${CATS[me.cat]}</a>${sep}<span aria-current="page">${me.name}</span></nav>`);
    const ld = document.createElement('script');
    ld.type = 'application/ld+json';
    const base = location.href.replace(/[^/]*$/, '');
    ld.textContent = JSON.stringify({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: base },
      { '@type': 'ListItem', position: 2, name: CATS[me.cat], item: base + 'index.html#' + me.cat },
      { '@type': 'ListItem', position: 3, name: me.name, item: base + me.href }] });
    document.head.appendChild(ld);
  }
  document.querySelectorAll('.drop').forEach(d => {
    if (!d.querySelector('.drop-ic')) d.insertAdjacentHTML('afterbegin', `<span class="drop-ic">${svgIcon('upload', 24)}</span>`);
  });
  buildToolContent(me);
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const openAnim = { duration: 240, easing: 'cubic-bezier(.2, .8, .2, 1)' };
  const closeQa = d => {
    const body = d.querySelector('.qa-a');
    if (calm || !body) { d.open = false; return; }
    d.classList.add('closing');
    body.animate({ height: [body.scrollHeight + 'px', '0px'], opacity: [1, 0] }, openAnim).onfinish = () => { d.open = false; d.classList.remove('closing'); };
  };
  document.querySelectorAll('.content details').forEach(d => {
    const s = d.querySelector('summary');
    if (!s || s.querySelector('.qa-ic')) return;
    s.insertAdjacentHTML('beforeend', `<i class="qa-ic">${svgIcon('plus', 16)}</i>`);
    const body = document.createElement('div');
    body.className = 'qa-a';
    while (s.nextSibling) body.appendChild(s.nextSibling);
    d.appendChild(body);
    s.addEventListener('click', e => {
      e.preventDefault();
      if (d.open) { closeQa(d); return; }
      d.parentElement.querySelectorAll(':scope > details[open]').forEach(closeQa);
      d.open = true;
      if (!calm) body.animate({ height: ['0px', body.scrollHeight + 'px'], opacity: [0, 1] }, openAnim);
    });
  });
}

/* Turns the plain guide under a tool (how-to list, FAQ, related links)
   into designed sections. The original text stays in the page as it is. */
function buildToolContent(me) {
  const art = document.querySelector('article.content');
  if (!art || !me || art.classList.contains('cx')) return;
  art.classList.add('cx');
  const secs = [];
  [...art.children].forEach(el => {
    if (el.tagName === 'H2') secs.push({ h: el, body: [] });
    else if (secs.length) secs[secs.length - 1].body.push(el);
  });
  art.textContent = '';

  const isVideo = /video/.test(me.href);
  const usesFiles = !!document.querySelector('.drop');
  const noun = me.cat === 'pdf' ? 'PDFs' : isVideo ? 'videos' : 'photos';
  const add = (cls, html) => { const s = document.createElement('section'); s.className = 'cx-sec ' + cls; if (html) s.innerHTML = html; art.appendChild(s); return s; };

  const why = () => {
    const f = [
      ['shield-check', 'Private by design', usesFiles ? `Your ${noun} never leave your device. ${me.name} runs entirely in your browser.` : 'What you type stays on your device. Nothing is sent to a server.'],
      ['badge-check', 'Free, with no limits', 'No signup and no daily cap. We never add our own watermark or logo.'],
      ['zap', 'Fast results', usesFiles ? 'There is no upload and no queue, so most files are ready in seconds.' : 'Answers appear straight away, with nothing to wait for.'],
      ['smartphone', 'Works on any device', 'Use it on a phone, tablet or computer, in Chrome, Safari, Edge or Firefox.'],
      ['mouse-pointer-click', 'Simple to use', usesFiles ? 'Drop your file, choose a few options and download. No learning curve.' : 'Type or paste, and the result is right there. No learning curve.'],
      ['layout-grid', `${TOOLS.length} free tools`, 'PDF, image, AI and study tools that all work the same simple way.'],
    ];
    add('cx-why', `<div class="cx-head"><p class="kicker">Why Toolnest</p><h2>Why use ${me.name} on Toolnest?</h2></div>
      <div class="cx-feats">${f.map(([ic, t, p], i) => `<div class="cx-feat" style="--i:${i}"><i>${svgIcon(ic, 22)}</i><h3>${t}</h3><p>${p}</p></div>`).join('')}</div>`);
  };

  let whyDone = false, infoWrap = null;
  secs.forEach(({ h, body }) => {
    const ol = body.find(el => el.tagName === 'OL');
    const qs = body.filter(el => el.tagName === 'DETAILS');
    const rel = body.find(el => el.id === 'related');
    if (ol || qs.length || rel) infoWrap = null;
    if (ol) {
      const items = [...ol.children];
      const icons = items.map((_, i) => i === 0 && usesFiles ? 'upload' : i === items.length - 1 ? 'download' : i === 1 ? 'sliders-horizontal' : 'mouse-pointer-click');
      const inIc = me.cat === 'pdf' ? 'file-text' : isVideo ? 'video' : 'image';
      const s = add('cx-how', `<div class="cx-how-text"><p class="kicker">How it works</p></div>
        <div class="cx-art" aria-hidden="true">
          <div class="cx-file cx-src"><i>${svgIcon(inIc, 26)}</i><span class="cx-lines"><em></em><em></em><em></em></span><b>Your file</b></div>
          <div class="cx-flow"><span></span><i>${svgIcon('arrow-right', 18)}</i></div>
          <div class="cx-file cx-out"><i>${svgIcon(me.ic, 26)}</i><span class="cx-lines"><em></em><em></em><em></em></span><b>Ready</b><span class="cx-ok">${svgIcon('check', 14)}</span></div>
          <span class="cx-chip c1">${svgIcon('shield-check', 14)}Stays on your device</span>
          <span class="cx-chip c2">${svgIcon('zap', 14)}Done in seconds</span>
        </div>`);
      const text = s.querySelector('.cx-how-text');
      text.appendChild(h);
      ol.className = 'cx-steps';
      items.forEach((li, i) => {
        li.style.setProperty('--i', i);
        li.innerHTML = `<span class="cx-dot">${svgIcon(icons[i], 20)}</span><div><b>Step ${i + 1}</b><p>${li.innerHTML}</p></div>`;
      });
      text.appendChild(ol);
      body.filter(el => el !== ol).forEach(el => text.appendChild(el));
    } else if (qs.length) {
      if (!whyDone) { why(); whyDone = true; }
      const s = add('cx-faq', `<div class="cx-faq-side"><p class="kicker">FAQ</p></div><div class="cx-faq-list"></div>`);
      const side = s.firstElementChild;
      side.appendChild(h);
      side.insertAdjacentHTML('beforeend', `<p>Quick answers about ${me.name}. Still stuck? Send us a message and we will help.</p><a class="faq-contact" href="contact.html">${svgIcon('mail', 17)}Contact us</a>`);
      body.forEach(el => s.lastElementChild.appendChild(el));
    } else if (rel) {
      if (!whyDone) { why(); whyDone = true; }
      const s = add('cx-rel', `<div class="cx-head cx-row"><div><p class="kicker">Keep going</p></div><a class="cx-all" href="index.html#tools">All tools ${svgIcon('arrow-right', 16)}</a></div>`);
      s.querySelector('.cx-row > div').appendChild(h);
      body.forEach(el => s.appendChild(el));
    } else {
      if (!infoWrap) infoWrap = add('cx-infos');
      const card = document.createElement('div');
      card.className = 'cx-info';
      card.innerHTML = `<i>${svgIcon('info', 20)}</i><div></div>`;
      card.lastElementChild.appendChild(h);
      body.forEach(el => card.lastElementChild.appendChild(el));
      infoWrap.appendChild(card);
    }
  });
  if (!whyDone) why();

  const secsEl = art.querySelectorAll('.cx-sec');
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) { secsEl.forEach(s => s.classList.add('in')); return; }
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15, rootMargin: '0px 0px -40px 0px' });
  secsEl.forEach(s => io.observe(s));
}
document.addEventListener('DOMContentLoaded', renderChrome);

/* Drag & drop + click-to-pick. onFiles receives an array of File. */
function setupDrop(dropEl, onFiles) {
  const input = dropEl.querySelector('input[type=file]');
  dropEl.addEventListener('click', () => input.click());
  input.addEventListener('change', () => { if (input.files.length) onFiles([...input.files]); input.value = ''; });
  ['dragenter', 'dragover'].forEach(ev => dropEl.addEventListener(ev, e => { e.preventDefault(); dropEl.classList.add('over'); }));
  ['dragleave', 'drop'].forEach(ev => dropEl.addEventListener(ev, e => { e.preventDefault(); dropEl.classList.remove('over'); }));
  dropEl.addEventListener('drop', e => { if (e.dataTransfer.files.length) onFiles([...e.dataTransfer.files]); });
}

function fmtBytes(n) {
  if (n < 1024) return n + ' B';
  if (n < 1048576) return (n / 1024).toFixed(1) + ' KB';
  return (n / 1048576).toFixed(2) + ' MB';
}

function downloadBlob(blob, filename) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 60000);
}

function setStatus(el, msg, type = 'info') {
  el.className = 'status show ' + type;
  el.textContent = msg;
}

function baseName(name) { return name.replace(/\.[^.]+$/, ''); }

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function loadImage(file) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Could not read image: ' + file.name));
    img.src = URL.createObjectURL(file);
  });
}

function canvasToBlob(canvas, type = 'image/jpeg', quality = 0.92) {
  return new Promise(resolve => canvas.toBlob(resolve, type, quality));
}

/* Parses "1-3, 5, 8-" into a sorted list of 0-based page indexes within [0, total). */
function parseRanges(text, total) {
  const out = new Set();
  for (const part of text.split(',').map(s => s.trim()).filter(Boolean)) {
    const m = part.match(/^(\d*)\s*-\s*(\d*)$/);
    if (m) {
      const a = m[1] ? parseInt(m[1], 10) : 1;
      const b = m[2] ? parseInt(m[2], 10) : total;
      for (let i = Math.max(1, a); i <= Math.min(total, b); i++) out.add(i - 1);
    } else if (/^\d+$/.test(part)) {
      const n = parseInt(part, 10);
      if (n >= 1 && n <= total) out.add(n - 1);
    } else {
      throw new Error('Could not understand "' + part + '". Use a format like 1-3, 5, 8');
    }
  }
  return [...out].sort((x, y) => x - y);
}

function setupPdfJs() {
  if (window.pdfjsLib) pdfjsLib.GlobalWorkerOptions.workerSrc = 'assets/vendor/pdf.worker.min.js';
}

async function copyText(text, btn) {
  try { await navigator.clipboard.writeText(text); }
  catch { const t = document.createElement('textarea'); t.value = text; document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove(); }
  if (btn) { const o = btn.textContent; btn.textContent = 'Copied!'; setTimeout(() => { btn.textContent = o; }, 1400); }
}
