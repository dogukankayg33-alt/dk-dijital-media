// Telegram bot komutları (yalnızca TG_CHAT_ID sohbetinden):
//   /analiz kullanici_adi [site]   ör. /analiz kafe_x kafex.com
//   /analiz - site.com             (Instagram'sız, yalnız site)
import { tetikle, tg, tgGizli, kullaniciTemizle, siteTemizle, raporCoz, gonder } from './_lib/analiz.mjs';
import { gunlukPlan, taramaBaslat, sektorBul, durumDugmeleri, panelLinki, kisaLink } from './_lib/satis.mjs';
import { guncelle, getir, liste, bugunIsleri, depoVar, DURUM } from './_lib/crm.mjs';

const YARDIM = 'Komutlar:\n/analiz kullanici_adi [site]\n  ör. /analiz kafe_x kafex.com\n/analiz - site.com  (yalnız site)\n\nRapor ~30 sn içinde buraya gelir; kontrol edip WhatsApp\'tan iletirsin.\n\nNot eklemek: rapor mesajını YANITLA ve notunu yaz (ya da /not ...). Notlar raporda "ekibin notu" olarak en üstte çıkar; ilk not WhatsApp mesajına da girer.\n/not sil  → notları temizler\n\nSatış:\n/satis  → bugünün listesini şimdi hazırla (hafta içi 09:30 kendiliğinden gelir)\n/bul kelime ilçe [il] [adet]\n  ör. /bul kuaför Kadıköy\n  ör. /bul plastik_enjeksiyon Gebze Kocaeli 5\n  (birden çok arama: her birini ayrı satıra yaz)\n\nCRM:\n/panel  → satış paneli (tüm işletmeler, durum, not, anlaşma)\n/bugun  → bugünün takipleri ve görüşmeleri';

export async function POST(req) {
  if (req.headers.get('x-telegram-bot-api-secret-token') !== tgGizli()) return new Response('yasak', { status: 401 });
  const u = await req.json().catch(() => ({}));
  if (u.callback_query) { await durum(u.callback_query); return new Response('ok'); }
  const m = u.message; if (!m?.text) return new Response('ok');
  const sohbet = String(m.chat?.id);
  if (sohbet !== String(process.env.TG_CHAT_ID)) return new Response('ok');
  const [komut, a = '', b = ''] = m.text.trim().split(/\s+/);
  const yanit = m.reply_to_message;
  if (yanit && (/^\/not\b/i.test(komut) || !komut.startsWith('/'))) {
    await notEkle(sohbet, yanit, m.text.trim().replace(/^\/not\b\s*/i, ''));
  } else if (/^\/not\b/i.test(komut)) {
    await tg('sendMessage', { chat_id: sohbet, text: 'Not eklemek için rapor mesajını yanıtla (sağa kaydır → Yanıtla) ve notunu yaz.' });
  } else if (/^\/analiz/i.test(komut)) {
    const kullanici = a === '-' ? '' : kullaniciTemizle(a), site = siteTemizle(b);
    if (!kullanici && !site) { await tg('sendMessage', { chat_id: sohbet, text: YARDIM }); return new Response('ok'); }
    await tg('sendMessage', { chat_id: sohbet, text: `⏳ Analiz başladı: ${kullanici ? '@' + kullanici : ''} ${site}`.trim() });
    await tetikle({ kullanici, site });
  } else if (/^\/satis/i.test(komut)) {
    const plan = gunlukPlan();
    await tg('sendMessage', { chat_id: sohbet, text: '⏳ Bugünün listesi: ' + plan.map(h => h.kelime + ' · ' + (h.mah ? h.mah + ', ' : '') + h.ilce).join(' + ') });
    await taramaBaslat(plan);
  } else if (/^\/bul/i.test(komut)) {
    // Tek mesajda birden çok satır olabilir (her satır ayrı arama; "/bul" yazmak isteğe bağlı, en fazla 8 satır).
    const satirlar = m.text.split(/\r?\n/).map(s => s.trim().replace(/^\/bul\S*\s*/i, '')).filter(Boolean).slice(0, 8);
    const plan = [];
    for (const s of satirlar) {
      const p = s.split(/\s+/);
      if (p.length < 2) continue;
      const adet = /^\d+$/.test(p.at(-1)) ? Math.min(20, Math.max(1, +p.pop())) : 10;
      const il = /^(istanbul|İstanbul|kocaeli)$/i.test(p.at(-1) || '') && p.length > 2 ? p.pop() : (/izmit|gebze|darıca|körfez|gölcük|kartepe|başiskele|çayırova|derince|dilovası|karamürsel|kandıra/i.test(p.at(-1)) ? 'Kocaeli' : 'İstanbul');
      const ilce = p.pop(), kelime = p.join(' ').replace(/_/g, ' ');
      plan.push({ grup: sektorBul(kelime), il: il.replace(/^istanbul$/i, 'İstanbul').replace(/^kocaeli$/i, 'Kocaeli'), ilce, kelime, adet });
    }
    if (!plan.length) { await tg('sendMessage', { chat_id: sohbet, text: 'Kullanım: /bul kelime ilçe [il] [adet]\nör. /bul kuaför Kadıköy\nBirden çok arama için her birini ayrı satıra yaz.' }); return new Response('ok'); }
    await tg('sendMessage', { chat_id: sohbet, text: '⏳ Aranıyor:\n' + plan.map(h => '• ' + h.kelime + ' · ' + h.ilce + ' (' + h.il + ') · ' + h.adet).join('\n') });
    await taramaBaslat(plan);
  } else if (/^\/panel/i.test(komut)) {
    await tg('sendMessage', { chat_id: sohbet, text: '🗂 Satış paneli: ' + panelLinki() });
  } else if (/^\/bugun/i.test(komut)) {
    await tg('sendMessage', { chat_id: sohbet, text: await bugunMetni(), parse_mode: 'HTML', disable_web_page_preview: true });
  } else if (/^\/(start|yardim|help)/i.test(komut)) {
    await tg('sendMessage', { chat_id: sohbet, text: YARDIM });
  }
  return new Response('ok');
}

