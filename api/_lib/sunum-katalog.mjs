// Sunum sayfasına eklenen katalog bölümleri: sektör paketleri, tüm hizmetler + detaylar, şartlar, seçim çubuğu.
// Veri: ./katalog-veri.mjs (kataloglar/olustur-sunum-veri.js üretir; fiyatlar tek kaynaktan gelir).
import KAT from './katalog-veri.mjs';

const k = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const tlY = n => Number(n).toLocaleString('tr-TR');
const WA = '905524097529';

const HIZ = {};
Object.values(KAT.liste).flat().forEach(h => { HIZ[h.ad] = h; });

// satis.mjs paket anahtarı → katalogdaki hizmet
const ANAHTAR = { teklif: 'Teklif sayfası', web: 'Web sitesi', gipKur: 'İşletme Profili kurulumu', gipYon: 'İşletme Profili yönetimi', yorumSet: 'Yorum toplama seti', profil: 'Profil düzenleme', reels: 'Dikey video kurgusu', seoDenetim: 'SEO denetimi', seo: 'SEO çalışması', linkedin: 'LinkedIn sayfa yönetimi', bakim: 'Web bakımı', meta: 'Meta yönetimi, mini' };
export function kalemBilgi(anahtar) {
  if (anahtar === 'sosyal') { const p = KAT.sosyalPaketleri[0]; return { ad: p.ad + ' paketi', fiyat: p.fiyat, birim: 'Aylık' }; }
  if (anahtar === 'otomasyon') return { ad: 'Mesaj otomasyonu', fiyat: null, birim: 'Teklif' };
  const h = HIZ[ANAHTAR[anahtar]]; return h ? { ad: h.ad, fiyat: h.fiyat, birim: h.birim } : null;
}
const birimYaz = b => b === 'Tek sefer' ? 'tek sefer' : b === 'Aylık' ? '/ ay' : b === 'Saat' ? '/ saat' : '/ adet';
const sec = (ad, fiyat, birim, isaretli = false) => `<input type="checkbox" class="sec" ${isaretli ? 'checked ' : ''}data-ad="${k(ad)}" data-f="${fiyat ?? 0}" data-b="${k(birim)}" aria-label="${k(ad)} seçimine ekle">`;
const wa = metin => `https://wa.me/${WA}?text=${encodeURIComponent(metin)}`;

function hizmetSatiri(h) {
  return `<div class="hz"><label class="hz-u">${sec(h.ad, h.fiyat, h.birim)}<span class="hz-ad">${k(h.ad)}<small>${k(h.a)}</small></span><span class="hz-f">${tlY(h.fiyat)} TL<small>${birimYaz(h.birim)}</small></span></label>
<details class="hz-d"><summary>Ne dahil?</summary><ul>${h.d.map(x => `<li>${k(x)}</li>`).join('')}</ul><p><b>Süre:</b> ${k(h.s)}</p><p><b>Sizden:</b> ${k(h.b)}</p></details></div>`;
}

