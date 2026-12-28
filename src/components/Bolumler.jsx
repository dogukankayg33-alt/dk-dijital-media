import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue, AnimatePresence } from 'framer-motion';
import { HIZMETLER, ISLER, SUREC, SSS, SITE } from '../data.js';
import { EASE, Reveal, SplitWords, Etiket, Ok, Buton, Spot, DonguVideo, HizBandi, useAzalt } from './ui.jsx';
import { Egim } from './Ekstra.jsx';

const Kap = ({ children, className = '' }) => <div className={`mx-auto max-w-[1320px] px-5 md:px-8 ${className}`}>{children}</div>;

/* ---------- Bant ---------- */
export function Bant() {
  return (
    <div className="relative z-10 h-[150px] md:h-[230px] my-4">
      <div className="absolute inset-x-[-5%] top-1/2 -translate-y-1/2 rotate-[3deg] bg-pembe text-ink py-3 md:py-4 font-display uppercase text-[26px] md:text-[44px] leading-none shadow-[0_0_60px_-10px_rgba(255,61,166,.8)]">
        <HizBandi ters kelimeler={['Restoran', 'Güzellik merkezi', 'El yapımı', 'Uygulama', 'Otomotiv', 'Sağlık', 'Eğitim', 'Sigorta']} />
      </div>
      <div className="absolute inset-x-[-5%] top-1/2 -translate-y-1/2 -rotate-[2.5deg] bg-accent text-ink py-4 md:py-5 font-display uppercase text-[34px] md:text-[56px] leading-none shadow-[0_0_70px_-10px_rgba(255,94,51,.9)]">
        <HizBandi kelimeler={['Sosyal medya', 'Reels', 'Çekim', 'Meta reklamları', 'Google Ads', 'Web tasarım', 'Yapay zeka otomasyonu', 'Marka filmi']} />
      </div>
    </div>
  );
}

/* ---------- Hizmetler: imleci izleyen önizleme ---------- */
export function Hizmetler({ baslikSeviye = 'h2' }) {
  const [aktif, setAktif] = useState(null);
  const x = useMotionValue(0), y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 160, damping: 20 }), sy = useSpring(y, { stiffness: 160, damping: 20 });
  const ref = useRef(null);
  const H = baslikSeviye;
  return (
    <section id="hizmetler" className="relative py-24 md:py-36" aria-labelledby="hizmetler-baslik">
      <Kap>
        <div className="grid md:grid-cols-12 gap-8 items-end mb-14 md:mb-20">
          <div className="md:col-span-7">
            <Etiket>Ne yapıyoruz</Etiket>
            <H id="hizmetler-baslik" className="mt-5 font-display uppercase text-[clamp(32px,6.4vw,92px)] leading-[0.92] tracking-[-0.01em]">
              <SplitWords text="Görünürlükten satışa tek ekip." vurgu={[3]} />
            </H>
          </div>
          <Reveal className="md:col-span-5 text-paper/65 text-[17px] leading-relaxed md:pb-3">
            İçerik, reklam, video, web sitesi ve otomasyon birbirinden kopuk çalışınca bütçe dağılır. Hepsini aynı stratejiye bağlıyor, tek raporda ölçüyoruz.
          </Reveal>
        </div>
        <ul ref={ref} className="relative border-t border-paper/10"
          onPointerMove={e => { const r = ref.current.getBoundingClientRect(); x.set(e.clientX - r.left); y.set(e.clientY - r.top); }}
          onPointerLeave={() => setAktif(null)}>
          {HIZMETLER.map((h, i) => (
            <Reveal as="li" key={h.slug} delay={i * 0.04} className="border-b border-paper/10">
              <a href={`/hizmetler/${h.slug}/`} onPointerEnter={() => setAktif(i)} onFocus={() => setAktif(i)}
                className="group relative grid grid-cols-12 items-center gap-4 py-7 md:py-9 outline-none">
                <span className="col-span-2 md:col-span-1 font-mono text-[13px] text-paper/55 group-hover:text-accent transition-colors">{h.no}</span>
                <span className="col-span-10 md:col-span-6 font-display uppercase text-[30px] md:text-[54px] leading-[0.95] transition-transform duration-500 ease-out group-hover:translate-x-3">{h.ad}</span>
                <span className="col-span-10 col-start-3 md:col-start-auto md:col-span-4 text-paper/55 text-[15px] leading-relaxed">{h.kisa}</span>
                <span className="hidden md:grid col-span-1 justify-self-end place-items-center w-12 h-12 rounded-full border border-paper/15 transition-all duration-300 group-hover:bg-accent group-hover:border-accent group-hover:text-ink group-hover:rotate-45"><Ok /></span>
              </a>
            </Reveal>
          ))}
          <motion.div aria-hidden="true" className="pointer-events-none absolute left-0 top-0 hidden lg:block z-10 w-[200px] aspect-[9/16] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[14px]"
            style={{ x: sx, y: sy }} animate={{ opacity: aktif === null ? 0 : 1, scale: aktif === null ? 0.6 : 1, rotate: aktif === null ? -8 : -4 }} transition={{ duration: 0.35, ease: EASE }}>
            {HIZMETLER.map((h, i) => (
              <motion.img key={h.slug} src={h.gorsel || `/work/${h.is}.webp`} alt="" loading="lazy" width="720" height="1280" className="absolute inset-0 h-full w-full object-cover"
                animate={{ opacity: aktif === i ? 1 : 0, scale: aktif === i ? 1 : 1.15 }} transition={{ duration: 0.45, ease: EASE }} />
            ))}
          </motion.div>
        </ul>
      </Kap>
    </section>
  );
}

