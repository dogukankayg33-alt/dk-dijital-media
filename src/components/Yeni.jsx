import React, { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring, useMotionTemplate, useMotionValueEvent, useInView, animate } from 'framer-motion';
import { SEKTORLER, REELS, SAYILAR, SITE } from '../data.js';
import { EASE, Reveal, SplitWords, Etiket, useAzalt } from './ui.jsx';
import { Egim } from './Ekstra.jsx';

const Kap = ({ children, className = '' }) => <div className={`mx-auto max-w-[1320px] px-5 md:px-8 ${className}`}>{children}</div>;
const tr = n => n.toLocaleString('tr-TR');

/* ---------- Kaydırdıkça renk değiştiren neon arka plan ışığı ---------- */
export function Aurora() {
  const { scrollYProgress: p } = useScroll();
  const c1 = useTransform(p, [0, 0.2, 0.4, 0.6, 0.8, 1], ['rgba(255,94,51,.22)', 'rgba(139,92,255,.22)', 'rgba(34,228,255,.16)', 'rgba(255,61,166,.20)', 'rgba(198,255,61,.12)', 'rgba(255,94,51,.22)']);
  const c2 = useTransform(p, [0, 0.33, 0.66, 1], ['rgba(139,92,255,.16)', 'rgba(255,61,166,.16)', 'rgba(34,228,255,.14)', 'rgba(255,94,51,.16)']);
  const x = useTransform(p, [0, 0.5, 1], ['12%', '88%', '20%']);
  const bg = useMotionTemplate`radial-gradient(55vw 48vh at ${x} 8%, ${c1}, transparent 70%), radial-gradient(48vw 52vh at 90% 95%, ${c2}, transparent 72%)`;
  return <motion.div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10" style={{ backgroundImage: bg }} />;
}

/* ---------- Sektör çarkı: slot makinesi gibi dönen sektörler ---------- */
export function SektorCarki() {
  const ref = useRef(null);
  const azalt = useAzalt();
  const N = SEKTORLER.length;
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const [aktif, setAktif] = useState(0);
  const [son, setSon] = useState(false);
  useMotionValueEvent(p, 'change', v => {
    setAktif(Math.min(N - 1, Math.max(0, Math.round(((v - 0.06) / 0.72) * (N - 1)))));
    setSon(v > 0.84);
  });
  const s = SEKTORLER[aktif];
  return (
    <section ref={ref} className={`relative ${azalt ? '' : 'h-[420vh]'}`} aria-labelledby="slogan-baslik">
      <div className={`${azalt ? 'py-28' : 'sticky top-0 h-[100svh]'} overflow-hidden flex items-center`}>
        <div aria-hidden="true" className="absolute inset-0">
          {SEKTORLER.map((x, i) => (
            <motion.img key={x.ad} src={x.gorsel} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover"
              initial={false} animate={{ opacity: aktif === i ? 0.32 : 0, scale: aktif === i ? 1.04 : 1.18 }} transition={{ duration: 0.9, ease: EASE }} />
          ))}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(11,13,16,.45)_0%,rgba(11,13,16,.94)_75%)]" />
          <motion.div className="absolute inset-0 mix-blend-screen" animate={{ backgroundColor: s.renk }} style={{ opacity: 0.08 }} transition={{ duration: 0.6 }} />
        </div>
        <Kap className="relative w-full">
          <div className="flex items-center justify-between font-mono text-[12px] tracking-[0.2em] uppercase text-paper/60">
            <span className="flex items-center gap-3"><span className="w-6 h-px bg-accent" />Marka sloganımız</span>
            <span aria-hidden="true">{String(aktif + 1).padStart(2, '0')} / {String(N).padStart(2, '0')}</span>
          </div>
          <h2 id="slogan-baslik" className="mt-8 font-display uppercase leading-[0.86] tracking-[-0.02em]">
            <span className="sr-only">{SITE.slogan} Restoran, güzellik, el yapımı, uygulama, otomotiv, sağlık, sigorta ve eğitim sektörlerinde iş üretiyoruz.</span>
            <span aria-hidden="true" className="block text-[clamp(40px,8.4vw,140px)]">Sektör fark etmez.</span>
            <span aria-hidden="true" className="mt-6 md:mt-8 flex items-center gap-3 font-mono text-[12px] md:text-[14px] tracking-[0.2em] text-paper/50">{son ? 'Sonuç' : 'Sektörünüz'} <span className="w-10 h-px bg-paper/30" /></span>
            <span aria-hidden="true" className="relative block h-[1.15em] text-[clamp(40px,10.5vw,150px)] leading-[1.15]">
              <AnimatePresence mode="wait" initial={false}>
                {son
                  ? <motion.span key="son" className="absolute inset-0 block whitespace-nowrap text-accent neon-yazi"
                      initial={{ opacity: 0, scale: 0.7, filter: 'blur(16px)' }} animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }} exit={{ opacity: 0, scale: 0.9, filter: 'blur(12px)' }} transition={{ duration: 0.45, ease: EASE }} style={{ transformOrigin: 'left center' }}>Akış durur.</motion.span>
                  : <motion.span key={s.ad} className="absolute inset-0 block whitespace-nowrap" style={{ color: s.renk, textShadow: `0 0 18px ${s.renk}88, 0 0 60px ${s.renk}55` }}
                      initial={{ opacity: 0, y: '35%', filter: 'blur(14px)' }} animate={{ opacity: 1, y: '0%', filter: 'blur(0px)' }} exit={{ opacity: 0, y: '-35%', filter: 'blur(14px)' }} transition={{ duration: 0.28, ease: EASE }}>{s.ad}</motion.span>}
              </AnimatePresence>
            </span>
          </h2>
          <div aria-hidden="true" className="mt-10 flex gap-2">
            {SEKTORLER.map((x, i) => <span key={x.ad} className="h-1 flex-1 rounded-full transition-all duration-500" style={{ background: i <= aktif ? x.renk : 'rgba(244,241,234,.12)', boxShadow: i === aktif ? `0 0 14px ${x.renk}` : 'none' }} />)}
          </div>
          <p className="mt-8 max-w-xl text-paper/70 text-[17px] leading-relaxed">Yemek uygulamasından güzellik merkezine, el yapımı deriden otomotive. Her sektörde aynı soruyu soruyoruz: bu markanın müşterisi akışta neyi görünce durur?</p>
        </Kap>
      </div>
    </section>
  );
}