export function katalogBolumleri(K, anahtar, isletme) {
  const S = K.sektorler[anahtar];
  const out = [];
  if (S) {
    // 1) Sektör paketleri
    out.push(`<section class="s"><div class="et">${k(S.ad)} · hazır paketler</div><h2>Sektörünüze <b>hazır paketler</b></h2>
<p class="alt" style="margin:0 0 20px">${k(S.alt)} Kalemleri birlikte değiştirebiliriz.</p>
<div class="pkt">${S.paketler.map((p, i) => `<div class="${i === 1 ? 'v' : ''}">${i === 1 ? '<span class="rz">En çok tercih edilen</span>' : ''}<h3>${k(p.ad)}</h3><p class="kime">${k(p.kime)}</p>
<ul>${p.satir.map(r => `<li><span>${k(r.ad)}</span><em>${k(r.etiket)}</em></li>`).join('')}</ul>
<div class="top">${p.tek ? `<div><small>Kurulum (tek sefer)</small><b>${tlY(p.tek)} TL</b></div>` : ''}${p.ay ? `<div><small>Aylık${p.oran ? ` · %${p.oran} toplu alım indirimi` : ''}</small><b>${tlY(p.ayNet)} TL</b>${p.oran ? `<s>${tlY(p.ay)} TL</s>` : ''}</div>` : ''}</div>
<a class="pb" href="${wa(`Merhaba Doğukan, ${isletme} için hazırladığınız sunumdaki "${p.ad}" paketiyle ilgileniyorum.`)}">Bu paketi konuşalım →</a></div>`).join('')}</div>
<p class="not">Fiyatlar TL ve KDV hariçtir. Aylık hizmetlerde en az süre 3 aydır. Reklam bütçesi platforma ayrıca ödenir.</p></section>`);

    // 2) Sektörde en çok istenen işler
    out.push(`<section class="s"><div class="et">${k(S.ad)} işletmelerinde</div><h2>En hızlı sonuç veren <b>işler</b></h2>
<div class="ist">${S.hizmetler.map(h => { const x = h.kalem && HIZ[h.kalem]; return `<div><h3>${k(h.baslik)}</h3><p>${k(h.aciklama)}</p><span>${x ? `${tlY(x.fiyat)} TL ${birimYaz(x.birim)}` : 'Ücretsiz analiz, sonra yazılı teklif'}</span></div>`; }).join('')}</div>
${S.not ? `<p class="alt" style="border-left:3px solid #FF5E33;padding-left:12px">${k(S.not)}</p>` : ''}</section>`);
  }

  // 3) Tüm hizmetler ve fiyatlar (detaylı, seçilebilir)
  const kats = Object.entries(K.liste);
  out.push(`<section class="s" id="hizmetler"><div class="et">Fiyat listesi · ${k(K.tarih)}</div><h2>Tüm hizmetler ve <b>fiyatlar</b></h2>
<p class="alt" style="margin:0 0 18px">Başka bir şey mi istiyorsunuz? İhtiyacınız olanı işaretleyin, toplam tutar aşağıda hesaplansın; tek dokunuşla WhatsApp'tan bize gönderin. Her hizmetin altındaki <b>“Ne dahil?”</b> bölümünde kapsam, süre ve sizden istenenler yazıyor.</p>
<details class="kat" open><summary>Hazır aylık paketler <span>${K.sosyalPaketleri.length + K.reklamPaketleri.length} paket</span></summary>
${K.sosyalPaketleri.map(p => `<div class="hz"><label class="hz-u">${sec(p.ad + ' paketi', p.fiyat, 'Aylık')}<span class="hz-ad">${k(p.ad)}<small>Aylık sosyal medya paketi: içerik takvimi, tasarım, Reels ve paylaşım</small></span><span class="hz-f">${tlY(p.fiyat)} TL<small>/ ay</small></span></label></div>`).join('')}
${K.reklamPaketleri.map(p => `<div class="hz"><label class="hz-u">${sec('Reklam paketi · ' + p.ad, p.fiyat, 'Aylık')}<span class="hz-ad">Reklam paketi · ${k(p.ad)}<small>Reklam yönetimi, aylık çekim ve rapor bir arada. Önerilen reklam bütçesi ${tlY(p.butce)} TL (platforma ayrıca ödenir)</small></span><span class="hz-f">${tlY(p.fiyat)} TL<small>/ ay</small></span></label></div>`).join('')}
</details>
${kats.map(([kat, hs]) => `<details class="kat"><summary>${k(kat)} <span>${hs.length} hizmet</span></summary>${hs.map(hizmetSatiri).join('')}</details>`).join('')}
<details class="kat"><summary>Mesaj otomasyonu <span>teklifle</span></summary><div class="hz"><label class="hz-u">${sec('Mesaj otomasyonu', null, 'Teklif')}<span class="hz-ad">Instagram ve WhatsApp mesaj otomasyonu<small>Sık sorulan fiyat, saat, adres sorularına mesai dışında da ilk cevap; randevu / sipariş yönlendirmesi</small></span><span class="hz-f">Teklifle<small>analizden sonra</small></span></label></div></details>
</section>`);

  // 4) Nasıl çalışıyoruz + şartlar + PDF
  const [[e1, o1], [e2, o2]] = K.indirim;
  out.push(`<section class="s"><div class="et">Nasıl başlıyoruz?</div><h2>Dört adımda <b>başlarız</b></h2>
<ol class="e">${[['15 dakikalık görüşme', 'Hedefinizi ve bütçenizi dinler, doğru kalemleri birlikte seçeriz.'], ['Yazılı teklif', 'Kalemler, tutar ve teslim süreleri yazılı olarak netleşir.'], ['Kurulum ve ilk işler', 'Tek seferlik işler teslim edilir, aylık çalışma başlar.'], ['Aylık rapor', 'Ne yaptık, ne değişti; gelecek ayı birlikte planlarız.']].map(x => `<li><b>${k(x[0])}</b><br><span style="color:#c9c5bc">${k(x[1])}</span></li>`).join('')}</ol>
<div class="sart"><h3>Bilmeniz gerekenler</h3><ul>
<li>Fiyatlar TL ve KDV hariçtir (${k(K.tarih)} fiyat listesi).</li>
<li>Aylık hizmetlerde en az çalışma süresi 3 aydır.</li>
<li>Aylık toplam ${tlY(e1)} TL ve üzerinde %${o1}, ${tlY(e2)} TL ve üzerinde %${o2} toplu alım indirimi uygulanır.</li>
<li>En az alım: aylık çalışmada ${tlY(K.enAzAylik)} TL, tek seferlik işlerde ${tlY(K.enAzTek)} TL.</li>
<li>Reklam bütçesi Meta / Google / TikTok'a doğrudan sizin tarafınızdan ödenir, hizmet bedeline dahil değildir.</li>
<li>Alan adı, barındırma ve ücretli yazılım abonelikleri ayrıca faturalanır.</li>
<li>Satış ya da talep garantisi verilmez; neyi neden yaptığımızı her ay rakamlarla raporlarız.</li>
</ul></div>
<a class="pdf" href="/katalog/${S ? anahtar : 'genel'}.pdf" target="_blank" rel="noopener">${S ? k(S.ad) + ' kataloğunu' : 'Hizmet kataloğunu'} PDF olarak indir ↓</a></section>`);
  return out.join('\n\n');
}

