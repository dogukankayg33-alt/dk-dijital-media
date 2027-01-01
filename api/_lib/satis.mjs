// DK Satış Ajanı: Google'dan işletme bulur, site + Instagram + Haritalar verisiyle inceler,
// sıcaklık puanı verir, satılabilecek hizmetleri eşler, Claude ile kişisel ilk mesajı yazar
// ve Telegram'a "WhatsApp'ta aç" düğmeli kart olarak gönderir. Mesajı kişi kendisi gönderir.
import crypto from 'node:crypto';
import zlib from 'node:zlib';
import Anthropic from '@anthropic-ai/sdk';
import { mevcutlar, depoVar, liste, bugunIsleri } from './crm.mjs';
import { SITE, siteVerisi, instagramVerisi, analizUret, siteTemizle, kullaniciTemizle, tg, icImza } from './analiz.mjs';

// ---------- hedef rotası ----------
// Sektörler: her biri kendi arama kelimeleri ve kendi kataloğuyla (kataloglar/sektor.js, /katalog/<anahtar>.pdf).
export const GRUP = {
  guzellik: { ad: 'Güzellik / kuaför', kelime: ['kuaför', 'güzellik merkezi', 'tırnak salonu', 'cilt bakım merkezi', 'berber', 'kirpik salonu', 'lazer epilasyon', 'bayan kuaförü'] },
  klinik: { ad: 'Klinik / sağlık', kelime: ['diş kliniği', 'diyetisyen', 'fizik tedavi merkezi', 'veteriner kliniği', 'psikolog', 'ağız ve diş sağlığı polikliniği', 'estetik klinik', 'tıp merkezi'] },
  restoran: { ad: 'Restoran / kafe', kelime: ['restoran', 'kafe', 'pastane', 'kahvaltı salonu', 'burger', 'balık restoranı', 'kebapçı', 'pizzacı'] },
  emlak: { ad: 'Emlak / inşaat', kelime: ['emlak ofisi', 'gayrimenkul danışmanı', 'inşaat firması', 'tadilat firması', 'iç mimar', 'mimarlık ofisi', 'emlak', 'dekorasyon'] },
  oto: { ad: 'Otomotiv', kelime: ['oto galeri', 'oto kuaför', 'oto servis', 'lastikçi', 'oto ekspertiz', 'rent a car', 'oto yıkama', 'kaporta boya'] },
  egitim: { ad: 'Eğitim / kurs', kelime: ['sürücü kursu', 'dil kursu', 'anaokulu', 'etüt merkezi', 'kreş', 'müzik kursu', 'özel okul', 'dershane'] },
  spor: { ad: 'Spor / pilates', kelime: ['spor salonu', 'pilates stüdyosu', 'yoga stüdyosu', 'dövüş sanatları', 'dans okulu', 'yüzme kursu', 'crossfit', 'fitness'] },
  perakende: { ad: 'Mağaza / perakende', kelime: ['mobilya mağazası', 'butik', 'çiçekçi', 'optik', 'gelinlik', 'kuyumcu', 'ev tekstili', 'züccaciye'] },
  b2b: { ad: 'Sanayi / B2B', kelime: ['makine imalat', 'plastik enjeksiyon', 'metal işleme', 'ambalaj üreticisi', 'lojistik firması', 'endüstriyel temizlik', 'CNC işleme', 'kalıp imalatı'] },
};
// Rotada olmayan aramalar (/bul avukat Pendik gibi) için: genel katalog.
GRUP.genel = { ad: 'Diğer', kelime: [] };
const SEKTOR_RE = { guzellik: /kuaför|güzellik|tırnak|cilt|berber|kirpik|epilasyon|makyaj|spa|masaj/, klinik: /diş|klinik|diyet|fizik|veteriner|psikolog|tıp|sağlık|doktor|hekim|poliklinik/, restoran: /restoran|kafe|cafe|pastane|kahvaltı|burger|balık|kebap|pizza|döner|lokanta|fırın|tatlı|ocakbaşı/, emlak: /emlak|gayrimenkul|inşaat|tadilat|mimar|dekorasyon|yapı/, oto: /oto|lastik|ekspertiz|rent|kaporta|araç|galeri/, egitim: /kurs|okul|kreş|etüt|dershane|eğitim|akademi/, spor: /spor|pilates|yoga|fitness|crossfit|dans|dövüş|yüzme|gym|halı saha|tenis|boks/, perakende: /mağaza|butik|çiçek|optik|gelinlik|kuyum|tekstil|züccaciye|market|giyim|ayakkabı/, b2b: /imalat|üretim|sanayi|enjeksiyon|metal|cnc|kalıp|lojistik|ambalaj|endüstri|fabrika|makine|toptan/ };
export const sektorBul = kelime => { const k = String(kelime || '').toLocaleLowerCase('tr-TR'); return Object.keys(GRUP).find(g => GRUP[g].kelime.includes(k)) || Object.keys(SEKTOR_RE).find(g => SEKTOR_RE[g].test(k)) || 'genel'; };
export const katalogLinki = g => `${SITE}/katalog/${GRUP[g] ? g : 'genel'}.pdf`;
// Odak bölge (2027-01-01 kararı): önce yalnızca Pendik. Büyütmek için ODAK'a ilçe ekle
// (ör. { il: 'İstanbul', ilce: 'Kartal', mah: [...] }); günlük aramalar listede sırayla döner.
// Mahalle sayısını sektör sayısıyla aralarında asal tut (19 ve 9): her sektör her mahalleye düşer.
const ODAK = [
  { il: 'İstanbul', ilce: 'Pendik', mah: ['Kaynarca', 'Kurtköy', 'Yenişehir', 'Güzelyalı', 'Çamçeşme', 'Batı', 'Esenyalı', 'Velibaba', 'Yayalar', 'Sapanbağları', 'Dumlupınar', 'Fevzi Çakmak', 'Orhangazi', 'Şeyhli', 'Kavakpınar', 'Bahçelievler', 'Güllü Bağlar', 'Harmandere', 'Çınardere'] },
];
const PLAN_GRUP = Object.keys(GRUP).filter(g => GRUP[g].kelime.length);

