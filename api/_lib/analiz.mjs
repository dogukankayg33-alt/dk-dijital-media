// Otomatik Dijital Görünürlük Analizi: Instagram (Business Discovery) + web sitesi (+ isteğe bağlı PageSpeed).
// Yalnız herkese açık veri. Sonuç, imzalı bir rapor bağlantısına (/api/rapor/?d=…&s=…) sıkıştırılır: veritabanı yok.
import crypto from 'node:crypto';
import zlib from 'node:zlib';
import { icerikIncele } from './icerik.mjs';
import { haritaVerisi, haritaBulgulari } from './harita.mjs';

export const SITE = 'https://www.dkdijitalmedia.com';
const VER = () => process.env.IG_API_VER || 'v23.0';
const GUN = 864e5;

// ---------- yardımcılar ----------
const ortanca = a => { if (!a.length) return 0; const s = [...a].sort((x, y) => x - y), m = s.length >> 1; return s.length % 2 ? s[m] : Math.round((s[m - 1] + s[m]) / 2); };
const sayi = n => Number(n || 0).toLocaleString('tr-TR');
const tarihTR = d => new Date(d).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Istanbul' });
export const kullaniciTemizle = s => String(s || '').trim().replace(/^https?:\/\/(www\.)?instagram\.com\//i, '').replace(/^@/, '').replace(/[/?#].*$/, '').toLowerCase();
export const siteTemizle = s => { s = String(s || '').trim(); if (!s) return ''; if (!/^https?:\/\//i.test(s)) s = 'https://' + s; try { return new URL(s).toString(); } catch { return ''; } };
const alan = u => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return ''; } };

async function zamanli(url, op = {}, ms = 12000) {
  return fetch(url, { ...op, signal: AbortSignal.timeout(ms) });
}

// ---------- Instagram ----------
export async function instagramVerisi(kullanici, env = process.env) {
  const alanlar = 'username,name,biography,website,followers_count,media_count,media.limit(12){timestamp,media_type,media_product_type,like_count,comments_count,caption,media_url,thumbnail_url}';
  const u = `https://graph.facebook.com/${VER()}/${env.IG_USER_ID}?fields=${encodeURIComponent(`business_discovery.username(${kullanici}){${alanlar}}`)}`;
  try {
    const r = await zamanli(u, { headers: { Authorization: `Bearer ${env.IG_ACCESS_TOKEN}` } });
    const j = await r.json();
    if (j.error) return { hata: j.error.code === 10 ? 'izin' : 'bulunamadi', mesaj: j.error.message };
    return j.business_discovery;
  } catch (e) { return { hata: 'ag', mesaj: e.message }; }
}

export function instagramBulgulari(ig, simdi = Date.now()) {
  const b = [];
  if (!ig || ig.hata) {
    b.push(['a', ig?.hata === 'izin'
      ? 'Instagram verisi bu raporda yok (erişim izni bekleniyor).'
      : 'Instagram profili okunamadı: hesap kişisel ya da gizli olabilir. Profesyonel hesaba geçmek istatistik ve iletişim düğmelerini açar.']);
    return { durum: 'a', b, ozet: {} };
  }
  const m = ig.media?.data || [];
  const zaman = m.map(x => new Date(x.timestamp).getTime()).filter(Boolean);
  const son = zaman.length ? Math.max(...zaman) : 0;
  const gecen = son ? Math.floor((simdi - son) / GUN) : null;
  const ay = zaman.filter(t => simdi - t <= 30 * GUN).length;
  const reels = m.filter(x => x.media_product_type === 'REELS').length;
  const karusel = m.filter(x => x.media_type === 'CAROUSEL_ALBUM').length;
  const begeni = ortanca(m.map(x => x.like_count ?? 0)), yorum = ortanca(m.map(x => x.comments_count ?? 0));
  const takipci = ig.followers_count || 0;
  const oran = takipci ? (begeni / takipci) * 100 : 0;

  b.push([ig.biography?.trim() ? 'y' : 'k', ig.biography?.trim() ? 'Biyografi dolu.' : 'Biyografi boş: ne yaptığınızı ve nerede olduğunuzu 2 satırda yazın.']);
  b.push([ig.website ? 'y' : 'k', ig.website ? `Profil bağlantısı var (${alan(ig.website) || ig.website}).` : 'Profilde web sitesi / WhatsApp bağlantısı yok.']);
  if (gecen === null) b.push(['k', 'Hiç gönderi yok.']);
  else b.push([gecen <= 7 ? 'y' : gecen <= 30 ? 'a' : 'k', `Son paylaşım ${gecen === 0 ? 'bugün' : gecen + ' gün önce'}; son 30 günde ${ay} gönderi.`]);
  if (m.length) b.push([reels ? 'y' : 'a', reels ? `Son ${m.length} gönderi: ${reels} Reels, ${karusel} carousel, ${m.length - reels - karusel} tek görsel.` : `Son ${m.length} gönderide Reels yok; keşfete en çok Reels çıkıyor.`]);
  if (m.length) b.push([oran >= 1 ? 'y' : oran >= 0.3 ? 'a' : 'k', `Son ${m.length} gönderide ortanca ${sayi(begeni)} beğeni ve ${sayi(yorum)} yorum (${sayi(takipci)} takipçiye göre %${oran.toLocaleString('tr-TR', { maximumFractionDigits: 1 })}).`]);
  const durum = b.some(x => x[0] === 'k') ? 'k' : b.some(x => x[0] === 'a') ? 'a' : 'y';
  return { durum, b, ozet: { ad: ig.name, kullanici: ig.username, takipci, gonderi: ig.media_count, site: ig.website, gecen, ay, reels } };
}

// ---------- Web sitesi ----------
export async function siteVerisi(url) {
  const zincir = []; let su = url, r, sure = 0;
  try {
    for (let i = 0; i < 6; i++) {
      const t0 = Date.now();
      r = await zamanli(su, { redirect: 'manual', headers: { 'User-Agent': 'Mozilla/5.0 (Linux; Android 13) DKAnaliz/1.0', 'Accept-Language': 'tr' } });
      sure += Date.now() - t0;
      zincir.push([r.status, su]);
      const yer = r.headers.get('location');
      if (r.status >= 300 && r.status < 400 && yer) { su = new URL(yer, su).toString(); continue; }
      break;
    }
    const html = (r.headers.get('content-type') || '').includes('html') ? (await r.text()).slice(0, 600000) : '';
    const bul = re => (html.match(re) || [])[1]?.trim() || '';
    return {
      son: su, durum: r.status, sure, zincir,
      https: su.startsWith('https://'),
      baslik: bul(/<title[^>]*>([^<]*)<\/title>/i),
      aciklama: bul(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)/i) || bul(/<meta[^>]+content=["']([^"']*)["'][^>]+name=["']description["']/i),
      viewport: /<meta[^>]+name=["']viewport["']/i.test(html),
      h1: (html.match(/<h1[\s>]/gi) || []).length,
      sema: /application\/ld\+json/i.test(html),
      whatsapp: /wa\.me\/|api\.whatsapp\.com|whatsapp:\/\//i.test(html),
      tel: /href=["']tel:/i.test(html),
      // Sitede yayınlanan iletişim e-postaları (görsel adları ve servis adresleri atılır).
      epostalar: [...new Set([...html.replace(/%40|&#64;|\[at\]/gi, '@').matchAll(/(?:mailto:)?([A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,10})/g)].map(m => m[1].toLowerCase()))]
        .filter(e => !/\.(png|jpe?g|gif|webp|svg|css|js)$/.test(e) && !/(sentry|wixpress|example|domain\.com|email\.com|yourmail|@2x|godaddy|cloudflare)/.test(e)).slice(0, 4),
      instagramlar: [...new Set([...html.matchAll(/instagram\.com\/([A-Za-z0-9_.]+)/gi)].map(m => m[1].toLowerCase()).filter(k => !/^(p|reel|reels|tv|explore|stories|accounts|direct)$/.test(k)))],
      get instagram() { const ad = alan(su).split('.')[0].replace(/[^a-z0-9]/g, ''); return this.instagramlar.find(k => k.replace(/[^a-z0-9]/g, '') === ad) || this.instagramlar[0] || ''; },
      boyut: html.length,
    };
  } catch (e) { return { hata: e.name === 'TimeoutError' ? 'zaman-asimi' : 'acilmadi', mesaj: e.message, zincir }; }
}

export async function hizVerisi(url, env = process.env) {
  const anahtar = env.PSI_API_KEY ? `&key=${env.PSI_API_KEY}` : '';
  try {
    const r = await zamanli(`https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=${encodeURIComponent(url)}&strategy=mobile&category=performance&category=seo${anahtar}`, {}, 50000);
    const j = await r.json(); if (j.error) return null;
    const c = j.lighthouseResult.categories, a = j.lighthouseResult.audits;
    return { perf: Math.round(c.performance.score * 100), seo: Math.round(c.seo.score * 100), lcp: a['largest-contentful-paint']?.numericValue };
  } catch { return null; }
}

export function siteBulgulari(s, hiz) {
  const b = [];
  if (!s) return null;
  if (s.hata) { b.push(['k', s.hata === 'zaman-asimi' ? 'Site 12 saniyede açılmadı.' : 'Site açılamadı; adres hatalı ya da sunucu kapalı olabilir.']); return { durum: 'k', b }; }
  b.push([s.durum === 200 ? 'y' : 'k', s.durum === 200 ? 'Site açılıyor.' : `Site ${s.durum} hata kodu döndürüyor.`]);
  b.push([s.https ? 'y' : 'k', s.https ? 'HTTPS (güvenli bağlantı) var.' : 'HTTPS yok: tarayıcı “güvenli değil” uyarısı gösterir.']);
  const gecici = s.zincir.slice(0, -1).find(([k]) => k === 302 || k === 307);
  if (gecici) b.push(['a', `Ana adres geçici (${gecici[0]}) yönlendirme kullanıyor; kalıcı (301) olmalı.`]);
  b.push([s.viewport ? 'y' : 'k', s.viewport ? 'Telefona uyumlu (mobil görünüm ayarı var).' : 'Mobil görünüm ayarı yok: telefonda küçük ve dağınık görünebilir.']);
  b.push([s.baslik && s.aciklama ? 'y' : 'a', s.baslik && s.aciklama ? 'Google başlığı ve açıklaması yazılmış.' : !s.baslik ? 'Sayfa başlığı yok.' : 'Google açıklaması (meta description) yok; Google kendisi bir parça seçiyor.']);
  b.push([s.whatsapp ? 'y' : s.tel ? 'a' : 'k', s.whatsapp ? 'WhatsApp ile tek dokunuşla ulaşılıyor.' : s.tel ? 'Telefon bağlantısı var, WhatsApp bağlantısı yok.' : 'Ana sayfada tıklanabilir telefon ya da WhatsApp yok.']);
  if (!s.sema) b.push(['a', 'İşletme bilgisi Google için yapılandırılmamış (schema yok).']);
  if (hiz) b.push([hiz.perf >= 80 ? 'y' : hiz.perf >= 50 ? 'a' : 'k', `Mobil hız ${hiz.perf}/100${hiz.lcp ? `; ana içerik ${(hiz.lcp / 1000).toLocaleString('tr-TR', { maximumFractionDigits: 1 })} sn'de yükleniyor (hedef 2,5 sn altı)` : ''}.`]);
  else if (s.sure > 3000) b.push(['a', `İlk yanıt ${Math.round(s.sure / 100) / 10} sn sürdü; yavaş.`]);
  const durum = b.some(x => x[0] === 'k') ? 'k' : b.some(x => x[0] === 'a') ? 'a' : 'y';
  return { durum, b };
}

export function tutarlilikBulgulari(ig, s, kullanici, siteUrl) {
  const b = [];
  if (ig && !ig.hata && siteUrl) {
    const ayni = ig.website && alan(ig.website) === alan(siteUrl);
    b.push([ayni ? 'y' : 'a', ayni ? 'Instagram bağlantısı web sitenize gidiyor.' : 'Instagram profilindeki bağlantı web sitenize gitmiyor.']);
  }
  const sitede = s && !s.hata && kullanici && (s.instagramlar || [s.instagram]).includes(kullanici);
  if (s && !s.hata && kullanici) b.push([sitede ? 'y' : 'a', sitede ? 'Site Instagram hesabınıza bağlantı veriyor.' : 'Sitede Instagram hesabınıza bağlantı yok.']);
  if (!b.length) return null;
  return { durum: b.some(x => x[0] === 'a') ? 'a' : 'y', b };
}

// Önem sırası: listede önce gelen bulgu özete önce çıkar.
const ONEM = [/açılamadı|açılmadı|hata kodu|bulunamadı|eşleşen bir kayıt/, /kapalı” görünüyor|hiç yorum yok|Google puanı/, /HTTPS/, /Mobil görünüm|Telefona uyumlu/, /WhatsApp|telefon/i, /Son paylaşım|Hiç gönderi/, /Mobil hız|İlk yanıt/, /ortanca/, /Reels/, /Profil bağlantısı|Profilde/, /Biyografi/, /okunamadı|izin/, /başlığı|açıklaması/, /geçici/, /Instagram bağlantısı|Instagram hesabınıza/, /schema/];
const onem = t => { const i = ONEM.findIndex(re => re.test(t)); return i < 0 ? 99 : i; };
const GUCLU_ONEM = [/Son paylaşım/, /ortanca/, /Reels/, /WhatsApp ile/, /Mobil hız/, /Instagram bağlantısı web/, /Site Instagram/, /Profil bağlantısı/, /başlığı ve açıklaması/, /Telefona uyumlu/, /HTTPS/];
const gOnem = t => { const i = GUCLU_ONEM.findIndex(re => re.test(t)); return i < 0 ? 99 : i; };
const SIRADAN = /^(Site açılıyor|Biyografi dolu)\./;

// Eksik → öneri eşlemesi (ilk eşleşen kazanır)
const ONERILER = [
  [/eşleşen bir kayıt bulunamadı/, 'Ücretsiz Google İşletme Profili açın; ad, telefon, çalışma saatleri ve en az 10 fotoğraf ekleyin.'],
  [/kapalı” görünüyor/, 'Google İşletme Profilinizde işletme durumunu “açık” olarak güncelleyin.'],
  [/hiç yorum yok|Google puanı|Yorum sayısı az/, 'Memnun müşterilere QR kodlu Google yorum bağlantısı verin; gelen her yoruma aynı gün cevap yazın.'],
  [/Google kaydında/, 'Google İşletme Profilinde web sitesi ve telefon bilgisini tamamlayın.'],
  [/Biyografi boş/, 'Biyografiye ne yaptığınızı, nerede olduğunuzu ve nasıl ulaşılacağını 2 satırda yazın.'],
  [/^Profilde .*bağlantısı yok/, 'Profil bağlantısına WhatsApp sohbet linki (wa.me) ya da sitenizi koyun.'],
  [/Son paylaşım/, 'Haftada en az 3 paylaşım planlayın; 1 tanesi Reels olsun.'],
  [/Reels yok/, 'Bu hafta 15 saniyelik 2 Reels çekin: ilk saniyede soru ya da güçlü bir görüntüyle başlayın.'],
  [/ortanca/, 'Yorumlara aynı gün cevap verin ve gönderi sonunda tek bir soru sorun.'],
  [/HTTPS yok/, 'Barındırma panelinden ücretsiz SSL (HTTPS) sertifikasını açın.'],
  [/Mobil hız|yavaş/, 'Ana sayfadaki büyük görselleri WebP yapıp küçültün.'],
  [/geçici/, 'Ana adres yönlendirmesini kalıcı (301) yapın.'],
  [/Mobil görünüm/, 'Siteyi mobil uyumlu bir temaya taşıyın.'],
  [/telefon ya da WhatsApp yok|WhatsApp bağlantısı yok/, 'Sitenin her sayfasına sabit bir WhatsApp düğmesi ekleyin.'],
  [/açıklaması|başlığı yok/, 'Her sayfaya işletme adı + şehir içeren bir başlık ve 150 karakterlik açıklama yazın.'],
  [/schema/, 'Sitenize işletme bilgilerini (ad, telefon, bölge) schema olarak ekleyin.'],
  [/web sitenize gitmiyor|Instagram hesabınıza bağlantı yok/, 'Instagram ↔ site bağlantılarını karşılıklı yapın.'],
  [/açılamadı|açılmadı|hata kodu/, 'Site adresinizi ve barındırma durumunuzu kontrol edin.'],
  [/okunamadı/, 'Instagram hesabınızı ücretsiz profesyonel hesaba (İşletme) çevirin.'],
];

export function analizUret({ kullanici, siteUrl, ig, site, hiz, icerik, harita, simdi = Date.now() }) {
  const bolumler = [];
  const i = (ig || kullanici) ? instagramBulgulari(ig, simdi) : { ozet: {} }; if (ig || kullanici) bolumler.push({ ad: 'Instagram profili', ek: i.ozet.takipci ? `${sayi(i.ozet.gonderi)} GÖNDERİ · ${sayi(i.ozet.takipci)} TAKİPÇİ` : '', ...i });
  if (icerik) bolumler.push({ ad: 'İçerik ve görsel dil', ek: `SON ${icerik.adet} GÖNDERİ`, durum: icerik.eksik.length ? 'a' : 'y',
    b: [...(icerik.ilk ? [['n', 'İlk izlenim: ' + icerik.ilk]] : []), ...icerik.guclu.map(x => ['y', x]), ...icerik.eksik.map(x => ['a', x])] });
  const hb = haritaBulgulari(harita, siteUrl); if (hb) bolumler.push({ ad: 'Google Haritalar', ek: hb.ek, durum: hb.durum, b: hb.b });
  const sb = siteBulgulari(site, hiz); if (sb) bolumler.push({ ad: 'Web sitesi', ek: alan(siteUrl).toUpperCase(), ...sb });
  else bolumler.push({ ad: 'Web sitesi', ek: '', durum: 'k', b: [['k', 'Web sitesi bulunamadı: Google’da güven veren ilk adres eksik.']] });
  const t = tutarlilikBulgulari(ig, site, kullanici, siteUrl); if (t) bolumler.push({ ad: 'Bilgi tutarlılığı', ek: '', ...t });

  const hepsi = bolumler.flatMap(x => x.b);
  const sirala = a => [...a].sort((x, y) => onem(x[1]) - onem(y[1]) || (x[0] === 'k' ? -1 : 0) - (y[0] === 'k' ? -1 : 0));
  const guclu = hepsi.filter(x => x[0] === 'y' && !SIRADAN.test(x[1])).sort((x, y) => gOnem(x[1]) - gOnem(y[1])).map(x => x[1]).slice(0, 3);
  const eksik = [...sirala(hepsi.filter(x => x[0] === 'k')), ...sirala(hepsi.filter(x => x[0] === 'a'))].map(x => x[1]);
  const ig0 = icerik?.guclu?.[0]; if (ig0) guclu.splice(1, 0, ig0); guclu.length = Math.min(guclu.length, 3);
  // İçerik incelemesinden en az bir eksik ve bir öneri özete girsin: raporun en kişisel kısmı.
  const ie = icerik?.eksik?.[0];
  if (ie && !eksik.slice(0, 3).includes(ie)) eksik.splice(Math.min(2, eksik.length), 0, ie);
  const oneri = icerik?.oneri?.length ? [icerik.oneri[0]] : [];
  for (const e of eksik.slice(0, 6)) { const o = ONERILER.find(([re]) => re.test(e)); if (o && !oneri.includes(o[1])) oneri.push(o[1]); if (oneri.length === 3) break; }
  if (!siteUrl && oneri.length < 3) oneri.push('Tek sayfalık bir web sitesi ve Google İşletme Profili açın.');
  return {
    v: 1, t: simdi, k: kullanici, ad: i.ozet.ad || kullanici || alan(siteUrl), site: siteUrl || '',
    bolumler: bolumler.map(x => ({ ad: x.ad, ek: x.ek, d: x.durum, b: x.b })),
    guclu, eksik: eksik.slice(0, 3), oneri: oneri.slice(0, 3), notlar: [], harita: !!harita && !harita.hata,
  };
}

// ---------- imzalı rapor bağlantısı ----------
const imza = (d, env = process.env) => crypto.createHmac('sha256', env.IG_APP_SECRET || 'yerel').update(d).digest('base64url').slice(0, 22);
export function raporLinki(rapor, env = process.env) {
  const d = zlib.deflateRawSync(Buffer.from(JSON.stringify(rapor)), { level: 9 }).toString('base64url');
  return `${SITE}/api/rapor/?d=${d}&s=${imza(d, env)}`;
}
export function raporCoz(d, s, env = process.env) {
  if (!d || !s || imza(d, env) !== s) return null;
  try { return JSON.parse(zlib.inflateRawSync(Buffer.from(d, 'base64url')).toString()); } catch { return null; }
}

// ---------- mesajlar ----------
export function waMetni(r, link) {
  const ozet = [...r.guclu.slice(0, 1).map(x => '✅ ' + x), ...r.eksik.slice(0, 2).map(x => '❗ ' + x)].join('\n');
  const not = r.notlar?.length ? `\n\n📝 ${r.notlar[0]}` : '';
  return `Merhaba! Ücretsiz Dijital Görünürlük Analiziniz hazır 📊\n\n${ozet}${not}\n\nRaporunuz ve bu hafta yapabileceğiniz 3 adım:\n${link}\n\n${r.harita ? 'Yakınınızda arama yapan müşterilerin sizi nerede gördüğünü' : 'Google Haritalar ve yerel aramalardaki görünümünüzü'} kısa bir görüşmede birlikte inceleyebiliriz; uygun olduğunuz saati yazmanız yeterli.\n\nDK Dijital Media`;
}

export async function tg(yontem, govde, env = process.env) {
  const { TG_BOT_TOKEN: t } = env; if (!t) return null;
  const r = await fetch(`https://api.telegram.org/bot${t}/${yontem}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(govde) }).catch(() => null);
  return r?.json().catch(() => null);
}

// Analizi baştan sona yapar ve Telegram'a gönderir.
export async function analizVeBildir({ kullanici, site }, env = process.env) {
  kullanici = kullaniciTemizle(kullanici);
  const sosyalMi = u => /instagram\.com|linktr\.ee|wa\.me|whatsapp\.com|facebook\.com|tiktok\.com/i.test(u);
  let ig = null, s = null, hiz = null, asilSite = '';
  if (kullanici) {
    ig = await instagramVerisi(kullanici, env);
    const u = siteTemizle(site) || (ig && !ig.hata ? siteTemizle(ig.website) : '');
    asilSite = sosyalMi(u) ? '' : u;
    if (asilSite) { hiz = hizVerisi(asilSite, env); s = await siteVerisi(asilSite); }
  } else {
    // Yalnızca site verildi: Instagram hesabını sitedeki bağlantıdan bul.
    const u = siteTemizle(site); asilSite = sosyalMi(u) ? '' : u;
    if (asilSite) {
      hiz = hizVerisi(asilSite, env);
      s = await siteVerisi(asilSite);
      kullanici = s && !s.hata ? s.instagram : '';
      if (kullanici) ig = await instagramVerisi(kullanici, env);
    }
  }
  const [icerik, harita, hizSon] = await Promise.all([
    icerikIncele(ig, env),
    haritaVerisi({ ad: ig && !ig.hata ? ig.name : (s && !s.hata ? s.baslik.split(/[|\-–—·]/)[0].trim() : ''), kullanici, site: asilSite }, env),
    hiz,
  ]);
  hiz = hizSon;
  const rapor = analizUret({ kullanici, siteUrl: asilSite, ig, site: s, hiz, icerik, harita });
  return gonder(rapor, { kontrol: kontrolNotu({ hiz, asilSite, icerik, harita, env }) }, env);
}

function kontrolNotu({ hiz, asilSite, icerik, harita, env }) {
  const n = [];
  if (asilSite && !hiz) n.push('Mobil hız ölçülemedi.');
  if (icerik) n.push(`🖼 İçerik incelemesi: ${icerik.adet} kapak okundu; yorumları göndermeden önce oku.`);
  else if (env.ANTHROPIC_API_KEY) n.push('🖼 İçerik incelemesi yapılamadı.');
  if (harita?.ad) n.push(`📍 Haritada eşleşen: ${harita.ad}, ${harita.adres || ''} (${harita.eslesme === 'site' ? 'site ile doğrulandı' : 'yalnız ad eşleşmesi, KONTROL ET'})${harita.link ? '\n' + harita.link : ''}`);
  else if (harita?.yok) n.push(`📍 Haritada "${harita.sorgu}" için kayıt bulunamadı; Google'da elle bak, varsa raporu "/not" ile düzelt.`);
  return n.join('\n');
}

// Raporu imzalayıp iki Telegram mesajı gönderir (özet + WhatsApp metni). /not da bunu kullanır.
export async function gonder(rapor, { kontrol = '', baslik = '📊 Analiz taslağı hazır' } = {}, env = process.env) {
  const link = raporLinki(rapor, env);
  const simge = { y: '✅', a: '❗', k: '❌' };
  await tg('sendMessage', {
    chat_id: env.TG_CHAT_ID, disable_web_page_preview: true,
    text: `${baslik}: ${rapor.ad}${rapor.k ? ` (@${rapor.k})` : ''}\n${rapor.bolumler.map(b => `${simge[b.d]} ${b.ad}`).join('  ')}\n${kontrol ? kontrol + '\n' : ''}${rapor.notlar?.length ? '📝 Notlar: ' + rapor.notlar.length + '\n' : ''}\nRapor: ${link}\n\nKontrol et; not eklemek için bu mesajı yanıtla. Sonra alttaki mesajı WhatsApp'ta ilet 👇`,
  }, env);
  await tg('sendMessage', { chat_id: env.TG_CHAT_ID, disable_web_page_preview: true, text: waMetni(rapor, link) }, env);
  return { rapor, link };
}

export const ic = { ortanca, tarihTR, alan };

// ---------- arka plan tetikleme (çağıranı bekletmez) ----------
export const icImza = (govde, env = process.env) => crypto.createHmac('sha256', env.IG_APP_SECRET || 'yerel').update(govde).digest('hex');
export async function tetikle(veri, env = process.env) {
  const govde = JSON.stringify(veri);
  // Analiz ~30–50 sn sürer; ayrı bir fonksiyon çağrısında çalışır, burada yalnızca başlatılır.
  await fetch(`${SITE}/api/analiz/`, { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-dk-imza': icImza(govde, env) }, body: govde, signal: AbortSignal.timeout(2500) }).catch(() => {});
}
export const tgGizli = (env = process.env) => crypto.createHash('sha256').update('dk-tg:' + (env.TG_BOT_TOKEN || '')).digest('hex').slice(0, 40);