export const KATALOG_CSS = `
.fy{display:flex;align-items:center;gap:10px;margin-top:12px;padding-top:12px;border-top:1px solid #2a2d33;font:800 18px A;cursor:pointer}.fy em{font:500 12px J,monospace;color:#8d8980;font-style:normal;margin-left:auto}
.sec{appearance:none;-webkit-appearance:none;width:24px;height:24px;border:2px solid #5a5e66;border-radius:7px;flex:none;display:grid;place-items:center;cursor:pointer;background:#0B0D10}.sec:checked{background:#FF5E33;border-color:#FF5E33}.sec:checked:after{content:'';width:6px;height:11px;border:solid #0B0D10;border-width:0 3px 3px 0;transform:rotate(45deg) translate(-1px,-1px)}
.pkt{display:grid;gap:14px}.pkt>div{background:#15171B;border:1px solid #2a2d33;border-radius:16px;padding:22px 20px;position:relative}.pkt>div.v{border:2px solid #FF5E33}
.pkt h3{font:900 26px A}.pkt .kime{color:#a9a59c;font-size:15px;margin:2px 0 14px}.rz{position:absolute;top:-12px;left:18px;background:#FF5E33;color:#0B0D10;font:700 11px J,monospace;letter-spacing:.06em;text-transform:uppercase;padding:4px 10px;border-radius:999px}
.pkt ul{list-style:none;border-top:1px solid #2a2d33}.pkt li{display:flex;justify-content:space-between;gap:10px;padding:9px 0;border-bottom:1px solid #23262c;font-size:15px}.pkt li em{font:500 12px J,monospace;color:#8d8980;font-style:normal;white-space:nowrap}
.pkt .top{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:16px 0}.pkt .top small{display:block;font:600 11px J,monospace;color:#a9a59c;text-transform:uppercase;letter-spacing:.04em}.pkt .top b{font:900 26px A;color:#FF5E33}.pkt .top s{display:block;color:#6d6a63;font-size:13px}
.pb{display:block;text-align:center;border:1.5px solid #FF5E33;color:#FF5E33;text-decoration:none;font:800 16px A;padding:12px;border-radius:999px}.pkt .v .pb{background:#FF5E33;color:#0B0D10}
.ist{display:grid;gap:12px}.ist div{background:#15171B;border-radius:14px;padding:18px 20px}.ist h3{font:800 19px A}.ist p{color:#c9c5bc;font-size:15px;margin:4px 0 8px}.ist span{font:700 13px J,monospace;color:#FF5E33}
.kat{background:#15171B;border-radius:14px;margin-bottom:10px;overflow:hidden}.kat>summary{list-style:none;cursor:pointer;padding:18px 20px;font:800 19px A;display:flex;align-items:center;gap:10px}.kat>summary::-webkit-details-marker{display:none}.kat>summary span{font:500 12px J,monospace;color:#8d8980;margin-left:auto}.kat>summary:after{content:'+';font:400 26px A;color:#FF5E33;width:18px;text-align:center}.kat[open]>summary:after{content:'–'}
.hz{border-top:1px solid #23262c;padding:14px 20px}.hz-u{display:flex;gap:14px;align-items:flex-start;cursor:pointer}.hz-u .sec{margin-top:2px}.hz-ad{flex:1;font-weight:700;font-size:16px}.hz-ad small{display:block;font-weight:400;color:#a9a59c;font-size:14px;margin-top:2px}.hz-f{font:800 17px A;text-align:right;white-space:nowrap}.hz-f small{display:block;font:500 11px J,monospace;color:#8d8980}
.hz-d{margin:8px 0 0 38px}.hz-d summary{cursor:pointer;font:600 13px J,monospace;color:#FF5E33;list-style:none}.hz-d summary::-webkit-details-marker{display:none}.hz-d summary:before{content:'▸ '}.hz-d[open] summary:before{content:'▾ '}.hz-d ul{margin:8px 0 6px 18px;color:#d6d2c9;font-size:14.5px}.hz-d li{margin:3px 0}.hz-d p{font-size:14px;color:#c9c5bc;margin-top:3px}.hz-d b{color:#F4F1EA}
.sart{border:1px solid #2a2d33;border-radius:14px;padding:18px 20px;margin-top:18px}.sart h3{font:800 18px A;margin-bottom:8px}.sart ul{margin-left:18px;color:#c9c5bc;font-size:14.5px}.sart li{margin:4px 0}
.pdf{display:inline-block;margin-top:20px;color:#F4F1EA;border:1.5px solid #5a5e66;text-decoration:none;font:700 16px A;padding:12px 20px;border-radius:999px}
#cubuk{position:fixed;left:0;right:0;bottom:0;background:#F4F1EA;color:#0B0D10;padding:12px 16px calc(12px + env(safe-area-inset-bottom));display:flex;align-items:center;gap:12px;box-shadow:0 -8px 30px rgba(0,0,0,.45);transform:translateY(110%);transition:transform .25s;z-index:9}#cubuk.ac{transform:none}
#cubuk .ct{flex:1;min-width:0;font-size:13px;line-height:1.3}#cubuk .ct b{font:900 17px A;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#cubuk a{background:#FF5E33;color:#0B0D10;text-decoration:none;font:800 15px A;padding:12px 16px;border-radius:999px;white-space:nowrap}
body{padding-bottom:84px}
@media(min-width:700px){.ist{grid-template-columns:1fr 1fr}#cubuk{max-width:760px;margin:0 auto;border-radius:16px 16px 0 0}}
`;

