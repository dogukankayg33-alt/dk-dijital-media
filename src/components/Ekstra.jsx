import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue, useMotionTemplate, useVelocity } from 'framer-motion';
import { VAKALAR } from '../data.js';
import { EASE, Reveal, SplitWords, Etiket, Ok, Buton, Magnetic, DonguVideo, useAzalt } from './ui.jsx';

const Kap = ({ children, className = '' }) => <div className={`mx-auto max-w-[1320px] px-5 md:px-8 ${className}`}>{children}</div>;

/* ---------- "DUR." harflerinin içinden video, kaydırdıkça ekranı doldurur ---------- */
export function MaskeDur() {
  const ref = useRef(null);
  const azalt = useAzalt();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const olcek = useTransform(p, [0, 0.62], [1, 9]);
  const ortuOp = useTransform(p, [0.42, 0.66], [1, 0]);
  const yaziOp = useTransform(p, [0.68, 0.8], [0, 1]);
  const yaziY = useTransform(p, [0.68, 0.8], [40, 0]);
  const vidOlcek = useTransform(p, [0, 1], [1.12, 1]);
  const ustOp = useTransform(p, [0, 0.12], [1, 0]);
  if (azalt) return null;
  return (
    <section ref={ref} className="relative h-[260vh]" aria-label="İlk saniye">
      <div className="sticky top-0 h-[100svh] overflow-hidden bg-bg">
        <motion.div className="absolute inset-0 grid grid-cols-1 md:grid-cols-3" style={{ scale: vidOlcek }}>
          {[['hd-fy-maskot', 'FanYemek Burger Usta maskot Reels’i'], ['hd-as-led', 'Asil Güzellik lazer bakım Reels’i'], ['hd-fy-mutfak', 'FanYemek mutfaktan tribüne Reels’i']].map(([k, alt], i) => (
            <div key={k} className={`relative h-full overflow-hidden ${i !== 1 ? 'hidden md:block' : ''}`}>
              <DonguVideo k={k} alt={alt} oncelik={i === 1} className="absolute inset-0 h-full w-full object-cover" />
            </div>
          ))}
        </motion.div>
        {/* örtü: siyah zemin + beyaz yazı, multiply ile yazının içinden video görünür */}
        <motion.div aria-hidden="true" className="absolute inset-0 grid place-items-center bg-bg mix-blend-multiply" style={{ opacity: ortuOp }}>
          <motion.span className="block font-display uppercase text-white leading-none text-[38vw] md:text-[30vw] tracking-[-0.04em] will-change-transform" style={{ scale: olcek }}>DUR.</motion.span>
        </motion.div>
        <motion.p aria-hidden="true" style={{ opacity: ustOp }} className="absolute top-[14svh] inset-x-0 text-center font-mono text-[12px] tracking-[0.22em] uppercase text-paper/60">Kaydırmaya devam edin</motion.p>
        <motion.div style={{ opacity: yaziOp, y: yaziY }} className="absolute inset-0 flex flex-col items-center justify-end pb-[14svh] px-5 text-center bg-gradient-to-t from-black/80 via-black/20 to-transparent">
          <p className="font-mono text-[12px] tracking-[0.22em] uppercase text-accent">İlk saniye</p>
          <h2 className="mt-4 font-display uppercase text-[clamp(36px,7vw,110px)] leading-[0.9]">Her şey ilk<br />saniyede biter.</h2>
          <p className="mt-5 max-w-lg text-paper/80 text-[17px] leading-relaxed">Ya kaydırırlar ya da dururlar. Biz her içeriği o tek saniye için tasarlıyoruz.</p>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------- Vaka kartı ---------- */
function Telefon({ k, className = '', alt }) {
  return (
    <div className={`relative aspect-[9/16] rounded-[26px] bg-black p-[6px] shadow-[0_30px_80px_-20px_rgba(0,0,0,.6)] ${className}`}>
      <div className="relative h-full w-full overflow-hidden rounded-[21px]">
        <DonguVideo k={k} alt={alt} className="h-full w-full object-cover" />
      </div>
      <span aria-hidden="true" className="absolute top-[10px] left-1/2 -translate-x-1/2 w-[30%] h-[14px] rounded-full bg-black" />
    </div>
  );
}

function Tarayici({ k, adres, alt }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) el.play().catch(() => { }); else el.pause(); }, { threshold: 0.2 });
    io.observe(el); return () => io.disconnect();
  }, []);
  return (
    <div className="rounded-[12px] bg-ink overflow-hidden shadow-[0_30px_70px_-20px_rgba(0,0,0,.6)] ring-1 ring-white/10">
      <div className="flex items-center gap-1.5 px-3 py-2 bg-[#1d2026]"><i className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" /><i className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" /><i className="w-2.5 h-2.5 rounded-full bg-[#28c840]" /><span lang="en" className="ml-3 font-mono text-[10px] text-paper/60 truncate">{adres}</span></div>
      <video ref={ref} className="block w-full aspect-[16/10] object-cover" muted loop playsInline preload="none" poster={`/work/${k}.webp`} width="1280" height="800" aria-label={alt}>
        <source src={`/work/${k}.mp4`} type="video/mp4" />
      </video>
    </div>
  );
}

