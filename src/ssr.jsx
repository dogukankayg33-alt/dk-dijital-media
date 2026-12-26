import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.jsx';
import { SITE, HIZMETLER, SSS, ISLER } from './data.js';
export { SITE, HIZMETLER, SSS, ISLER };

export const render = sayfa => renderToString(<App sayfa={sayfa} />);

export const SAYFALAR = [
  { tip: 'ana', yol: '/', baslik: 'DK Dijital Media | Sosyal Medya, Reklam, Video ve Web Ajansı', aciklama: 'Sosyal medya yönetimi, Meta ve Google reklamları, Reels video, web tasarım ve yapay zeka otomasyonları. Kaydırmayı durduran içerik, ölçülebilir büyüme.' },
  { tip: 'hizmetler', yol: '/hizmetler/', baslik: 'Hizmetler | DK Dijital Media', aciklama: 'Sosyal medya yönetimi, performans reklamları, video prodüksiyon, web tasarım, yapay zeka otomasyonları ve marka stratejisi hizmetleri.' },
  ...HIZMETLER.map(h => ({ tip: 'hizmet', slug: h.slug, yol: `/hizmetler/${h.slug}/`, baslik: h.seoBaslik, aciklama: h.seoAciklama })),
  { tip: 'iletisim', yol: '/iletisim/', baslik: 'İletişim | Ücretsiz Ön Görüşme | DK Dijital Media', aciklama: 'Markanız için doğru dijital stratejiyi birlikte belirleyelim. Ücretsiz ön görüşme için formu doldurun ya da info@dkdijitalmedia.com adresine yazın.' },
  { tip: 'kvkk', yol: '/kvkk/', baslik: 'KVKK Aydınlatma Metni | DK Dijital Media', aciklama: 'DK Dijital Media iletişim formu kişisel veri işleme aydınlatma metni.' },
  { tip: '404', yol: '/404', baslik: 'Sayfa bulunamadı | DK Dijital Media', aciklama: 'Aradığınız sayfa bulunamadı.' },
];