// Her hafta içi günü iki arama (10'ar işletme), ikisi de odak bölgede; sektör, kelime ve mahalle döner.
export function gunlukPlan(tarih = new Date()) {
  const n = Math.floor(tarih.getTime() / 864e5);
  return [0, 1].map(k => {
    const i = 2 * n + k, h = ODAK[i % ODAK.length];
    const g = PLAN_GRUP[i % PLAN_GRUP.length], kel = GRUP[g].kelime;
    const tur = Math.floor(i / PLAN_GRUP.length);
    return { grup: g, il: h.il, ilce: h.ilce, mah: h.mah[i % h.mah.length], kelime: kel[tur % kel.length] };
  });
}

// ---------- Google'da işletme bulma ----------
const ALANLAR = 'places.id,places.displayName,places.formattedAddress,places.rating,places.userRatingCount,places.websiteUri,places.googleMapsUri,places.businessStatus,places.nationalPhoneNumber,places.primaryTypeDisplayName';
// Sonuçlar yalnızca adresi ilçede olanlarla sınırlanır (Google komşu ilçeleri de getirir).
// Mahalle aramasında ilçe içinde 5'ten az sonuç kalırsa mahallesiz ilçe araması yapılır.
const kucuk = s => String(s || '').toLocaleLowerCase('tr-TR');
export async function ara({ kelime, ilce, il, mah }, env = process.env) {
  if (!env.GOOGLE_PLACES_KEY) throw new Error('GOOGLE_PLACES_KEY yok');
  const sorgu = async q => {
    const r = await fetch('https://places.googleapis.com/v1/places:searchText', {
      method: 'POST', signal: AbortSignal.timeout(10000),
      headers: { 'Content-Type': 'application/json', 'X-Goog-Api-Key': env.GOOGLE_PLACES_KEY, 'X-Goog-FieldMask': ALANLAR },
      body: JSON.stringify({ textQuery: q, languageCode: 'tr', regionCode: 'TR', pageSize: 20 }),
    });
    const j = await r.json();
    if (j.error) throw new Error('Places: ' + j.error.message);
    const hepsi = j.places || [], ici = hepsi.filter(p => kucuk(p.formattedAddress).includes(kucuk(ilce)));
    return ici.length ? ici : hepsi;
  };
  let places = await sorgu([kelime, mah, ilce, il].filter(Boolean).join(' '));
  if (mah && places.length < 5) places = await sorgu(`${kelime} ${ilce} ${il}`);
  return places.map(p => ({
    id: p.id, ad: p.displayName?.text || '', adres: p.formattedAddress || '', puan: p.rating ?? null, yorum: p.userRatingCount ?? 0,
    site: p.websiteUri || '', link: p.googleMapsUri || '', tel: p.nationalPhoneNumber || '', durum: p.businessStatus || '', tur: p.primaryTypeDisplayName?.text || '',
  }));
}

