import SiteShell from '../components/portfolio/SiteShell';
import HomeSections from '../components/portfolio/HomeSections';
import { getProjects } from '../content/projects.mjs';
import { getProfile } from '../content/profile.mjs';
export default function Home({ locale, projects }) {
  const profile = getProfile(locale);
  return <SiteShell locale={locale} title={profile.name + ' — ' + profile.role} description={profile.summary}><HomeSections locale={locale} projects={projects} /></SiteShell>;
}
export function getStaticProps({ locale }) { return { props: { locale, projects: getProjects(locale) } }; }
