import React, { useRef } from 'react';
import { MotionConfig, motion, useScroll, useTransform } from 'framer-motion';
import { HIZMETLER, SSS, SITE, VAKALAR, SEHIRLER } from './data.js';
import { Nav, Footer } from './components/Kabuk.jsx';
import Hero from './components/Hero.jsx';
import { Bant, Hizmetler, Manifesto, Isler, Surec, Sss, Iletisim, Kap } from './components/Bolumler.jsx';
import { Reveal, SplitWords, Etiket, Buton, DonguVideo, Ok, EASE } from './components/ui.jsx';
import { MaskeDur, Vakalar, PostDuvari, DevSatirlar, Cagri, Imlec, VakaKart, Kareler } from './components/Ekstra.jsx';
import { BlogListe, BlogYazi } from './components/Blog.jsx';
import { AnalizSayfasi } from './components/Analiz.jsx';
import { Aurora, SektorCarki, Sayilar, Cekim, ReelsHalka, Kurucular } from './components/Yeni.jsx';

function Ilerleme() {
  const { scrollYProgress } = useScroll();
  return <motion.div aria-hidden="true" className="fixed left-0 right-0 top-0 h-[3px] neon-cizgi origin-left z-[60] shadow-[0_0_12px_rgba(255,94,51,.9)]" style={{ scaleX: scrollYProgress }} />;
}

function AnaSayfa() {
  return (<>
    <Hero />
    <Bant />
    <SektorCarki />
    <Manifesto />
    <Sayilar />
    <MaskeDur />
    <Hizmetler />
    <Cekim />
    <Vakalar />
    <ReelsHalka />
    <PostDuvari />
    <Isler />
    <Kurucular />
    <DevSatirlar />
    <Surec />
    <Kareler />
    <Cagri />
    <Sss />
    <Iletisim />
  </>);
}

function Kirinti({ yol }) {
  return (
    <nav aria-label="Konum" className="font-mono text-[12px] tracking-[0.12em] uppercase text-paper/55">
      <ol className="flex flex-wrap gap-2">
        {yol.map(([ad, href], i) => (
          <li key={i} className="flex gap-2">{href ? <a href={href} className="hover:text-paper">{ad}</a> : <span aria-current="page" className="text-paper/80">{ad}</span>}{i < yol.length - 1 && <span aria-hidden="true">/</span>}</li>
        ))}
      </ol>
    </nav>
  );
}

