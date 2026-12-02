import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useRef, useState } from 'react';
import ArrowIcon from './ArrowIcon';
import { getProfile } from '../../content/profile.mjs';
import { getCopy } from '../../content/copy.mjs';
import { getPageSeo, getSiteUrl } from '../../lib/site-url.mjs';
import s from '../../styles/Portfolio.module.css';

export default function SiteShell({ locale='fr', title, description, children, noindex=false }) {
  const router = useRouter();
  const c = getCopy(locale), profile = getProfile(locale);
  const [open, setOpen] = useState(false);
  const trigger = useRef(null);
  const home = locale === 'en' ? '/en' : '/';
  const languagePath = router.asPath.split('#')[0].split('?')[0];
  const origin=getSiteUrl(), seo=getPageSeo(locale,languagePath,origin);
  const links = [['projets',c.projects],['approche',c.approach],['a-propos',c.about],['contact',c.contact]];
  const closeMenu = () => { setOpen(false); };
  return <>
    <Head><title>{title}</title><meta name="description" content={description} /><meta name="viewport" content="width=device-width, initial-scale=1" /><link rel="icon" href="/icon.svg" type="image/svg+xml" />
      <meta name="robots" content={noindex?'noindex, nofollow':seo.robots} />
      <meta property="og:title" content={title} /><meta property="og:description" content={description} /><meta property="og:type" content="website" /><meta property="og:site_name" content="James Bell" /><meta property="og:locale" content={locale==='en'?'en_CA':'fr_CA'} /><meta name="twitter:card" content="summary_large_image" />
      {origin && <><meta property="og:image" content={`${origin}/social-card.png`} /><meta property="og:image:width" content="1200" /><meta property="og:image:height" content="630" /></>}
      {!noindex && seo.canonical && <><link rel="canonical" href={seo.canonical} /><meta property="og:url" content={seo.canonical} />{Object.entries(seo.alternates).map(([lang,url])=><link key={lang} rel="alternate" hrefLang={lang} href={url} />)}<link rel="alternate" hrefLang="x-default" href={seo.alternates.fr} /></>}
    </Head>
    <a href="#main" className={s.skip}>{c.skip}</a>
    <header className={s.header} onKeyDown={e=>{ if(e.key==='Escape' && open){closeMenu(); trigger.current?.focus();} }}>
      <Link href="/" locale={locale} className={s.brand} aria-label={locale==='fr'?'James Bell — accueil':'James Bell — home'}>james bell<span aria-hidden="true">.</span></Link>
      <button ref={trigger} className={s.menuButton} aria-expanded={open} aria-controls="main-nav" onClick={()=>setOpen(!open)}>{c.menu} <span aria-hidden="true">{open?'−':'+'}</span></button>
      <nav id="main-nav" aria-label={locale==='fr'?'Navigation principale':'Main navigation'} className={`${s.nav} ${open?s.navOpen:''}`}>
        {links.map(([id,label])=><a key={id} href={`${home}#${id}`} onClick={closeMenu}>{label}</a>)}
      </nav>
      <div className={s.navActions}>
        <Link href={languagePath} locale={locale==='fr'?'en':'fr'} hrefLang={locale==='fr'?'en':'fr'} aria-label={locale==='fr'?'Switch to English':'Passer en français'} onClick={closeMenu}>{locale==='fr'?'EN':'FR'}</Link>
        <a className={s.cvSmall} href={profile.cvHref} download>{c.cv} <ArrowIcon direction="down" /></a>
      </div>
    </header>
    <noscript><style>{`#main-nav{display:flex!important;position:static!important;flex-wrap:wrap}`}</style></noscript>
    <main id="main" tabIndex={-1}>{children}</main>
    <footer className={s.footer}><Link href="/" locale={locale} className={s.brand}>james bell<span aria-hidden="true">.</span></Link><p>© {new Date().getFullYear()} · {c.rights}</p><div><a href={profile.github} target="_blank" rel="noreferrer">GitHub <ArrowIcon /></a><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowIcon /></a></div></footer>
  </>;
}
