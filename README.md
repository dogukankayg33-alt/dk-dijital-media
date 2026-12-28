# DK Dijital Media — web sitesi

React 18 + Framer Motion + Tailwind 3 + Lenis. Her sayfa derlemede HTML'e çevrilir (SEO), tarayıcıda hydrate edilir.

- İçerik: `src/data.js` (hizmetler, işler, süreç, SSS) — metni buradan değiştirin.
- Sayfa listesi ve SEO başlıkları: `src/ssr.jsx`
- Derleme: `node build.mjs` → `dist/` (sitemap.xml, robots.txt, vercel.json dahil)
- Önizleme: `node serve.mjs 8098` → http://127.0.0.1:8098
- Vitrin videoları: `public/work/*.mp4|webp` (540x960, sessiz, ~850 KB). Üretici: `dk-reels/arac/web-klip.html`
- Form: Supabase `contacts` tablosuna REST ile yazar (eski siteyle aynı tablo).
- npm paketleri yalnızca `--ignore-scripts` ile kurulur.
- **Yayın:** GitHub `dogukankayg33-alt/dk-dijital-media` (main) → Vercel otomatik derler (`vercel.json`: `node build.mjs` → `dist`). Değişiklikten sonra: `git add -A && git commit -m "..." && git push`.