// 05xx ile başlayan numaralar WhatsApp'a uygun (cep); sabit hatlar yalnızca aranır.
export function telefon(t) {
  let d = String(t || '').replace(/\D/g, '');
  if (d.startsWith('90')) d = d.slice(2);
  if (d.startsWith('0')) d = d.slice(1);
  return { cep: /^5\d{9}$/.test(d), wa: /^5\d{9}$/.test(d) ? '90' + d : '', tel: d ? '+90' + d : '' };
}

// Bölge özeti: aynı aramada üstte çıkan işletmeler (adları sunumda gizlenir).
export function bolgeOzeti(yerler) {
  const acik = yerler.filter(p => p.durum !== 'CLOSED_PERMANENTLY');
  const ilk3 = acik.slice(0, 3).map(p => ({ ad: p.ad, puan: p.puan, yorum: p.yorum, site: !!p.site }));
  const y = acik.map(p => p.yorum).sort((a, b) => a - b);
  return { ilk3, ortancaYorum: y.length ? y[y.length >> 1] : 0, adet: acik.length };
}

// Ön eleme: kapalı, telefonsuz ve zincir görünümlü (çok yorumlu) işletmeler atlanır; fırsatı büyük olanlar öne.
export function adaySec(yerler, adet = 10, gorulen = new Set()) {
  const on = p => (!p.site ? 3 : 0) + (p.yorum < 30 ? 2 : 0) + (p.puan != null && p.puan < 4.3 ? 1 : 0) + (telefon(p.tel).cep ? 2 : 0);
  return yerler
    .map((p, sira) => ({ ...p, sira: sira + 1 }))
    .filter(p => p.durum === 'OPERATIONAL' && p.tel && p.yorum < 1500 && !gorulen.has(p.id))
    .sort((a, b) => on(b) - on(a))
    .slice(0, adet);
}

// ---------- puan ve paket ----------
const sosyalMi = u => /instagram\.com|linktr\.ee|wa\.me|whatsapp\.com|facebook\.com|tiktok\.com/i.test(u);
const igAdi = u => { const m = String(u || '').match(/instagram\.com\/([A-Za-z0-9_.]+)/i); return m && !/^(p|reel|explore)$/i.test(m[1]) ? m[1].toLowerCase() : ''; };

// Fiyatlar kataloglar/fiyatlar.js ile aynı (Aralık 2026, KDV hariç). Değişirse burayı da güncelle.
const HIZMET = {
  teklif: ['Teklif sayfası (tek sayfa + form)', 13500, 'tek sefer'],
  web: ['Web sitesi (5 sayfaya kadar)', 38000, 'tek sefer'],
  gipKur: ['Google İşletme Profili kurulumu', 4700, 'tek sefer'],
  gipYon: ['Google İşletme Profili yönetimi', 4700, 'aylık'],
  yorumSet: ['Yorum toplama seti (QR afiş + metin)', 2000, 'tek sefer'],
  profil: ['Instagram profil düzenleme', 2700, 'tek sefer'],
  sosyal: ['Sosyal Temel paketi', 25000, 'aylık'],
  reels: ['Dikey video kurgusu (Reels)', 2000, 'adet'],
  seoDenetim: ['SEO denetimi', 8100, 'tek sefer'],
  seo: ['SEO çalışması (yerel SEO dahil)', 13500, 'aylık'],
  linkedin: ['LinkedIn sayfa yönetimi', 4100, 'aylık'],
  bakim: ['Web bakımı (hız + WhatsApp düğmesi)', 2700, 'aylık'],
  otomasyon: ['WhatsApp / Instagram mesaj otomasyonu', null, 'teklif'],
  meta: ['Meta reklam yönetimi (mini)', 6800, 'aylık'],
};