function HizmetSayfasi({ slug }) {
  const h = HIZMETLER.find(x => x.slug === slug);
  const ref = useRef(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(p, [0, 1], ['0%', '18%']);
  const r = useTransform(p, [0, 1], [-3, 3]);
  const digerleri = HIZMETLER.filter(x => x.slug !== slug);
  return (<>
    <section ref={ref} className="relative pt-36 md:pt-44 pb-20 md:pb-28 overflow-hidden">
      <Kap className="grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7">
          <Kirinti yol={[['Ana sayfa', '/'], ['Hizmetler', '/hizmetler/'], [h.ad]]} />
          <p className="mt-10 font-mono text-[13px] tracking-[0.18em] text-accent">HİZMET {h.no}</p>
          <h1 className="mt-4 font-display uppercase text-[clamp(30px,4.6vw,72px)] leading-[0.9] tracking-[-0.01em]"><SplitWords text={h.baslik} /></h1>
          <Reveal className="mt-8 text-[18px] md:text-[20px] text-paper/70 leading-relaxed max-w-2xl" delay={0.2}>{h.giris}</Reveal>
          <Reveal className="mt-10 flex flex-wrap gap-3" delay={0.3}>
            <Buton href="#iletisim">Teklif alın</Buton>
            <Buton href="/#isler" tur="cizgi">İşleri görün</Buton>
          </Reveal>
        </div>
        <motion.div className="lg:col-span-5 justify-self-center lg:justify-self-end" style={{ y, rotate: r }}
          initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.1, ease: EASE, delay: 0.2 }}>
          <div className="relative w-[min(70vw,330px)] aspect-[9/16] overflow-hidden rounded-[22px] shadow-[0_40px_120px_-20px_rgba(255,94,51,.3)]">
            {h.gorsel
              ? <motion.img src={h.gorsel} alt={`${h.ad}: Pazarlama Ofisi otomasyon paneli`} width="720" height="1261" className="h-full w-full object-cover" animate={{ scale: [1.05, 1.18, 1.05] }} transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }} />
              : <DonguVideo k={h.is} oncelik alt={`${h.ad} örnek çalışma`} className="h-full w-full object-cover" />}
          </div>
        </motion.div>
      </Kap>
    </section>
    <section className="py-20 md:py-28 border-t border-paper/10" aria-labelledby="neler-baslik">
      <Kap className="grid md:grid-cols-12 gap-10">
        <div className="md:col-span-4">
          <Etiket>Kapsam</Etiket>
          <h2 id="neler-baslik" className="mt-5 font-display uppercase text-[clamp(32px,4.6vw,64px)] leading-[0.92]">Neler dahil?</h2>
          <div className="mt-8 flex flex-wrap gap-2">{h.platformlar.map(t => <span key={t} className="rounded-full border border-paper/15 px-4 py-2 text-[13px] text-paper/75">{t}</span>)}</div>
        </div>
        <ol className="md:col-span-8">
          {h.neler.map(([b, m], i) => (
            <Reveal as="li" key={b} delay={i * 0.04} className="grid grid-cols-12 gap-4 py-7 border-b border-paper/10 first:border-t">
              <span className="col-span-2 font-mono text-[13px] text-accent pt-1.5">{String(i + 1).padStart(2, '0')}</span>
              <div className="col-span-10">
                <h3 className="font-display uppercase text-[24px] md:text-[30px] leading-none">{b}</h3>
                <p className="mt-3 text-paper/65 leading-relaxed">{m}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </Kap>
    </section>
    {slug === 'video-produksiyon' && <Cekim />}
    {h.vaka && (
      <section className="pb-20 md:pb-28" aria-label="Örnek çalışma">
        <Kap><Etiket className="mb-8">Örnek çalışma</Etiket><VakaKart id={h.vaka} linkYok={VAKALAR[h.vaka].link === `/hizmetler/${h.slug}/`} /></Kap>
      </section>
    )}
    <DevSatirlar />
    <Surec />
    <Sss liste={SSS.slice(1, 5)} />
    <Iletisim baslik={`${h.ad} için konuşalım.`} varsayilanHizmet={h.ad} />
    <section className="pb-24" aria-labelledby="diger-baslik">
      <Kap>
        <h2 id="diger-baslik" className="font-mono text-[12px] tracking-[0.18em] uppercase text-paper/55 mb-6">Diğer hizmetler</h2>
        <ul className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {digerleri.map(d => (
            <li key={d.slug}><a href={`/hizmetler/${d.slug}/`} className="group flex items-center justify-between gap-3 rounded-2xl border border-paper/10 px-5 py-5 hover:border-accent transition-colors min-h-[64px]">
              <span className="font-semibold">{d.ad}</span><Ok className="w-4 h-4 text-paper/55 group-hover:text-accent group-hover:rotate-45 transition-all" /></a></li>
          ))}
        </ul>
      </Kap>
    </section>
  </>);
}

function SehirSayfasi({ slug }) {
  const c = SEHIRLER.find(x => x.slug === slug);
  const diger = SEHIRLER.filter(x => x.slug !== slug);
  return (<>
    <section className="relative pt-36 md:pt-44 pb-16 md:pb-24">
      <Kap>
        <Kirinti yol={[['Ana sayfa', '/'], [c.il + ' sosyal medya ajansı']]} />
        <p className="mt-10 font-mono text-[13px] tracking-[0.18em] text-accent">{c.il.toLocaleUpperCase('tr-TR')} · YEREL HİZMET</p>
        <h1 className="mt-4 font-display uppercase text-[clamp(32px,6vw,96px)] leading-[0.9] tracking-[-0.01em] max-w-5xl"><SplitWords text={c.baslik} vurgu={[0]} /></h1>
        <Reveal className="mt-8 text-[18px] md:text-[20px] text-paper/70 leading-relaxed max-w-3xl" delay={0.2}>{c.giris}</Reveal>
        <Reveal className="mt-10 flex flex-wrap gap-3" delay={0.3}>
          <Buton href="#iletisim">Ücretsiz ön görüşme</Buton>
          <Buton href={SITE.whatsapp} tur="cizgi">WhatsApp’tan yazın</Buton>
        </Reveal>
      </Kap>
    </section>
    <section className="py-20 md:py-28 border-t border-paper/10" aria-labelledby="neden-baslik">
      <Kap className="grid md:grid-cols-12 gap-10">
        <div className="md:col-span-4">
          <Etiket>{c.il}</Etiket>
          <h2 id="neden-baslik" className="mt-5 font-display uppercase text-[clamp(32px,4.6vw,64px)] leading-[0.92]">{c.il}’de neler yapıyoruz?</h2>
        </div>
        <ol className="md:col-span-8">
          {c.neden.map(([b, m], i) => (
            <Reveal as="li" key={b} delay={i * 0.04} className="grid grid-cols-12 gap-4 py-7 border-b border-paper/10 first:border-t">
              <span className="col-span-2 font-mono text-[13px] text-accent pt-1.5">{String(i + 1).padStart(2, '0')}</span>
              <div className="col-span-10"><h3 className="font-display uppercase text-[24px] md:text-[30px] leading-none">{b}</h3><p className="mt-3 text-paper/65 leading-relaxed">{m}</p></div>
            </Reveal>
          ))}
        </ol>
      </Kap>
    </section>
    <section className="pb-20 md:pb-28" aria-labelledby="sehir-hizmet-baslik">
      <Kap>
        <h2 id="sehir-hizmet-baslik" className="font-display uppercase text-[clamp(28px,3.6vw,48px)] leading-[0.95]">{c.il}’deki işletmeler için hizmetler</h2>
        <ul className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {HIZMETLER.map(h => (
            <li key={h.slug}><a href={`/hizmetler/${h.slug}/`} className="group block rounded-2xl border border-paper/10 px-6 py-6 hover:border-accent transition-colors h-full">
              <span className="flex items-center justify-between gap-3 font-semibold text-[18px]">{c.il} {h.ad.toLocaleLowerCase('tr-TR')}<Ok className="w-4 h-4 text-paper/55 group-hover:text-accent group-hover:rotate-45 transition-all" /></span>
              <span className="mt-2 block text-paper/60 text-[15px] leading-relaxed">{h.kisa}</span></a></li>
          ))}
        </ul>
        <h2 className="mt-16 font-mono text-[12px] tracking-[0.18em] uppercase text-paper/55">Hizmet verdiğimiz ilçeler</h2>
        <p className="mt-4 flex flex-wrap gap-2">{c.ilceler.map(t => <span key={t} className="rounded-full border border-paper/15 px-4 py-2 text-[14px] text-paper/75">{t}</span>)}<span className="rounded-full border border-paper/15 px-4 py-2 text-[14px] text-paper/50">ve tüm {c.il}</span></p>
      </Kap>
    </section>
    <Isler />
    <Surec />
    <Sss liste={c.sss} />
    <Iletisim baslik={`${c.il}’de markanızı konuşalım.`} />
    <section className="pb-24"><Kap>{diger.map(d => <a key={d.slug} href={`/${d.slug}/`} className="inline-flex items-center gap-3 text-paper/70 hover:text-accent">{d.il} sosyal medya ajansı <Ok className="w-4 h-4" /></a>)}</Kap></section>
  </>);
}

function HizmetlerSayfasi() {
  return (<>
    <section className="pt-36 md:pt-44">
      <Kap>
        <Kirinti yol={[['Ana sayfa', '/'], ['Hizmetler']]} />
        <h1 className="mt-10 font-display uppercase text-[clamp(36px,8vw,124px)] leading-[0.88]"><SplitWords text="Dijital büyüme hizmetleri." vurgu={[1]} /></h1>
        <Reveal className="mt-8 text-[18px] md:text-[20px] text-paper/70 leading-relaxed max-w-2xl" delay={0.2}>Sosyal medya yönetiminden reklam, video, web tasarım ve yapay zeka otomasyonlarına kadar markanızın dijitalde ihtiyaç duyduğu her şey tek ekipte.</Reveal>
      </Kap>
    </section>
    <Hizmetler baslikSeviye="h2" />
    <Sayilar />
    <Vakalar />
    <Cagri />
    <Iletisim />
  </>);
}

function IletisimSayfasi() {
  return (<div className="pt-24"><Iletisim baslik="Projenizi konuşalım." h1 /><Kurucular /><Sss liste={SSS.slice(0, 4)} /></div>);
}

function Kvkk() {
  return (
    <section className="pt-36 md:pt-44 pb-24">
      <Kap className="max-w-[860px]">
        <Kirinti yol={[['Ana sayfa', '/'], ['KVKK Aydınlatma Metni']]} />
        <h1 className="mt-10 font-display uppercase text-[clamp(40px,6vw,80px)] leading-[0.92]">KVKK Aydınlatma Metni</h1>
        <div className="mt-10 space-y-6 text-paper/75 leading-relaxed text-[16px] [&_h2]:font-display [&_h2]:uppercase [&_h2]:text-[24px] [&_h2]:text-paper [&_h2]:pt-4">
          <p>Bu metin, 6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) uyarınca, DK Dijital Media (“Şirket”) tarafından web sitesi iletişim formu aracılığıyla toplanan kişisel verilere ilişkin olarak sizi bilgilendirmek amacıyla hazırlanmıştır.</p>
          <h2>İşlenen veriler</h2>
          <p>İletişim formunda paylaştığınız ad soyad, e-posta adresi, telefon numarası (isteğe bağlı), ilgilendiğiniz hizmet ve mesajınızın içeriği.</p>
          <h2>İşleme amacı ve hukuki sebep</h2>
          <p>Verileriniz yalnızca talebinize dönüş yapmak, teklif hazırlamak ve sizinle iletişim kurmak amacıyla; KVKK m.5/2-c (bir sözleşmenin kurulması için gerekli olması) ve açık rızanız hukuki sebeplerine dayanarak işlenir.</p>
          <h2>Aktarım</h2>
          <p>Form verileri, hizmet aldığımız bulut veritabanı sağlayıcısının sunucularında saklanır. Verileriniz bunun dışında üçüncü kişilerle paylaşılmaz, pazarlama listelerine eklenmez.</p>
          <h2>Saklama süresi</h2>
          <p>Verileriniz, talebiniz sonuçlandıktan sonra makul bir süre ve ilgili mevzuatın öngördüğü süreler boyunca saklanır, ardından silinir.</p>
          <h2>Haklarınız</h2>
          <p>KVKK m.11 kapsamında verilerinizin işlenip işlenmediğini öğrenme, düzeltilmesini veya silinmesini isteme ve işlemeye itiraz etme haklarına sahipsiniz. Talepleriniz için <a className="underline" href={`mailto:${SITE.eposta}`}>{SITE.eposta}</a> adresine yazabilirsiniz.</p>
        </div>
      </Kap>
    </section>
  );
}

