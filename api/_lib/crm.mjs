// DK Satış CRM: her işletme tek kayıt (durum, notlar, takip, anlaşma, geçmiş).
// Depo: Upstash Redis REST (Vercel Marketplace → Upstash; KV_REST_API_URL + KV_REST_API_TOKEN).
// Yerelde (ortam değişkeni yoksa ve DK_CRM_DOSYA verilmişse) JSON dosyasına yazar.
import crypto from 'node:crypto';
import fs from 'node:fs';

// ---------- durumlar ----------
export const DURUM = {
  yeni: { ad: 'Yeni', renk: '#8A9099', acik: true },
  gonderildi: { ad: 'Mesaj gönderildi', renk: '#4C8DFF', acik: true },
  takip: { ad: 'Takip mesajı atıldı', renk: '#7A6CFF', acik: true },
  cevap: { ad: 'Cevap verdi', renk: '#FF5E33', acik: true },
  gorusme: { ad: 'Görüşme ayarlandı', renk: '#FFB020', acik: true },
  teklif: { ad: 'Teklif verildi', renk: '#E0C341', acik: true },
  kazanildi: { ad: 'Anlaşma', renk: '#2FBF71', acik: false },
  kaybedildi: { ad: 'Olmadı', renk: '#5C6066', acik: false },
  red: { ad: '"Hayır" dedi', renk: '#5C6066', acik: false },
  gecildi: { ad: 'Geçildi', renk: '#5C6066', acik: false },
};
// Gönderildikten kaç gün sonra takip hatırlatması düşer.
export const TAKIP_GUN = { gonderildi: 3, takip: 7, cevap: 1, teklif: 3 };

// ---------- depo ----------
const url = env => env.KV_REST_API_URL || env.UPSTASH_REDIS_REST_URL || '';
const jeton = env => env.KV_REST_API_TOKEN || env.UPSTASH_REDIS_REST_TOKEN || '';
export const depoVar = (env = process.env) => !!(url(env) && jeton(env)) || !!env.DK_CRM_DOSYA;

// Yerel dosya deposu: yalnızca geliştirme ve test için (Redis komutlarının küçük bir alt kümesi).
function yerel(env, komutlar) {
  const f = env.DK_CRM_DOSYA;
  let d = {}; try { d = JSON.parse(fs.readFileSync(f, 'utf8')); } catch { }
  const z = k => (d[k] ||= { z: {} }).z;
  const sonuc = komutlar.map(([c, ...a]) => {
    c = c.toUpperCase();
    if (c === 'GET') return d[a[0]]?.v ?? null;
    if (c === 'SET') { if (a.includes('NX') && d[a[0]]) return null; d[a[0]] = { v: a[1] }; return 'OK'; }
    if (c === 'MGET') return a.map(k => d[k]?.v ?? null);
    if (c === 'EXISTS') return a.filter(k => d[k]).length;
    if (c === 'DEL') { let n = 0; a.forEach(k => { if (d[k]) { delete d[k]; n++; } }); return n; }
    if (c === 'INCR') { d[a[0]] = { v: String((+(d[a[0]]?.v) || 0) + 1) }; return +d[a[0]].v; }
    if (c === 'EXPIRE') return 1;
    if (c === 'ZADD') { z(a[0])[a[2]] = +a[1]; return 1; }
    if (c === 'ZREM') { delete z(a[0])[a[1]]; return 1; }
    if (c === 'ZREVRANGE') { const s = Object.entries(z(a[0])).sort((x, y) => y[1] - x[1]).map(x => x[0]); return s.slice(+a[1], +a[2] < 0 ? undefined : +a[2] + 1); }
    if (c === 'ZCARD') return Object.keys(z(a[0])).length;
    throw new Error('yerel depo: ' + c);
  });
  fs.writeFileSync(f, JSON.stringify(d));
  return sonuc;
}