function VakaGorsel({ v, id }) {
  if (id === 'fanyemek') {
    return (
      <div className="group relative h-[340px] md:h-full min-h-[340px] flex items-center justify-center">
        {v.gorseller.map((g, i) => (
          <motion.img key={g} src={g} alt={v.alt[i]} loading="lazy" width="900" height="1125"
            className="absolute w-[46%] md:w-[42%] aspect-[4/5] object-cover rounded-[14px] shadow-[0_30px_60px_-15px_rgba(0,0,0,.55)] transition-transform duration-700 ease-out"
            style={{ zIndex: i === 1 ? 3 : 1 }}
            initial={{ rotate: 0, x: 0 }} whileInView={{ rotate: [-9, 0, 9][i], x: ['-48%', '0%', '48%'][i], y: [18, 0, 18][i] }} viewport={{ once: true, margin: '-15%' }} transition={{ duration: 1.1, ease: EASE, delay: 0.1 + i * 0.08 }} />
        ))}
      </div>
    );
  }
  if (id === 'ofis') {
    return (
      <div className="relative h-[340px] md:h-full min-h-[340px]">
        <div className="absolute inset-0 overflow-hidden rounded-[18px]">
          <motion.img src={v.gorseller[0]} alt="Pazarlama Ofisi otomasyon panelinin 3D ofis görünümü" loading="lazy" width="1600" height="813" className="h-full w-full object-cover"
            initial={{ scale: 1.25 }} whileInView={{ scale: 1.02 }} viewport={{ once: true }} transition={{ duration: 2.2, ease: EASE }} />
        </div>
        <motion.img src={v.gorseller[1]} alt="Ofiste masa başındaki dijital ekip, yakın plan" loading="lazy" width="720" height="1261"
          className="absolute -bottom-6 -right-3 md:-right-6 w-[34%] rounded-[16px] border-4 border-[#2B3A67] shadow-2xl"
          initial={{ y: 60, opacity: 0, rotate: 6 }} whileInView={{ y: 0, opacity: 1, rotate: 3 }} viewport={{ once: true }} transition={{ duration: 1, ease: EASE, delay: 0.3 }} />
      </div>
    );
  }
  if (v.site) {
    return (
      <div className="relative h-[360px] md:h-full min-h-[360px] flex items-center justify-center">
        <motion.div className="absolute left-0 top-[6%] w-[90%] md:w-[88%]" initial={{ x: -60, opacity: 0, rotate: -3 }} whileInView={{ x: 0, opacity: 1, rotate: 0 }} viewport={{ once: true }} transition={{ duration: 1.1, ease: EASE }}>
          <Tarayici k={v.site} adres={v.adres} alt={v.alt1 || `${v.adres} kaydırılırken`} />
        </motion.div>
        {v.video && <motion.div className="absolute right-0 bottom-0 w-[32%]" initial={{ y: 80, opacity: 0, rotate: 8 }} whileInView={{ y: 0, opacity: 1, rotate: 4 }} viewport={{ once: true }} transition={{ duration: 1, ease: EASE, delay: 0.25 }}>
          <Telefon k={v.video} alt={v.alt2} />
        </motion.div>}
      </div>
    );
  }
  return (
    <div className="relative h-[380px] md:h-full min-h-[380px] flex items-center justify-center gap-4">
      <motion.div className="w-[40%] -rotate-3" initial={{ y: 50, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1, ease: EASE }}><Telefon k={v.video} alt={v.alt1} /></motion.div>
      <motion.div className="w-[40%] rotate-3 mt-16" initial={{ y: 80, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1, ease: EASE, delay: 0.15 }}><Telefon k={v.video2} alt={v.alt2} /></motion.div>
    </div>
  );
}

