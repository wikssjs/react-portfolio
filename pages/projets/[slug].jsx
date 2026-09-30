import SiteShell from '../../components/portfolio/SiteShell';
import CaseStudy from '../../components/portfolio/CaseStudy';
import { getProject, getProjects } from '../../content/projects.mjs';
import { locales } from '../../content/profile.mjs';
export default function ProjectPage({ project, nextProject, locale }) {
  return <SiteShell locale={locale} title={`${project.title} — James Bell`} description={project.summary}><CaseStudy project={project} nextProject={nextProject} locale={locale} /></SiteShell>;
}
export function getStaticPaths() {
  return { paths: locales.flatMap(locale=>getProjects(locale).map(p=>({params:{slug:p.slug},locale}))), fallback:false };
}
export function getStaticProps({ params, locale }) {
  const project=getProject(params.slug,locale);
  if(!project) return {notFound:true};
  const projects=getProjects(locale), index=projects.findIndex(p=>p.slug===project.slug);
  return {props:{project,nextProject:projects[(index+1)%projects.length],locale}};
}
