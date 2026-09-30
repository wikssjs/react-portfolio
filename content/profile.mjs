export const locales = ['fr', 'en'];
export function getProfile(locale = 'fr') {
  const en = locale === 'en';
  return { name: 'James Bell', role: en ? 'Full-stack developer' : 'Développeur full-stack',
    summary: en ? 'I build useful web products, from the first interface to the systems that keep them running.' : 'Je construis des produits web utiles, de la première interface aux systèmes qui les font fonctionner.',
    education: en ? 'Computer programming · Collège La Cité · 2023' : 'Programmation informatique · Collège La Cité · 2023',
    email: 'belljamesp@gmail.com', github: 'https://github.com/wikssjs', linkedin: 'https://www.linkedin.com/in/james-bell-b9b1b9237/',
    cvHref: en ? '/james-cv-2025-EN.pdf' : '/James-cv-2025.pdf' };
}