/* ---------- Manifesto: kaydırdıkça kelimeler yanar ---------- */
const MANIFESTO = 'Görünür olmak yetmez. İş, insanlar kaydırmayı bıraktığında, sizi hatırladığında ve size yazdığında başlar. Biz bu üç anı tasarlıyoruz.';
function Kelime({ k, aralik, p, vurgu }) {
  const op = useTransform(p, aralik, [0.14, 1]);
  return <motion.span style={{ opacity: op }} className={vurgu ? 'text-accent' : ''}>{k} </motion.span>;
}
export function Manifesto() {
  const ref = useRef(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start 0.8', 'end 0.45'] });
  const kel = MANIFESTO.split(' ');
  const vurgular = new Set([6, 8, 11]);
  return (
    <section ref={ref} className="py-24 md:py-40" aria-label="Yaklaşımımız">
      <Kap>
        <Etiket>Yaklaşımımız</Etiket>
        <p className="mt-8 font-display uppercase text-[clamp(28px,5.4vw,80px)] leading-[1.02] tracking-[-0.01em] max-w-[1150px]">
          {kel.map((k, i) => <Kelime key={i} k={k} p={p} vurgu={vurgular.has(i)} aralik={[i / kel.length, (i + 1) / kel.length]} />)}
        </p>
      </Kap>
    </section>
  );
}

/* ---------- İşler: dikey kaydırma → yatay galeri ---------- */
function IsKart({ is, i }) {
  return (
    <article className="group relative shrink-0 w-[72vw] sm:w-[46vw] md:w-[300px] lg:w-[330px] snap-start">
      <Egim><Spot className="rounded-[18px] bg-ink">
        <div className="relative aspect-[9/16] overflow-hidden rounded-[18px]">
          <DonguVideo k={is.k} alt={`${is.ad} — ${is.tur}`} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/85 to-transparent" />
          <div className="absolute left-4 right-4 bottom-4">
            <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-accent">{String(i + 1).padStart(2, '0')} · {is.tur}</p>
            <h3 lang={is.ad.includes('.') ? 'en' : undefined} className={`mt-1.5 font-display uppercase leading-none ${is.ad.includes('.') ? 'text-[18px]' : 'text-[24px]'}`}>{is.ad}</h3>
          </div>
        </div>
      </Spot></Egim>
      <p className="mt-4 text-[14px] leading-relaxed text-paper/55 pr-4">{is.not}</p>
    </article>
  );
}
export function Isler() {
  const ref = useRef(null);
  const ray = useRef(null);
  const azalt = useAzalt();
  const [mesafe, setMesafe] = useState(0);
  React.useEffect(() => {
    const olc = () => { if (ray.current) setMesafe(Math.max(0, ray.current.scrollWidth - window.innerWidth + 40)); };
    olc(); window.addEventListener('resize', olc); return () => window.removeEventListener('resize', olc);
  }, []);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const x = useTransform(p, [0, 1], [0, -mesafe]);
  const xs = useSpring(x, { stiffness: 140, damping: 30, mass: 0.3 });
  const cubuk = useTransform(p, [0, 1], ['0%', '100%']);
  const ust = (
    <Kap className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-14">
      <div>
        <Etiket>Seçili işler</Etiket>
        <h2 className="mt-5 font-display uppercase text-[clamp(32px,6.4vw,92px)] leading-[0.92]"><SplitWords text="Durduran işler." vurgu={[1]} /></h2>
      </div>
      <p className="max-w-sm text-paper/60 leading-relaxed">Yemek uygulamasından güzellik merkezine, kendi Reels’lerimizden marka filmine. Hepsi 9:16, hepsi ilk saniyede durdurmak için.</p>
    </Kap>
  );
  if (azalt) {
    return (
      <section id="isler" className="py-24" aria-label="Seçili işler">{ust}
        <div className="flex gap-5 overflow-x-auto snap-x px-5 md:px-8 pb-6">{ISLER.map((is, i) => <IsKart key={is.k} is={is} i={i} />)}</div>
      </section>
    );
  }
  return (
    <section id="isler" ref={ref} className="relative h-[300vh] md:h-[320vh]" aria-label="Seçili işler">
      <div className="sticky top-0 h-[100svh] flex flex-col justify-center overflow-hidden">
        {ust}
        <motion.div ref={ray} style={{ x: xs }} className="flex gap-5 md:gap-7 pl-5 md:pl-[max(32px,calc((100vw-1320px)/2+32px))] pr-10 will-change-transform">
          {ISLER.map((is, i) => <IsKart key={is.k} is={is} i={i} />)}
        </motion.div>
        <Kap className="mt-8 w-full"><div className="h-px bg-paper/10 relative"><motion.div className="absolute inset-y-0 left-0 neon-cizgi shadow-[0_0_12px_rgba(255,94,51,.8)]" style={{ width: cubuk }} /></div></Kap>
      </div>
    </section>
  );
}

/* ---------- Süreç ---------- */
export function Surec() {
  const ref = useRef(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start 0.7', 'end 0.6'] });
  const boy = useTransform(p, [0, 1], ['0%', '100%']);
  return (
    <section id="surec" ref={ref} className="py-24 md:py-36" aria-labelledby="surec-baslik">
      <Kap className="grid md:grid-cols-12 gap-12">
        <div className="md:col-span-5 md:sticky md:top-32 self-start">
          <Etiket>Nasıl çalışıyoruz</Etiket>
          <h2 id="surec-baslik" className="mt-5 font-display uppercase text-[clamp(32px,5.6vw,80px)] leading-[0.92]"><SplitWords text="Dört adım, sıfır sürpriz." vurgu={[2, 3]} /></h2>
          <p className="mt-6 text-paper/60 leading-relaxed max-w-md">Ne yapacağımızı yapmadan önce yazıyoruz; yaptıktan sonra sayılarla gösteriyoruz.</p>
        </div>
        <ol className="md:col-span-7 relative pl-10 md:pl-14">
          <span aria-hidden="true" className="absolute left-[11px] md:left-[15px] top-2 bottom-2 w-px bg-paper/10"><motion.span className="absolute inset-x-0 top-0 bg-accent" style={{ height: boy }} /></span>
          {SUREC.map((s, i) => (
            <Reveal as="li" key={s.no} delay={0.05} className="relative pb-14 last:pb-0">
              <span aria-hidden="true" className="absolute -left-10 md:-left-14 top-1 grid place-items-center w-6 h-6 md:w-8 md:h-8 rounded-full bg-bg border border-accent font-mono text-[10px] md:text-[11px] text-accent">{i + 1}</span>
              <p className="font-mono text-[12px] tracking-[0.18em] text-paper/55">ADIM {s.no}</p>
              <h3 className="mt-2 font-display uppercase text-[32px] md:text-[44px] leading-none">{s.ad}</h3>
              <p className="mt-4 text-paper/65 text-[17px] leading-relaxed max-w-lg">{s.metin}</p>
            </Reveal>
          ))}
        </ol>
      </Kap>
    </section>
  );
}

/* ---------- SSS ---------- */
export function Sss({ liste = SSS }) {
  const [acik, setAcik] = useState(0);
  return (
    <section id="sss" className="py-24 md:py-36" aria-labelledby="sss-baslik">
      <Kap>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <Etiket>Sık sorulanlar</Etiket>
            <h2 id="sss-baslik" className="mt-5 font-display uppercase text-[clamp(32px,6vw,92px)] leading-[0.9]"><SplitWords text="Merak edilenler." vurgu={[1]} /></h2>
          </div>
          <p className="max-w-sm text-paper/60 leading-relaxed">Burada olmayan bir sorunuz varsa formdan ya da e-postayla yazın; bir iş günü içinde dönüyoruz.</p>
        </div>
        <div className="border-t border-paper/10 md:ml-[16.6%]">
          {liste.map(([s, c], i) => {
            const a = acik === i;
            return (
              <div key={i} className="border-b border-paper/10">
                <h3>
                  <button type="button" onClick={() => setAcik(a ? -1 : i)} aria-expanded={a} aria-controls={`sss-${i}`} id={`sss-b-${i}`}
                    className="w-full flex items-center justify-between gap-6 py-6 text-left text-[18px] md:text-[21px] font-semibold hover:text-accent transition-colors min-h-[56px]">
                    {s}
                    <span aria-hidden="true" className={`shrink-0 grid place-items-center w-9 h-9 rounded-full border transition-all duration-300 ${a ? 'bg-accent border-accent text-ink rotate-45' : 'border-paper/20'}`}>
                      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
                    </span>
                  </button>
                </h3>
                <motion.div id={`sss-${i}`} role="region" aria-labelledby={`sss-b-${i}`} initial={false} animate={{ height: a ? 'auto' : 0, opacity: a ? 1 : 0 }} transition={{ duration: 0.45, ease: EASE }} className="overflow-hidden">
                  <p className="pb-7 pr-12 text-paper/65 text-[16px] leading-relaxed">{c}</p>
                </motion.div>
              </div>
            );
          })}
        </div>
      </Kap>
    </section>
  );
}

/* ---------- İletişim formu (Supabase "contacts" tablosu) ---------- */
const SB_URL = 'https://eeozvudklxgzvtxiulbs.supabase.co/rest/v1/contacts';
const SB_KEY = 'sb_publishable_eZxtnoPg-UJhh3sbmY6zuQ_UnCdT9ir';
export function Form({ varsayilanHizmet = '' }) {
  const [durum, setDurum] = useState('bos'); // bos | gonderiliyor | tamam | hata
  const [hatalar, setHatalar] = useState({});
  async function gonder(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = Object.fromEntries(f.entries());
    const h = {};
    if (!v.name?.trim()) h.name = 'Adınızı yazın.';
    if (!/^\S+@\S+\.\S+$/.test(v.email || '')) h.email = 'Geçerli bir e-posta adresi yazın.';
    if (!v.message?.trim() || v.message.trim().length < 10) h.message = 'Projenizi birkaç cümleyle anlatın.';
    if (!v.kvkk) h.kvkk = 'Devam etmek için aydınlatma metnini onaylayın.';
    setHatalar(h);
    if (Object.keys(h).length) { e.currentTarget.querySelector(`[name="${Object.keys(h)[0]}"]`)?.focus(); return; }
    if (v.website) return; // bot tuzağı
    setDurum('gonderiliyor');
    try {
      const r = await fetch(SB_URL, {
        method: 'POST',
        headers: { apikey: SB_KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
        body: JSON.stringify({ name: v.name.trim(), email: v.email.trim(), phone: v.phone?.trim() || null, message: (v.hizmet ? `[${v.hizmet}] ` : '') + v.message.trim() }),
      });
      if (!r.ok) throw new Error(r.status);
      setDurum('tamam'); e.target.reset();
    } catch { setDurum('hata'); }
  }
  const alan = 'w-full bg-transparent border-b border-paper/20 py-3.5 text-[17px] placeholder:text-paper/30 focus:outline-none focus:border-accent transition-colors';
  const Hata = ({ k }) => hatalar[k] ? <p id={`${k}-hata`} role="alert" className="mt-2 text-[13px] text-accent">{hatalar[k]}</p> : null;
  return (
    <form onSubmit={gonder} noValidate className="grid sm:grid-cols-2 gap-x-8 gap-y-7">
      <div><label htmlFor="f-ad" className="block text-[13px] font-mono tracking-[0.12em] uppercase text-paper/55">Ad soyad *</label>
        <input id="f-ad" name="name" autoComplete="name" className={alan} aria-invalid={!!hatalar.name} aria-describedby={hatalar.name ? 'name-hata' : undefined} /><Hata k="name" /></div>
      <div><label htmlFor="f-eposta" className="block text-[13px] font-mono tracking-[0.12em] uppercase text-paper/55">E-posta *</label>
        <input id="f-eposta" name="email" type="email" inputMode="email" autoComplete="email" className={alan} aria-invalid={!!hatalar.email} aria-describedby={hatalar.email ? 'email-hata' : undefined} /><Hata k="email" /></div>
      <div><label htmlFor="f-tel" className="block text-[13px] font-mono tracking-[0.12em] uppercase text-paper/55">Telefon</label>
        <input id="f-tel" name="phone" type="tel" inputMode="tel" autoComplete="tel" className={alan} /></div>
      <div><label htmlFor="f-hizmet" className="block text-[13px] font-mono tracking-[0.12em] uppercase text-paper/55">İlgilendiğiniz hizmet</label>
        <select id="f-hizmet" name="hizmet" defaultValue={varsayilanHizmet} className={`${alan} [&>option]:bg-ink`}>
          <option value="">Seçin (isteğe bağlı)</option>
          {HIZMETLER.map(h => <option key={h.slug} value={h.ad}>{h.ad}</option>)}
          <option value="Birkaç hizmet">Birkaç hizmet / emin değilim</option>
        </select></div>
      <div className="sm:col-span-2"><label htmlFor="f-mesaj" className="block text-[13px] font-mono tracking-[0.12em] uppercase text-paper/55">Projeniz *</label>
        <textarea id="f-mesaj" name="message" rows="4" placeholder="Markanız, hedefiniz ve zamanlamanız…" className={`${alan} resize-none`} aria-invalid={!!hatalar.message} aria-describedby={hatalar.message ? 'message-hata' : undefined} /><Hata k="message" /></div>
      <input type="text" name="website" tabIndex="-1" autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="sm:col-span-2">
        <label className="flex items-start gap-3 text-[14px] text-paper/60 leading-relaxed cursor-pointer">
          <input type="checkbox" name="kvkk" className="mt-1 w-5 h-5 accent-[#FF5E33] shrink-0" aria-invalid={!!hatalar.kvkk} />
          <span><a href="/kvkk/" className="underline underline-offset-4 hover:text-paper">KVKK Aydınlatma Metni</a>’ni okudum; bilgilerimin bana dönüş yapılması amacıyla işlenmesini kabul ediyorum.</span>
        </label><Hata k="kvkk" />
      </div>
      <div className="sm:col-span-2 flex flex-col sm:flex-row sm:items-center gap-5">
        <button type="submit" disabled={durum === 'gonderiliyor'} className="group inline-flex items-center justify-center gap-3 rounded-full bg-accent text-ink px-8 py-4 text-[16px] font-semibold hover:bg-paper transition-colors disabled:opacity-60 min-h-[52px]">
          {durum === 'gonderiliyor' ? 'Gönderiliyor…' : 'Mesajı gönder'}<Ok className="w-4 h-4 transition-transform duration-300 group-hover:rotate-45" />
        </button>
        <AnimatePresence mode="wait">
          {durum === 'tamam' && <motion.p key="t" role="status" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-[15px] text-paper">Mesajınız bize ulaştı. En kısa sürede dönüş yapacağız.</motion.p>}
          {durum === 'hata' && <motion.p key="h" role="alert" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-[15px] text-accent">Bir sorun oluştu. Lütfen doğrudan <a className="underline" href={`mailto:${SITE.eposta}`}>{SITE.eposta}</a> adresine yazın.</motion.p>}
        </AnimatePresence>
      </div>
    </form>
  );
}

export function Iletisim({ baslik = 'Projenizi konuşalım.', varsayilanHizmet, h1 = false }) {
  const H = h1 ? 'h1' : 'h2';
  return (
    <section id="iletisim" className="relative py-24 md:py-36 overflow-hidden" aria-labelledby="iletisim-baslik">
      <div aria-hidden="true" className="absolute -right-40 top-10 w-[520px] h-[520px] rounded-full bg-accent/10 blur-[120px]" />
      <Kap className="relative">
        <div className="mb-14 md:mb-20">
          <Etiket>İletişim</Etiket>
          <H id="iletisim-baslik" className={`mt-5 font-display uppercase leading-[0.9] ${baslik.length > 24 ? 'text-[clamp(30px,5.4vw,84px)]' : 'text-[clamp(40px,8vw,130px)]'}`}><SplitWords text={baslik} vurgu={[baslik.split(' ').length - 1]} /></H>
          </div>
        <div className="grid lg:grid-cols-12 gap-14">
        <div className="lg:col-span-4">
          <p className="text-paper/60 text-[17px] leading-relaxed max-w-md">Ücretsiz ön görüşmede hedefinizi dinliyor, size uygun yolu ve yazılı teklifi iletiyoruz.</p>
          <div className="mt-10 space-y-4">
            <a href={`mailto:${SITE.eposta}`} className="group flex items-center gap-4 text-[18px] md:text-[20px] break-all"><span className="grid place-items-center w-11 h-11 rounded-full border border-paper/15 group-hover:bg-accent group-hover:text-ink group-hover:border-accent transition-colors"><Ok /></span>{SITE.eposta}</a>
            <a href={SITE.whatsapp} target="_blank" rel="noopener" className="group flex items-center gap-4 text-[18px] md:text-[20px]"><span className="grid place-items-center w-11 h-11 rounded-full border border-paper/15 group-hover:bg-accent group-hover:text-ink group-hover:border-accent transition-colors"><Ok /></span>WhatsApp · {SITE.telefon}</a>
            <a href={SITE.sosyal.instagram} target="_blank" rel="noopener" className="group flex items-center gap-4 text-[18px] md:text-[20px]"><span className="grid place-items-center w-11 h-11 rounded-full border border-paper/15 group-hover:bg-accent group-hover:text-ink group-hover:border-accent transition-colors"><Ok /></span>@dkdijitalmedia</a>
          </div>
        </div>
        <Reveal className="lg:col-span-8"><Form varsayilanHizmet={varsayilanHizmet} /></Reveal>
        </div>
      </Kap>
    </section>
  );
}

export { Kap };