/* ---------- Gerçek sayılar: görünür olunca sayan neon kartlar ---------- */
function Sayac({ n, ek }) {
  const ref = useRef(null);
  const gor = useInView(ref, { once: true, margin: '-10% 0px' });
  useEffect(() => {
    if (!gor || !ref.current) return;
    const el = ref.current;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { el.textContent = tr(n) + ek; return; }
    const c = animate(0, n, { duration: 2.2, ease: [0.16, 1, 0.3, 1], onUpdate: v => { el.textContent = tr(Math.round(v)) + ek; } });
    return () => c.stop();
  }, [gor]);
  return <span ref={ref}>{tr(n) + ek}</span>;
}
export function Sayilar() {
  const renkler = ['#FF5E33', '#FF3DA6', '#22E4FF', '#C6FF3D'];
  return (
    <section className="py-24 md:py-32" aria-labelledby="sayi-baslik">
      <Kap>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
          <div>
            <Etiket>Uydurma değil, ekran görüntüsü</Etiket>
            <h2 id="sayi-baslik" className="mt-5 font-display uppercase text-[clamp(32px,6vw,92px)] leading-[0.9]"><SplitWords text="Sayılar konuşsun." vurgu={[1]} /></h2>
          </div>
          <p className="max-w-sm text-paper/60 leading-relaxed">İzlenme sayıları ürettiğimiz paylaşımların Instagram’daki gerçek değerleridir (Aralık 2026).</p>
        </div>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {SAYILAR.map((s, i) => (
            <Reveal as="li" key={i} delay={i * 0.08}>
              <Egim>
                <div className="relative h-full rounded-[22px] border p-7 md:p-8 bg-ink/60 backdrop-blur overflow-hidden" style={{ borderColor: renkler[i] + '66', boxShadow: `0 0 0 1px ${renkler[i]}22, 0 20px 80px -30px ${renkler[i]}` }}>
                  <span aria-hidden="true" className="absolute -right-10 -top-10 w-40 h-40 rounded-full blur-3xl opacity-40" style={{ background: renkler[i] }} />
                  <p className="relative font-display text-[clamp(40px,4.6vw,64px)] leading-none tracking-[-0.02em]" style={{ color: renkler[i], textShadow: `0 0 24px ${renkler[i]}77` }}><Sayac n={s.n} ek={s.ek} /></p>
                  <p className="relative mt-3 font-mono text-[12px] tracking-[0.18em] uppercase text-paper/80">{s.ad}</p>
                  <p className="relative mt-4 text-[15px] text-paper/60 leading-relaxed">{s.not}</p>
                </div>
              </Egim>
            </Reveal>
          ))}
        </ul>
      </Kap>
    </section>
  );
}

