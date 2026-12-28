import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.jsx';
import { SITE, HIZMETLER, SSS, ISLER, SEHIRLER, ANALIZ } from './data.js';
import { YAZILAR } from './blog.js';
export { SITE, HIZMETLER, SSS, ISLER, SEHIRLER, YAZILAR, ANALIZ };

export const render = sayfa => renderToString(<App sayfa={sayfa} />);

export const SAYFALAR = [
  { tip: 'ana', yol: '/', baslik: 'DK Dijital Media | Sosyal Medya, Reklam, Video ve Web Ajansı', aciklama: 'Sosyal medya yönetimi, Meta ve Google reklamları, Reels video, web tasarım ve yapay zeka otomasyonları. Kaydırmayı durduran içerik, ölçülebilir büyüme.' },
  { tip: 'hizmetler', yol: '/hizmetler/', baslik: 'Hizmetler | DK Dijital Media', aciklama: 'Sosyal medya yönetimi, performans reklamları, video prodüksiyon, web tasarım, yapay zeka otomasyonları ve marka stratejisi hizmetleri.' },
  ...HIZMETLER.map(h => ({ tip: 'hizmet', slug: h.slug, yol: `/hizmetler/${h.slug}/`, baslik: h.seoBaslik, aciklama: h.seoAciklama })),
  ...SEHIRLER.map(c => ({ tip: 'sehir', slug: c.slug, yol: `/${c.slug}/`, baslik: c.seoBaslik, aciklama: c.seoAciklama })),
  { tip: 'analiz', yol: '/ucretsiz-analiz/', baslik: 'Ücretsiz Dijital Görünürlük Analizi | Instagram, Google ve Web | DK Dijital Media', aciklama: 'Instagram profilinizi, Google İşletme Profilinizi ve web sitenizi 21 maddede inceleyip size özel tek sayfalık raporu 2 iş günü içinde WhatsApp’tan ücretsiz gönderiyoruz.' },
  { tip: 'blog', yol: '/blog/', baslik: 'Blog | Sosyal Medya, Reklam ve Yerel SEO Rehberleri | DK Dijital Media', aciklama: 'İşletme sahipleri için sosyal medya, Instagram reklamları, Google İşletme Profili, yerel SEO ve yapay zeka otomasyonları üzerine uygulanabilir rehberler.' },
  ...YAZILAR.map(y => ({ tip: 'yazi', slug: y.slug, yol: `/blog/${y.slug}/`, baslik: y.seoBaslik, aciklama: y.aciklama })),
  { tip: 'iletisim', yol: '/iletisim/', baslik: 'İletişim | Ücretsiz Ön Görüşme | DK Dijital Media', aciklama: 'Markanız için doğru dijital stratejiyi birlikte belirleyelim. İstanbul ve Kocaeli’de ücretsiz ön görüşme için formu doldurun, WhatsApp’tan yazın ya da info@dkdijitalmedia.com adresine e-posta gönderin.' },
  { tip: 'gizlilik', yol: '/gizlilik/', baslik: 'Gizlilik Politikası | DK Dijital Media', aciklama: 'DK Dijital Media web sitesi ve Instagram mesaj otomasyonu gizlilik politikası, veri silme talimatları.' },
  { tip: 'kvkk', yol: '/kvkk/', baslik: 'KVKK Aydınlatma Metni | DK Dijital Media', aciklama: 'DK Dijital Media iletişim formu kişisel veri işleme aydınlatma metni.' },
  { tip: '404', yol: '/404', baslik: 'Sayfa bulunamadı | DK Dijital Media', aciklama: 'Aradığınız sayfa bulunamadı.' },
];