export function degerlendir({ aday, ig, site, bolge, grup, kullanici }) {
  const p = [], h = [];
  const ekle = (puan, neden, ...hizmet) => { p.push([puan, neden]); for (const x of hizmet) if (!h.find(y => y.k === x)) h.push({ k: x, neden }); };
  const siteYok = !aday.site || sosyalMi(aday.site);
  if (siteYok) ekle(25, 'Web sitesi yok', grup === 'b2b' ? 'web' : 'teklif');
  else if (site?.hata) ekle(20, 'Web sitesi açılmıyor', 'web');
  else if (site) {
    if (!site.viewport) ekle(12, 'Site telefonda düzgün görünmüyor', 'web');
    if (!site.whatsapp) ekle(8, 'Sitede WhatsApp düğmesi yok', 'bakim');
    if (site.sure > 3000) ekle(8, 'Site yavaş açılıyor', 'bakim');
    if (!site.aciklama || !site.sema) ekle(6, 'Google ayarları eksik', 'seoDenetim');
  }
  if (aday.yorum < 30) ekle(15, `Google'da az yorum (${aday.yorum})`, 'yorumSet', 'gipYon');
  else if (aday.yorum < bolge.ortancaYorum / 2) ekle(10, `Bölge ortalamasının altında yorum (${aday.yorum} / ${bolge.ortancaYorum})`, 'yorumSet', 'gipYon');
  if (aday.puan != null && aday.puan < 4.3) ekle(10, `Google puanı ${String(aday.puan).replace('.', ',')}`, 'gipYon');
  if (grup !== 'b2b') {
    if (!kullanici) ekle(8, 'Google kaydından ve siteden Instagram hesabına ulaşılamıyor', 'profil');
    else if (ig?.hata === 'bulunamadi' && !/token|oauth|expired|permission|limit|request/i.test(ig.mesaj || '')) ekle(10, 'Instagram hesabı kişisel ya da gizli: istatistik ve iletişim düğmeleri kapalı', 'profil', 'sosyal');
    else if (!ig || ig.hata) { /* erişim sorunu: işletmeyle ilgili bir şey söyleme */ }
    else {
      const m = ig.media?.data || [];
      const son = m.length ? Math.max(...m.map(x => new Date(x.timestamp).getTime())) : 0;
      const gun = son ? (Date.now() - son) / 864e5 : 999;
      if (gun > 30) ekle(15, `Instagram ${son ? Math.round(gun) + ' gündür' : 'hiç'} paylaşım yok`, 'sosyal');
      else if (gun > 7) ekle(6, 'Instagram düzensiz', 'sosyal');
      if (m.length && !m.some(x => x.media_product_type === 'REELS')) ekle(6, 'Reels yok', 'reels');
      if (!ig.website) ekle(4, 'Profilde bağlantı yok', 'profil');
    }
    if (aday.yorum >= 100) ekle(5, 'Yoğun müşteri trafiği: mesajlara hızlı dönüş kritik', 'otomasyon');
  } else {
    ekle(6, 'Kurumsal alıcılar LinkedIn ve Google aramasıyla araştırıyor', 'linkedin', 'seo');
  }
  if (!aday.sira || aday.sira > 5) ekle(5, `Aramada ${aday.sira}. sırada`, 'gipYon');
  const puan = Math.min(100, p.reduce((a, [x]) => a + x, 0));
  const paket = h.slice(0, 4).map(x => { const [ad, fiyat, birim] = HIZMET[x.k]; return { k: x.k, ad, fiyat, birim, neden: x.neden }; });
  return { puan, etiket: puan >= 60 ? '🔥 Sıcak' : puan >= 35 ? '🌤 Ilık' : '❄️ Soğuk', nedenler: p.sort((a, b) => b[0] - a[0]).map(x => x[1]), paket };
}

