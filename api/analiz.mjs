// İç uç: imzalı istekle analizi çalıştırır ve sonucu Telegram'a yollar.
import crypto from 'node:crypto';
import { analizVeBildir, icImza, tg } from './_lib/analiz.mjs';

export const config = { maxDuration: 60 };

export async function POST(req) {
  const ham = await req.text();
  const gelen = req.headers.get('x-dk-imza') || '', beklenen = icImza(ham);
  if (gelen.length !== beklenen.length || !crypto.timingSafeEqual(Buffer.from(gelen), Buffer.from(beklenen))) return new Response('imza', { status: 401 });
  let v; try { v = JSON.parse(ham); } catch { return new Response('json', { status: 400 }); }
  try { const { link } = await analizVeBildir(v); return Response.json({ ok: true, link }); }
  catch (e) { await tg('sendMessage', { chat_id: process.env.TG_CHAT_ID, text: `⚠️ Analiz hazırlanamadı (@${v.kullanici || '?'}): ${e.message}` }); return new Response('hata', { status: 500 }); }
}
