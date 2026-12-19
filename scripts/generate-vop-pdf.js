// Generuje public/obchodne-podmienky.pdf z lib/vop.json (rovnaký zdroj ako stránka).
// Použitie: node scripts/generate-vop-pdf.js  (vyžaduje Google Chrome)
const fs = require('fs');
const path = require('path');
const os = require('os');
const { execFileSync } = require('child_process');

const vop = require('../lib/vop.json');
const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const html = `<!doctype html><html lang="sk"><head><meta charset="utf-8"><title>${esc(vop.title)}</title>
<style>
@page { size: A4; margin: 20mm 18mm 20mm 18mm; }
body { font-family: "Helvetica Neue", Arial, sans-serif; font-size: 10.5pt; line-height: 1.5; color: #111; }
.head { border-bottom: 3px solid #f5a800; padding-bottom: 8px; margin-bottom: 18px; }
.brand { font-size: 20pt; font-weight: 800; letter-spacing: 1px; }
.sub { font-size: 9pt; color: #555; }
h1 { font-size: 17pt; margin: 14px 0 10px; }
h2 { font-size: 12pt; margin: 16px 0 6px; break-after: avoid; }
p { margin: 0 0 6px; text-align: left; }
.foot { margin-top: 20px; border-top: 1px solid #999; padding-top: 10px; }
</style></head><body>
<div class="head"><div class="brand">Marvol s. r. o.</div>
<div class="sub">Chotárna 3394/6, 038 61 Vrútky · +421 908 403 042 · marvolsro@gmail.com · www.marvol.sk</div></div>
<h1>${esc(vop.title)}</h1>
${vop.articles.map((a) => `<h2>${esc(a.title)}</h2>${a.items.map((i) => `<p>${esc(i)}</p>`).join('')}`).join('\n')}
<p class="foot">${esc(vop.footer)}</p>
</body></html>`;

const tmp = path.join(os.tmpdir(), 'marvol-vop.html');
fs.writeFileSync(tmp, html, 'utf8');
const out = path.join(__dirname, '..', 'public', 'obchodne-podmienky.pdf');
const chrome = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
execFileSync(chrome, ['--headless=new', '--disable-gpu', '--no-pdf-header-footer', `--print-to-pdf=${out}`, 'file://' + tmp], { stdio: 'inherit' });
console.log('PDF written:', out);
