import { useRouter } from 'next/router';
import Link from 'next/link';
import SiteShell from '../components/portfolio/SiteShell';
import ArrowIcon from '../components/portfolio/ArrowIcon';
import { getCopy } from '../content/copy.mjs';
import s from '../styles/Portfolio.module.css';
export default function NotFound(){
  const {locale}=useRouter(),c=getCopy(locale);
  return <SiteShell locale={locale} title={`404 — James Bell`} description={c.notFound} noindex><section className={s.section}><p className={s.eyebrow}>404</p><h1>{c.notFound}</h1><div className={s.actions}><Link href="/" locale={locale} className={s.button}>{c.home} <span aria-hidden="true"><ArrowIcon /></span></Link></div></section></SiteShell>;
}