export function VakaKart({ id, yapiskan = false, i = 0, toplam = 1, p, linkYok = false }) {
  const v = VAKALAR[id];
  const acik = !!v.acik;
  const olcek = p ? useTransform(p, [i / toplam, 1], [1, 1 - (toplam - i) * 0.045]) : 1;
  const yazi = acik ? 'text-ink' : 'text-paper';
  const soluk = acik ? 'text-ink/70' : 'text-paper/75';
  return (
    <div className={yapiskan ? 'md:sticky md:h-[82vh] flex items-center mb-8 md:mb-0' : ''} style={yapiskan ? { top: `calc(9vh + ${i * 22}px)` } : undefined}>
      <motion.article style={{ scale: olcek, backgroundColor: v.renk }}
        className={`relative w-full origin-top rounded-[28px] md:rounded-[36px] overflow-hidden ${yapiskan ? 'md:h-full' : ''} grid md:grid-cols-12 gap-8 p-6 md:p-12 ${yazi}`}>
        <div className="md:col-span-5 flex flex-col">
          <div className="flex items-center gap-3 font-mono text-[12px] tracking-[0.16em] uppercase">
            <span className={acik ? 'text-ink/60' : 'text-paper/60'}>Vaka {v.no}</span><span className="w-6 h-px bg-current opacity-40" /><span>{v.hizmet}</span>
          </div>
          {v.logo ? <img src={v.logo} alt={`${v.marka} logosu`} width="420" height="122" loading="lazy" className="mt-8 h-9 w-auto self-start" /> : <p className="mt-8 font-display uppercase text-[20px] md:text-[22px] tracking-[0.04em]">{v.marka}</p>}
          <h3 className="mt-5 font-display uppercase text-[clamp(30px,3.6vw,54px)] leading-[0.95]">{v.baslik}</h3>
          <p className={`mt-5 text-[16px] leading-relaxed ${soluk}`}>{v.metin}</p>
          <ul className="mt-6 grid sm:grid-cols-2 gap-x-4 gap-y-2 text-[14px]">
            {v.maddeler.map(m => <li key={m} className="flex gap-2"><span aria-hidden="true">✦</span>{m}</li>)}
          </ul>
          {!linkYok && <a href={v.link} className={`group mt-8 md:mt-auto pt-6 inline-flex items-center gap-3 font-semibold self-start`}>
            <span className="border-b border-current pb-0.5">Hizmeti inceleyin</span>
            <span className={`grid place-items-center w-9 h-9 rounded-full transition-transform duration-300 group-hover:rotate-45 ${acik ? 'bg-ink text-paper' : 'bg-paper text-ink'}`}><Ok className="w-3.5 h-3.5" /></span>
          </a>}
          {v.dis && <a href={v.dis} target="_blank" rel="noopener" className={`mt-3 inline-flex items-center gap-2 font-mono text-[12px] tracking-[0.14em] uppercase self-start ${acik ? 'text-ink/70 hover:text-ink' : 'text-paper/70 hover:text-paper'}`}>{v.dis.includes('instagram') ? 'Instagram’da görün' : 'Siteyi ziyaret edin'} <Ok className="w-3 h-3" /></a>}
        </div>
        <div className="md:col-span-7 relative"><VakaGorsel v={v} id={id} /></div>
      </motion.article>
    </div>
  );
}