// Yanıtlanan mesajdaki rapor bağlantısını çözer, notu ekler, yeni imzalı bağlantıyla tekrar gönderir.
async function notEkle(sohbet, yanit, metin) {
  const metinler = [yanit.text || '', ...(yanit.entities || []).filter(e => e.url).map(e => e.url)].join(' ');
  const u = (metinler.match(/https:\/\/www\.dkdijitalmedia\.com\/api\/rapor\/\?\S+/) || [])[0];
  const q = u ? new URL(u).searchParams : null;
  const r = q ? raporCoz(q.get('d'), q.get('s')) : null;
  if (!r) { await tg('sendMessage', { chat_id: sohbet, text: 'Bu mesajda rapor bağlantısı bulamadım. Analiz taslağı mesajını yanıtla.' }); return; }
  if (/^sil$/i.test(metin)) r.notlar = [];
  else if (!metin) { await tg('sendMessage', { chat_id: sohbet, text: 'Notun boş görünüyor.' }); return; }
  else r.notlar = [...(r.notlar || []), metin.slice(0, 400)].slice(-4);
  await gonder(r, { baslik: r.notlar.length ? '📝 Not eklendi' : '🧹 Notlar silindi' });
}

// Satış kartındaki durum düğmeleri: CRM kaydını günceller ve kartın son satırını değiştirir.
const KOD = { g: 'gonderildi', c: 'cevap', x: 'gecildi', h: 'red', r: 'yeni' };
async function durum(q) {
  if (String(q.message?.chat?.id) !== String(process.env.TG_CHAT_ID)) return;
  const [on, d, id] = String(q.data || '').split(':');
  if (on !== 'st' || !KOD[d]) return;
  const yeni = KOD[d];
  let a = null;
  if (id && depoVar()) a = await guncelle(id, { durum: yeni }, process.env, 'telegram').catch(e => (console.error('crm', e.message), null));
  const saat = new Date().toLocaleString('tr-TR', { timeZone: 'Europe/Istanbul', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
  const klavye = (q.message.reply_markup?.inline_keyboard || []).filter(s => !s.some(b => String(b.callback_data || '').startsWith('st:')));
  klavye.push(...(yeni === 'yeni' ? durumDugmeleri(id) : yeni === 'gonderildi' ? durumDugmeleri(id, 'gonderildi') : durumDugmeleri(id, DURUM[yeni].ad + ' · ' + saat)));
  if (yeni === 'gonderildi') klavye.at(-1)[0].text = '✅ Gönderildi · ' + saat;
  await tg('editMessageReplyMarkup', { chat_id: q.message.chat.id, message_id: q.message.message_id, reply_markup: { inline_keyboard: klavye } });
  const takip = a?.takip ? ' Takip: ' + a.takip.split('-').reverse().join('.') : '';
  const bilgi = { gonderildi: '3 gün içinde cevap yoksa tek kısa takip mesajı at.' + takip, cevap: 'Sıcak! Karttaki 2. mesajı gönder ve 24 saat içinde görüşmeyi ayarla. Panelde görüşme tarihini gir.', gecildi: 'Geçildi.', red: 'Tamam; bu işletmeye bir daha yazılmaz.', yeni: 'Durum sıfırlandı.' }[yeni];
  await tg('answerCallbackQuery', { callback_query_id: q.id, text: bilgi, show_alert: yeni === 'cevap' });
  if (yeni === 'gonderildi') await tg('sendMessage', { chat_id: q.message.chat.id, reply_to_message_id: q.message.message_id, text: 'Takip mesajı (3 gün sonra, cevap gelmediyse):\n\nMerhaba, geçen gün yazmıştım. İşletmenize özel hazırladığım kısa incelemeyi göndermemi ister misiniz? Uygun değilse hiç sorun değil, iyi çalışmalar dilerim.\nDoğukan · DK Dijital Media' });
  if (yeni === 'cevap' && a) await tg('sendMessage', { chat_id: q.message.chat.id, reply_to_message_id: q.message.message_id, text: '2. mesaj (kısa linkli, açılınca sana haber gelir):\n\n' + a.metin.ikinci_mesaj.replace('{SUNUM}', kisaLink(a.kod)) });
}

// /bugun: takip zamanı gelenler, bugünkü görüşmeler, yazılmayı bekleyen sıcak işletmeler.
const e = s => String(s ?? '').replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
async function bugunMetni() {
  if (!depoVar()) return 'CRM veritabanı henüz bağlı değil.';
  const b = bugunIsleri(await liste());
  const satir = a => `• <a href="${panelLinki(a.id)}">${e(a.ad)}</a> · ${e(a.mah || a.ilce)} · ${e(DURUM[a.durum]?.ad)}`;
  const bolum = (bas, l) => l.length ? `<b>${bas} (${l.length})</b>\n${l.slice(0, 15).map(satir).join('\n')}` : '';
  const gun = new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Istanbul' });
  const gs = b.gorev.length ? `<b>✅ Yapılacak işler (${b.gorev.length})</b>\n${b.gorev.slice(0, 15).map(g => `• ${g.t < gun ? '⚠️ ' : ''}${e(g.m)} · <a href="${panelLinki(g.a.id)}">${e(g.a.ad)}</a>${g.a.tel ? ' · ' + e(g.a.tel) : ''}${g.s ? ' · ' + g.s : ''}`).join('\n')}` : '';
  const m = [gs, bolum('📅 Bugünkü görüşmeler', b.gorusme), bolum('🔁 Takip zamanı gelenler', b.takip), bolum('🔥 Yazılmayı bekleyen sıcaklar', b.yeniSicak)].filter(Boolean);
  return m.length ? m.join('\n\n') + `\n\n🗂 ${panelLinki()}` : 'Bugün için bekleyen iş yok. 🎉\n🗂 ' + panelLinki();
}
