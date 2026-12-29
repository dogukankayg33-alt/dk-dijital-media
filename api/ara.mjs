// Telegram URL düğmeleri tel: desteklemiyor; bu uç numarayı arama bağlantısına yönlendirir.
export function GET(req) {
  const t = new URL(req.url).searchParams.get('t') || '';
  if (!/^\+90\d{10}$/.test(t)) return new Response('numara', { status: 400 });
  return new Response(`<!DOCTYPE html><meta charset="utf-8"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0;url=tel:${t}"><a href="tel:${t}" style="font:700 28px system-ui">${t} ara</a>`, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}
