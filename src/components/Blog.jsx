import React from 'react';
import { YAZILAR } from '../blog.js';
import { Reveal, SplitWords, Etiket, Ok } from './ui.jsx';
import { Kap, Iletisim } from './Bolumler.jsx';

const AYLAR = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
export const tarihYaz = t => { const [y, a, g] = t.split('-').map(Number); return `${g} ${AYLAR[a - 1]} ${y}`; };

// **kalın** ve [metin](/yol/) desteği
function Satir({ t }) {
  const parca = [];
  const re = /\*\*(.+?)\*\*|\[(.+?)\]\((.+?)\)/g;
  let son = 0, m, i = 0;
  while ((m = re.exec(t))) {
    if (m.index > son) parca.push(t.slice(son, m.index));
    if (m[1]) parca.push(<strong key={i++} className="text-paper font-semibold">{m[1]}</strong>);
    else parca.push(<a key={i++} href={m[3]} className="text-accent underline underline-offset-4 decoration-accent/40 hover:decoration-accent">{m[2]}</a>);
    son = re.lastIndex;
  }
  if (son < t.length) parca.push(t.slice(son));
  return <>{parca}</>;
}

function Kirinti({ yol }) {
  return (
    <nav aria-label="Konum" className="font-mono text-[12px] tracking-[0.12em] uppercase text-paper/55">
      <ol className="flex flex-wrap gap-2">{yol.map(([ad, href], i) => (
        <li key={i} className="flex gap-2">{href ? <a href={href} className="hover:text-paper">{ad}</a> : <span aria-current="page" className="text-paper/80">{ad}</span>}{i < yol.length - 1 && <span aria-hidden="true">/</span>}</li>))}
      </ol>
    </nav>
  );
}

function Kart({ y }) {
  return (
    <a href={`/blog/${y.slug}/`} className="group flex flex-col h-full rounded-3xl border border-paper/10 p-7 md:p-8 hover:border-accent transition-colors">
      <span className="font-mono text-[12px] tracking-[0.16em] uppercase text-accent">{y.etiket}</span>
      <h2 className="mt-4 font-display uppercase text-[24px] md:text-[28px] leading-[1.02]">{y.baslik}</h2>
      <p className="mt-4 text-paper/60 leading-relaxed flex-1">{y.ozet}</p>
      <span className="mt-6 flex items-center justify-between text-[14px] text-paper/50"><span>{tarihYaz(y.tarih)} · {y.okuma} dk okuma</span><Ok className="w-4 h-4 group-hover:text-accent group-hover:rotate-45 transition-all" /></span>
    </a>
  );
}

export function BlogListe() {
  const sirali = [...YAZILAR].sort((a, b) => b.tarih.localeCompare(a.tarih));
  return (<>
    <section className="pt-36 md:pt-44 pb-16">
      <Kap>
        <Kirinti yol={[['Ana sayfa', '/'], ['Blog']]} />
        <h1 className="mt-10 font-display uppercase text-[clamp(40px,8vw,124px)] leading-[0.88]"><SplitWords text="Blog: akışta kalmanın notları." vurgu={[0]} /></h1>
        <Reveal className="mt-8 text-[18px] md:text-[20px] text-paper/70 leading-relaxed max-w-2xl" delay={0.2}>Sosyal medya, reklam, yerel SEO ve yapay zeka otomasyonları üzerine işletme sahipleri için sade, uygulanabilir rehberler.</Reveal>
      </Kap>
    </section>
    <section className="pb-24"><Kap><ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">{sirali.map(y => <li key={y.slug}><Kart y={y} /></li>)}</ul></Kap></section>
    <Iletisim baslik="Sorunuz mu var? Yazın." />
  </>);
}

export function BlogYazi({ slug }) {
  const y = YAZILAR.find(x => x.slug === slug);
  const diger = YAZILAR.filter(x => x.slug !== slug).slice(0, 2);
  return (<>
    <article className="pt-36 md:pt-44 pb-16">
      <Kap className="max-w-[820px]">
        <Kirinti yol={[['Ana sayfa', '/'], ['Blog', '/blog/'], [y.etiket]]} />
        <p className="mt-10 font-mono text-[13px] tracking-[0.16em] uppercase text-accent">{y.etiket}</p>
        <h1 className="mt-4 font-display uppercase text-[clamp(32px,5vw,64px)] leading-[0.95]">{y.baslik}</h1>
        <p className="mt-6 text-paper/55 text-[15px]"><time dateTime={y.tarih}>{tarihYaz(y.tarih)}</time> · {y.okuma} dk okuma · DK Dijital Media</p>
        <p className="mt-8 text-[20px] md:text-[22px] text-paper/80 leading-relaxed border-l-2 border-accent pl-5">{y.ozet}</p>
        <div className="mt-12 text-[17px] md:text-[18px] text-paper/75 leading-[1.75] space-y-6">
          {y.govde.map(([tur, ic], i) => {
            if (tur === 'h2') return <h2 key={i} className="pt-6 font-display uppercase text-[26px] md:text-[32px] leading-[1.05] text-paper">{ic}</h2>;
            if (tur === 'ul' || tur === 'ol') { const L = tur; return <L key={i} className={`${tur === 'ul' ? 'list-disc' : 'list-decimal'} pl-6 space-y-3 marker:text-accent`}>{ic.map((m, j) => <li key={j}><Satir t={m} /></li>)}</L>; }
            if (tur === 'not') return <aside key={i} className="rounded-2xl border border-accent/40 bg-accent/[0.06] px-6 py-5 text-paper/85"><Satir t={ic} /></aside>;
            return <p key={i}><Satir t={ic} /></p>;
          })}
        </div>
      </Kap>
    </article>
    {diger.length > 0 && (
      <section className="pb-20" aria-labelledby="diger-yazi">
        <Kap><Etiket>Diğer yazılar</Etiket><h2 id="diger-yazi" className="sr-only">Diğer yazılar</h2>
          <ul className="mt-8 grid md:grid-cols-2 gap-4">{diger.map(d => <li key={d.slug}><Kart y={d} /></li>)}</ul></Kap>
      </section>
    )}
    <Iletisim baslik="İşletmeniz için konuşalım." />
  </>);
}
