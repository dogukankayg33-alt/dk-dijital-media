// İç uç: tek bir aday işletmeyi inceler, CRM'e kaydeder ve Telegram'a satış kartı gönderir (imzalı istek).
import crypto from 'node:crypto';
import { icImza, tg } from './_lib/analiz.mjs';
import { adayIsle, kartGonder } from './_lib/satis.mjs';
import { adayKaydet, guncelle, depoVar } from './_lib/crm.mjs';

export const config = { maxDuration: 60 };

export async function POST(req) {
  const ham = await req.text();
  const gelen = req.headers.get('x-dk-imza') || '', beklenen = icImza(ham);
  if (gelen.length !== beklenen.length || !crypto.timingSafeEqual(Buffer.from(gelen), Buffer.from(beklenen))) return new Response('imza', { status: 401 });
  let v; try { v = JSON.parse(ham); } catch { return new Response('json', { status: 400 }); }
  try {
    const s = await adayIsle(v);
    // CRM kaydı: veritabanı yoksa ya da hata verirse kart yine gider (eski davranış).
    let kayit = null;
    if (depoVar()) {
      try {
        const r = await adayKaydet(s);
        if (!r.yeni) return new Response('zaten-var'); // aynı işletmeye ikinci kart gitmez
        kayit = r.kayit;
      } catch (e) { console.error('crm', e.message); }
    }
    const tgId = await kartGonder(s, process.env, kayit);
    if (kayit && tgId) await guncelle(kayit.id, { tg: tgId }).catch(e => console.error('crm tg', e.message));
    return new Response('ok');
  } catch (e) { await tg('sendMessage', { chat_id: process.env.TG_CHAT_ID, text: `⚠️ Aday işlenemedi (${v.aday?.ad || '?'}): ${e.message}` }); return new Response('hata', { status: 500 }); }
}