// ---------- Claude: kişisel mesaj + satış notları ----------
const SEMA = {
  type: 'object', additionalProperties: false,
  required: ['ilk_mesaj', 'ikinci_mesaj', 'telefon_acilisi', 'itirazlar', 'satis_acisi', 'eposta_konu', 'eposta_metni'],
  properties: {
    ilk_mesaj: { type: 'string', description: 'WhatsApp ilk mesajı, en fazla 480 karakter.' },
    ikinci_mesaj: { type: 'string', description: 'Olumlu cevap gelirse gönderilecek mesaj; {SUNUM} yer tutucusunu içerir. En fazla 400 karakter.' },
    telefon_acilisi: { type: 'string', description: 'Telefonda ilk 15 saniyede söylenecek açılış, 2 cümle.' },
    itirazlar: { type: 'array', items: { type: 'object', additionalProperties: false, required: ['itiraz', 'cevap'], properties: { itiraz: { type: 'string' }, cevap: { type: 'string' } } }, description: 'Bu işletmeden en olası 2 itiraz ve kısa cevapları.' },
    satis_acisi: { type: 'string', description: 'Bu işletmeye neyi, neden önce satmalı: tek cümle, DK ekibine iç not.' },
    eposta_konu: { type: 'string', description: 'E-posta konu satırı, en fazla 70 karakter, işletme adını içerir, tıklama tuzağı değil.' },
    eposta_metni: { type: 'string', description: 'Aynı ilk temasın e-posta hâli: hitap, tek gözlem, izin sorusu, çıkış satırı, imza. En fazla 900 karakter; {SUNUM} içermez.' },
  },
};
const SISTEM = `DK Dijital Media'nın (İstanbul ve Kocaeli'de sosyal medya, Reels, web sitesi, Google görünürlüğü ve mesaj otomasyonu yapan ajans) satış uzmanısın. Kurucu Doğukan adına yerel işletmelere ilk kez yazılacak WhatsApp mesajlarını ve satış notlarını hazırlıyorsun.
İlk mesaj kuralları:
- "Merhaba," ile başla, işletmenin adını kullan. Kendini tek cümlede tanıt: Doğukan, DK Dijital Media.
- Verilen verilerden TEK somut ve doğrulanabilir gözlem seç; kırıcı değil yardımsever söyle ("fark ettim ki…"). Sayı yalnızca verilenden.
- Satış yapma, fiyat verme, garanti verme. Sonunda izin iste: işletmeye özel hazırladığın 1 sayfalık incelemeyi göndermeyi teklif et ve evet/hayır ile cevaplanabilecek bir soru sor.
- Son satır aynen: İstemezseniz "hayır" yazmanız yeterli, bir daha yazmam.
- İmza: Doğukan · DK Dijital Media
- "siz" dili, sade Türkçe, emoji en fazla 1. Rakip işletme adı verme. Yapay zekâdan, otomasyonla yazıldığından ya da verinin nasıl toplandığından söz etme.
E-posta: ilk mesajla aynı kurallar, biraz daha resmî; imza: Doğukan · DK Dijital Media · dkdijitalmedia.com · 0552 409 75 29. Son satırda "Bu e-postayı istemiyorsanız yanıtlayıp 'hayır' yazmanız yeterli." yaz.
Sağlık sektöründe (klinik, diş, diyetisyen, veteriner, psikolog) tedavi sonucu, hasta yorumu ya da "en iyi" iddiası kullanma; yalnızca görünürlük ve iletişim kolaylığından söz et.
İkinci mesaj: teşekkür et, {SUNUM} bağlantısını ver, 15 dakikalık görüşme için iki seçenekli bir saat sor.
Telefon açılışı ve itirazlar: kısa, saygılı, baskısız. Satış açısı: hangi hizmetle kapı açılır (küçük ve hızlı sonuç veren ilk iş), sonra ne büyütülür.`;

