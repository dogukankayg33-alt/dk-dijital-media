// İşletmeye özel satış sunumu: imzalı bağlantıdan (veritabanısız) mobil öncelikli bir sayfa üretir.
import { sunumCoz, sektorBul } from './_lib/satis.mjs';
import KAT from './_lib/katalog-veri.mjs';
import { katalogBolumleri, KATALOG_CSS, SECIM_JS, kalemBilgi, tlY } from './_lib/sunum-katalog.mjs';

const k = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const sayi = n => n == null ? '–' : Number(n).toLocaleString('tr-TR');
const puanY = p => p == null ? '–' : p.toLocaleString('tr-TR', { minimumFractionDigits: 1, maximumFractionDigits: 1 });

// Hizmet → 30 günlük planda ne yapılacağı (fiyat yok: fiyat görüşmede konuşulur)
const PLAN = {
  teklif: ['Tek sayfalık, telefonda hızlı açılan bir tanıtım sayfası', 'WhatsApp ve arama düğmesi, Google için başlık ve açıklama'],
  web: ['Telefona uyumlu, hızlı açılan yeni web sitesi', 'Hizmet sayfaları, WhatsApp düğmesi ve Google ayarları'],
  gipKur: ['Google İşletme Profilinin açılması ve doğrulanması', 'Saatler, fotoğraflar, hizmetler ve bölge bilgisi'],
  gipYon: ['Google profilinde haftalık gönderi ve fotoğraf', 'Gelen her yoruma aynı gün cevap taslağı'],
  yorumSet: ['Masada / kasada duran QR kodlu yorum kartı', 'Memnun müşteriye yorum isteme mesajı'],
  profil: ['Instagram biyografisi, öne çıkanlar ve kapaklar', 'Profil bağlantısına WhatsApp ve konum'],
  sosyal: ['Aylık içerik takvimi: gönderi, Reels ve hikâye', 'İşletmenize özel görsel dil, düzenli paylaşım'],
  reels: ['İlk saniyede yakalayan kısa Reels videoları', 'Ürünü / hizmeti gösteren, altyazılı kurgu'],
  seoDenetim: ['Sitenizin Google açısından denetimi', 'Öncelik sırasına göre düzeltme listesi'],
  seo: ['"Hizmet + ilçe" aramaları için sayfa düzenlemeleri', 'Yerel SEO: harita, dizinler, içerik'],
  linkedin: ['LinkedIn şirket sayfasının düzenlenmesi', 'Kurumsal alıcılara yönelik düzenli paylaşım'],
  bakim: ['Site hızının iyileştirilmesi', 'Her sayfada sabit WhatsApp düğmesi'],
  otomasyon: ['Instagram ve WhatsApp mesajlarına 7/24 ilk cevap', 'Sık sorulan sorular ve randevu yönlendirmesi'],
  meta: ['Bölgenize özel Instagram / Facebook reklamı', 'Talep formu ve haftalık sonuç takibi'],
};

