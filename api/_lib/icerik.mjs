// İçerik ve görsel dil incelemesi: son gönderilerin kapakları + biyografi Claude'a gösterilir,
// somut ve kısa Türkçe gözlemler JSON olarak döner. ANTHROPIC_API_KEY yoksa sessizce atlanır.
import Anthropic from '@anthropic-ai/sdk';

const EN_FAZLA = 9;
const TUR = { IMAGE: 'tek görsel', CAROUSEL_ALBUM: 'carousel', VIDEO: 'video' };

const SEMA = {
  type: 'object',
  additionalProperties: false,
  required: ['ilk_izlenim', 'guclu', 'eksik', 'oneri'],
  properties: {
    ilk_izlenim: { type: 'string', description: 'Profile ilk kez bakan müşterinin 3 saniyede anladığı şey, tek cümle.' },
    guclu: { type: 'array', items: { type: 'string' }, description: 'En fazla 2 somut güçlü yan.' },
    eksik: { type: 'array', items: { type: 'string' }, description: 'En fazla 3 somut eksik; gönderi numarasıyla.' },
    oneri: { type: 'array', items: { type: 'string' }, description: 'En fazla 2 uygulanabilir öneri, bu hafta yapılabilir.' },
  },
};

const SISTEM = `Küçük işletmelerin Instagram profillerini inceleyen deneyimli bir sosyal medya stratejistisin. Raporu işletme sahibi okuyacak.
Yazım kuralları:
- Türkçe, sıcak ama net; "siz" diliyle. Her madde en fazla 150 karakter, tek cümle.
- Yalnızca gördüğün görsellere, biyografiye ve verilen sayılara dayan. Sayı uydurma, görmediğin şeyi varsayma.
- Somut ol: hangi gönderi (ör. "3. gönderi"), kapakta ne var, ilk saniyede ne eksik. "Daha kaliteli içerik üretin" gibi genel laflar yok.
- Kapak yazısı, ürün/kişi görünürlüğü, ışık ve kadraj, marka tutarlılığı (renk, logo, yazı), ilk bakışta ne satıldığının anlaşılması, çağrı (sipariş/rezervasyon/DM) olup olmadığına bak.
- Rakip, başka marka ya da platform adı verme. Yapay zekâdan, araçlardan ya da bu incelemenin nasıl yapıldığından söz etme.`;

async function gorselAl(url) {
  try {
    const r = await fetch(url, { signal: AbortSignal.timeout(6000) });
    if (!r.ok) return null;
    const tur = (r.headers.get('content-type') || '').split(';')[0];
    if (!/^image\/(jpeg|png|webp|gif)$/.test(tur)) return null;
    const b = Buffer.from(await r.arrayBuffer());
    if (b.length > 4.5e6) return null;
    return { type: 'image', source: { type: 'base64', media_type: tur, data: b.toString('base64') } };
  } catch { return null; }
}

export async function icerikIncele(ig, env = process.env) {
  if (!env.ANTHROPIC_API_KEY || !ig || ig.hata) return null;
  const medya = (ig.media?.data || []).slice(0, EN_FAZLA);
  if (!medya.length) return null;
  const gorseller = await Promise.all(medya.map(m => gorselAl(m.media_type === 'VIDEO' ? m.thumbnail_url : m.media_url)));
  const icerik = [];
  medya.forEach((m, i) => {
    if (!gorseller[i]) return;
    const tarih = new Date(m.timestamp).toLocaleDateString('tr-TR', { timeZone: 'Europe/Istanbul' });
    icerik.push({ type: 'text', text: `${i + 1}. gönderi · ${m.media_product_type === 'REELS' ? 'Reels' : TUR[m.media_type] || m.media_type} · ${tarih} · ${m.like_count ?? 0} beğeni, ${m.comments_count ?? 0} yorum\nAçıklama: ${(m.caption || '(yok)').replace(/\s+/g, ' ').slice(0, 220)}` }, gorseller[i]);
  });
  if (!icerik.length) return null;
  icerik.unshift({ type: 'text', text: `Hesap: @${ig.username} · ${ig.name || ''}\nTakipçi: ${ig.followers_count ?? '?'} · Toplam gönderi: ${ig.media_count ?? '?'}\nBiyografi: ${ig.biography || '(boş)'}\nProfil bağlantısı: ${ig.website || '(yok)'}\n\nSon gönderiler (en yeni önce; videolarda kapak karesi):` });
  icerik.push({ type: 'text', text: 'Bu profili inceleyip istenen alanları doldur.' });

  const istemci = new Anthropic({ apiKey: env.ANTHROPIC_API_KEY, timeout: 40000, maxRetries: 0 });
  try {
    const y = await istemci.beta.messages.create({
      model: env.ANALIZ_MODEL || 'claude-opus-5-5',
      max_tokens: 4000,
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default',
      output_config: { effort: 'low', format: { type: 'json_schema', schema: SEMA } },
      system: SISTEM,
      messages: [{ role: 'user', content: icerik }],
    });
    if (y.stop_reason === 'refusal' || y.stop_reason === 'max_tokens') return null;
    const metin = y.content.filter(b => b.type === 'text').map(b => b.text).join('');
    const j = JSON.parse(metin);
    const kes = (a, n) => (Array.isArray(a) ? a : []).map(s => String(s).trim()).filter(Boolean).slice(0, n);
    return { ilk: String(j.ilk_izlenim || '').trim(), guclu: kes(j.guclu, 2), eksik: kes(j.eksik, 3), oneri: kes(j.oneri, 2), adet: gorseller.filter(Boolean).length };
  } catch (e) {
    console.error('icerikIncele', e?.status || '', e?.message);
    return null;
  }
}