/* ---------- Çekim: kamera vizörü ---------- */
const KLIPLER = [
  ['hd-as-cihaz', 'Salon çekimi', 'Asil Güzellik'],
  ['hd-dk-r4', 'Dış çekim', 'DK Reels'],
  ['hd-as-tirnak', 'Detay çekimi', 'Asil Güzellik'],
  ['hd-as-led', 'Seans çekimi', 'Asil Güzellik'],
];
function Klip({ k, aktif, alt }) {
  const ref = useRef(null);
  useEffect(() => { const v = ref.current; if (!v) return; if (aktif) v.play().catch(() => { }); else v.pause(); }, [aktif]);
  return (
    <motion.video ref={ref} className="absolute inset-0 h-full w-full object-cover" muted loop playsInline preload={aktif ? 'auto' : 'none'} poster={`/work/${k}.webp`}
      width="720" height="1280" aria-label={alt} initial={false} animate={{ opacity: aktif ? 1 : 0, scale: aktif ? 1 : 1.08 }} transition={{ duration: 0.6, ease: EASE }}>
      <source src={`/work/${k}.mp4`} type="video/mp4" />
    </motion.video>
  );
}
export function Cekim() {
  const ref = useRef(null);
  const azalt = useAzalt();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const N = KLIPLER.length;
  const [aktif, setAktif] = useState(0);
  const [gorunur, setGorunur] = useState(false);
  useMotionValueEvent(p, 'change', v => { setAktif(Math.min(N - 1, Math.max(0, Math.floor(((v - 0.12) / 0.8) * N)))); setGorunur(v > 0 && v < 1); });
  const olcek = useTransform(p, [0, 0.2], [0.72, 1]);
  const don = useTransform(p, [0, 0.2], [-8, 0]);
  const kare = useTransform(p, v => {
    const t = Math.max(0, v) * 48, s = Math.floor(t), f = Math.floor((t - s) * 25);
    return `00:00:${String(s).padStart(2, '0')}:${String(f).padStart(2, '0')}`;
  });
  const odak = useTransform(p, [0, 0.1, 0.2], [1.6, 0.9, 1]);
  return (
    <section ref={ref} id="cekim" className={`relative ${azalt ? '' : 'h-[320vh]'}`} aria-labelledby="cekim-baslik">
      <div className={`${azalt ? 'py-24' : 'sticky top-0 h-[100svh]'} overflow-hidden`}>
        <div aria-hidden="true" className="absolute inset-0">
          {KLIPLER.map(([k], i) => <motion.img key={k} src={`/work/${k}.webp`} alt="" className="absolute inset-0 h-full w-full object-cover blur-2xl scale-125" initial={false} animate={{ opacity: aktif === i ? 0.35 : 0 }} transition={{ duration: 0.8 }} />)}
          <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/80 to-bg/40" />
        </div>
        <Kap className="relative h-full grid md:grid-cols-12 gap-8 items-center py-16">
          <div className="md:col-span-6 order-2 md:order-1">
            <Etiket>Prodüksiyon</Etiket>
            <h2 id="cekim-baslik" className="mt-5 font-display uppercase text-[clamp(34px,6vw,96px)] leading-[0.88]"><SplitWords text="Kamerayı da biz tutuyoruz." vurgu={[1, 2]} /></h2>
            <p className="mt-6 max-w-md text-paper/70 text-[17px] leading-relaxed">Sadece kurgu değil: çekimi planlıyor, işletmenize ekipmanla geliyor, ışığı ve sesi kurup dikey Reels, ürün, mekân ve röportaj çekiyoruz.</p>
            <ul className="mt-8 space-y-2" aria-label="Çekim türleri">
              {KLIPLER.map(([k, ad, marka], i) => (
                <li key={k} className={`flex items-center gap-4 py-2 border-b border-paper/10 transition-all duration-500 ${aktif === i ? 'text-paper translate-x-2' : 'text-paper/40'}`}>
                  <span className={`w-2.5 h-2.5 rounded-full transition-all ${aktif === i ? 'bg-[#ff2d2d] shadow-[0_0_12px_#ff2d2d]' : 'bg-paper/20'}`} aria-hidden="true" />
                  <span className="font-display uppercase text-[20px] md:text-[26px] leading-none">{ad}</span>
                  <span className="ml-auto font-mono text-[11px] tracking-[0.16em] uppercase">{marka}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-6 order-1 md:order-2 flex justify-center">
            <motion.div style={azalt ? {} : { scale: olcek, rotate: don }} className="relative h-[52svh] md:h-[82svh] aspect-[9/16]">
              <div className="absolute inset-0 overflow-hidden rounded-[18px] bg-ink shadow-[0_0_0_1px_rgba(255,94,51,.5),0_0_80px_-10px_rgba(255,94,51,.45)]">
                {KLIPLER.map(([k, ad, marka], i) => <Klip key={k} k={k} aktif={gorunur && aktif === i} alt={`${marka}: ${ad}`} />)}
                {/* vizör katmanı */}
                <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
                  <div className="absolute inset-0 grid grid-cols-3 grid-rows-3">{Array.from({ length: 9 }).map((_, i) => <span key={i} className="border border-white/10" />)}</div>
                  {['top-3 left-3 border-t-2 border-l-2', 'top-3 right-3 border-t-2 border-r-2', 'bottom-3 left-3 border-b-2 border-l-2', 'bottom-3 right-3 border-b-2 border-r-2'].map(c => <span key={c} className={`absolute w-7 h-7 border-white/85 ${c}`} />)}
                  <motion.span style={{ scale: odak }} className="absolute left-1/2 top-[42%] -translate-x-1/2 -translate-y-1/2 w-20 h-20 border border-[#C6FF3D] shadow-[0_0_14px_#C6FF3D]" />
                  <div className="absolute top-5 left-5 right-5 flex items-center justify-between font-mono text-[11px] tracking-[0.14em] text-white">
                    <span className="flex items-center gap-2"><span className="w-2.5 h-2.5 rounded-full bg-[#ff2d2d] animate-pulse shadow-[0_0_10px_#ff2d2d]" />REC</span>
                    <motion.span>{kare}</motion.span>
                  </div>
                  <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between font-mono text-[10px] tracking-[0.14em] text-white/85">
                    <span>9:16 · DİKEY</span><span className="flex gap-0.5 items-end h-3">{[3, 5, 8, 6, 10, 7, 4].map((h, i) => <span key={i} className="w-0.5 bg-[#C6FF3D] animate-pulse" style={{ height: h + 'px', animationDelay: i * 0.12 + 's' }} />)}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </Kap>
      </div>
    </section>
  );
}

/* ---------- En çok izlenen Reels: kaydırdıkça dönen 3D halka ---------- */
function HalkaKart({ r, i, N, don, aktif }) {
  const aci = (360 / N) * i;
  const op = useTransform(don, d => { const a = ((aci + d) % 360 + 360) % 360; return 0.22 + 0.78 * ((Math.cos((a * Math.PI) / 180) + 1) / 2); });
  const vref = useRef(null);
  useEffect(() => { const v = vref.current; if (!v) return; if (aktif) v.play().catch(() => { }); else v.pause(); }, [aktif]);
  return (
    <motion.a href={r.url} target="_blank" rel="noopener" style={{ opacity: op, transform: `rotateY(${aci}deg) translateZ(var(--r))` }}
      className="absolute left-1/2 top-1/2 -ml-[calc(var(--w)/2)] -mt-[calc(var(--w)*0.889)] w-[var(--w)] aspect-[9/16] rounded-[18px] overflow-hidden bg-ink [backface-visibility:hidden] focus-visible:outline-accent"
      aria-label={`${r.marka}: ${r.ad}, ${tr(r.n)} izlenme (Instagram’da açılır)`}>
      <video ref={vref} className="absolute inset-0 h-full w-full object-cover" muted loop playsInline preload="none" poster={`/work/${r.k}.webp`} width="540" height="960" aria-hidden="true">
        {aktif && <source src={`/work/${r.k}.mp4`} type="video/mp4" />}
      </video>
      <span className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/90 to-transparent" aria-hidden="true" />
      <span className="absolute left-3 right-3 bottom-3 text-left" aria-hidden="true">
        <span className="flex items-center gap-1.5 font-display text-[22px] md:text-[26px] leading-none text-[#C6FF3D] [text-shadow:0_0_14px_rgba(198,255,61,.6)]">
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>{tr(r.n)}
        </span>
        <span className="mt-1 block font-mono text-[9px] md:text-[10px] tracking-[0.14em] uppercase text-paper/70">{r.marka}</span>
        <span className="mt-0.5 block font-semibold text-[13px] leading-snug">{r.ad}</span>
      </span>
      <span className={`absolute inset-0 rounded-[18px] pointer-events-none transition-shadow duration-500 ${aktif ? 'shadow-[inset_0_0_0_2px_#C6FF3D,0_0_40px_rgba(198,255,61,.5)]' : ''}`} aria-hidden="true" />
    </motion.a>
  );
}
export function ReelsHalka() {
  const ref = useRef(null);
  const azalt = useAzalt();
  const N = REELS.length;
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const hamDon = useTransform(p, [0.08, 0.92], [0, -(360 - 360 / N)], { clamp: true });
  const don = useSpring(hamDon, { stiffness: 90, damping: 24, mass: 0.5 });
  const [aktif, setAktif] = useState(0);
  useMotionValueEvent(don, 'change', d => setAktif(((Math.round(-d / (360 / N)) % N) + N) % N));
  const egim = useTransform(p, [0, 0.5, 1], [9, 3, 9]);
  const ring = useMotionTemplate`rotateX(${egim}deg) rotateY(${don}deg)`;
  if (azalt) {
    return (
      <section className="py-24" aria-labelledby="reels-baslik">
        <Kap><h2 id="reels-baslik" className="font-display uppercase text-[clamp(32px,6vw,92px)] leading-[0.9]">En çok izlenenler.</h2></Kap>
        <ul className="mt-10 flex gap-4 overflow-x-auto px-5 pb-6">{REELS.map(r => <li key={r.k} className="shrink-0 w-[200px]"><a href={r.url} target="_blank" rel="noopener"><img src={`/work/${r.k}.webp`} alt={`${r.ad}, ${tr(r.n)} izlenme`} className="rounded-[16px] aspect-[9/16] object-cover" /></a></li>)}</ul>
      </section>
    );
  }
  return (
    <section ref={ref} className="relative h-[380vh]" aria-labelledby="reels-baslik">
      <div className="sticky top-0 h-[100svh] overflow-hidden flex flex-col">
        <Kap className="pt-24 md:pt-28 relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <Etiket>Instagram’daki gerçek sayılar</Etiket>
            <h2 id="reels-baslik" className="mt-4 font-display uppercase text-[clamp(32px,5.6vw,86px)] leading-[0.9]"><SplitWords text="En çok izlenenler." vurgu={[2]} /></h2>
          </div>
          <p className="max-w-xs text-paper/60 text-[15px] leading-relaxed">FanYemek ve kendi hesabımızdaki en çok izlenen Reels’ler. Kaydırdıkça halka döner, karta dokunursanız Instagram’da açılır.</p>
        </Kap>
        <div className="relative flex-1 mt-4 md:mt-8 [perspective:1600px] [--w:150px] [--r:260px] sm:[--w:190px] sm:[--r:330px] md:[--w:230px] md:[--r:400px]">
          <motion.div className="absolute inset-0 [transform-style:preserve-3d]" style={{ transform: ring }}>
            {REELS.map((r, i) => <HalkaKart key={r.k} r={r} i={i} N={N} don={don} aktif={aktif === i} />)}
          </motion.div>
          <div aria-hidden="true" className="absolute left-1/2 bottom-[6%] -translate-x-1/2 w-[70%] h-24 rounded-[50%] bg-[#C6FF3D]/10 blur-3xl" />
        </div>
      </div>
    </section>
  );
}

/* ---------- Kurucular ---------- */
export function Kurucular() {
  const ref = useRef(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const x1 = useTransform(p, [0, 1], ['10%', '-40%']);
  const x2 = useTransform(p, [0, 1], ['-40%', '10%']);
  const giris = useTransform(p, [0.1, 0.42], [1, 0], { clamp: true });
  const solX = useTransform(giris, v => `${-v * 30}%`), sagX = useTransform(giris, v => `${v * 30}%`);
  const solR = useTransform(giris, v => -v * 10), sagR = useTransform(giris, v => v * 10);
  const op = useTransform(giris, v => 1 - v * 0.9);
  const K = SITE.kurucular;
  return (
    <section ref={ref} id="kurucular" className="relative py-24 md:py-36 overflow-hidden" aria-labelledby="kurucu-baslik">
      <div aria-hidden="true" className="absolute inset-x-0 top-[34%] md:top-[30%] pointer-events-none select-none">
        <motion.p style={{ x: x1 }} className="font-display uppercase whitespace-nowrap text-[22vw] md:text-[15vw] leading-[0.9] text-transparent [-webkit-text-stroke:1.5px_rgba(255,94,51,.35)]">Doğukan ✦ Doğukan ✦ Doğukan</motion.p>
        <motion.p style={{ x: x2 }} className="font-display uppercase whitespace-nowrap text-[22vw] md:text-[15vw] leading-[0.9] text-transparent [-webkit-text-stroke:1.5px_rgba(255,61,166,.35)]">Sinem ✦ Sinem ✦ Sinem ✦ Sinem</motion.p>
      </div>
      <Kap className="relative">
        <div className="grid md:grid-cols-12 gap-8 items-end mb-14 md:mb-20">
          <div className="md:col-span-7">
            <Etiket>Kurucular</Etiket>
            <h2 id="kurucu-baslik" className="mt-5 font-display uppercase text-[clamp(34px,6vw,96px)] leading-[0.9]"><SplitWords text="Ajansın arkasındaki iki isim." vurgu={[3]} /></h2>
          </div>
          <Reveal className="md:col-span-5 text-paper/70 text-[17px] leading-relaxed">DK Dijital Media’yı birlikte kurduk. Stratejiyi kuran, kamerayı tutan ve kurguyu yapan ekip aynı masada; her işe kendimiz dokunuyoruz.</Reveal>
        </div>
        <div className="grid sm:grid-cols-2 gap-6 md:gap-10 max-w-[980px] mx-auto">
          {K.map((k, i) => (
            <motion.figure key={k.ad} style={{ x: i ? sagX : solX, rotate: i ? sagR : solR, opacity: op }} className={i ? 'sm:mt-24' : ''}>
              <Egim>
                <div className="group relative aspect-[4/5] overflow-hidden rounded-[28px]"
                  style={{ background: k.koyu ? '#07080A' : '#F4F1EA', boxShadow: `0 0 0 1px ${k.renk}88, 0 0 70px -12px ${k.renk}` }}>
                  <img src={k.foto} alt={`${k.ad}, ${k.unvan}`} width="900" height="1600" loading="lazy" decoding="async"
                    className={`absolute inset-0 h-full w-full object-cover object-top transition-transform duration-[1400ms] ease-out group-hover:scale-105 ${k.koyu ? '' : 'mix-blend-multiply'}`} />
                  <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-2/5" style={{ background: `linear-gradient(to top, ${k.koyu ? 'rgba(7,8,10,.95)' : 'rgba(21,23,27,.85)'}, transparent)` }} />
                  <figcaption className="absolute left-6 right-6 bottom-6 text-paper">
                    <p className="font-mono text-[11px] tracking-[0.18em] uppercase" style={{ color: k.renk }}>{k.unvan}</p>
                    <p className="mt-2 font-display uppercase text-[30px] md:text-[38px] leading-[0.95]">{k.ad}</p>
                    <p className="mt-2 text-[14px] text-paper/75">{k.odak}</p>
                  </figcaption>
                </div>
              </Egim>
            </motion.figure>
          ))}
        </div>
      </Kap>
    </section>
  );
}
