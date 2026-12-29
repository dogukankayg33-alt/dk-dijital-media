// Günlük satış taraması (Vercel cron, hafta içi 09:30): bugünün iki aramasını yapar, adayları işlemeye yollar.
import { gunlukPlan, taramaBaslat } from './_lib/satis.mjs';

export async function GET(req) {
  const s = process.env.CRON_SECRET;
  const yetkili = s ? req.headers.get('authorization') === `Bearer ${s}` : /vercel-cron/i.test(req.headers.get('user-agent') || '');
  if (!yetkili) return new Response('yasak', { status: 401 });
  if (process.env.SATIS_KAPALI === '1') return new Response('kapali');
  const ozet = await taramaBaslat(gunlukPlan());
  return new Response(ozet.join('\n'));
}
