import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { SITE, HIZMETLER } from '../data.js';
import { EASE, Ok, Magnetic } from './ui.jsx';

const MENU = [
  ['Hizmetler', '/hizmetler/'],
  ['Çalışmalar', '/#isler'],
  ['Çekim', '/#cekim'],
  ['Biz', '/#kurucular'],
  ['Blog', '/blog/'],
  ['İletişim', '/iletisim/'],
];

export function Nav() {
  const [acik, setAcik] = useState(false);
  const [dolu, setDolu] = useState(false);
  const [gizli, setGizli] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, 'change', y => {
    const once = scrollY.getPrevious() ?? 0;
    setDolu(y > 40);
    setGizli(y > 600 && y > once && !acik);
  });
  useEffect(() => { document.documentElement.style.overflow = acik ? 'hidden' : ''; }, [acik]);
  return (
    <>
      <a href="#icerik" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-accent focus:text-ink focus:px-4 focus:py-2 focus:rounded-full">İçeriğe geç</a>
      <motion.header className="fixed inset-x-0 top-0 z-50" animate={{ y: gizli ? '-110%' : '0%' }} transition={{ duration: 0.45, ease: EASE }}>
        <div className={`mx-auto mt-3 max-w-[1320px] px-3 md:px-5`}>
          <nav aria-label="Ana menü" className={`flex items-center justify-between rounded-full pl-5 pr-2 py-2 transition-all duration-500 ${dolu || acik ? 'bg-ink/80 backdrop-blur-xl border border-paper/10' : 'border border-transparent'}`}>
            <a href="/" className="flex items-center gap-3 min-h-[44px]" aria-label="DK Dijital Media ana sayfa">
              <img src="/img/dk-isaret-beyaz.png" alt="" width="40" height="24" className="h-6 w-auto" />
              <span className="font-display text-[13px] tracking-[0.22em] hidden sm:inline">DK DIJITAL MEDIA</span>
            </a>
            <ul className="hidden lg:flex items-center gap-1 text-[14px]">
              {MENU.map(([ad, href]) => (
                <li key={ad}><a href={href} className="relative px-4 py-2.5 rounded-full text-paper/75 hover:text-paper transition-colors group">{ad}<span className="absolute left-4 right-4 bottom-1.5 h-px bg-accent scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" /></a></li>
              ))}
            </ul>
            <div className="flex items-center gap-2">
              <Magnetic><a href="/iletisim/" className="hidden sm:inline-flex items-center gap-2 rounded-full bg-paper text-ink px-5 py-2.5 text-[14px] font-semibold hover:bg-accent transition-colors min-h-[44px]">Görüşme planla <Ok className="w-3.5 h-3.5" /></a></Magnetic>
              <button type="button" onClick={() => setAcik(a => !a)} aria-expanded={acik} aria-controls="mobil-menu" aria-label={acik ? 'Menüyü kapat' : 'Menüyü aç'}
                className="lg:hidden grid place-items-center w-11 h-11 rounded-full bg-paper/10 hover:bg-paper/20 transition-colors">
                <span className="relative block w-5 h-3">
                  <span className={`absolute left-0 w-5 h-[2px] bg-paper transition-all duration-300 ${acik ? 'top-1/2 rotate-45' : 'top-0'}`} />
                  <span className={`absolute left-0 w-5 h-[2px] bg-paper transition-all duration-300 ${acik ? 'top-1/2 -rotate-45' : 'top-full'}`} />
                </span>
              </button>
            </div>
          </nav>
        </div>
      </motion.header>
      <AnimatePresence>
        {acik && (
          <motion.div id="mobil-menu" className="fixed inset-0 z-40 bg-bg flex flex-col justify-between pt-28 pb-10 px-6"
            initial={{ clipPath: 'inset(0 0 100% 0)' }} animate={{ clipPath: 'inset(0 0 0% 0)' }} exit={{ clipPath: 'inset(0 0 100% 0)' }} transition={{ duration: 0.6, ease: EASE }}>
            <ul className="space-y-1">
              {MENU.map(([ad, href], i) => (
                <motion.li key={ad} initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.15 + i * 0.06, duration: 0.6, ease: EASE }}>
                  <a href={href} onClick={() => setAcik(false)} className="flex items-baseline gap-4 font-display text-[44px] leading-[1.15]"><span className="font-mono text-[12px] text-accent">0{i + 1}</span>{ad}</a>
                </motion.li>
              ))}
            </ul>
            <div className="text-paper/60 text-[15px] space-y-2">
              <a href={`mailto:${SITE.eposta}`} className="block text-paper">{SITE.eposta}</a>
              <div className="flex gap-5"><a href={SITE.sosyal.instagram}>Instagram</a><a href={SITE.sosyal.tiktok}>TikTok</a><a href={SITE.sosyal.linkedin}>LinkedIn</a></div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function Footer() {
  return (
    <footer className="relative pt-20 pb-10 overflow-hidden">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[2px] neon-cizgi" />
      <div className="mx-auto max-w-[1320px] px-5 md:px-8 grid gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <img src="/img/logo-beyaz.png" alt="DK Dijital Media logosu" width="683" height="382" loading="lazy" className="w-52 h-auto" />
          <p className="mt-8 font-display uppercase text-[26px] leading-[0.95] text-accent neon-yazi">{SITE.slogan}</p>
          <p className="mt-4 max-w-sm text-paper/60 leading-relaxed">Sosyal medya, reklam, video, web ve yapay zeka otomasyonlarını tek çatı altında yöneten dijital medya ajansı.</p>
          <a href={`mailto:${SITE.eposta}`} className="mt-6 inline-block text-[18px] border-b border-accent pb-1 hover:text-accent transition-colors">{SITE.eposta}</a>
          <p className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[16px]"><a href={SITE.telefonHref} className="hover:text-accent transition-colors">{SITE.telefon}</a><a href={SITE.whatsapp} target="_blank" rel="noopener" className="hover:text-accent transition-colors">WhatsApp</a></p>
          <p className="mt-4 text-paper/55 text-[15px]"><a href="/ucretsiz-analiz/" className="text-accent hover:underline">Ücretsiz dijital görünürlük analizi →</a><br /><a href="/gizlilik/" className="hover:text-paper">Gizlilik</a> · Hizmet bölgesi: <a href="/istanbul-sosyal-medya-ajansi/" className="underline decoration-paper/25 hover:text-paper">İstanbul</a> · <a href="/kocaeli-sosyal-medya-ajansi/" className="underline decoration-paper/25 hover:text-paper">Kocaeli</a> · Türkiye geneli uzaktan</p>
        </div>
        <nav aria-label="Hizmetler" className="md:col-span-4">
          <p className="font-mono text-[12px] tracking-[0.18em] uppercase text-paper/55 mb-5">Hizmetler</p>
          <ul className="space-y-3">
            {HIZMETLER.map(h => <li key={h.slug}><a href={`/hizmetler/${h.slug}/`} className="text-paper/75 hover:text-paper transition-colors">{h.ad}</a></li>)}
          </ul>
        </nav>
        <div className="md:col-span-3">
          <p className="font-mono text-[12px] tracking-[0.18em] uppercase text-paper/55 mb-5">Takip edin</p>
          <ul className="space-y-3">
            {Object.entries(SITE.sosyal).map(([k, u]) => <li key={k}><a href={u} rel="noopener" target="_blank" className="capitalize text-paper/75 hover:text-paper transition-colors">{k === 'tiktok' ? 'TikTok' : k === 'linkedin' ? 'LinkedIn' : k}</a></li>)}
          </ul>
        </div>
      </div>
      <p aria-hidden="true" className="mt-20 select-none whitespace-nowrap text-center font-display text-[15.5vw] leading-[0.8] tracking-tight text-transparent [-webkit-text-stroke:1px_rgba(244,241,234,.14)]">DK DIJITAL</p>
      <div className="mx-auto max-w-[1320px] px-5 md:px-8 mt-8 flex flex-col sm:flex-row gap-3 justify-between text-[13px] text-paper/55">
        <p>© {new Date().getFullYear()} DK Dijital Media. Tüm hakları saklıdır.</p>
        <p className="flex gap-5"><a href="/kvkk/" className="hover:text-paper">KVKK Aydınlatma Metni</a><span>Sosyal medya, reklam, video, çekim, web ve otomasyon</span></p>
      </div>
    </footer>
  );
}
