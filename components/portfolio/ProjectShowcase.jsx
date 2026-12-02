import Link from 'next/link';
import Image from 'next/image';
import ArrowIcon from './ArrowIcon';
import { getCopy } from '../../content/copy.mjs';
import s from '../../styles/Portfolio.module.css';
export default function ProjectShowcase({ projects, locale }) {
  const c = getCopy(locale);
  function tilt(e) {
    if (!window.matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)').matches) return;
    const box=e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--tilt-x',`${(e.clientY-box.top-box.height/2)/box.height*-7}deg`);
    e.currentTarget.style.setProperty('--tilt-y',`${(e.clientX-box.left-box.width/2)/box.width*7}deg`);
  }
  return <div className={s.showcaseWrap}>
    <div className={s.orbit} aria-hidden="true" />
    <div data-showcase className={s.showcase} onPointerMove={tilt} onPointerLeave={e=>{e.currentTarget.style.setProperty('--tilt-x','0deg');e.currentTarget.style.setProperty('--tilt-y','0deg');}}>
      {projects.slice(0,2).map((p,i)=><Link href={`/projets/${p.slug}`} locale={locale} key={p.slug} className={s.sceneCard} aria-label={`${c.case} — ${p.title}`}>
        <div className={s.windowBar}><span aria-hidden="true">● ● ●</span><span>{new URL(p.liveUrl).hostname}</span><ArrowIcon /></div>
        <Image src={p.image} alt={`${c.screenshot} ${p.title}`} width={1440} height={1000} priority={i===0} unoptimized />
        <div className={s.sceneCaption}><span>{p.title}</span><span>{c.case} <ArrowIcon /></span></div>
      </Link>)}
    </div>
    <p className={s.sceneLabel}><span className={s.dot} />{c.showcase}</p>
  </div>;
}
