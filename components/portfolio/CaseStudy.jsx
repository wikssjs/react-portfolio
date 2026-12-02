import Link from 'next/link';
import Image from 'next/image';
import ArrowIcon from './ArrowIcon';
import { getCopy } from '../../content/copy.mjs';
import s from '../../styles/CaseStudy.module.css';
import shared from '../../styles/Portfolio.module.css';
export default function CaseStudy({ project:p, nextProject, locale }) {
  const c=getCopy(locale);
  return <article className={s.case}>
    <Link href="/#projets" locale={locale} className={shared.textLink}><ArrowIcon direction="left" /> {c.back}</Link>
    <header className={s.heading}><p className={shared.eyebrow}>{p.category} / {locale==='fr'?'PROJET PERSONNEL':'PERSONAL PROJECT'}</p><h1>{p.title}<span aria-hidden="true">.</span></h1><p className={s.lede}>{p.summary}</p><a className={shared.button} href={p.liveUrl} target="_blank" rel="noreferrer">{c.live} <span aria-hidden="true"><ArrowIcon /></span></a></header>
    <div className={s.capture}><div className={s.browser}><span aria-hidden="true">● ● ●</span><span>{new URL(p.liveUrl).hostname}</span><ArrowIcon /></div><Image src={p.image} alt={`${c.screenshot} ${p.title}`} width={1440} height={1000} priority unoptimized /></div>
    <div className={s.details}><aside><div><p className={shared.eyebrow}>{c.role}</p><p>{p.role}</p></div><div><p className={shared.eyebrow}>{c.stack}</p><ul>{p.stack.map(t=><li key={t}>{t}</li>)}</ul></div></aside><div className={s.narrative}>
      <section data-case-section><p className={shared.eyebrow}>01 / {locale==='fr'?'CONTEXTE':'CONTEXT'}</p><h2>{c.challenge}</h2><p>{p.challenge}</p></section>
      <section data-case-section><p className={shared.eyebrow}>02 / {locale==='fr'?'RÉALISATION':'IMPLEMENTATION'}</p><h2>{c.implementation}</h2><ul>{p.implementation.map((text,i)=><li key={text}><span aria-hidden="true">0{i+1}</span>{text}</li>)}</ul></section>
      <section data-case-section><p className={shared.eyebrow}>03 / {locale==='fr'?'RECUL':'PERSPECTIVE'}</p><h2>{c.tradeoffs}</h2><p>{p.tradeoffs}</p></section>
    </div></div>
    <Link className={s.next} href={`/projets/${nextProject.slug}`} locale={locale}><div><p className={shared.eyebrow}>{c.next}</p><h2>{nextProject.title}</h2></div><span aria-hidden="true"><ArrowIcon /></span></Link>
  </article>;
}