// Seçim çubuğu: işaretlenenlerin toplamı (aylıkta toplu alım indirimi) + WhatsApp'a hazır mesaj.
export const SECIM_JS = isletme => `<div id="cubuk" role="region" aria-label="Seçiminiz"><div class="ct"><span id="cs"></span><b id="ct"></b></div><a id="cw" href="#">WhatsApp'tan gönder</a></div>
<script>(function(){var IND=${JSON.stringify(KAT.indirim)},AD=${JSON.stringify(String(isletme))},TEL='${WA}';
function tl(n){return n.toLocaleString('tr-TR')}
function guncelle(){var g={},tek=0,ay=0,tk=0,l=[];document.querySelectorAll('.sec:checked').forEach(function(c){var a=c.dataset.ad;if(g[a])return;g[a]=1;var f=+c.dataset.f||0,b=c.dataset.b;if(b==='Aylık')ay+=f;else if(b==='Teklif')tk++;else tek+=f;l.push('• '+a+(b==='Teklif'?' (teklif)':' — '+tl(f)+' TL'+(b==='Aylık'?'/ay':b==='Tek sefer'?'':'/'+(b==='Saat'?'saat':'adet'))))});
var o=0;IND.forEach(function(x){if(ay>=x[0])o=x[1]});var ayN=Math.round(ay*(1-o/100)/50)*50;
var n=l.length,cb=document.getElementById('cubuk');cb.classList.toggle('ac',n>0);
document.getElementById('cs').textContent=n+' hizmet seçildi'+(o?' · aylıkta %'+o+' indirim':'');
var p=[];if(tek)p.push(tl(tek)+' TL tek sefer');if(ay)p.push(tl(ayN)+' TL / ay');if(tk)p.push(tk+' kalem teklifle');document.getElementById('ct').textContent=p.join(' + ')||'—';
var m='Merhaba Doğukan, '+AD+' için hazırladığınız sunuma baktım. Şunlarla ilgileniyorum:\\n'+l.join('\\n')+'\\n\\nTahmini toplam (KDV hariç): '+(p.join(' + ')||'-');
document.getElementById('cw').href='https://wa.me/'+TEL+'?text='+encodeURIComponent(m)}
document.addEventListener('change',function(e){if(e.target.classList.contains('sec')){var a=e.target.dataset.ad,v=e.target.checked;document.querySelectorAll('.sec').forEach(function(c){if(c.dataset.ad===a)c.checked=v});guncelle()}});
guncelle()})();</script>`;