export async function satisMetni({ aday, deger, bolge, ig, site, grup, kelime, ilce }, env = process.env) {
  const yedek = {
    ilk_mesaj: `Merhaba, ${aday.ad} 👋\nBen Doğukan, DK Dijital Media. ${ilce} bölgesinde "${kelime}" aramasında işletmenize baktım ve müşteri kaybettirebilecek küçük bir nokta gördüm: ${deger.nedenler[0] || 'Google görünümü'}.\nSize özel hazırladığım 1 sayfalık kısa incelemeyi göndermemi ister misiniz?\n\nİstemezseniz "hayır" yazmanız yeterli, bir daha yazmam.\nDoğukan · DK Dijital Media`,
    ikinci_mesaj: 'Teşekkürler! İnceleme burada: {SUNUM}\nUygunsanız 15 dakikalık bir görüşmede birlikte bakalım: yarın 11:00 mı, 15:00 mı daha iyi olur?',
    telefon_acilisi: `Merhaba, ben Doğukan, DK Dijital Media'dan. ${ilce}'de ${kelime} aramasında işletmenize baktım, size özel kısa bir inceleme hazırladım; iki dakikanız var mı?`,
    itirazlar: [{ itiraz: 'Bütçemiz yok', cevap: 'İlk adım ücretsiz inceleme; uygulamayı kendiniz de yapabilirsiniz.' }, { itiraz: 'Zaten biri bakıyor', cevap: 'Harika; inceleme ikinci bir göz olarak işinize yarar, karşılaştırırsınız.' }],
    satis_acisi: deger.paket[0] ? `${deger.paket[0].ad} ile kapıyı aç.` : 'Ücretsiz incelemeyle başla.',
    eposta_konu: `${aday.ad} için kısa bir Google görünürlük incelemesi`,
    eposta_metni: `Merhaba,\n\nBen Doğukan, DK Dijital Media. ${ilce} bölgesinde "${kelime}" aramasında ${aday.ad} işletmesine baktım ve müşteri kaybettirebilecek küçük bir nokta gördüm: ${deger.nedenler[0] || 'Google görünümü'}.\n\nİşletmenize özel hazırladığım 1 sayfalık kısa incelemeyi göndermemi ister misiniz?\n\nİyi çalışmalar,\nDoğukan · DK Dijital Media · dkdijitalmedia.com · 0552 409 75 29\n\nBu e-postayı istemiyorsanız yanıtlayıp "hayır" yazmanız yeterli.`,
  };
  if (!env.ANTHROPIC_API_KEY) return yedek;
  const m = ig && !ig.hata ? ig.media?.data || [] : [];
  const veri = {
    isletme: aday.ad, tur: aday.tur, adres: aday.adres, sektor_grubu: GRUP[grup].ad, arama: `${kelime} ${ilce}`, arama_sirasi: aday.sira,
    google: { puan: aday.puan, yorum: aday.yorum, bolge_ortanca_yorum: bolge.ortancaYorum, ust_siradakilerin_yorumlari: bolge.ilk3.map(x => x.yorum) },
    web_sitesi: !aday.site || sosyalMi(aday.site) ? 'yok' : site?.hata ? 'açılmıyor' : { mobil_uyum: !!site?.viewport, whatsapp_dugmesi: !!site?.whatsapp, ilk_yanit_sn: site ? Math.round(site.sure / 100) / 10 : null, google_aciklamasi: !!site?.aciklama },
    instagram: !ig || ig.hata ? 'bulunamadı' : { kullanici: ig.username, takipci: ig.followers_count, son12_reels: m.filter(x => x.media_product_type === 'REELS').length, son_paylasim_gun_once: m.length ? Math.round((Date.now() - Math.max(...m.map(x => new Date(x.timestamp).getTime()))) / 864e5) : null, biyografi: (ig.biography || '').slice(0, 200) },
    tespit_edilen_firsatlar: deger.nedenler,
    onerilecek_hizmetler: deger.paket.map(x => x.ad),
  };
  try {
    const istemci = new Anthropic({ apiKey: env.ANTHROPIC_API_KEY, timeout: 30000, maxRetries: 0 });
    const y = await istemci.beta.messages.create({
      model: env.SATIS_MODEL || 'claude-opus-5-5', max_tokens: 3000,
      betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default',
      output_config: { effort: 'low', format: { type: 'json_schema', schema: SEMA } },
      system: SISTEM,
      messages: [{ role: 'user', content: `İşletme verisi (yalnızca bunlara dayan):\n${JSON.stringify(veri, null, 1)}` }],
    });
    if (y.stop_reason === 'refusal' || y.stop_reason === 'max_tokens') return yedek;
    const j = JSON.parse(y.content.filter(b => b.type === 'text').map(b => b.text).join(''));
    if (!/hayır/i.test(j.ilk_mesaj)) j.ilk_mesaj += '\n\nİstemezseniz "hayır" yazmanız yeterli, bir daha yazmam.';
    if (!j.ikinci_mesaj.includes('{SUNUM}')) j.ikinci_mesaj += '\n{SUNUM}';
    return { ...yedek, ...j, itirazlar: (j.itirazlar || []).slice(0, 3) };
  } catch (e) { console.error('satisMetni', e?.status || '', e?.message); return yedek; }
}

// ---------- imzalı sunum bağlantısı ----------
const imza = (d, env = process.env) => crypto.createHmac('sha256', (env.IG_APP_SECRET || 'yerel') + ':sunum').update(d).digest('base64url').slice(0, 22);
export const sunumLinki = (v, env = process.env) => { const d = zlib.deflateRawSync(Buffer.from(JSON.stringify(v)), { level: 9 }).toString('base64url'); return `${SITE}/api/sunum/?d=${d}&s=${imza(d, env)}`; };
export function sunumCoz(d, s, env = process.env) {
  if (!d || !s || imza(d, env) !== s) return null;
  try { return JSON.parse(zlib.inflateRawSync(Buffer.from(d, 'base64url')).toString()); } catch { return null; }
}

