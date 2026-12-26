import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useAnimationFrame, useReducedMotion, useSpring, useMotionTemplate } from 'framer-motion';
import { ISLER } from '../data.js';
import { EASE, Buton, useAzalt } from './ui.jsx';

// Akış duvarı: sütunlar sürekli yukarı/aşağı akar. Kaydırdıkça akış yavaşlar ve durur.
const SUTUNLAR = [
  ['fy-maskot', 'as-led', 'dk-r1', 'fy-pide'],
  ['as-tirnak', 'fy-mutfak', 'dk-r4', 'as-kirpik'],
  ['fy-lig', 'dk-r3', 'as-turuncu', 'fy-kapi'],
  ['dk-r5', 'as-cihaz', 'fy-kurye', 'galeri'],
  ['fy-mac', 'as-serum', 'dk-r6', 'dk-r2'],
];

function Sutun({ liste, hiz, yon, fren, i }) {
  const ref = useRef(null);
  const y = useMotionValue(0);
  const ofs = useRef(i * 137);
  const azalt = useReducedMotion();
  useAnimationFrame((t, d) => {
    if (azalt || !ref.current) return;
    const h = ref.current.offsetHeight / 2 || 1;
    ofs.current += d * hiz * fren.get();
    const m = ofs.current % h;
    y.set(yon > 0 ? -m : m - h);
  });
  const kartlar = [...liste, ...liste].map((k, j) => (
    <div key={j} className="relative aspect-[9/16] w-full overflow-hidden rounded-[14px] bg-ink">
      <img src={`/work/${k}.webp`} alt="" width="720" height="1280" className="h-full w-full object-cover" loading={j < 2 ? 'eager' : 'lazy'} decoding="async" />
    </div>
  ));
  return (
    <div className={`${i === 0 || i === 4 ? 'hidden md:block' : ''}`}>
      <motion.div ref={ref} style={{ y }} className="flex flex-col gap-3 md:gap-4 will-change-transform">{kartlar}</motion.div>
    </div>
  );
}

