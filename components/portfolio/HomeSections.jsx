import Link from 'next/link';
import Image from 'next/image';
import { getCopy } from '../../content/copy.mjs';
import { getProfile } from '../../content/profile.mjs';
import ProjectShowcase from './ProjectShowcase';
import ArrowIcon from './ArrowIcon';
import s from '../../styles/Portfolio.module.css';
export default function HomeSections({ locale, projects }) {
  const c=getCopy(locale), profile=getProfile(locale);
  return <>
    <section className={s.hero}>
      <div className={s.heroContent}><p className={s.eyebrow}><span className={s.dot} />{c.eyebrow}</p><h1>{c.hero.map((line,i)=><span key={line} className={i===2?s.accent:''}>{line}</span>)}</h1><p className={s.heroIntro}>{c.intro}</p><div className={s.actions}><a className={s.button} href="#projets">{c.seeProjects}<span aria-hidden="true"><ArrowIcon /></span></a><a className={s.textLink} href="#contact">{c.talk} <ArrowIcon /></a></div></div>
      <ProjectShowcase projects={projects} locale={locale} />
      <div className={s.heroBottom}><span>DESIGN / FRONT-END / BACK-END</span><span>{c.current} <ArrowIcon direction="down" /></span></div>
    </section>
    <section id="projets" className={s.section}>
      <div className={s.sectionHeading}><div><p className={s.eyebrow}>01 / {c.selected}</p><h2>{c.projectsHeading}</h2></div><p>{c.projectIntro}</p></div>
      <div className={s.projectGrid}>{projects.filter(p=>p.featured).map((p,i)=><article key={p.slug} className={`${s.project} ${i<2?s.projectLarge:''}`}>
        <Link href={`/projets/${p.slug}`} locale={locale} data-project-link className={s.projectImage} aria-label={`${c.case} — ${p.title}`}><div className={s.imageTop}><span>0{i+1}</span><span>{p.category}</span><span aria-hidden="true"><ArrowIcon /></span></div><Image src={p.image} alt={`${c.screenshot} ${p.title}`} width={1440} height={1000} unoptimized /></Link>
        <div className={s.projectInfo}><div><p className={s.tags}>{p.stack.join(' / ')}</p><h3>{p.title}</h3></div><p>{p.summary}</p></div>
      </article>)}</div>
      <div className={s.secondary}>{projects.filter(p=>!p.featured).map((p,i)=><Link href={`/projets/${p.slug}`} locale={locale} key={p.slug} data-project-link><span className={s.number}>0{i+5}</span><div><h3>{p.title}</h3><p>{p.summary}</p></div><span className={s.secondaryType}>{p.category}</span><span className={s.arrow} aria-hidden="true"><ArrowIcon /></span></Link>)}</div>
    </section>
    <section id="a-propos" className={`${s.section} ${s.about}`}><div><p className={s.eyebrow}>02 / {c.aboutLabel}</p><h2>{c.aboutHeading}</h2><p className={s.aboutText}>{c.aboutText}</p><a className={s.textLink} href={profile.cvHref} download>{c.cv} <ArrowIcon direction="down" /></a></div><div className={s.identity}><span className={s.identityMark} aria-hidden="true">jb.</span><p className={s.eyebrow}>JAMES BELL</p><h3>{profile.role}</h3><p>{profile.summary}</p><div className={s.education}>{profile.education}</div><div className={s.skillList}><span>React / Next.js</span><span>Astro / TypeScript</span><span>Python / Jinja</span><span>{locale==='fr'?'Interfaces & données':'Interfaces & data'}</span></div></div></section>
    <section id="approche" className={s.section}><p className={s.eyebrow}>03 / {c.approach}</p><h2>{c.approachHeading}</h2><div className={s.steps}>{c.steps.map(([title,text],i)=><article key={title}><span className={s.number}>0{i+1}</span><h3>{title}</h3><p>{text}</p></article>)}</div></section>
    <section id="contact" className={s.contact}><div><p className={s.eyebrow}>04 / {c.contactLabel}</p><h2>{c.contactHeading}</h2><p>{c.contactText}</p><div className={s.actions}><a className={s.button} href={`mailto:${profile.email}`}>{c.email}<span aria-hidden="true"><ArrowIcon /></span></a><a className={s.textLink} href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowIcon /></a><a className={s.textLink} href={profile.cvHref} download>{c.cv} <ArrowIcon direction="down" /></a></div><a className={s.email} href={`mailto:${profile.email}`}>{profile.email}</a></div><span className={s.contactGlyph} aria-hidden="true"><ArrowIcon /></span></section>
  </>;
}