function Gizlilik() {
  return (
    <section className="pt-36 md:pt-44 pb-24">
      <Kap className="max-w-[860px]">
        <Kirinti yol={[['Ana sayfa', '/'], ['Gizlilik Politikası']]} />
        <h1 className="mt-10 font-display uppercase text-[clamp(40px,6vw,80px)] leading-[0.92]">Gizlilik Politikası</h1>
        <div className="mt-10 space-y-6 text-paper/75 leading-relaxed text-[16px] [&_h2]:font-display [&_h2]:uppercase [&_h2]:text-[24px] [&_h2]:text-paper [&_h2]:pt-4">
          <p>Bu politika, DK Dijital Media’nın web sitesi ve Instagram hesabı (@dkdijitalmedia) üzerinden çalışan mesaj otomasyonu kapsamında hangi bilgileri, hangi amaçla kullandığını açıklar. Web sitesi iletişim formu için ayrıca <a className="underline" href="/kvkk/">KVKK Aydınlatma Metni</a>’ni inceleyebilirsiniz.</p>
          <h2>Instagram mesaj otomasyonu</h2>
          <p>Instagram gönderilerimizin altına belirli bir anahtar kelimeyle (ör. “analiz”) yorum yazdığınızda, sistemimiz Instagram’ın resmi programlama arayüzü aracılığıyla şu bilgileri alır: Instagram kullanıcı adınız, kullanıcı kimliğiniz, yorumunuzun metni ve yorumun yapıldığı gönderi.</p>
          <p>Bu bilgiler yalnızca şu amaçlarla kullanılır: talep ettiğiniz bilgiyi size Instagram mesajı olarak göndermek, yorumunuza kısa bir cevap yazmak ve ekibimize yeni bir talep geldiğini bildirmek. Bildirim, ekibimizin kullandığı Telegram sohbetine iletilir.</p>
          <p>Instagram şifreniz, mesaj geçmişiniz veya hesabınızdaki diğer bilgiler alınmaz. Bilgileriniz reklam amacıyla kullanılmaz, satılmaz ve üçüncü kişilerle paylaşılmaz.</p>
          <h2>Saklama süresi</h2>
          <p>Otomasyon sunucusu bilgilerinizi kalıcı olarak saklamaz. Ekibimize iletilen bildirim, talebiniz sonuçlandıktan sonra makul bir süre içinde silinir.</p>
          <h2 id="veri-silme">Veri silme talimatları</h2>
          <p>Hakkınızda tuttuğumuz bilgilerin silinmesini istiyorsanız <a className="underline" href={`mailto:${SITE.eposta}`}>{SITE.eposta}</a> adresine Instagram kullanıcı adınızla birlikte “veri silme talebi” konulu bir e-posta gönderin. Talebiniz en geç 30 gün içinde yerine getirilir ve size bilgi verilir.</p>
          <h2>İletişim</h2>
          <p>Gizlilikle ilgili sorularınız için <a className="underline" href={`mailto:${SITE.eposta}`}>{SITE.eposta}</a> adresine yazabilirsiniz.</p>
        </div>
      </Kap>
    </section>
  );
}

