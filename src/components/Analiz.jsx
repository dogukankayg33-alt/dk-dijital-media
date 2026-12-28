import React from 'react';
import { SITE, ANALIZ } from '../data.js';
import { Reveal, SplitWords, Etiket, Buton, Ok } from './ui.jsx';
import { Kap, Sss } from './Bolumler.jsx';

export const waAnaliz = () => `${SITE.whatsapp}?text=${encodeURIComponent(ANALIZ.waMesaj)}`;

export function AnalizSayfasi() {
  const wa = waAnaliz();
  const toplam = ANALIZ.basliklar.reduce((t, b) => t + b.maddeler.length, 0);
  return (<>
    <section className="relative pt-36 md:pt-44 pb-16 md:pb-24">
      <Kap className="grid lg:grid-cols-12 gap-12 items-end">
        <div className="lg:col-span-8">
          <nav aria-label="Konum" className="font-mono text-[12px] tracking-[0.12em] uppercase text-paper/55"><a href="/" className="hover:text-paper">Ana sayfa</a> / <span className="text-paper/80">Ücretsiz analiz</span></nav>
          <p className="mt-10 font-mono text-[13px] tracking-[0.18em] text-accent">ÜCRETSİZ · {ANALIZ.sureIsGunu} İŞ GÜNÜNDE</p>
          <h1 className="mt-4 font-display uppercase text-[clamp(36px,7vw,112px)] leading-[0.88]"><SplitWords text="Dijital görünürlük analizi." vurgu={[1]} /></h1>
          <Reveal className="mt-8 text-[18px] md:text-[20px] text-paper/70 leading-relaxed max-w-2xl" delay={0.2}>Instagram profilinizi, Google’daki görünümünüzü ve web sitenizi {toplam} maddede inceliyor; size müşteri kaybettiren eksikleri ve bu hafta yapabileceğiniz hızlı önerileri tek sayfalık bir raporla WhatsApp’tan gönderiyoruz.</Reveal>
          <Reveal className="mt-10 flex flex-wrap gap-3" delay={0.3}>
            <Buton href={wa} target="_blank" rel="noopener">WhatsApp’tan analiz isteyin</Buton>
            <Buton href="#neye-bakiyoruz" tur="cizgi">Neye bakıyoruz?</Buton>
          </Reveal>
        </div>
        <Reveal className="lg:col-span-4 rounded-3xl border border-paper/10 p-7 space-y-4" delay={0.35}>
          {[['Ücret', 'Yok, taahhüt de yok'], ['Teslim', `En geç ${ANALIZ.sureIsGunu} iş günü`], ['Kanal', 'WhatsApp, PDF rapor'], ['Gereken', 'İşletme adı + Instagram hesabı']].map(([a, b]) => (
            <p key={a} className="flex justify-between gap-4 border-b border-paper/10 pb-4 last:border-0 last:pb-0"><span className="font-mono text-[12px] tracking-[0.14em] uppercase text-paper/50">{a}</span><span className="text-right">{b}</span></p>))}
        </Reveal>
      </Kap>
    </section>

    <section id="neye-bakiyoruz" className="py-20 md:py-28 border-t border-paper/10" aria-labelledby="madde-baslik">
      <Kap>
        <Etiket>Kontrol listesi</Etiket>
        <h2 id="madde-baslik" className="mt-5 font-display uppercase text-[clamp(32px,4.6vw,64px)] leading-[0.92]">6 başlıkta {toplam} madde</h2>
        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {ANALIZ.basliklar.map((b, i) => (
            <Reveal key={b.no} delay={i * 0.04} className="rounded-3xl border border-paper/10 p-7">
              <p className="font-mono text-[13px] text-accent">{b.no}</p>
              <h3 className="mt-3 font-display uppercase text-[24px] leading-none">{b.ad}</h3>
              <ul className="mt-5 space-y-3 text-paper/65 text-[15px] leading-relaxed">{b.maddeler.map(m => <li key={m} className="flex gap-3"><span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />{m}</li>)}</ul>
            </Reveal>
          ))}
        </div>
      </Kap>
    </section>

    <section className="py-20 md:py-28 border-t border-paper/10" aria-labelledby="teslim-baslik">
      <Kap className="grid md:grid-cols-12 gap-10">
        <div className="md:col-span-5">
          <Etiket>Rapor</Etiket>
          <h2 id="teslim-baslik" className="mt-5 font-display uppercase text-[clamp(32px,4.6vw,64px)] leading-[0.92]">Elinize ne geçecek?</h2>
          <ul className="mt-8 space-y-4 text-[17px]">{ANALIZ.teslim.map(t => <li key={t} className="flex gap-3"><Ok className="w-5 h-5 mt-1 text-accent shrink-0" />{t}</li>)}</ul>
        </div>
        <ol className="md:col-span-7">
          {ANALIZ.adimlar.map(([b, m], i) => (
            <Reveal as="li" key={b} delay={i * 0.04} className="grid grid-cols-12 gap-4 py-7 border-b border-paper/10 first:border-t">
              <span className="col-span-2 font-mono text-[13px] text-accent pt-1.5">{String(i + 1).padStart(2, '0')}</span>
              <div className="col-span-10"><h3 className="font-display uppercase text-[22px] md:text-[28px] leading-none">{b}</h3><p className="mt-3 text-paper/65 leading-relaxed">{m}</p></div>
            </Reveal>
          ))}
        </ol>
      </Kap>
    </section>

    <section className="py-20 md:py-24">
      <Kap className="rounded-[32px] border border-accent/40 bg-accent/[0.06] px-7 py-12 md:px-14 md:py-16 grid md:grid-cols-12 gap-8 items-center">
        <div className="md:col-span-8">
          <h2 className="font-display uppercase text-[clamp(30px,4.4vw,60px)] leading-[0.92]">İşletmeniz akışta ne kadar görünüyor?</h2>
          <p className="mt-4 text-paper/70 text-[17px]">Şifre ya da erişim istemiyoruz; analiz yalnızca herkese açık bilgilerle yapılır. Günde {ANALIZ.gunlukKapasite} analiz hazırlıyoruz, talepler geliş sırasıyla ilerler.</p>
        </div>
        <div className="md:col-span-4 md:justify-self-end"><Buton href={wa} target="_blank" rel="noopener">WhatsApp’tan yazın</Buton></div>
      </Kap>
    </section>
    <Sss liste={ANALIZ.sss} />
  </>);
}