/* ---------- Vakalar: krem bölüm daire olarak açılır, kartlar üst üste biner ---------- */
export function Vakalar() {
  const dis = useRef(null), ic = useRef(null);
  const { scrollYProgress: a } = useScroll({ target: dis, offset: ['start end', 'start start'] });
  const yaricap = useTransform(a, [0, 1], [8, 150]);
  const klip = useMotionTemplate`circle(${yaricap}% at 50% 100%)`;
  const { scrollYProgress: p } = useScroll({ target: ic, offset: ['start start', 'end end'] });
  const ids = ['fanyemek', 'asil', 'lumicraft', 'ofis', 'reels'];
  return (
    <motion.section ref={dis} id="vakalar" style={{ clipPath: klip }} className="relative bg-paper text-ink py-24 md:py-32" aria-labelledby="vaka-baslik">
      <Kap>
        <div className="grid md:grid-cols-12 gap-8 items-end mb-12 md:mb-16">
          <div className="md:col-span-8">
            <p className="font-mono text-[12px] tracking-[0.18em] uppercase text-ink/60 flex items-center gap-3"><span className="w-6 h-px bg-accent" />Vaka çalışmaları</p>
            <h2 id="vaka-baslik" className="mt-5 font-display uppercase text-[clamp(34px,6.4vw,96px)] leading-[0.9]"><SplitWords text="Söylemiyoruz, gösteriyoruz." vurgu={[1]} /></h2>
          </div>
          <p className="md:col-span-4 text-ink/70 leading-relaxed text-[17px]">Yemek uygulamasından güzellik merkezine, el yapımı deriden kendi ofisimize: beş iş, beş farklı sektör.</p>
        </div>
        <div ref={ic} className="relative">
          {ids.map((id, i) => <VakaKart key={id} id={id} yapiskan i={i} toplam={ids.length} p={p} />)}
        </div>
      </Kap>
    </motion.section>
  );
}

