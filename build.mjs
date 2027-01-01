// Derleme: her sayfa React ile önceden HTML'e çevrilir (SEO), sonra istemcide hydrate edilir.
// node build.mjs  → dist/
import * as esbuild from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';

const KOK = path.dirname(new URL(import.meta.url).pathname).replace(/^\/([A-Za-z]:)/, '$1');
const DIST = path.join(KOK, 'dist');
const require = createRequire(import.meta.url);
fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });

// 1) public → dist
fs.cpSync(path.join(KOK, 'public'), DIST, { recursive: true });

// 2) CSS (Tailwind 3, saf JS)
const twCli = require.resolve('tailwindcss/lib/cli.js');
execFileSync(process.execPath, [twCli, '-c', 'tailwind.config.cjs', '-i', 'src/stil.css', '-o', 'dist/assets/stil.css', '--minify'], { cwd: KOK, stdio: 'inherit' });

// 3) İstemci paketi
const istemci = await esbuild.build({
  entryPoints: { app: 'src/client.jsx' }, bundle: true, minify: true, format: 'esm', target: 'es2020',
  outdir: 'dist/assets', entryNames: '[name]-[hash]', jsx: 'automatic', metafile: true, absWorkingDir: KOK,
  define: { 'process.env.NODE_ENV': '"production"' }, legalComments: 'none',
});
const jsDosya = Object.keys(istemci.metafile.outputs).find(f => f.endsWith('.js')).replace(/^dist/, '');
const cssHash = (await import('node:crypto')).createHash('md5').update(fs.readFileSync(path.join(DIST, 'assets/stil.css'))).digest('hex').slice(0, 8);

// 4) Sunucu paketi (render için)
await esbuild.build({
  entryPoints: ['src/ssr.jsx'], bundle: true, platform: 'node', format: 'esm', outfile: '.ssr/ssr.mjs', jsx: 'automatic',
  absWorkingDir: KOK, define: { 'process.env.NODE_ENV': '"production"' }, packages: 'external',
});
const { render, SAYFALAR, SITE, HIZMETLER, SSS, ISLER, SEHIRLER, YAZILAR, ANALIZ } = await import(pathToFileURL(path.join(KOK, '.ssr/ssr.mjs')).href + '?t=' + Date.now());

const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const jsonld = o => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;

const BOLGE = [{ '@type': 'City', name: 'İstanbul' }, { '@type': 'AdministrativeArea', name: 'Kocaeli' }, { '@type': 'Country', name: 'Türkiye' }];
const ORG = {
  '@type': ['Organization', 'ProfessionalService'], '@id': SITE.url + '/#org', name: SITE.ad, url: SITE.url + '/',
  logo: SITE.url + '/img/dk-isaret-koyu.png', image: SITE.url + '/og.jpg', email: SITE.eposta, slogan: SITE.slogan,
  founder: SITE.kurucular.map(k => ({ '@type': 'Person', name: k.ad, jobTitle: k.unvan })),
  telephone: SITE.telefon, priceRange: '₺₺',
  contactPoint: { '@type': 'ContactPoint', telephone: SITE.telefon, email: SITE.eposta, contactType: 'customer service', areaServed: 'TR', availableLanguage: 'Turkish' },
  areaServed: BOLGE, sameAs: Object.values(SITE.sosyal),
  knowsAbout: ['Sosyal medya yönetimi', 'Meta reklamları', 'Google Ads', 'TikTok reklamları', 'Reels video prodüksiyon', 'Web tasarım', 'SEO', 'Yapay zeka otomasyonu'],
};