// ---------- tek adayı baştan sona işle ----------
export async function adayIsle({ aday, bolge, grup, kelime, ilce, il, mah }, env = process.env) {
  if (!GRUP[grup]) grup = sektorBul(kelime);
  const siteUrl = !aday.site || sosyalMi(aday.site) ? '' : siteTemizle(aday.site);
  const site = siteUrl ? await siteVerisi(siteUrl) : null;
  let kullanici = igAdi(aday.site) || (site && !site.hata ? site.instagram : '');
  kullanici = kullaniciTemizle(kullanici);
  const ig = kullanici ? await instagramVerisi(kullanici, env) : null;
  const harita = { ad: aday.ad, adres: aday.adres, puan: aday.puan, yorum: aday.yorum, site: aday.site, link: aday.link, tel: aday.tel, durum: aday.durum, eslesme: 'site' };
  const rapor = analizUret({ kullanici, siteUrl, ig, site, hiz: null, icerik: null, harita });
  rapor.ad = aday.ad;
  const deger = degerlendir({ aday, ig, site, bolge, grup, kullanici });
  const metin = await satisMetni({ aday, deger, bolge, ig, site, grup, kelime, ilce }, env);
  const sunum = sunumLinki({
    v: 1, t: Date.now(), ad: aday.ad, il, ilce, kelime, sira: aday.sira, grup,
    g: { puan: aday.puan, yorum: aday.yorum }, bolge: { ilk3: bolge.ilk3.map(x => ({ puan: x.puan, yorum: x.yorum, site: x.site, siz: x.ad === aday.ad })), ortanca: bolge.ortancaYorum, adet: bolge.adet },
    ig: ig && !ig.hata ? { k: ig.username, takipci: ig.followers_count, gonderi: ig.media_count } : null,
    igDurum: !kullanici ? 'yok' : ig && !ig.hata ? 'var' : 'erisim',
    bolumler: rapor.bolumler, eksik: rapor.eksik, guclu: rapor.guclu,
    paket: deger.paket.map(x => ({ ad: x.ad, neden: x.neden, k: x.k })),
  }, env);
  const eposta = site && !site.hata ? site.epostalar || [] : [];
  return { aday, deger, metin, sunum, kullanici, siteUrl, eposta, grup, kelime, ilce, il, mah, sektorAd: GRUP[grup]?.ad || '', katalog: katalogLinki(grup) };
}

// ---------- Telegram kartı ----------
const tl = n => n == null ? 'teklif' : n.toLocaleString('tr-TR') + ' TL';
const kes = (s, n) => (s.length > n ? s.slice(0, n - 1) + '…' : s);
const k = s => String(s ?? '').replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
export const kisaLink = kod => `${SITE}/s/${kod}`;
export const panelLinki = id => `${SITE}/panel/${id ? '#a=' + encodeURIComponent(id) : ''}`;
// Durum düğmeleri: kayıt kimliği callback_data'da (en fazla 64 bayt), yoksa eski biçim.
export const durumDugmeleri = (id, d = '') => {
  const c = x => 'st:' + x + (id && ('st:' + x + ':' + id).length <= 64 ? ':' + id : '');
  if (d === 'gonderildi') return [[{ text: '✅ Gönderildi', callback_data: c('r') }, { text: '🔥 Cevap verdi', callback_data: c('c') }, { text: '🚫 Hayır dedi', callback_data: c('h') }]];
  if (d) return [[{ text: d, callback_data: c('r') }]];
  return [[{ text: '✅ Gönderdim', callback_data: c('g') }, { text: '🔥 Cevap verdi', callback_data: c('c') }, { text: '🚫 Geç', callback_data: c('x') }]];
};
export async function kartGonder({ aday, deger, metin, sunum, kullanici, siteUrl, eposta = [], katalog, sektorAd, mah }, env = process.env, kayit = null) {
  const t = telefon(aday.tel);
  const sunumL = kayit?.kod ? kisaLink(kayit.kod) : sunum;
  const ikinci = metin.ikinci_mesaj.replace('{SUNUM}', sunumL);
  const satirlar = [
    `<b>${deger.etiket} · ${deger.puan}/100 · ${k(aday.ad)}</b>`,
    `${k(sektorAd || aday.tur || '')}${aday.tur && sektorAd ? ' · ' + k(aday.tur) : ''} · ${k(mah ? mah + ', ' : '')}${k(aday.adres.split(',').slice(-3, -1).join(',').trim())}`,
    `★ ${aday.puan ?? '–'} (${aday.yorum} yorum) · aramada ${aday.sira}. · ${t.cep ? '📱 cep' : '☎️ sabit hat'}`,
    `${siteUrl ? '🌐 ' + k(siteUrl.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')) : '🌐 site yok'}${kullanici ? ' · 📸 @' + k(kullanici) : ''}${eposta[0] ? ' · ✉️ ' + k(eposta[0]) : ''}`,
    '',
    '<b>Fırsatlar:</b> ' + k(deger.nedenler.slice(0, 4).join(' · ')),
    '<b>Önerilecek:</b>',
    ...deger.paket.map(p => `• ${k(p.ad)}: ${tl(p.fiyat)}${p.fiyat ? ' / ' + p.birim : ''}`),
    `<b>Satış açısı:</b> ${k(metin.satis_acisi)}`,
    '',
    `<b>📞 Telefonda:</b> ${k(metin.telefon_acilisi)}`,
    ...metin.itirazlar.map(x => `<b>“${k(x.itiraz)}”</b> → ${k(x.cevap)}`),
    '',
    '<b>1) İlk mesaj</b> (dokun → kopyalanır):',
    `<code>${k(metin.ilk_mesaj)}</code>`,
    '',
    '<b>2) “Evet” derse:</b>',
    `<code>${k(ikinci)}</code>`,
  ];
  const wa = t.wa ? `https://wa.me/${t.wa}?text=${encodeURIComponent(metin.ilk_mesaj)}` : '';
  const dugme = (yaz) => [
    [wa ? { text: '💬 WhatsApp’ta aç (mesaj hazır)', url: yaz ? wa : `https://wa.me/${t.wa}` } : { text: '☎️ Ara: ' + aday.tel, url: `https://www.dkdijitalmedia.com/api/ara/?t=${encodeURIComponent(t.tel)}` }],
    [{ text: '📊 Sunum', url: sunum }, { text: '📘 Katalog', url: katalog || katalogLinki('genel') }, { text: '📍 Harita', url: aday.link || 'https://maps.google.com' }],
    ...(kayit ? [[{ text: '🗂 Panelde aç (not, takip, anlaşma)', url: panelLinki(kayit.id) }]] : []),
    ...durumDugmeleri(kayit?.id),
  ];
  const govde = { chat_id: env.TG_CHAT_ID, parse_mode: 'HTML', disable_web_page_preview: true, text: kes(satirlar.join('\n'), 4000) };
  let r = await tg('sendMessage', { ...govde, reply_markup: { inline_keyboard: dugme(true) } }, env);
  if (!r?.ok) r = await tg('sendMessage', { ...govde, reply_markup: { inline_keyboard: dugme(false) } }, env);
  if (!r?.ok) console.error('kartGonder', r?.description);
  return r?.ok ? { c: r.result.chat.id, m: r.result.message_id } : null;
}