export default function Hero() {
  const kap = useRef(null);
  const azalt = useAzalt();
  const { scrollYProgress: p } = useScroll({ target: kap, offset: ['start start', 'end end'] });
  const ps = useSpring(p, { stiffness: 120, damping: 30, mass: 0.3 });
  // akış hızı çarpanı: 1 → 0 (durur)
  const fren = useTransform(ps, [0, 0.42], [1, 0], { clamp: true });
  const duvarOp = useTransform(ps, [0, 0.45], [0.6, 0.16]);
  const duvarBlur = useTransform(ps, [0.05, 0.5], [0, 8]);
  const duvarFiltre = useMotionTemplate`blur(${duvarBlur}px) saturate(0.85)`;
  const duvarOlcek = useTransform(ps, [0, 0.5], [1, 1.12]);
  // A başlığı çıkar, B sahnesi girer
  const aOp = useTransform(ps, [0, 0.26, 0.36], [1, 1, 0]);
  const aY = useTransform(ps, [0, 0.36], ['0%', '-18%']);
  const kartOlcek = useTransform(ps, [0.28, 0.62], [0.55, 1]);
  const kartOp = useTransform(ps, [0.26, 0.38], [0, 1]);
  const kutuOp = useTransform(ps, [0.5, 0.6], [0, 1]);
  const solX = useTransform(ps, [0.4, 0.66], ['-30%', '0%']);
  const sagX = useTransform(ps, [0.4, 0.66], ['30%', '0%']);
  const bOp = useTransform(ps, [0.4, 0.62], [0, 1]);
  const ctaOp = useTransform(ps, [0.66, 0.78], [0, 1]);
  const ctaY = useTransform(ps, [0.66, 0.78], [24, 0]);
  const ipucuOp = useTransform(ps, [0, 0.08], [1, 0]);

  return (
    <section ref={kap} className={`relative ${azalt ? 'h-[100svh]' : 'h-[280vh]'}`} aria-labelledby="hero-baslik">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {/* akış duvarı */}
        <motion.div aria-hidden="true" className="absolute inset-0 -top-[10%] grid grid-cols-3 md:grid-cols-5 gap-3 md:gap-4 px-3 md:px-4"
          style={azalt ? { opacity: 0.2 } : { opacity: duvarOp, filter: duvarFiltre, scale: duvarOlcek }}>
          {SUTUNLAR.map((l, i) => <Sutun key={i} i={i} liste={l} hiz={0.05 + (i % 3) * 0.018} yon={i % 2 ? -1 : 1} fren={fren} />)}
        </motion.div>
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(11,13,16,.35)_0%,rgba(11,13,16,.92)_70%)]" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-bg to-transparent" />

        {/* A: akış hiç durmaz */}
        <motion.div className="absolute inset-0 flex flex-col items-center justify-center text-center px-5" style={azalt ? {} : { opacity: aOp, y: aY }}>
          <h1 id="hero-baslik" className="flex flex-col items-center">
            <motion.span className="font-mono text-[12px] md:text-[13px] tracking-[0.22em] uppercase text-paper/70 mb-6"
              initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}>
              Sosyal medya ve dijital reklam ajansı
            </motion.span>
            <span className="font-display uppercase leading-[0.86] tracking-[-0.02em] text-[17vw] md:text-[12.5vw] xl:text-[190px]">
              <span className="block overflow-hidden"><motion.span className="block" initial={{ y: '105%' }} animate={{ y: '0%' }} transition={{ duration: 1, ease: EASE, delay: 0.2 }}>Akış hiç</motion.span></span>
              <span className="block overflow-hidden"><motion.span className="block text-accent neon-yazi neon-titre" initial={{ y: '105%' }} animate={{ y: '0%' }} transition={{ duration: 1, ease: EASE, delay: 0.32 }}>durmaz.</motion.span></span>
            </span>
          </h1>
          <motion.p className="mt-8 max-w-md text-paper/70 text-[16px] md:text-[18px] leading-relaxed" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8, duration: 1 }}>
            Her gün binlerce paylaşım önünüzden akıp gidiyor. Akılda kalan, insanı durduran içeriktir.
          </motion.p>
          <motion.p className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-pembe/50 bg-pembe/10 px-4 py-2 font-mono text-[11px] md:text-[12px] tracking-[0.16em] uppercase text-paper shadow-[0_0_30px_-6px_rgba(255,61,166,.6)]" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 0.8, ease: EASE }}>
            <span className="w-1.5 h-1.5 rounded-full bg-pembe shadow-[0_0_8px_#FF3DA6]" aria-hidden="true" />Sektör fark etmez, akış durur.
          </motion.p>
          <motion.div style={{ opacity: ipucuOp }} className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 font-mono text-[11px] tracking-[0.2em] uppercase text-paper/50">
            Kaydırın
            <span className="relative block h-10 w-px bg-paper/20 overflow-hidden"><motion.span className="absolute inset-x-0 top-0 h-4 bg-accent" animate={{ y: [-16, 40] }} transition={{ repeat: Infinity, duration: 1.4, ease: 'easeInOut' }} /></span>
          </motion.div>
        </motion.div>

        {/* B: durduran iş */}
        <div className="absolute inset-0 flex items-center justify-center px-4" style={azalt ? { display: 'none' } : undefined}>
            <motion.p aria-hidden="true" style={azalt ? {} : { opacity: bOp }} className="md:hidden absolute top-[6svh] inset-x-0 text-center font-display uppercase leading-[0.92] text-[min(10vw,5.4svh)]">
              Bizim işlerimizde <span className="text-accent">durur.</span>
            </motion.p>
          <div className="relative flex items-center justify-center w-full max-w-[1320px]">
            <motion.p aria-hidden="true" style={azalt ? {} : { x: solX, opacity: bOp }} className="hidden md:block absolute right-[calc(50%+min(16vw,190px))] max-w-[calc(50%-min(16vw,190px)-24px)] font-display uppercase text-right leading-[0.9] text-[clamp(34px,4.4vw,78px)]">
              Bizim<br />işlerimizde
            </motion.p>
            <motion.div style={azalt ? {} : { scale: kartOlcek, opacity: kartOp }} className="relative mt-[7svh] md:mt-0 w-[min(50vw,27svh)] md:w-[min(26vw,320px)]">
              <div className="relative aspect-[9/16] overflow-hidden rounded-[20px] shadow-[0_0_0_1px_rgba(255,94,51,.6),0_0_90px_-10px_rgba(255,94,51,.55)]">
                <video className="h-full w-full object-cover" src="/work/fy-maskot.mp4" poster="/work/fy-maskot.webp" muted loop playsInline autoPlay preload="metadata" width="540" height="960" aria-label="FanYemek “Burger Usta” maskot Reels videosu, 247 bin izlenme" />
              </div>
              {/* seçim kutusu + köşe tutamakları */}
              <motion.div aria-hidden="true" style={azalt ? {} : { opacity: kutuOp }} className="absolute -inset-3 border border-accent rounded-[26px] pointer-events-none">
                {['-top-1.5 -left-1.5', '-top-1.5 -right-1.5', '-bottom-1.5 -left-1.5', '-bottom-1.5 -right-1.5'].map(c => <span key={c} className={`absolute ${c} w-3 h-3 bg-paper border border-accent`} />)}
                <span className="absolute -top-9 left-0 font-mono text-[11px] tracking-[0.16em] uppercase bg-accent text-ink px-2.5 py-1 rounded-sm">Durdu · 00:01</span>
                <span className="absolute -bottom-10 left-0 hidden md:flex items-center gap-1.5 font-mono text-[11px] tracking-[0.12em] uppercase bg-lime text-ink px-2.5 py-1 rounded-sm shadow-[0_0_20px_rgba(198,255,61,.6)]"><svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>247.374 izlenme</span>
                <svg className="absolute -bottom-7 -right-7 w-8 h-8 drop-shadow-lg" viewBox="0 0 24 24"><path d="M5 3l14 8-6 2-3 6z" fill="#F4F1EA" stroke="#0B0D10" strokeWidth="1.2" strokeLinejoin="round" /></svg>
              </motion.div>
            </motion.div>
            <motion.p aria-hidden="true" style={azalt ? {} : { x: sagX, opacity: bOp }} className="hidden md:block absolute left-[calc(50%+min(16vw,190px))] font-display uppercase leading-[0.9] text-[clamp(34px,4.4vw,78px)] text-accent">
              durur.
            </motion.p>
          </div>
          <motion.div style={azalt ? {} : { opacity: ctaOp, y: ctaY }} className="absolute bottom-[4svh] md:bottom-[7svh] inset-x-0 flex flex-row flex-wrap items-center justify-center gap-3 px-5">
            <Buton href="/iletisim/">Ücretsiz ön görüşme</Buton>
            <Buton href="/#isler" tur="cizgi">İşlerimizi görün</Buton>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