async function boru(komutlar, env = process.env) {
  if (!url(env) || !jeton(env)) {
    if (env.DK_CRM_DOSYA) return yerel(env, komutlar);
    throw new Error('CRM veritabanı bağlı değil');
  }
  const r = await fetch(url(env).replace(/\/$/, '') + '/pipeline', {
    method: 'POST', signal: AbortSignal.timeout(8000),
    headers: { Authorization: `Bearer ${jeton(env)}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(komutlar),
  });
  if (!r.ok) throw new Error('Redis ' + r.status);
  const j = await r.json();
  return j.map(x => { if (x.error) throw new Error('Redis: ' + x.error); return x.result; });
}
const tek = async (k, env) => (await boru([k], env))[0];

const A = id => 'crm:a:' + id, IDX = 'crm:i', KISA = k => 'crm:k:' + k;
const coz = s => { try { return s ? JSON.parse(s) : null; } catch { return null; } };

export async function getir(id, env = process.env) { return coz(await tek(['GET', A(id)], env)); }
export async function yaz(a, env = process.env) { a.guncel = Date.now(); await boru([['SET', A(a.id), JSON.stringify(a)]], env); return a; }

// Verilen işletme kimliklerinden CRM'de zaten olanlar (mükerrer engeli: bir işletmeye bir kez yazılır).
export async function mevcutlar(idler, env = process.env) {
  if (!idler.length || !depoVar(env)) return new Set();
  const r = await boru(idler.map(id => ['EXISTS', A(id)]), env);
  return new Set(idler.filter((_, i) => r[i]));
}

export async function liste(env = process.env, adet = 3000) {
  const idler = await tek(['ZREVRANGE', IDX, '0', String(adet - 1)], env) || [];
  const out = [];
  for (let i = 0; i < idler.length; i += 200) {
    const r = await tek(['MGET', ...idler.slice(i, i + 200).map(A)], env);
    r.forEach(s => { const a = coz(s); if (a) out.push(a); });
  }
  return out;
}

const kodUret = () => { const h = 'abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789'; return Array.from(crypto.randomBytes(7), b => h[b % h.length]).join(''); };
const olay = (a, o, d = '') => { (a.gecmis ||= []).push({ t: Date.now(), o, d }); a.gecmis = a.gecmis.slice(-60); };
const gunSonra = g => new Date(Date.now() + g * 864e5).toISOString().slice(0, 10);

// İşlenen adayı CRM'e ilk kez yazar. Zaten varsa dokunmaz ve mevcut kaydı döner.
export async function adayKaydet(s, env = process.env) {
  const { aday, deger, metin, sunum, kullanici, siteUrl, eposta, grup, kelime, ilce, il, mah, sektorAd, katalog } = s;
  const eski = await getir(aday.id, env);
  if (eski) return { kayit: eski, yeni: false };
  const kod = kodUret();
  const a = {
    id: aday.id, kod, ad: aday.ad, tur: aday.tur, adres: aday.adres, il, ilce, mah: mah || '',
    tel: aday.tel, site: siteUrl || aday.site || '', ig: kullanici || '', harita: aday.link, eposta: eposta || [],
    sektor: grup, sektorAd: sektorAd || '', katalog: katalog || '', kelime, sira: aday.sira,
    google: { puan: aday.puan, yorum: aday.yorum },
    puan: deger.puan, etiket: deger.etiket, nedenler: deger.nedenler, paket: deger.paket,
    metin, sunum, durum: 'yeni', olusma: Date.now(), takip: '', gorusme: '', tutar: 0, hizmetler: [], notlar: [], acilma: 0, gecmis: [],
  };
  olay(a, 'olustu', `${kelime} · ${mah ? mah + ', ' : ''}${ilce}`);
  await boru([['SET', A(a.id), JSON.stringify({ ...a, guncel: Date.now() })], ['ZADD', IDX, String(a.olusma), a.id], ['SET', KISA(kod), a.id]], env);
  return { kayit: a, yeni: true };
}

// Panelden ya da Telegram düğmesinden gelen değişiklik. Geçmişe işlenir.
export async function guncelle(id, d, env = process.env, kaynak = 'panel') {
  const a = await getir(id, env);
  if (!a) throw new Error('Kayıt yok');
  if (d.durum && d.durum !== a.durum && DURUM[d.durum]) {
    olay(a, 'durum', `${DURUM[a.durum]?.ad || a.durum} → ${DURUM[d.durum].ad} (${kaynak})`);
    a.durum = d.durum;
    if (d.takip === undefined) a.takip = TAKIP_GUN[d.durum] ? gunSonra(TAKIP_GUN[d.durum]) : '';
    if (d.durum === 'gonderildi' && !a.gonderim) a.gonderim = Date.now();
    if (d.durum === 'kazanildi') a.kazanim = Date.now();
  }
  if (d.kanal) { olay(a, 'kanal', d.kanal); (a.kanallar ||= []).includes(d.kanal) || a.kanallar.push(d.kanal); }
  if (d.not) { a.notlar.push({ t: Date.now(), m: String(d.not).slice(0, 1500) }); olay(a, 'not', String(d.not).slice(0, 80)); }
  if (d.notSil != null) a.notlar = a.notlar.filter(n => n.t !== +d.notSil);
  if (d.takip !== undefined) { a.takip = String(d.takip || '').slice(0, 10); olay(a, 'takip', a.takip || 'kaldırıldı'); }
  if (d.gorusme !== undefined) { a.gorusme = String(d.gorusme || '').slice(0, 16); olay(a, 'gorusme', a.gorusme || 'kaldırıldı'); }
  if (d.tutar !== undefined) { a.tutar = Math.max(0, Math.round(+d.tutar || 0)); olay(a, 'tutar', a.tutar + ' TL'); }
  if (Array.isArray(d.hizmetler)) a.hizmetler = d.hizmetler.slice(0, 20).map(String);
  if (d.eposta !== undefined) a.eposta = String(d.eposta).split(/[\s,;]+/).filter(x => /^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(x)).slice(0, 5);
  if (d.tel !== undefined) a.tel = String(d.tel).slice(0, 30);
  if (d.kisi !== undefined) a.kisi = String(d.kisi).slice(0, 80);
  if (d.kapsam !== undefined) { a.kapsam = String(d.kapsam).slice(0, 3000); olay(a, 'kapsam', 'Yapılacak iş güncellendi'); }
  if (d.oncelik !== undefined && ONCELIK[d.oncelik]) a.oncelik = d.oncelik;
  if (d.ad !== undefined && String(d.ad).trim()) a.ad = String(d.ad).trim().slice(0, 120);
  // Yapılacak işler (görevler): tarihli, türlü, tamamlanabilir.
  a.gorevler ||= [];
  if (d.gorevEkle && String(d.gorevEkle.m || '').trim()) {
    const g = gorevTemiz(d.gorevEkle); g.i = Date.now() + Math.floor(Math.random() * 999); g.o = Date.now(); g.ok = false;
    a.gorevler.push(g); olay(a, 'gorev', GOREV[g.tur].ad + ': ' + g.m.slice(0, 70) + (g.t ? ' (' + g.t + ')' : ''));
  }
  if (d.gorev?.i) {
    const g = a.gorevler.find(x => x.i === +d.gorev.i);
    if (g) {
      const y = gorevTemiz({ ...g, ...d.gorev });
      if (d.gorev.ok !== undefined && !!d.gorev.ok !== g.ok) { g.ok = !!d.gorev.ok; g.b = g.ok ? Date.now() : 0; olay(a, g.ok ? 'gorevOk' : 'gorev', (g.ok ? '' : 'Yeniden açıldı: ') + y.m.slice(0, 70)); }
      Object.assign(g, { m: y.m, t: y.t, s: y.s, tur: y.tur });
    }
  }
  if (d.gorevSil != null) a.gorevler = a.gorevler.filter(x => x.i !== +d.gorevSil);
  a.gorevler = a.gorevler.slice(-80);
  if (d.tg) a.tg = d.tg;
  return yaz(a, env);
}

export const GOREV = {
  ara: { ad: 'Ara', ikon: '☎️' }, mesaj: { ad: 'Mesaj at', ikon: '💬' }, ziyaret: { ad: 'Ziyaret', ikon: '📍' },
  teklif: { ad: 'Teklif hazırla', ikon: '📄' }, is: { ad: 'İş / teslim', ikon: '🛠' }, tahsilat: { ad: 'Tahsilat', ikon: '💰' }, diger: { ad: 'Diğer', ikon: '📌' },
};
export const ONCELIK = { yuksek: 'Yüksek', normal: 'Normal', dusuk: 'Düşük' };
function gorevTemiz(g) {
  return {
    m: String(g.m || '').trim().slice(0, 300),
    t: /^\d{4}-\d{2}-\d{2}$/.test(g.t || '') ? g.t : '',
    s: /^\d{2}:\d{2}$/.test(g.s || '') ? g.s : '',
    tur: GOREV[g.tur] ? g.tur : 'diger',
  };
}

// Otomasyon dışından gelen müşteri (telefonla arayan, tavsiye, yüz yüze).
export async function elleEkle(v, env = process.env) {
  const ad = String(v.ad || '').trim().slice(0, 120);
  if (!ad) throw new Error('İşletme adı gerekli');
  const id = 'm' + crypto.randomBytes(6).toString('hex'), kod = kodUret();
  const a = {
    id, kod, ad, tur: String(v.tur || '').slice(0, 60), adres: String(v.adres || '').slice(0, 200), il: 'İstanbul', ilce: String(v.ilce || 'Pendik').slice(0, 40), mah: String(v.mah || '').slice(0, 40),
    tel: String(v.tel || '').slice(0, 30), site: '', ig: String(v.ig || '').replace(/^@/, '').slice(0, 40), harita: '', eposta: [],
    sektor: String(v.sektor || 'genel').slice(0, 20), sektorAd: String(v.sektorAd || '').slice(0, 60), katalog: '', kelime: 'elle eklendi', sira: 0,
    google: {}, puan: 0, etiket: '', nedenler: [], paket: [], metin: {}, sunum: '', kaynak: String(v.kaynak || 'Elle').slice(0, 40),
    durum: DURUM[v.durum] ? v.durum : 'cevap', olusma: Date.now(), takip: '', gorusme: '', tutar: 0, hizmetler: [], notlar: [], acilma: 0, gecmis: [], gorevler: [],
    kisi: String(v.kisi || '').slice(0, 80), kapsam: String(v.kapsam || '').slice(0, 3000), oncelik: ONCELIK[v.oncelik] ? v.oncelik : 'normal',
  };
  olay(a, 'olustu', 'Elle eklendi · ' + a.kaynak);
  if (v.not) a.notlar.push({ t: Date.now(), m: String(v.not).slice(0, 1500) });
  if (v.gorev?.m) { const g = gorevTemiz(v.gorev); a.gorevler.push({ ...g, i: Date.now(), o: Date.now(), ok: false }); }
  await boru([['SET', A(id), JSON.stringify({ ...a, guncel: Date.now() })], ['ZADD', IDX, String(a.olusma), id], ['SET', KISA(kod), id]], env);
  return a;
}

// Kapanmamış görevler (Telegram /bugun ve sabah özeti).
export function acikGorevler(kayitlar, bugun = new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Istanbul' })) {
  const l = [];
  kayitlar.forEach(a => (a.gorevler || []).forEach(g => !g.ok && l.push({ ...g, a })));
  l.sort((x, y) => (x.t || '9999').localeCompare(y.t || '9999') || (x.s || '').localeCompare(y.s || ''));
  return { hepsi: l, bugun: l.filter(g => g.t && g.t <= bugun), gecikmis: l.filter(g => g.t && g.t < bugun) };
}

// Kısa bağlantı (/s/<kod>): sunum açılışını sayar ve sunuma yönlendirir.
export async function kisaCoz(kod, env = process.env) {
  if (!/^[A-Za-z0-9]{5,10}$/.test(kod || '')) return null;
  const id = await tek(['GET', KISA(kod)], env);
  return id ? getir(id, env) : null;
}
export async function acilmaSay(a, env = process.env) {
  a.acilma = (a.acilma || 0) + 1; a.sonAcilma = Date.now();
  olay(a, 'acildi', 'Sunum açıldı');
  return yaz(a, env);
}

// Giriş denemesi sınırı (IP başına 15 dk'da 10).
export async function girisSiniri(ip, env = process.env) {
  const k = 'crm:g:' + crypto.createHash('sha256').update(ip || '?').digest('hex').slice(0, 16);
  const [n] = await boru([['INCR', k], ['EXPIRE', k, '900']], env);
  return n <= 10;
}

// ---------- panel oturumu ----------
const anahtar = env => crypto.createHash('sha256').update('dk-panel:' + (env.PANEL_SIFRE || '') + ':' + (env.IG_APP_SECRET || 'yerel')).digest();
export function oturumAc(env = process.env, gun = 30) {
  const bitis = String(Date.now() + gun * 864e5);
  return bitis + '.' + crypto.createHmac('sha256', anahtar(env)).update(bitis).digest('base64url');
}
export function oturumGecerli(cerez, env = process.env) {
  if (!env.PANEL_SIFRE) return false;
  const m = String(cerez || '').match(/(?:^|;\s*)dkp=(\d+)\.([\w-]+)/);
  if (!m || +m[1] < Date.now()) return false;
  const b = crypto.createHmac('sha256', anahtar(env)).update(m[1]).digest('base64url');
  return b.length === m[2].length && crypto.timingSafeEqual(Buffer.from(b), Buffer.from(m[2]));
}
export function sifreDogru(s, env = process.env) {
  if (!env.PANEL_SIFRE) return false;
  const a = crypto.createHash('sha256').update(String(s || '')).digest(), b = crypto.createHash('sha256').update(env.PANEL_SIFRE).digest();
  return crypto.timingSafeEqual(a, b);
}

// ---------- bugünün işleri (Telegram özeti ve panel için) ----------
export function bugunIsleri(kayitlar, bugun = new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Istanbul' })) {
  const acik = kayitlar.filter(a => DURUM[a.durum]?.acik);
  return {
    takip: acik.filter(a => a.takip && a.takip <= bugun && a.durum !== 'yeni'),
    gorusme: acik.filter(a => a.gorusme && a.gorusme.slice(0, 10) === bugun),
    gorev: acikGorevler(kayitlar, bugun).bugun,
    yeniSicak: acik.filter(a => a.durum === 'yeni' && a.puan >= 60),
    yeni: acik.filter(a => a.durum === 'yeni'),
  };
}
