import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useScroll, useTransform, useVelocity, useAnimationFrame, useReducedMotion } from 'framer-motion';

export const EASE = [0.22, 1, 0.36, 1];

// Görünür olunca yumuşak giriş. JS kapalıyken <noscript> stili içeriği açar.
export function Reveal({ children, delay = 0, y = 28, className = '', as = 'div', ...rest }) {
  const M = motion[as];
  return (
    <M data-reveal className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }} transition={{ duration: 0.9, ease: EASE, delay }} {...rest}>
      {children}
    </M>
  );
}

// Başlığı kelime kelime maskeden yukarı kaldırır.
export function SplitWords({ text, className = '', delay = 0, stagger = 0.06, as = 'span', vurgu = [] }) {
  const M = motion[as];
  const kelimeler = text.split(' ');
  return (
    <M className={className} initial="h" whileInView="v" viewport={{ once: true, margin: '0px 0px -10% 0px' }} aria-label={text}>
      {kelimeler.map((w, i) => (
        <span key={i} aria-hidden="true" className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]">
          <motion.span data-reveal className={`inline-block ${vurgu.includes(i) ? 'text-accent' : ''}`}
            variants={{ h: { y: '110%' }, v: { y: '0%' } }}
            transition={{ duration: 0.85, ease: EASE, delay: delay + i * stagger }}>
            {w}{i < kelimeler.length - 1 ? '\u00A0' : ''}
          </motion.span>
        </span>
      ))}
    </M>
  );
}

// İmlece doğru hafifçe çekilen buton/bağlantı.
export function Magnetic({ children, guc = 0.35, className = '' }) {
  const ref = useRef(null);
  const x = useMotionValue(0), y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 }), sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 });
  const azalt = useReducedMotion();
  return (
    <motion.div ref={ref} className={`inline-block ${className}`} style={{ x: sx, y: sy }}
      onPointerMove={e => { if (azalt || e.pointerType !== 'mouse') return; const r = ref.current.getBoundingClientRect(); x.set((e.clientX - r.left - r.width / 2) * guc); y.set((e.clientY - r.top - r.height / 2) * guc); }}
      onPointerLeave={() => { x.set(0); y.set(0); }}>
      {children}
    </motion.div>
  );
}

export function Ok({ className = 'w-4 h-4' }) {
  return (<svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>);
}

export function Buton({ href, children, tur = 'dolu', className = '', ...rest }) {
  const st = tur === 'dolu'
    ? 'bg-accent text-ink hover:bg-paper'
    : 'border border-paper/20 text-paper hover:border-paper hover:bg-paper hover:text-ink';
  return (
    <Magnetic>
      <a href={href} className={`group inline-flex items-center gap-3 rounded-full px-6 py-3.5 text-[15px] font-semibold transition-colors duration-300 min-h-[48px] ${st} ${className}`} {...rest}>
        <span>{children}</span>
        <span className="grid place-items-center w-6 h-6 rounded-full bg-ink/10 transition-transform duration-300 group-hover:rotate-45"><Ok className="w-3.5 h-3.5" /></span>
      </a>
    </Magnetic>
  );
}

export function Etiket({ children, className = '' }) {
  return <p className={`font-mono text-[12px] tracking-[0.18em] uppercase text-paper/55 flex items-center gap-3 ${className}`}><span className="w-6 h-px bg-accent" aria-hidden="true" />{children}</p>;
}

// Kaydırma hızına göre hızlanan / eğilen sonsuz kayan bant (21st.dev "velocity scroll" kalıbı).
export function HizBandi({ kelimeler, ters = false, className = '' }) {
  const azalt = useReducedMotion();
  const base = useMotionValue(0);
  const { scrollY } = useScroll();
  const v = useVelocity(scrollY);
  const yv = useSpring(v, { damping: 50, stiffness: 400 });
  const kat = useTransform(yv, [-2000, 0, 2000], [-4, 0, 4], { clamp: false });
  const skew = useTransform(yv, [-2500, 2500], [6, -6]);
  const yon = useRef(ters ? -1 : 1);
  const ref = useRef(null);
  useAnimationFrame((t, d) => {
    if (azalt || !ref.current) return;
    const w = ref.current.scrollWidth / 2 || 1;
    let m = yon.current * 0.045 * d;
    const k = kat.get();
    if (k < 0) yon.current = ters ? 1 : -1; else if (k > 0) yon.current = ters ? -1 : 1;
    m += m * Math.abs(k);
    let n = base.get() - m; n = ((n % w) - w) % w; base.set(n);
  });
  const parca = kelimeler.map((k, i) => (
    <span key={i} className="flex items-center gap-8 pr-8"><span>{k}</span><span className="text-[0.45em] text-ink/70" aria-hidden="true">✦</span></span>
  ));
  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`} aria-hidden="true">
      <motion.div ref={ref} className="flex w-max" style={{ x: base, skewX: skew }}>{parca}{parca}</motion.div>
    </div>
  );
}

// Fareyi izleyen ışık halesi olan yüzey (Aceternity / 21st.dev "spotlight card" kalıbı).
export function Spot({ children, className = '' }) {
  const ref = useRef(null);
  const [p, setP] = useState({ x: -999, y: -999 });
  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}
      onPointerMove={e => { const r = ref.current.getBoundingClientRect(); setP({ x: e.clientX - r.left, y: e.clientY - r.top }); }}
      onPointerLeave={() => setP({ x: -999, y: -999 })}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{ background: `radial-gradient(420px circle at ${p.x}px ${p.y}px, rgba(255,94,51,.16), transparent 60%)` }} />
      {children}
    </div>
  );
}

// Görünürken oynayan sessiz döngü video; görünmezken durur (pil ve CPU dostu).
export function DonguVideo({ k, className = '', oncelik = false, alt }) {
  const ref = useRef(null);
  const azalt = useReducedMotion();
  React.useEffect(() => {
    const v = ref.current; if (!v || azalt) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { v.play().catch(() => {}); } else v.pause(); }, { threshold: 0.2 });
    io.observe(v); return () => io.disconnect();
  }, [azalt]);
  return (
    <video ref={ref} className={className} muted loop playsInline preload={oncelik ? 'auto' : 'none'} poster={`/work/${k}.webp`}
      width="540" height="960" aria-label={alt} title={alt}>
      <source src={`/work/${k}.mp4`} type="video/mp4" />
    </video>
  );
}

// SSR ile uyumlu "hareketi azalt" bayrağı: ilk çizimde false, sonra tarayıcı ayarı okunur.
export function useAzalt() {
  const [a, setA] = useState(false);
  React.useEffect(() => {
    const m = window.matchMedia('(prefers-reduced-motion: reduce)');
    const f = () => setA(m.matches); f(); m.addEventListener('change', f); return () => m.removeEventListener('change', f);
  }, []);
  return a;
}
