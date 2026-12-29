// İmzalı analiz raporunu markalı, yazdırılabilir (A4) bir sayfa olarak gösterir.
import { raporCoz, ic } from './_lib/analiz.mjs';

const k = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ROZET = { y: ['ok', '✓'], a: ['uy', '!'], k: ['kt', '✕'] };

export function sayfa(r) {
  const tarih = ic.tarihTR(r.t);
  const bolum = (b, i) => `<div class="b"><span class="r ${ROZET[b.d][0]}">${ROZET[b.d][1]}</span><div><h2>${String(i + 1).padStart(2, '0')} · ${k(b.ad)} <span>${k(b.ek)}</span></h2><ul>${b.b.map(([d, t]) => `<li class="${d}">${k(t)}</li>`).join('')}</ul></div></div>`;
  const liste = a => `<ol>${a.map(x => `<li>${k(x)}</li>`).join('')}</ol>`;
  return `<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow">
<title>Dijital Görünürlük Analizi · ${k(r.ad)}</title>
<style>
@font-face{font-family:A;src:url(/fonts/Archivo-normal-300_900-latin-ext.woff2) format('woff2');font-weight:300 900;unicode-range:U+0100-024F}
@font-face{font-family:A;src:url(/fonts/Archivo-normal-300_900-latin.woff2) format('woff2');font-weight:300 900}
@font-face{font-family:J;src:url(/fonts/JetBrainsMono-normal-300_800-latin-ext.woff2) format('woff2');font-weight:300 800;unicode-range:U+0100-024F}
@font-face{font-family:J;src:url(/fonts/JetBrainsMono-normal-300_800-latin.woff2) format('woff2');font-weight:300 800}
@page{size:A4;margin:0}
*{box-sizing:border-box;margin:0;padding:0}
html{background:#d9d4c8}
body{max-width:210mm;min-height:297mm;margin:0 auto;background:#F4F1EA;color:#15171B;font:400 14px/1.45 A,system-ui,sans-serif;position:relative;padding-bottom:16mm;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.ust{background:#0B0D10;color:#F4F1EA;padding:28px 34px 22px;display:flex;justify-content:space-between;align-items:flex-end;gap:16px;flex-wrap:wrap}
.ust img{height:30px;display:block;margin-bottom:14px}
.et{font:600 11px J,monospace;letter-spacing:.12em;color:#FF5E33}
h1{font:900 34px/1.05 A,sans-serif;margin-top:6px;letter-spacing:-.01em}h1 b{color:#FF5E33}
.sag{text-align:right;font:500 12px/1.65 J,monospace;color:#c9c5bc}.sag strong{color:#F4F1EA}
main{padding:10px 34px 0}
.b{display:grid;grid-template-columns:26px 1fr;gap:12px;padding:12px 0;border-bottom:1px solid #d9d4c8}
.b h2{font:800 16px A;display:flex;justify-content:space-between;align-items:baseline;gap:8px;flex-wrap:wrap}
.b h2 span{font:600 11px J,monospace;color:#7a766d;letter-spacing:.06em}
.b ul{list-style:none;margin-top:4px}
.b li{padding-left:14px;position:relative;margin-bottom:3px}
.b li:before{content:"";position:absolute;left:0;top:8px;width:6px;height:6px;border-radius:50%;background:#bdb7aa}
li.n{font-style:italic;color:#3d3a35}li.n:before{background:#FF5E33}li.y:before{background:#1E9E5A}li.a:before{background:#E59A0C}li.k:before{background:#D9362B}
.r{width:26px;height:26px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;color:#fff;font:800 14px A;margin-top:1px}
.ok{background:#1E9E5A}.uy{background:#E59A0C}.kt{background:#D9362B}
.uc{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;padding:16px 34px 0}
.uc section{background:#fff;border-radius:8px;padding:14px 14px 10px;border-top:5px solid}
.uc section:nth-child(1){border-color:#1E9E5A}.uc section:nth-child(2){border-color:#D9362B}.uc section:nth-child(3){border-color:#FF5E33}
.uc h3{font:900 15px A;margin-bottom:6px}.uc ol{padding-left:18px}.uc li{margin-bottom:5px;font-size:13px}
.cta{margin:16px 34px 0;background:#15171B;color:#F4F1EA;border-radius:8px;padding:14px 18px;display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap}
.cta b{color:#FF5E33}.cta a{background:#FF5E33;color:#0B0D10;font-weight:800;text-decoration:none;padding:9px 16px;border-radius:999px;white-space:nowrap}
.notlar{margin:14px 34px 0;background:#fff;border-left:5px solid #FF5E33;border-radius:8px;padding:12px 16px}.notlar h3{font:900 15px A;margin-bottom:4px}.notlar p{margin-top:4px}
.not{padding:12px 34px 0;font-size:11px;color:#6b675f}
.alt{position:absolute;bottom:0;left:0;right:0;background:#0B0D10;color:#c9c5bc;padding:14px 34px;display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;font:500 11px/1.5 J,monospace}.alt b{color:#FF5E33}
.yaz{position:fixed;right:18px;bottom:18px;background:#FF5E33;color:#0B0D10;border:0;border-radius:999px;padding:12px 18px;font:800 14px A;cursor:pointer;box-shadow:0 6px 20px rgba(0,0,0,.25)}
@media (max-width:640px){.uc{grid-template-columns:1fr}.sag{text-align:left}.ust,main,.uc,.not{padding-left:18px;padding-right:18px}.cta{margin-left:18px;margin-right:18px}}
@media print{html{background:none}.yaz{display:none}body{font-size:12px}.cta a{display:none}}
</style></head><body>
<div class="ust"><div><img src="/img/logo-beyaz.png" alt="DK Dijital Media"><div class="et">DİJİTAL GÖRÜNÜRLÜK ANALİZİ</div><h1>${k(r.ad)}<b>.</b></h1></div>
<div class="sag">${r.k ? `<strong>@${k(r.k)}</strong><br>` : ''}${r.site ? `${k(ic.alan(r.site))}<br>` : ''}İnceleme: ${k(tarih)}<br>yalnızca herkese açık veri</div></div>
${r.notlar?.length ? `<div class="notlar"><h3>DK Dijital Media ekibinin notu</h3>${r.notlar.map(n => `<p>${k(n)}</p>`).join('')}</div>` : ''}
<main>${r.bolumler.map(bolum).join('')}</main>
<div class="uc">
<section><h3>Güçlü yanlarınız</h3>${r.guclu.length ? liste(r.guclu) : '<p>Bu turda öne çıkan güçlü yan bulunamadı.</p>'}</section>
<section><h3>Müşteri kaybettiren eksikler</h3>${r.eksik.length ? liste(r.eksik) : '<p>İncelenen alanlarda belirgin eksik yok.</p>'}</section>
<section><h3>Bu hafta yapabilecekleriniz</h3>${r.oneri.length ? liste(r.oneri) : '<p>Mevcut düzeni koruyun.</p>'}</section>
</div>
<div class="cta"><span>${r.harita ? '<b>Yerel aramalarda</b> “yakınımdaki …” sorgularında nerede çıktığınızı ve rakip tablosunu kısa bir görüşmede birlikte inceleyelim.' : '<b>Google Haritalar ve yerel aramalar</b> bu raporda yok: işletmenize özel aramalarla birlikte, kısa bir görüşmede inceleyelim.'}</span><a href="https://wa.me/905524097529?text=${encodeURIComponent('Merhaba, analiz raporumu inceledim; Google görünümü için görüşmek istiyorum.')}">WhatsApp'tan yaz</a></div>
<p class="not">Yöntem: Instagram, ${r.harita ? 'Google Haritalar ' : ''}ve web sitesindeki herkese açık bilgiler ${k(tarih)} tarihinde otomatik araçlarla toplandı ve DK Dijital Media ekibince kontrol edildi; şifre ya da hesap erişimi kullanılmadı. Sayılar inceleme anındaki görünen değerlerdir.</p>
<div class="alt"><span><b>DK DIJITAL MEDIA</b> · Bakılan değil, akılda kalan.</span><span>dkdijitalmedia.com · WhatsApp +90 552 409 75 29</span></div>
<button class="yaz" onclick="print()">PDF olarak kaydet</button>
</body></html>`;
}

export async function GET(req) {
  const u = new URL(req.url);
  const r = raporCoz(u.searchParams.get('d'), u.searchParams.get('s'));
  if (!r) return new Response('Rapor bulunamadı ya da bağlantı bozuk.', { status: 404, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  return new Response(sayfa(r), { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=86400', 'X-Robots-Tag': 'noindex, nofollow' } });
}
