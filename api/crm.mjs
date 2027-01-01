// Satış paneli API'si (tek fonksiyon, ?islem= ile yönlenir).
//   POST giris {sifre}          → oturum çerezi (PANEL_SIFRE)
//   GET  liste                  → tüm kayıtlar (panel)
//   GET  aday&id=               → tek kayıt
//   POST guncelle {id, ...}     → durum, not, takip, görüşme, tutar, hizmetler, e-posta
//   POST ekle {ad, tel, kisi, ...}  → otomasyon dışından müşteri (elle)
//   POST tara {kelime, mah, ilce, adet} → yeni tarama (kartlar Telegram'a ve panele düşer)
//   GET  kisa&k=                → /s/<kod>: sunumu açar, açılışı kaydeder, Telegram'a haber verir
import { tg } from './_lib/analiz.mjs';
import { taramaBaslat, sektorBul, GRUP, durumDugmeleri, panelLinki, gunlukPlan } from './_lib/satis.mjs';
import { DURUM, GOREV, ONCELIK, depoVar, liste, getir, guncelle, elleEkle, kisaCoz, acilmaSay, oturumAc, oturumGecerli, sifreDogru, girisSiniri } from './_lib/crm.mjs';

export const config = { maxDuration: 30 };

const json = (v, st = 200, ek = {}) => new Response(JSON.stringify(v), { status: st, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex', ...ek } });
const botMu = ua => /bot|crawl|spider|preview|facebookexternalhit|whatsapp|telegram|slack|discord|skype|curl|wget|python|headless/i.test(ua || '');

export async function GET(req) {
  const u = new URL(req.url), islem = u.searchParams.get('islem');
  if (islem === 'kisa') return kisa(req, u.searchParams.get('k'));
  if (!oturumGecerli(req.headers.get('cookie'))) return json({ hata: 'giris' }, 401);
  if (!depoVar()) return json({ hata: 'depo', mesaj: 'CRM veritabanı bağlı değil (Vercel → Storage → Upstash Redis).' }, 503);
  if (islem === 'liste') return json({ kayitlar: await liste(), durumlar: DURUM, gorevTur: GOREV, oncelik: ONCELIK, sektorler: Object.fromEntries(Object.entries(GRUP).map(([k, v]) => [k, v.ad])), kelimeler: Object.fromEntries(Object.entries(GRUP).map(([k, v]) => [k, v.kelime])), plan: gunlukPlan(), simdi: Date.now() });
  if (islem === 'aday') { const a = await getir(u.searchParams.get('id') || ''); return a ? json(a) : json({ hata: 'yok' }, 404); }
  return json({ hata: 'islem' }, 400);
}

export async function POST(req) {
  const u = new URL(req.url), islem = u.searchParams.get('islem');
  const v = await req.json().catch(() => ({}));
  if (islem === 'giris') {
    if (!process.env.PANEL_SIFRE) return json({ hata: 'PANEL_SIFRE tanımlı değil' }, 503);
    const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim();
    if (depoVar() && !(await girisSiniri(ip).catch(() => true))) return json({ hata: 'Çok fazla deneme, 15 dakika sonra tekrar deneyin.' }, 429);
    if (!sifreDogru(v.sifre)) return json({ hata: 'Şifre yanlış' }, 401);
    return json({ ok: true }, 200, { 'Set-Cookie': `dkp=${oturumAc()}; Path=/; Max-Age=${30 * 86400}; HttpOnly; Secure; SameSite=Strict` });
  }
  if (islem === 'cikis') return json({ ok: true }, 200, { 'Set-Cookie': 'dkp=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Strict' });
  if (!oturumGecerli(req.headers.get('cookie'))) return json({ hata: 'giris' }, 401);
  // Çapraz site isteklerine karşı: yalnızca aynı kökenden.
  const koken = req.headers.get('origin');
  if (koken && new URL(koken).host !== u.host) return json({ hata: 'köken' }, 403);
  if (!depoVar()) return json({ hata: 'depo' }, 503);

  if (islem === 'guncelle') {
    const izinli = ['durum', 'not', 'notSil', 'takip', 'gorusme', 'tutar', 'hizmetler', 'eposta', 'tel', 'kisi', 'kanal', 'kapsam', 'oncelik', 'ad', 'gorevEkle', 'gorev', 'gorevSil'];
    const d = Object.fromEntries(Object.entries(v).filter(([k]) => izinli.includes(k)));
    const a = await guncelle(String(v.id || ''), d).catch(e => ({ hata: e.message }));
    if (a.hata) return json(a, 404);
    // Telegram kartındaki düğme de aynı durumu göstersin.
    if (d.durum && a.tg?.m) {
      const saat = new Date().toLocaleString('tr-TR', { timeZone: 'Europe/Istanbul', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
      const son = a.durum === 'yeni' ? durumDugmeleri(a.id) : a.durum === 'gonderildi' ? durumDugmeleri(a.id, 'gonderildi') : durumDugmeleri(a.id, DURUM[a.durum].ad + ' · ' + saat + ' (panel)');
      await tg('editMessageReplyMarkup', { chat_id: a.tg.c, message_id: a.tg.m, reply_markup: { inline_keyboard: [...ustDugmeler(a), ...son] } }).catch(() => {});
    }
    return json(a);
  }
  if (islem === 'ekle') {
    const a = await elleEkle(v).catch(e => ({ hata: e.message }));
    return a.hata ? json(a, 400) : json(a);
  }
  if (islem === 'tara') {
    const kelime = String(v.kelime || '').trim().slice(0, 60), ilce = String(v.ilce || 'Pendik').trim().slice(0, 40), mah = String(v.mah || '').trim().slice(0, 40);
    if (!kelime) return json({ hata: 'kelime' }, 400);
    const ozet = await taramaBaslat([{ grup: sektorBul(kelime), il: String(v.il || 'İstanbul'), ilce, mah, kelime, adet: Math.min(20, Math.max(1, +v.adet || 10)) }]);
    return json({ ok: true, ozet });
  }
  return json({ hata: 'islem' }, 400);
}

// Kartın üst düğmeleri (WhatsApp, sunum, katalog, harita, panel) kayıttan yeniden kurulur.
function ustDugmeler(a) {
  const d = String(a.tel || '').replace(/\D/g, '').replace(/^90/, '').replace(/^0/, '');
  const wa = /^5\d{9}$/.test(d) ? '90' + d : '';
  return [
    [wa ? { text: '💬 WhatsApp’ta aç', url: `https://wa.me/${wa}` + (a.durum === 'yeni' && a.metin?.ilk_mesaj ? '?text=' + encodeURIComponent(a.metin.ilk_mesaj) : '') } : { text: '☎️ Ara: ' + a.tel, url: `https://www.dkdijitalmedia.com/api/ara/?t=${encodeURIComponent('+90' + d)}` }],
    [{ text: '📊 Sunum', url: a.sunum }, { text: '📘 Katalog', url: a.katalog || 'https://www.dkdijitalmedia.com/katalog/genel.pdf' }, { text: '📍 Harita', url: a.harita || 'https://maps.google.com' }],
    [{ text: '🗂 Panelde aç (not, takip, anlaşma)', url: panelLinki(a.id) }],
  ];
}

async function kisa(req, kod) {
  const yonlen = yer => new Response(null, { status: 302, headers: { Location: yer, 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' } });
  if (!depoVar()) return yonlen('/');
  const a = await kisaCoz(kod).catch(() => null);
  if (!a || !a.sunum) return yonlen('/');
  const ua = req.headers.get('user-agent') || '';
  // Önizleme botları ve panelden kendi açışımız sayılmaz.
  if (!botMu(ua) && !oturumGecerli(req.headers.get('cookie'))) {
    const ilk = !a.acilma, bildir = ilk || Date.now() - (a.sonBildirim || 0) > 6 * 3600e3;
    if (bildir) a.sonBildirim = Date.now();
    await acilmaSay(a).catch(() => {});
    if (bildir) await tg('sendMessage', { chat_id: process.env.TG_CHAT_ID, parse_mode: 'HTML', disable_web_page_preview: true, text: `👀 <b>${String(a.ad).replace(/[&<>]/g, '')}</b> sunumu ${ilk ? 'açtı' : 'yine açtı (' + a.acilma + '. kez)'}.\nŞimdi sıcak: kısa bir mesaj ya da arama için iyi an.\n🗂 ${panelLinki(a.id)}` }).catch(() => {});
  }
  return yonlen(a.sunum);
}