export function sayfa(v) {
  const tarih = new Date(v.t).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Istanbul' });
  const sizUstte = v.bolge.ilk3.some(x => x.siz);
  const tablo = [...v.bolge.ilk3.map((x, i) => ({ ...x, ad: x.siz ? v.ad : `${i + 1}. sıradaki işletme` })), ...(sizUstte ? [] : [{ ad: v.ad, puan: v.g.puan, yorum: v.g.yorum, site: v.bolumler.some(b => b.ad === 'Web sitesi' && b.d !== 'k'), siz: true, sira: v.sira }])];
  const igB = v.bolumler.find(b => b.ad === 'Instagram profili'), siteB = v.bolumler.find(b => b.ad === 'Web sitesi');
  const kutu = (et, buyuk, alt, d) => `<div class="kt ${d || ''}"><span>${k(et)}</span><b>${buyuk}</b><em>${k(alt)}</em></div>`;
  const RENK = { y: 'iy', a: 'or', k: 'kt-k' };
  const igAlt = v.ig ? `@${v.ig.k} · ${sayi(v.ig.takipci)} takipçi` : 'Profil bulunamadı';
  const igBuyuk = v.ig ? (igB?.b.find(x => /Son paylaşım/.test(x[1]))?.[1].match(/Son paylaşım ([^;]+)/)?.[1] || sayi(v.ig.gonderi) + ' gönderi') : '—';
  const siteBuyuk = siteB?.d === 'y' ? 'Hazır' : siteB?.b.some(x => /bulunamadı|açılamadı|açılmadı/.test(x[1])) ? 'Yok' : 'Eksik var';
  return `<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow">
<title>${k(v.ad)} · Dijital büyüme önerisi · DK Dijital Media</title>
<meta property="og:title" content="${k(v.ad)} için hazırlanan inceleme"><meta property="og:description" content="DK Dijital Media · ${k(v.ilce)}"><meta property="og:image" content="https://www.dkdijitalmedia.com/og.jpg">
<style>
@font-face{font-family:A;src:url(/fonts/Archivo-normal-300_900-latin-ext.woff2) format('woff2');font-weight:300 900;unicode-range:U+0100-024F}
@font-face{font-family:A;src:url(/fonts/Archivo-normal-300_900-latin.woff2) format('woff2');font-weight:300 900}
@font-face{font-family:J;src:url(/fonts/JetBrainsMono-normal-300_800-latin-ext.woff2) format('woff2');font-weight:300 800;unicode-range:U+0100-024F}
@font-face{font-family:J;src:url(/fonts/JetBrainsMono-normal-300_800-latin.woff2) format('woff2');font-weight:300 800}
*{box-sizing:border-box;margin:0;padding:0}
body{background:#0B0D10;color:#F4F1EA;font:400 17px/1.5 A,system-ui,sans-serif}
.s{min-height:86vh;padding:56px 22px;max-width:760px;margin:0 auto;display:flex;flex-direction:column;justify-content:center;border-bottom:1px solid #1f2227}
.et{font:600 12px J,monospace;letter-spacing:.16em;color:#FF5E33;text-transform:uppercase;margin-bottom:14px}
h1{font:900 clamp(40px,10vw,76px)/.98 A;letter-spacing:-.02em}h1 b,h2 b{color:#FF5E33}
h2{font:900 clamp(30px,7vw,48px)/1.04 A;letter-spacing:-.01em;margin-bottom:22px}
.alt{color:#a9a59c;margin-top:18px}
.logo{height:34px;width:auto;align-self:flex-start;margin-bottom:40px}
.kts{display:grid;gap:12px}
.kt{background:#15171B;border-radius:14px;padding:18px 20px;border-left:6px solid #3a3d43}.kt span{font:600 12px J,monospace;letter-spacing:.1em;color:#a9a59c;text-transform:uppercase}.kt b{display:block;font:900 34px/1.1 A;margin:6px 0 2px}.kt em{font-style:normal;color:#c9c5bc;font-size:15px}
.kt.iy{border-color:#1E9E5A}.kt.or{border-color:#E59A0C}.kt.kt-k{border-color:#D9362B}
table{width:100%;border-collapse:collapse;font-size:16px}th{font:600 11px J,monospace;letter-spacing:.1em;color:#8d8980;text-align:left;padding:8px 6px;text-transform:uppercase}td{padding:14px 6px;border-top:1px solid #23262c}td.n{font:800 20px A;text-align:right;white-space:nowrap}
tr.siz td{background:#FF5E33;color:#0B0D10;font-weight:800}tr.siz td:first-child{border-radius:10px 0 0 10px}tr.siz td:last-child{border-radius:0 10px 10px 0}
.not{font-size:13px;color:#7d7970;margin-top:14px}
ol.e{list-style:none;counter-reset:e}ol.e li{counter-increment:e;background:#15171B;border-radius:14px;padding:18px 20px 18px 64px;margin-bottom:12px;position:relative}ol.e li:before{content:counter(e);position:absolute;left:18px;top:14px;font:900 30px A;color:#FF5E33}
.pk{display:grid;gap:12px}.pk div{border:1px solid #2a2d33;border-radius:14px;padding:18px 20px}.pk h3{font:800 20px A;margin-bottom:6px}.pk p{color:#c9c5bc;font-size:15px}.pk small{display:block;font:600 11px J,monospace;letter-spacing:.08em;color:#FF5E33;margin-top:10px;text-transform:uppercase}
.kanit{display:grid;grid-template-columns:1fr 1fr;gap:12px}.kanit div{background:#15171B;border-radius:14px;padding:18px}.kanit b{display:block;font:900 30px A;color:#FF5E33}.kanit span{font-size:14px;color:#c9c5bc}
.cta{display:inline-block;margin-top:26px;background:#FF5E33;color:#0B0D10;font:800 19px A;text-decoration:none;padding:16px 26px;border-radius:999px}
.ayak{padding:26px 22px 40px;text-align:center;font:500 12px/1.7 J,monospace;color:#7d7970}
@media(min-width:700px){.kts{grid-template-columns:repeat(3,1fr)}}
${KATALOG_CSS}
</style></head><body>
<section class="s"><img class="logo" src="/img/logo-beyaz.png" alt="DK Dijital Media"><div class="et">${k(v.ilce)} · ${k(tarih)}</div><h1>${k(v.ad)}<b>.</b><br>Müşteriniz sizi nasıl görüyor?</h1><p class="alt">Size özel hazırladığımız kısa inceleme. Yalnızca herkese açık bilgilere baktık; şifre ya da erişim istemedik.</p></section>

<section class="s"><div class="et">Üç saniyelik ilk izlenim</div><h2>Bir müşteri sizi <b>bugün</b> aradığında</h2>
<div class="kts">
${kutu('Google', `★ ${puanY(v.g.puan)}`, `${sayi(v.g.yorum)} yorum`, v.g.puan >= 4.5 && v.g.yorum >= 30 ? 'iy' : v.g.puan >= 4 ? 'or' : 'kt-k')}
${v.ig ? kutu('Instagram', k(igBuyuk), igAlt, RENK[igB?.d] || 'or') : v.igDurum === 'yok' ? kutu('Instagram', 'Bağlantı yok', 'Google kaydında ve sitede hesap bağlantısı yok', 'or') : ''}
${kutu('Web sitesi', siteBuyuk, siteB?.b.find(x => x[0] !== 'y')?.[1] || siteB?.b[0]?.[1] || '', RENK[siteB?.d] || 'kt-k')}
</div></section>

<section class="s"><div class="et">Google'da "${k(v.kelime)} ${k(v.ilce)}"</div><h2>Yan yana durduğunuzda</h2>
<table><tr><th>İşletme</th><th style="text-align:right">Puan</th><th style="text-align:right">Yorum</th></tr>
${tablo.map(x => `<tr class="${x.siz ? 'siz' : ''}"><td>${k(x.ad)}${x.siz && !sizUstte && x.sira ? ` <small>(${x.sira}. sıra)</small>` : ''}</td><td class="n">${puanY(x.puan)}</td><td class="n">${sayi(x.yorum)}</td></tr>`).join('')}
</table>
<p class="alt">Bölgedeki ${v.bolge.adet} işletmenin ortanca yorum sayısı: <b>${sayi(v.bolge.ortanca)}</b>. Müşteri karar verirken önce puana ve yorum sayısına bakıyor.</p>
<p class="not">Diğer işletmelerin adları gizlendi. Sıralama, ${k(tarih)} tarihinde Google'da yapılan aramaya göredir ve kişiye göre değişebilir.</p></section>

${v.eksik.length ? `<section class="s"><div class="et">Müşteri kaybettiren noktalar</div><h2>Önce bunları <b>düzeltirdik</b></h2><ol class="e">${v.eksik.map(x => `<li>${k(x)}</li>`).join('')}</ol>${v.guclu.length ? `<p class="alt">İyi giden: ${k(v.guclu.slice(0, 2).join(' · '))}</p>` : ''}</section>` : ''}

<section class="s"><div class="et">İlk 30 gün</div><h2>Sizin için <b>ne yaparız?</b></h2>
<div class="pk">${v.paket.map(p => { const kb = kalemBilgi(p.k); return `<div><h3>${k(p.ad.replace(/\s*\(.*\)$/, ''))}</h3><p>${(PLAN[p.k] || []).map(k).join('<br>')}</p><small>Neden: ${k(p.neden)}</small>${kb ? `<label class="fy"><input type="checkbox" class="sec" checked data-ad="${k(kb.ad)}" data-f="${kb.fiyat ?? 0}" data-b="${k(kb.birim)}"><span>${kb.fiyat == null ? 'Teklifle' : tlY(kb.fiyat) + ' TL' + (kb.birim === 'Tek sefer' ? '' : kb.birim === 'Aylık' ? ' / ay' : ' / adet')}</span><em>seçimde</em></label>` : ''}</div>`; }).join('')}</div>
<p class="alt">Fiyatlar KDV hariçtir. Aşağıda sektörünüze hazır paketleri ve tüm hizmetlerimizi detaylarıyla bulabilirsiniz; istediğinizi seçip bize gönderebilirsiniz.</p></section>

${katalogBolumleri(KAT, v.grup && KAT.sektorler[v.grup] ? v.grup : sektorBul(v.kelime), v.ad)}

<section class="s"><div class="et">Neden DK Dijital Media</div><h2>Bakılan değil, <b>akılda kalan.</b></h2>
<div class="kanit"><div><b>247.374</b><span>FanYemek için ürettiğimiz tek bir Reels'in izlenmesi</span></div><div><b>İstanbul + Kocaeli</b><span>Yerel işletmelerle yüz yüze çalışıyoruz</span></div><div><b>1 iş günü</b><span>İçinde dönüş, hafta içi 09–18</span></div><div><b>Tek ekip</b><span>Sosyal medya, Reels, web ve Google aynı elde</span></div></div>
<a class="cta" href="https://wa.me/905524097529?text=${encodeURIComponent(`Merhaba Doğukan, ${v.ad} için hazırladığınız incelemeye baktım; görüşmek isterim.`)}">15 dakikalık görüşme ayarlayalım →</a></section>
<div class="ayak">DK DIJITAL MEDIA · dkdijitalmedia.com · WhatsApp +90 552 409 75 29<br>Bu sayfa yalnızca ${k(v.ad)} için hazırlandı.</div>
${SECIM_JS(v.ad)}</body></html>`;
}

export async function GET(req) {
  const u = new URL(req.url);
  const v = sunumCoz(u.searchParams.get('d'), u.searchParams.get('s'));
  if (!v) return new Response('Sunum bulunamadı ya da bağlantı bozuk.', { status: 404, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  return new Response(sayfa(v), { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=86400', 'X-Robots-Tag': 'noindex, nofollow' } });
}