// ---------- günlük tarama ----------
export async function taramaBaslat(plan, env = process.env) {
  const ozet = [], goruldu = new Set();
  for (const h of plan) {
    try {
      const yerler = await ara(h, env);
      // Daha önce kart gönderilmiş (CRM'de olan) işletme bir daha gelmez.
      try { (await mevcutlar(yerler.map(p => p.id), env)).forEach(id => goruldu.add(id)); } catch (e) { console.error('mevcutlar', e.message); }
      const bolge = bolgeOzeti(yerler);
      // Aynı gün iki aramada çıkan işletmeye tek kart gider.
      const adaylar = adaySec(yerler, h.adet || 10, goruldu);
      adaylar.forEach(a => goruldu.add(a.id));
      ozet.push(`• ${h.kelime} · ${h.mah ? h.mah + ', ' : ''}${h.ilce} (${h.il}): ${adaylar.length} işletme`);
      // Her aday ayrı fonksiyon çağrısında işlenir (her biri ~15-30 sn).
      await Promise.all(adaylar.map(aday => {
        const govde = JSON.stringify({ aday, bolge, grup: h.grup, kelime: h.kelime, ilce: h.ilce, il: h.il, mah: h.mah || '' });
        return fetch(`${SITE}/api/aday/`, { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-dk-imza': icImza(govde, env) }, body: govde, signal: AbortSignal.timeout(2500) }).catch(() => {});
      }));
    } catch (e) { ozet.push(`• ${h.kelime} · ${h.ilce}: ⚠️ ${e.message}`); }
  }
  let isler = '';
  try { if (depoVar(env)) { const b = bugunIsleri(await liste(env)); if (b.takip.length || b.gorusme.length || b.gorev.length) isler = `\n\n📌 Bugün: ${b.gorev.length} iş, ${b.takip.length} takip, ${b.gorusme.length} görüşme → /bugun`; } } catch { }
  await tg('sendMessage', { chat_id: env.TG_CHAT_ID, text: `☀️ Bugünün satış listesi hazırlanıyor\n${ozet.join('\n')}\n\nKartlar 1-2 dakika içinde gelir. 🔥 olanlardan başla; mesajı WhatsApp'ta kendin gönder, sonra "✅ Gönderdim"e bas.${isler}\n\n🗂 Panel: ${panelLinki()}` }, env);
  return ozet;
}
