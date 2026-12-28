// Instagram yorum otomasyonu: Reels'e "analiz" yazan kişiye yorum cevabı + DM (WhatsApp bağlantısı) + Telegram bildirimi.
// Instagram API (Birleşik giriş, süresiz sistem kullanıcısı token'ı) · Standart Erişim · yalnızca @dkdijitalmedia hesabı.
//
// Vercel ortam değişkenleri (Vercel panelinden girilir, koda yazılmaz):
//   IG_VERIFY_TOKEN   Meta webhook doğrulama dizesi (sizin belirlediğiniz rastgele bir metin)
//   IG_APP_SECRET     Instagram uygulama gizli anahtarı (imza doğrulaması)
//   IG_ACCESS_TOKEN   Instagram kullanıcı erişim anahtarı (uzun ömürlü)
//   IG_USER_ID        @dkdijitalmedia Instagram hesap kimliği
//   TG_BOT_TOKEN      Telegram bot anahtarı
//   TG_CHAT_ID        Bildirimin gideceği Telegram sohbet kimliği
//   IG_MEDIA_IDS      (isteğe bağlı) Yalnız bu gönderilerde çalış: virgülle ayrılmış medya kimlikleri
//   IG_API_VER        (isteğe bağlı) varsayılan v23.0
//   IG_API_HOST       (isteğe bağlı) graph.facebook.com | graph.instagram.com; boşsa token türünden seçilir
import crypto from 'node:crypto';
import { tetikle } from './_lib/analiz.mjs';

const VER = () => process.env.IG_API_VER || 'v23.0';
// Birleşik giriş (sistem kullanıcısı, EAA… ile başlar) graph.facebook.com'u; Instagram girişi (IGAA…) graph.instagram.com'u kullanır.
export const host = (tok = process.env.IG_ACCESS_TOKEN || '') => process.env.IG_API_HOST || (tok.startsWith('IG') ? 'graph.instagram.com' : 'graph.facebook.com');
const GRAPH = () => `https://${host()}/${VER()}`;
const ANAHTAR = /anal[iı]z/; // "analiz", "ANALİZ", "analız", "Analiz lütfen" …

const WA = 'https://wa.me/905524097529?text=' + encodeURIComponent(
  'Merhaba, ücretsiz Dijital Görünürlük Analizi istiyorum.\nİşletme adı: \nInstagram: @\nWeb sitesi (varsa): \nİl / ilçe: ');
const SAYFA = 'https://www.dkdijitalmedia.com/ucretsiz-analiz/';

const DM = `Merhaba! Ücretsiz Dijital Görünürlük Analizi talebin için teşekkürler 🙌

Instagram'ını, Google'daki görünümünü ve web siteni 21 maddede inceleyip raporu 2 iş günü içinde WhatsApp'tan gönderiyoruz. Şifre ya da ücret yok.

👉 Sıranı almak için WhatsApp'tan yaz (hazır mesajdaki boşlukları doldurman yeterli):
${WA}

Bilgilerini göndermesen de Instagram hesabından başlıyoruz; işletme adı ve siten gelirse raporu Google ve web sitesiyle tamamlarız.

Neye baktığımızı merak edersen: ${SAYFA}`;

const YORUM_CEVAPLARI = ['DM\'ine gönderdik 📩', 'Mesaj kutuna baktın mı? Analiz bağlantın orada 📩', 'Gönderdik! WhatsApp\'tan yazman yeterli 🙌'];

export const kucuk = s => (s || '').toLocaleLowerCase('tr-TR');
export const analizMi = s => ANAHTAR.test(kucuk(s));

export function imzaGecerli(ham, baslik, gizli) {
  if (!gizli || !baslik?.startsWith('sha256=')) return false;
  const beklenen = crypto.createHmac('sha256', gizli).update(ham).digest('hex');
  const a = Buffer.from(baslik.slice(7), 'hex'), b = Buffer.from(beklenen, 'hex');
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

async function ig(yol, govde) {
  const r = await fetch(`${GRAPH()}/${yol}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${process.env.IG_ACCESS_TOKEN}` },
    body: JSON.stringify(govde),
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j?.error?.message || `HTTP ${r.status}`);
  return j;
}

async function telegram(metin) {
  const { TG_BOT_TOKEN: t, TG_CHAT_ID: c } = process.env;
  if (!t || !c) return;
  await fetch(`https://api.telegram.org/bot${t}/sendMessage`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: c, text: metin, disable_web_page_preview: true }),
  }).catch(() => {});
}

// Tek bir yorum değişikliğini işler. Dışarıdan test edilebilsin diye ayrı.
export async function yorumIsle(v, env = process.env) {
  const yorumId = v?.id, kim = v?.from?.username, kimId = v?.from?.id, metin = v?.text || '', medya = v?.media?.id;
  if (!yorumId || !analizMi(metin)) return 'atla:anahtar-yok';
  if (kimId && env.IG_USER_ID && String(kimId) === String(env.IG_USER_ID)) return 'atla:kendi-yorumumuz';
  if (v?.parent_id) return 'atla:yanit-yorumu';
  const izinli = (env.IG_MEDIA_IDS || '').split(',').map(s => s.trim()).filter(Boolean);
  if (izinli.length && medya && !izinli.includes(String(medya))) return 'atla:baska-gonderi';

  const sonuc = [];
  try { await ig(`${env.IG_USER_ID}/messages`, { recipient: { comment_id: yorumId }, message: { text: DM } }); sonuc.push('DM ✅'); }
  catch (e) { sonuc.push(`DM ❌ ${e.message}`); }
  try { await ig(`${yorumId}/replies`, { message: YORUM_CEVAPLARI[Math.floor(Math.random() * YORUM_CEVAPLARI.length)] }); sonuc.push('yorum cevabı ✅'); }
  catch (e) { sonuc.push(`yorum cevabı ❌ ${e.message}`); }

  await telegram(`🆕 ANALİZ talebi\n👤 @${kim || '?'}\n💬 "${metin.slice(0, 200)}"\n🎬 medya: ${medya || '?'}\n${sonuc.join(' · ')}\n\n⏳ Otomatik analiz hazırlanıyor (~30 sn).`);
  if (kim && env.ANALIZ_OTOMATIK !== '0') await tetikle({ kullanici: kim }, env);
  return sonuc.join(' · ');
}

export async function GET(req) {
  const u = new URL(req.url);
  if (u.searchParams.get('hub.mode') === 'subscribe' && u.searchParams.get('hub.verify_token') === process.env.IG_VERIFY_TOKEN)
    return new Response(u.searchParams.get('hub.challenge') || '', { status: 200 });
  return new Response('yasak', { status: 403 });
}

export async function POST(req) {
  const ham = await req.text();
  if (!imzaGecerli(ham, req.headers.get('x-hub-signature-256'), process.env.IG_APP_SECRET))
    return new Response('imza', { status: 401 });
  let veri; try { veri = JSON.parse(ham); } catch { return new Response('json', { status: 400 }); }
  const isler = [];
  for (const e of veri.entry || []) for (const c of e.changes || []) if (c.field === 'comments') isler.push(yorumIsle(c.value));
  await Promise.allSettled(isler);
  return new Response('ok', { status: 200 }); // Meta'ya hep 200: tekrar denemeleri çift DM üretmesin
}
