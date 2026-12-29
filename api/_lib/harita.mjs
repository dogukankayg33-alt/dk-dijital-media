// Google Haritalar (Places API New, Text Search): işletme kaydı, puan ve yorum sayısı.
// GOOGLE_PLACES_KEY yoksa sessizce atlanır.
const ALANLAR = 'places.displayName,places.formattedAddress,places.rating,places.userRatingCount,places.websiteUri,places.googleMapsUri,places.businessStatus,places.nationalPhoneNumber';

const sade = s => String(s || '').toLocaleLowerCase('tr-TR').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ı/g, 'i').replace(/[^a-z0-9]/g, '');
const GENEL = /^(restoran|restaurant|restorant|kafe|cafe|the|ve|and|dijital|media|medya|yemek|lokanta|salonu|merkezi|guzellik|ajans|shop|store|official|tr|istanbul)$/;
const kelimeler = s => String(s || '').split(/[\s._\-|·]+/).map(sade).filter(w => w.length >= 4 && !GENEL.test(w));
const alan = u => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return ''; } };

export async function haritaVerisi({ ad, kullanici, site }, env = process.env) {
  if (!env.GOOGLE_PLACES_KEY) return null;
  const sorgular = [...new Set([ad, kullanici?.replace(/[._]/g, ' '), alan(site).split('.')[0]].map(s => String(s || '').trim()).filter(s => s.length > 2))];
  if (!sorgular.length) return null;
  const hedefAlan = alan(site), adlar = [ad, kullanici, hedefAlan.split('.')[0]].map(sade).filter(s => s.length > 3);
  const anahtar = kelimeler(ad).length ? kelimeler(ad).slice(0, 2) : kelimeler(kullanici).slice(0, 1);
  for (const q of sorgular.slice(0, 2)) {
    try {
      const r = await fetch('https://places.googleapis.com/v1/places:searchText', {
        method: 'POST', signal: AbortSignal.timeout(8000),
        headers: { 'Content-Type': 'application/json', 'X-Goog-Api-Key': env.GOOGLE_PLACES_KEY, 'X-Goog-FieldMask': ALANLAR },
        body: JSON.stringify({ textQuery: q, languageCode: 'tr', regionCode: 'TR', pageSize: 5 }),
      });
      const j = await r.json();
      if (j.error) { console.error('haritaVerisi', j.error.status, j.error.message); return { hata: 'api' }; }
      const yerler = j.places || [];
      // Önce web sitesi eşleşmesi, sonra ad eşleşmesi: yanlış işletmeyi rapora koymamak için.
      const bul = yerler.find(p => hedefAlan && alan(p.websiteUri) === hedefAlan)
        || yerler.find(p => { const n = sade(p.displayName?.text); return n.length > 3 && adlar.some(a => n.includes(a) || a.includes(n)); })
        || yerler.find(p => { const n = kelimeler(p.displayName?.text); return anahtar.length && anahtar.every(w => n.includes(w)); });
      if (bul) return {
        ad: bul.displayName?.text, adres: bul.formattedAddress, puan: bul.rating ?? null, yorum: bul.userRatingCount ?? 0,
        site: bul.websiteUri || '', link: bul.googleMapsUri || '', tel: bul.nationalPhoneNumber || '', durum: bul.businessStatus || '',
        eslesme: hedefAlan && alan(bul.websiteUri) === hedefAlan ? 'site' : 'ad',
      };
    } catch (e) { return { hata: 'ag' }; }
  }
  return { yok: true, sorgu: sorgular[0] };
}

export function haritaBulgulari(h, siteUrl) {
  if (!h || h.hata) return null;
  const b = [];
  if (h.yok) {
    b.push(['k', 'Google Haritalar’da işletme adınızla eşleşen bir kayıt bulunamadı; yakındaki müşteri sizi haritada göremiyor.']);
    return { durum: 'k', b, ek: '' };
  }
  if (h.durum === 'CLOSED_TEMPORARILY' || h.durum === 'CLOSED_PERMANENTLY') b.push(['k', 'Google’da işletme “kapalı” görünüyor; müşteri açık olduğunuzu bilmiyor.']);
  else b.push(['y', 'Google Haritalar’da işletme kaydınız var.']);
  if (h.puan == null || !h.yorum) b.push(['k', 'Google’da hiç yorum yok: müşteri karar verirken ilk buna bakıyor.']);
  else {
    const p = h.puan.toLocaleString('tr-TR', { maximumFractionDigits: 1 });
    b.push([h.puan >= 4.5 ? 'y' : h.puan >= 4 ? 'a' : 'k', `Google puanı ${p} (${h.yorum.toLocaleString('tr-TR')} yorum)${h.puan < 4.5 ? '; hedef 4,5 ve üzeri.' : '.'}`]);
    if (h.yorum < 30) b.push(['a', `Yorum sayısı az (${h.yorum}); müşteriden yorum isteyen bir düzen yok gibi.`]);
  }
  if (!h.site) b.push(['a', 'Google kaydında web sitesi bağlantısı yok.']);
  else if (siteUrl && alan(h.site) !== alan(siteUrl)) b.push(['a', 'Google kaydındaki web sitesi, sitenizle aynı değil.']);
  if (!h.tel) b.push(['a', 'Google kaydında telefon numarası yok.']);
  const durum = b.some(x => x[0] === 'k') ? 'k' : b.some(x => x[0] === 'a') ? 'a' : 'y';
  return { durum, b, ek: h.puan ? `★ ${h.puan.toLocaleString('tr-TR', { maximumFractionDigits: 1 })}` : '' };
}