function sablon(s, govde) {
  const url = SITE.url + s.yol;
  const ld = [{ '@context': 'https://schema.org', '@graph': [ORG, { '@type': 'WebSite', '@id': SITE.url + '/#site', url: SITE.url + '/', name: SITE.ad, inLanguage: 'tr-TR', publisher: { '@id': SITE.url + '/#org' } }] }];
  if (s.tip === 'ana' || s.tip === 'iletisim' || s.tip === 'hizmet') {
    const liste = s.tip === 'ana' ? SSS : s.tip === 'iletisim' ? SSS.slice(0, 4) : SSS.slice(1, 5);
    ld.push({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: liste.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
  }
  if (s.tip === 'hizmet') {
    const h = HIZMETLER.find(x => x.slug === s.slug);
    ld.push({ '@context': 'https://schema.org', '@type': 'Service', name: h.baslik, serviceType: h.ad, description: h.seoAciklama, provider: { '@id': SITE.url + '/#org' }, areaServed: BOLGE, url });
    ld.push({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Ana sayfa', item: SITE.url + '/' },
      { '@type': 'ListItem', position: 2, name: 'Hizmetler', item: SITE.url + '/hizmetler/' },
      { '@type': 'ListItem', position: 3, name: h.ad, item: url }] });
  }
  if (s.tip === 'analiz') {
    ld.push({ '@context': 'https://schema.org', '@type': 'Service', name: 'Ücretsiz Dijital Görünürlük Analizi', serviceType: 'Dijital görünürlük analizi', description: s.aciklama, provider: { '@id': SITE.url + '/#org' }, areaServed: BOLGE, url, offers: { '@type': 'Offer', price: '0', priceCurrency: 'TRY' } });
    ld.push({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: ANALIZ.sss.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
  }
  if (s.tip === 'yazi') {
    const y = YAZILAR.find(x => x.slug === s.slug);
    ld.push({ '@context': 'https://schema.org', '@type': 'BlogPosting', headline: y.baslik, description: y.aciklama, datePublished: y.tarih, dateModified: y.tarih, inLanguage: 'tr-TR', mainEntityOfPage: url, image: SITE.url + '/og.jpg', author: { '@type': 'Organization', name: SITE.ad, url: SITE.url + '/' }, publisher: { '@id': SITE.url + '/#org' } });
    ld.push({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Ana sayfa', item: SITE.url + '/' },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: SITE.url + '/blog/' },
      { '@type': 'ListItem', position: 3, name: y.baslik, item: url }] });
  }
  if (s.tip === 'sehir') {
    const c = SEHIRLER.find(x => x.slug === s.slug);
    const alan = c.il === 'İstanbul' ? { '@type': 'City', name: 'İstanbul' } : { '@type': 'AdministrativeArea', name: 'Kocaeli' };
    ld.push({ '@context': 'https://schema.org', '@type': 'Service', name: c.baslik, serviceType: 'Sosyal medya ve dijital reklam ajansı', description: c.seoAciklama, provider: { '@id': SITE.url + '/#org' }, areaServed: alan, url });
    ld.push({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: c.sss.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
    ld.push({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Ana sayfa', item: SITE.url + '/' },
      { '@type': 'ListItem', position: 2, name: c.il + ' sosyal medya ajansı', item: url }] });
  }
  if (s.tip === 'ana') {
    ld.push({ '@context': 'https://schema.org', '@type': 'ItemList', name: 'Seçili işler', itemListElement: ISLER.map((is, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': 'VideoObject', name: `${is.ad} — ${is.tur}`, description: is.not, thumbnailUrl: `${SITE.url}/work/${is.k}.webp`, contentUrl: `${SITE.url}/work/${is.k}.mp4`, uploadDate: '2026-12-26' } })) });
  }
  const onYukle = s.tip === 'ana' ? `<link rel="preload" as="image" href="/work/fy-maskot.webp" type="image/webp">` : '';
  return `<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(s.baslik)}</title>
<meta name="description" content="${esc(s.aciklama)}">
<link rel="canonical" href="${url}">${SITE.gscDogrulama ? `
<meta name="google-site-verification" content="${esc(SITE.gscDogrulama)}">` : ''}
${s.tip === '404' ? '<meta name="robots" content="noindex">' : '<meta name="robots" content="index, follow, max-image-preview:large">'}
<meta name="theme-color" content="#0B0D10">
<meta property="og:type" content="${s.tip === 'yazi' ? 'article' : 'website'}">
<meta property="og:locale" content="tr_TR">
<meta property="og:site_name" content="${SITE.ad}">
<meta property="og:title" content="${esc(s.baslik)}">
<meta property="og:description" content="${esc(s.aciklama)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE.url}/og.jpg">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/png" href="/favicon.png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preload" href="/fonts/Archivo-normal-300_900-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/Archivo-normal-300_900-latin-ext.woff2" as="font" type="font/woff2" crossorigin>
${onYukle}
<link rel="stylesheet" href="/assets/stil.css?v=${cssHash}">
<noscript><style>[data-reveal]{opacity:1!important;transform:none!important}</style></noscript>
${ld.map(jsonld).join('\n')}
</head>
<body>
<div id="kok">${govde}</div>
<script type="application/json" id="sayfa-veri">${JSON.stringify({ tip: s.tip, slug: s.slug })}</script>
<script type="module" src="${jsDosya}"></script>
</body>
</html>`;
}

for (const s of SAYFALAR) {
  const html = sablon(s, render({ tip: s.tip, slug: s.slug }));
  const hedef = s.tip === '404' ? path.join(DIST, '404.html') : path.join(DIST, s.yol, 'index.html');
  fs.mkdirSync(path.dirname(hedef), { recursive: true });
  fs.writeFileSync(hedef, html);
}

// 5) sitemap + robots
const bugun = new Date().toISOString().slice(0, 10);
fs.writeFileSync(path.join(DIST, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${SAYFALAR.filter(s => s.tip !== '404').map(s => `  <url><loc>${SITE.url}${s.yol}</loc><lastmod>${bugun}</lastmod><priority>${s.tip === 'ana' ? '1.0' : s.tip === 'kvkk' ? '0.2' : '0.8'}</priority></url>`).join('\n')}
</urlset>
`);
fs.writeFileSync(path.join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /panel/\nDisallow: /api/\nDisallow: /s/\n\nSitemap: ${SITE.url}/sitemap.xml\n`);
fs.writeFileSync(path.join(DIST, 'vercel.json'), JSON.stringify({
  cleanUrls: true, trailingSlash: true,
  headers: [
    { source: '/assets/(.*)', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
    { source: '/(fonts|work|img)/(.*)', headers: [{ key: 'Cache-Control', value: 'public, max-age=2592000' }] },
    { source: '/(.*)', headers: [{ key: 'X-Content-Type-Options', value: 'nosniff' }, { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' }] },
  ],
}, null, 2));

const boyut = f => (fs.statSync(path.join(DIST, f)).size / 1024).toFixed(0) + ' KB';
console.log('sayfa:', SAYFALAR.length, '| js:', boyut(jsDosya.slice(1)), '| css:', boyut('assets/stil.css'));