function Bulunamadi() {
  return (
    <section className="min-h-[100svh] grid place-items-center text-center px-5">
      <div>
        <p className="font-mono text-[13px] tracking-[0.2em] text-accent">404</p>
        <h1 className="mt-4 font-display uppercase text-[clamp(48px,9vw,140px)] leading-[0.88]">Bu sayfa<br />akıp gitti.</h1>
        <p className="mt-6 text-paper/60">Aradığınız sayfa taşınmış ya da hiç var olmamış olabilir.</p>
        <div className="mt-10"><Buton href="/">Ana sayfaya dönün</Buton></div>
      </div>
    </section>
  );
}

export default function App({ sayfa }) {
  let ic;
  if (sayfa.tip === 'ana') ic = <AnaSayfa />;
  else if (sayfa.tip === 'hizmet') ic = <HizmetSayfasi slug={sayfa.slug} />;
  else if (sayfa.tip === 'analiz') ic = <AnalizSayfasi />;
  else if (sayfa.tip === 'blog') ic = <BlogListe />;
  else if (sayfa.tip === 'yazi') ic = <BlogYazi slug={sayfa.slug} />;
  else if (sayfa.tip === 'sehir') ic = <SehirSayfasi slug={sayfa.slug} />;
  else if (sayfa.tip === 'hizmetler') ic = <HizmetlerSayfasi />;
  else if (sayfa.tip === 'iletisim') ic = <IletisimSayfasi />;
  else if (sayfa.tip === 'gizlilik') ic = <Gizlilik />;
  else if (sayfa.tip === 'kvkk') ic = <Kvkk />;
  else ic = <Bulunamadi />;
  return (
    <MotionConfig reducedMotion="user">
      <Aurora />
      <Ilerleme />
      <Imlec />
      <Nav />
      <main id="icerik">{ic}</main>
      <Footer />
    </MotionConfig>
  );
}
