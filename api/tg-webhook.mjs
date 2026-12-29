// Telegram bot komutları (yalnızca TG_CHAT_ID sohbetinden):
//   /analiz kullanici_adi [site]   ör. /analiz kafe_x kafex.com
//   /analiz - site.com             (Instagram'sız, yalnız site)
import { tetikle, tg, tgGizli, kullaniciTemizle, siteTemizle, raporCoz, gonder } from './_lib/analiz.mjs';

const YARDIM = 'Komutlar:\n/analiz kullanici_adi [site]\n  ör. /analiz kafe_x kafex.com\n/analiz - site.com  (yalnız site)\n\nRapor ~30 sn içinde buraya gelir; kontrol edip WhatsApp\'tan iletirsin.\n\nNot eklemek: rapor mesajını YANITLA ve notunu yaz (ya da /not ...). Notlar raporda "ekibin notu" olarak en üstte çıkar; ilk not WhatsApp mesajına da girer.\n/not sil  → notları temizler';

export async function POST(req) {
  if (req.headers.get('x-telegram-bot-api-secret-token') !== tgGizli()) return new Response('yasak', { status: 401 });
  const u = await req.json().catch(() => ({}));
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
