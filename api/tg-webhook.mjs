// Telegram bot komutları (yalnızca TG_CHAT_ID sohbetinden):
//   /analiz kullanici_adi [site]   ör. /analiz kafe_x kafex.com
//   /analiz - site.com             (Instagram'sız, yalnız site)
import { tetikle, tg, tgGizli, kullaniciTemizle, siteTemizle } from './_lib/analiz.mjs';

const YARDIM = 'Komutlar:\n/analiz kullanici_adi [site]\n  ör. /analiz kafe_x kafex.com\n/analiz - site.com  (yalnız site)\n\nRapor ~30 sn içinde buraya gelir; kontrol edip WhatsApp\'tan iletirsin.';

export async function POST(req) {
  if (req.headers.get('x-telegram-bot-api-secret-token') !== tgGizli()) return new Response('yasak', { status: 401 });
  const u = await req.json().catch(() => ({}));
  const m = u.message; if (!m?.text) return new Response('ok');
  const sohbet = String(m.chat?.id);
  if (sohbet !== String(process.env.TG_CHAT_ID)) return new Response('ok');
  const [komut, a = '', b = ''] = m.text.trim().split(/\s+/);
  if (/^\/analiz/i.test(komut)) {
    const kullanici = a === '-' ? '' : kullaniciTemizle(a), site = siteTemizle(b);
    if (!kullanici && !site) { await tg('sendMessage', { chat_id: sohbet, text: YARDIM }); return new Response('ok'); }
    await tg('sendMessage', { chat_id: sohbet, text: `⏳ Analiz başladı: ${kullanici ? '@' + kullanici : ''} ${site}`.trim() });
    await tetikle({ kullanici, site });
  } else if (/^\/(start|yardim|help)/i.test(komut)) {
    await tg('sendMessage', { chat_id: sohbet, text: YARDIM });
  }
  return new Response('ok');
}
