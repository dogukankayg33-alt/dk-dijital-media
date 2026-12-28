// Haftalık (Vercel cron): Instagram erişim anahtarı ~60 günde dolar. IG_TOKEN_TARIHI (YYYY-AA-GG) üzerinden
// 50. günden itibaren Telegram'a hatırlatma gönderir. Anahtarı kendisi göndermez.
export async function GET(req) {
  if (process.env.CRON_SECRET && req.headers.get('authorization') !== `Bearer ${process.env.CRON_SECRET}`)
    return new Response('yasak', { status: 401 });
  const t = process.env.IG_TOKEN_TARIHI;
  if (!t) return new Response('tarih yok');
  const gun = Math.floor((Date.now() - new Date(t + 'T00:00:00Z').getTime()) / 864e5);
  if (gun >= 50 && process.env.TG_BOT_TOKEN && process.env.TG_CHAT_ID) {
    await fetch(`https://api.telegram.org/bot${process.env.TG_BOT_TOKEN}/sendMessage`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: process.env.TG_CHAT_ID, text: `⚠️ Instagram erişim anahtarı ${gun} günlük (60 günde dolar).\nMeta geliştirici panelinden yeni anahtar üretip Vercel'de IG_ACCESS_TOKEN ve IG_TOKEN_TARIHI değerlerini güncelleyin.` }),
    });
  }
  return new Response(`gun ${gun}`);
}