/* ---------- FanYemek post duvarı: merkezden açılan zoom paralaks ---------- */
const POSTLAR = [
  { s: '/vaka/fy-i50.webp', c: 'w-[34vw] md:w-[22vw]', k: 4, ofs: '' },
  { s: '/vaka/fy-i1.webp', c: 'w-[24vw] md:w-[15vw]', k: 5, ofs: '-top-[30vh] left-[5vw]' },
  { s: '/vaka/fy-i22.webp', c: 'w-[26vw] md:w-[17vw]', k: 6, ofs: '-top-[10vh] -left-[25vw]' },
  { s: '/vaka/fy-i6.webp', c: 'w-[22vw] md:w-[13vw]', k: 5, ofs: 'left-[27vw]' },
  { s: '/vaka/fy-i18.webp', c: 'w-[22vw] md:w-[14vw]', k: 6, ofs: 'top-[27vh] left-[5vw]' },
  { s: '/vaka/fy-i40.webp', c: 'w-[24vw] md:w-[15vw]', k: 8, ofs: 'top-[27vh] -left-[22vw]' },
  { s: '/vaka/fy-i27.webp', c: 'w-[18vw] md:w-[11vw]', k: 9, ofs: 'top-[22.5vh] left-[25vw]' },
  { s: '/vaka/fy-i34.webp', c: 'w-[18vw] md:w-[11vw]', k: 9, ofs: '-top-[24vh] -left-[38vw]' },
  { s: '/vaka/fy-i57.webp', c: 'w-[18vw] md:w-[11vw]', k: 9, ofs: '-top-[28vh] left-[34vw]' },
];
function Post({ x, p }) {
  const s = useTransform(p, [0, 1], [1, x.k]);
  return (
    <motion.div style={{ scale: s }} className="absolute inset-0 flex items-center justify-center will-change-transform">
      <div className={`relative ${x.c} ${x.ofs} aspect-[4/5]`}>
        <img src={x.s} alt="" loading="lazy" width="560" height="700" className="h-full w-full object-cover rounded-[10px] shadow-[0_20px_60px_-20px_rgba(227,30,36,.6)]" />
      </div>
    </motion.div>
  );
}
export function PostDuvari() {
  const ref = useRef(null);
  const azalt = useAzalt();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const yaziOp = useTransform(p, [0, 0.18], [1, 0]);
  const sonOp = useTransform(p, [0.82, 0.95], [0, 1]);
  if (azalt) return null;
  return (
    <section ref={ref} className="relative h-[300vh] bg-bg" aria-label="FanYemek paylaşım serisi">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {POSTLAR.map((x, i) => <Post key={i} x={x} p={p} />)}
        <motion.div style={{ opacity: yaziOp }} className="absolute inset-x-0 bottom-[8svh] text-center px-5 pointer-events-none">
          <p className="inline-block font-mono text-[12px] tracking-[0.2em] uppercase bg-bg/80 backdrop-blur px-4 py-2 rounded-full">FanYemek · tek marka, tek ses</p>
        </motion.div>
        <motion.div style={{ opacity: sonOp }} className="absolute inset-0 grid place-items-center bg-black/55 px-5 text-center pointer-events-none">
          <p className="font-display uppercase text-[clamp(34px,7vw,110px)] leading-[0.9]">Yüz paylaşım.<br /><span className="text-accent neon-yazi">Tek ses.</span></p>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------- Ters yönde kayan dev satırlar ---------- */
export function DevSatirlar() {
  const ref = useRef(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const x1 = useTransform(p, [0, 1], ['5%', '-45%']);
  const x2 = useTransform(p, [0, 1], ['-45%', '5%']);
  const satir = 'font-display uppercase whitespace-nowrap leading-[0.95] text-[17vw] md:text-[11vw] tracking-[-0.02em]';
  return (
    <section ref={ref} className="py-20 md:py-28 overflow-hidden" aria-hidden="true">
      <motion.p style={{ x: x1 }} className={satir}>Restoran <span className="text-accent">✦</span> Güzellik <span className="text-pembe">✦</span> Otomotiv <span className="text-mavi">✦</span> Sağlık <span className="text-lime">✦</span> Restoran</motion.p>
      <motion.p style={{ x: x2 }} className={`${satir} text-transparent [-webkit-text-stroke:1.5px_#22E4FF] [filter:drop-shadow(0_0_10px_rgba(34,228,255,.55))]`}>El yapımı ✦ Uygulama ✦ Eğitim ✦ Sigorta ✦ El yapımı ✦ Uygulama</motion.p>
    </section>
  );
}

/* ---------- Turuncu çağrı bölümü ---------- */
export function Cagri() {
  const ref = useRef(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start end', 'end end'] });
  const r = useTransform(p, [0, 1], [80, 0]);
  const radius = useMotionTemplate`${r}px ${r}px 0 0`;
  const y = useTransform(p, [0, 1], ['30%', '0%']);
  return (
    <motion.section ref={ref} style={{ borderRadius: radius }} className="relative bg-accent text-ink overflow-hidden" aria-labelledby="cagri-baslik">
      <Kap className="py-24 md:py-36 grid md:grid-cols-12 gap-10 items-end">
        <motion.h2 id="cagri-baslik" style={{ y }} className="md:col-span-9 font-display uppercase text-[clamp(44px,9vw,150px)] leading-[0.86] tracking-[-0.02em]">Akışı birlikte durduralım.<span className="mt-6 block font-mono normal-case text-[13px] md:text-[15px] tracking-[0.18em] uppercase text-ink/70">Sektör fark etmez, akış durur.</span></motion.h2>
        <div className="md:col-span-3 flex md:justify-end">
          <Magnetic guc={0.5}>
            <a href="/iletisim/" className="group grid place-items-center w-40 h-40 md:w-48 md:h-48 rounded-full bg-ink text-paper text-center font-semibold text-[17px] hover:scale-105 transition-transform duration-500">
              <span>Başlayalım<Ok className="mx-auto mt-2 w-5 h-5 transition-transform duration-300 group-hover:rotate-45" /></span>
            </a>
          </Magnetic>
        </div>
      </Kap>
    </motion.section>
  );
}

/* ---------- İmleci izleyen nokta (yalnızca fareyle) ---------- */
export function Imlec() {
  const [aktif, setAktif] = useState(false);
  const [buyuk, setBuyuk] = useState(false);
  const x = useMotionValue(-100), y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.3 }), sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.3 });
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setAktif(true);
    const m = e => { x.set(e.clientX); y.set(e.clientY); setBuyuk(!!e.target.closest?.('a,button,[role=button],video')); };
    window.addEventListener('pointermove', m); return () => window.removeEventListener('pointermove', m);
  }, []);
  if (!aktif) return null;
  return (
    <motion.div aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[80] rounded-full bg-paper mix-blend-difference"
      style={{ x: sx, y: sy, translateX: '-50%', translateY: '-50%' }} animate={{ width: buyuk ? 56 : 12, height: buyuk ? 56 : 12 }} transition={{ duration: 0.25, ease: EASE }} />
  );
}

/* ---------- 3D eğilen kart sarmalayıcı ---------- */
export function Egim({ children, className = '' }) {
  const rx = useMotionValue(0), ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 200, damping: 20 }), sry = useSpring(ry, { stiffness: 200, damping: 20 });
  return (
    <motion.div className={className} style={{ rotateX: srx, rotateY: sry, transformPerspective: 900 }}
      onPointerMove={e => { if (e.pointerType !== 'mouse') return; const r = e.currentTarget.getBoundingClientRect(); ry.set(((e.clientX - r.left) / r.width - 0.5) * 14); rx.set(-((e.clientY - r.top) / r.height - 0.5) * 14); }}
      onPointerLeave={() => { rx.set(0); ry.set(0); }}>
      {children}
    </motion.div>
  );
}

/* ---------- Üretimden kareler: farklı hızlarda akan sütunlar ---------- */
const KARELER = [
  [['/vaka/fy-i6.webp', 'FanYemek', 'Kampanya görseli'], ['/vaka/asil-k20.webp', 'Asil Güzellik', 'Marka filmi'], ['/vaka/fy-i11.webp', 'FanYemek', 'Ürün postu'], ['/vaka/dkk-DcRFYGPRl2b.webp', 'DK Reels', 'Dış çekim']],
  [['/vaka/asil-k12.webp', 'Asil Güzellik', 'Salon çekimi'], ['/work/web-lumi.webp', 'LumiCraft', 'Web tasarım'], ['/vaka/fy-i27.webp', 'FanYemek', 'Ürün postu'], ['/vaka/asil-k4.webp', 'Asil Güzellik', 'Detay çekimi']],
  [['/vaka/dkk-Dd_Ix8IRM5w.webp', 'DK Reels', 'Stüdyo çekimi'], ['/vaka/fy-i34.webp', 'FanYemek', 'Kampanya görseli'], ['/vaka/asil-k9.webp', 'Asil Güzellik', 'Uygulama çekimi'], ['/vaka/fy-i54.webp', 'FanYemek', 'İllüstrasyon']],
  [['/vaka/fy-i13.webp', 'FanYemek', 'Ürün postu'], ['/work/web-asil.webp', 'Asil Güzellik', 'Web tasarım'], ['/vaka/asil-k23.webp', 'Asil Güzellik', 'Seans çekimi'], ['/vaka/fy-i58.webp', 'FanYemek', 'Pizza serisi']],
];
function Kare({ s, ad, tur }) {
  return (
    <figure className="group relative overflow-hidden rounded-[16px] bg-ink">
      <img src={s} alt={`${ad}: ${tur}`} loading="lazy" decoding="async" className="w-full aspect-[2/3] object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110" />
      <figcaption className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/85 to-transparent translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
        <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-accent">{tur}</p>
        <p className="font-display uppercase text-[18px] leading-none mt-1">{ad}</p>
      </figcaption>
    </figure>
  );
}
export function Kareler() {
  const ref = useRef(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const { scrollY } = useScroll();
  const hiz = useSpring(useVelocity(scrollY), { stiffness: 300, damping: 50 });
  const egik = useTransform(hiz, [-3000, 0, 3000], [7, 0, -7]);
  const ys = [useTransform(p, [0, 1], ['0%', '-18%']), useTransform(p, [0, 1], ['-22%', '6%']), useTransform(p, [0, 1], ['4%', '-30%']), useTransform(p, [0, 1], ['-14%', '10%'])];
  return (
    <section ref={ref} className="relative py-24 md:py-36 overflow-hidden" aria-labelledby="kare-baslik">
      <Kap className="mb-14 md:mb-20 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <Etiket>Üretimden kareler</Etiket>
          <h2 id="kare-baslik" className="mt-5 font-display uppercase text-[clamp(32px,6.4vw,92px)] leading-[0.9]"><SplitWords text="Her kare bir karar." vurgu={[2]} /></h2>
        </div>
        <p className="max-w-sm text-paper/60 leading-relaxed">Restoran postundan salon çekimine, web sitesinden stüdyo Reels’ine: farklı sektörlerden, son işlerimizden kareler.</p>
      </Kap>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5 px-3 md:px-6 h-[100vh] md:h-[120vh] overflow-hidden">
        {KARELER.map((sutun, i) => (
          <motion.div key={i} style={{ y: ys[i], skewY: egik }} className={`flex flex-col gap-3 md:gap-5 will-change-transform ${i > 1 ? 'hidden md:flex' : ''}`}>
            {sutun.map(([s, ad, tur]) => <Kare key={s} s={s} ad={ad} tur={tur} />)}
          </motion.div>
        ))}
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-bg to-transparent" />
    </section>
  );
}
