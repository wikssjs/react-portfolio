# Active application shell

All routes use pages/_app.jsx → LocaleProvider → Layout → Navbar + main children + Footer. Layout handles scroll reset and back-to-top. Navbar/Footer use section anchors. _app injects styled-jsx globals plus AOS, metadata and library styles. Full sources follow.

## pages/_app.jsx

```jsx
import '../styles/globals.css';
import { useRouter } from 'next/router';
import { useState, useEffect } from 'react';
import Head from 'next/head';
import { Analytics } from '@vercel/analytics/react';
import "normalize.css/normalize.css";
import "bootstrap/dist/css/bootstrap.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "animate.css";
import AOS from 'aos';
import 'aos/dist/aos.css';
import {
  Roboto_Flex,
  Playfair_Display,
  Cormorant_Garamond,
} from "@next/font/google";
import Layout from "../component/Layout";
import { LocaleProvider } from '../component/LocalProvider';

const roboto = Roboto_Flex({ subsets: ["latin"] });
const playFair = Playfair_Display({ subsets: ["latin"] });
const garamond = Cormorant_Garamond({ subsets: ["latin"], weight: ["400"] });

export default function App({ Component, pageProps }) {
  const router = useRouter();
  const [dark, setDark] = useState(false);
  
  // SEO metadata
  const baseUrl = "https://www.jameswikss.ca"; // URL réelle du site
  const currentUrl = `${baseUrl}${router.asPath}`;
  const siteName = "James Bell - Portfolio";
  const siteDescription = "Portfolio de James Bell, développeur web full-stack spécialisé en React, Next.js et Node.js. Découvrez mes projets et compétences en développement web.";
  const siteImage = `${baseUrl}/images/portfolio-preview.jpg`;

  // Initialiser AOS avec des paramètres améliorés
  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: 'ease-out',
      once: true,
      offset: 100,
      delay: 0,
      anchorPlacement: 'top-bottom',
      disable: false,
      throttleDelay: 99,
      debounceDelay: 50
    });

    // Réinitialiser AOS après un court délai pour s'assurer que tout est chargé
    setTimeout(() => {
      AOS.refresh();
    }, 100);
  }, []);
  
  // Réinitialiser AOS lors des changements de route
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.addEventListener('load', () => {
        setTimeout(() => {
          AOS.refresh();
        }, 100);
      });
    }
    
    router.events.on('routeChangeComplete', () => {
      setTimeout(() => {
        AOS.refresh();
      }, 100);
    });
    
    return () => {
      router.events.off('routeChangeComplete', () => {
        AOS.refresh();
      });
    };
  }, [router.events]);

  const setDarkMode = () => {
    setDark(dark);
  };

  // Données structurées JSON-LD pour le SEO
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "James Bell",
    "url": baseUrl,
    "image": `${baseUrl}/images/james-bell.jpg`,
    "jobTitle": "Développeur Web Full-Stack",
    "worksFor": {
      "@type": "Organization",
      "name": "Freelance"
    },
    "sameAs": [
      "https://github.com/jamesbell", // Mettre à jour avec vos liens réels
      "https://linkedin.com/in/jamesbell",
      "https://twitter.com/jamesbell"
    ],
    "knowsAbout": ["React", "Next.js", "Node.js", "JavaScript", "CSS", "HTML"]
  };

  return (
    <>
      <Head>
        <title>James Bell - Portfolio</title>
        <meta name="description" content={siteDescription} />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        
        {/* Balises canoniques et alternatives linguistiques */}
        <link rel="canonical" href={currentUrl} />
        <link rel="alternate" href={`${baseUrl}/en${router.pathname}`} hrefLang="en" />
        <link rel="alternate" href={`${baseUrl}/fr${router.pathname}`} hrefLang="fr" />
        
        {/* Open Graph / Facebook */}
        <meta property="og:url" content={currentUrl} />
        <meta property="og:title" content="James Bell - Portfolio" />
        <meta property="og:description" content={siteDescription} />
        <meta property="og:image" content={siteImage} />
        
        {/* Twitter */}
        <meta name="twitter:url" content={currentUrl} />
        <meta name="twitter:title" content="James Bell - Portfolio" />
        <meta name="twitter:description" content={siteDescription} />
        <meta name="twitter:image" content={siteImage} />
        
        {/* Données structurées pour le SEO */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
      </Head>
      <style jsx global>
        {`
      html {
        scroll-behavior: smooth;
        font-size: 16px;
      }

      body {
        ${
          dark
            ? "background-color:#292b2c"
            : `background-color: #21D4FD;
        background-image: linear-gradient(19deg, #21D4FD 0%, #B721FF 100%)`
        }
        position: relative;
        overflow-x: hidden;
      }

      body::before {
        content: '';
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: radial-gradient(circle at 50% 50%, rgba(255, 255, 255, 0.1) 0%, rgba(0, 0, 0, 0) 70%);
        pointer-events: none;
        z-index: -1;
      }

      h1, h2, h3, h4, h5, h6 {
        font-family: ${playFair.style.fontFamily};
        font-weight: 700;
        margin-bottom: 1rem;
        color: #ffffff;
        letter-spacing: 0.5px;
      }

      h1 {
        font-size: 3.5rem;
        line-height: 1.2;
      }

      h2 {
        font-size: 2.5rem;
        position: relative;
        display: inline-block;
      }

      h2::after {
        content: '';
        position: absolute;
        bottom: -10px;
        left: 0;
        width: 50px;
        height: 3px;
        background: linear-gradient(to right, #21D4FD, #B721FF);
        transition: all 0.3s ease;
      }

      h2:hover::after {
        width: 100%;
      }

      p, li, div, .txt-type {
        font-family: ${garamond.style.fontFamily};
        font-size: 1.1rem;
        line-height: 1.8;
        color: rgba(255, 255, 255, 0.9);
      }

      .txt-type {
        color: ${dark ? "white" : "white"};
        font-weight: 500;
      }

      a {
        color: #fff;
        text-decoration: none;
        transition: all 0.3s ease;
      }

      a:hover {
        color: #21D4FD;
      }

      /* Effets de glassmorphisme */
      .glass {
        background: rgba(255, 255, 255, 0.1);
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        border: 1px solid rgba(255, 255, 255, 0.2);
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
      }

      /* Effets de néon */
      .neon-text {
        text-shadow: 0 0 5px rgba(33, 212, 253, 0.5), 0 0 10px rgba(33, 212, 253, 0.3), 0 0 15px rgba(33, 212, 253, 0.2);
      }

      .neon-border {
        box-shadow: 0 0 5px rgba(33, 212, 253, 0.5), 0 0 10px rgba(33, 212, 253, 0.3), 0 0 15px rgba(33, 212, 253, 0.2);
      }

      /* Animations */
      @keyframes float {
        0% { transform: translateY(0px); }
        50% { transform: translateY(-10px); }
        100% { transform: translateY(0px); }
      }

      .float {
        animation: float 3s ease-in-out infinite;
      }

      /* Boutons */
      .btn {
        display: inline-block;
        padding: 0.8rem 1.8rem;
        border-radius: 50px;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 1px;
        transition: all 0.3s ease;
        position: relative;
        overflow: hidden;
        z-index: 1;
        border: none;
        cursor: pointer;
        background: linear-gradient(45deg, #21D4FD, #B721FF);
        color: white;
        box-shadow: 0 4px 15px rgba(33, 212, 253, 0.4);
      }

      .btn::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        width: 0;
        height: 100%;
        background: linear-gradient(45deg, #B721FF, #21D4FD);
        transition: width 0.4s ease;
        z-index: -1;
      }

      .btn:hover {
        transform: translateY(-3px);
        box-shadow: 0 8px 25px rgba(33, 212, 253, 0.6);
      }

      .btn:hover::before {
        width: 100%;
      }

      /* Scrollbar personnalisée */
      ::-webkit-scrollbar {
        width: 10px;
      }

      ::-webkit-scrollbar-track {
        background: rgba(0, 0, 0, 0.1);
      }

      ::-webkit-scrollbar-thumb {
        background: linear-gradient(#21D4FD, #B721FF);
        border-radius: 10px;
      }

      ::-webkit-scrollbar-thumb:hover {
        background: linear-gradient(#B721FF, #21D4FD);
      }

      /* Sections */
      section {
        padding: 5rem 0;
        position: relative;
      }

      /* Utilitaires */
      .text-gradient {
        background: linear-gradient(to right, #21D4FD, #B721FF);
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
      }

      .bg-gradient {
        background: linear-gradient(45deg, #21D4FD, #B721FF);
      }

      /* Media queries */
      @media (max-width: 768px) {
        html {
          font-size: 14px;
        }
        
        h1 {
          font-size: 2.8rem;
        }
        
        h2 {
          font-size: 2.2rem;
        }
      }

      @media (max-width: 576px) {
        html {
          font-size: 12px;
        }
        
        h1 {
          font-size: 2.5rem;
        }
        
        h2 {
          font-size: 2rem;
        }
      }
    `}
      </style>
      <LocaleProvider>
        <Layout setDark={setDark} dark={dark}>
          <Component 
            {...pageProps} 
          />
          <Analytics />
        </Layout>
      </LocaleProvider>
    </>
  );
}

```

## component/Layout.jsx

```jsx
import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Navbar from './Navbar';
import Footer from './Footer';
import styles from '../styles/Layout.module.css';

/**
 * Layout de mon site web
 * @param {children, locale, changeLanguage} param0
 * @returns header, contenu de la page et mes contacts
 */
export default function Layout({ children }) {
  const router = useRouter();
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Scroll to top when route changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [router.asPath]);

  // Show/hide back to top button based on scroll position
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 500) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Fonction pour remonter en haut de la page
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div className={styles.layout}>
      <Navbar />
      <main className={styles.main}>{children}</main>
      <Footer />

      {showBackToTop && (
        <button 
          className={styles.backToTop} 
          onClick={scrollToTop}
          aria-label="Retour en haut"
        >
          <i className="bi bi-arrow-up"></i>
        </button>
      )}
    </div>
  );
}

```

## component/Navbar.jsx

```jsx
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import SafeFormattedMessage from './utils/TranslationFallback';
import { scrollToSection } from './utils/scrollUtils';
import styles from '../styles/Navbar.module.css';
import { useLocale } from './LocalProvider';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const router = useRouter();
  const [locale, setLocale] = useLocale();
  
  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };
  
  const closeMenu = () => {
    setIsOpen(false);
  };
  
  const navItems = [
    { id: 'home', labelId: 'app.nav.home', fallback: 'Home' },
    { id: 'about', labelId: 'app.nav.about', fallback: 'About' },
    { id: 'skills', labelId: 'app.nav.skills', fallback: 'Skills' },
    { id: 'projects', labelId: 'app.nav.projects', fallback: 'Projects' },
    { id: 'contact', labelId: 'app.nav.contact', fallback: 'Contact' }
  ];
  
  useEffect(() => {
    const handleScroll = () => {
      // Change navbar style on scroll
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
      
      // Detect active section
      const sections = navItems.map(item => document.getElementById(item.id));
      const scrollPosition = window.scrollY + 100;
      
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(navItems[i].id);
          break;
        }
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  // Fonction pour gérer le clic sur un lien de navigation
  const handleNavClick = (e, id) => {
    e.preventDefault();
    scrollToSection(id);
    closeMenu();
  };
  
  // Fonction pour changer la langue
  const changeLanguage = (e, newLocale) => {
    e.preventDefault();
    setLocale(newLocale);
    console.log(`Changing language to ${newLocale}`);
  };
  
  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          <span className={styles.logoText}>James Bell</span>
        </Link>
        
        <div className={styles.menuToggle} onClick={toggleMenu}>
          <div className={`${styles.hamburger} ${isOpen ? styles.active : ''}`}>
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
        
        <div className={`${styles.navMenu} ${isOpen ? styles.active : ''}`}>
          <ul className={styles.navList}>
            {navItems.map((item) => (
              <li key={item.id} className={styles.navItem}>
                <a 
                  href={`#${item.id}`} 
                  className={`${styles.navLink} ${activeSection === item.id ? styles.active : ''}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                >
                  <SafeFormattedMessage id={item.labelId} fallback={item.fallback} />
                  {activeSection === item.id && <span className={styles.activeIndicator}></span>}
                </a>
              </li>
            ))}
          </ul>
          
          <div className={styles.navButtons}>
            <a href={`${locale === 'fr' ? '/James-cv-2025.pdf' : '/James-cv-2025-EN.pdf  '}`} download className={styles.cvButton}>
              <SafeFormattedMessage id="app.nav.cv" fallback="CV" />
              <i className="bi bi-download"></i>
            </a>
            
            <div className={styles.languageToggle}>
              <a 
                href="#" 
                onClick={(e) => changeLanguage(e, 'fr')} 
                className={`${styles.languageOption} ${locale === 'fr' ? styles.active : ''}`}
              >
                FR
              </a>
              <a 
                href="#" 
                onClick={(e) => changeLanguage(e, 'en')} 
                className={`${styles.languageOption} ${locale === 'en' ? styles.active : ''}`}
              >
                EN
              </a>
            </div>
          </div>
        </div>
        
        {/* Mobile Menu */}
        <div className={`${styles.mobileMenu} ${isOpen ? styles.active : ''}`}>
          <ul className={styles.mobileNavList}>
            {navItems.map((item) => (
              <li key={item.id} className={styles.mobileNavItem}>
                <a 
                  href={`#${item.id}`} 
                  className={`${styles.mobileNavLink} ${activeSection === item.id ? styles.active : ''}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                >
                  <i className={`bi bi-${item.id === 'home' ? 'house' : item.id === 'about' ? 'person' : item.id === 'skills' ? 'gear' : item.id === 'projects' ? 'code-square' : 'envelope'}`}></i>
                  <SafeFormattedMessage id={item.labelId} fallback={item.fallback} />
                </a>
              </li>
            ))}
          </ul>
          
          <div className={styles.mobileButtons}>
            <Link href="/JamesUpdateCV.pdf" download className={styles.mobileCvButton}>
              <SafeFormattedMessage id="app.nav.cv" fallback="CV" />
              <i className="bi bi-download"></i>
            </Link>
            
            <div className={styles.mobileLanguageToggle}>
              <a 
                href="#" 
                onClick={(e) => changeLanguage(e, 'fr')} 
                className={`${styles.languageOption} ${locale === 'fr' ? styles.active : ''}`}
              >
                FR
              </a>
              <a 
                href="#" 
                onClick={(e) => changeLanguage(e, 'en')} 
                className={`${styles.languageOption} ${locale === 'en' ? styles.active : ''}`}
              >
                EN
              </a>
            </div>
          </div>
        </div>
        
        {/* Overlay for mobile menu */}
        <div className={`${styles.overlay} ${isOpen ? styles.active : ''}`} onClick={closeMenu}></div>
      </div>
    </nav>
  );
} 
```

## component/Footer.jsx

```jsx
import Link from 'next/link';
import SafeFormattedMessage from './utils/TranslationFallback';
import { scrollToSection } from './utils/scrollUtils';
import styles from '../styles/Footer.module.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  const quickLinks = [
    { href: '#home', id: 'home', labelId: 'app.nav.home', fallback: 'Home' },
    { href: '#about', id: 'about', labelId: 'app.nav.about', fallback: 'About' },
    { href: '#skills', id: 'skills', labelId: 'app.nav.skills', fallback: 'Skills' },
    { href: '#projects', id: 'projects', labelId: 'app.nav.projects', fallback: 'Projects' },
    { href: '#contact', id: 'contact', labelId: 'app.nav.contact', fallback: 'Contact' }
  ];
  
  const socialLinks = [
    { href: 'https://github.com/wikssjs', icon: 'bi-github', label: 'GitHub' },
    { href: 'https://www.linkedin.com/in/james-bell-b9b1b9237/', icon: 'bi-linkedin', label: 'LinkedIn' },
    { href: 'mailto:jamesbell@gmail.com', icon: 'bi-envelope-fill', label: 'Email' },
    { href: 'https://twitter.com/', icon: 'bi-twitter', label: 'Twitter' }
  ];
  
  // Fonction pour gérer le clic sur un lien de navigation
  const handleNavClick = (e, id) => {
    e.preventDefault();
    scrollToSection(id);
  };
  
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.footerContent}>
          <div className={styles.footerInfo} data-aos="fade-right" data-aos-delay="100">
            <div className={styles.footerLogo}>
              <Link href="/">
                <span className={styles.logo}>James Bell</span>
              </Link>
            </div>
            <p className={styles.footerText}>
              <SafeFormattedMessage id="app.footer.description" fallback="Passionate web developer, creating modern and intuitive digital experiences." />
            </p>
            <div className={styles.socialLinks}>
              {socialLinks.map((link, index) => (
                <a 
                  key={index} 
                  href={link.href} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  className={styles.socialLink}
                >
                  <i className={`bi ${link.icon}`}></i>
                </a>
              ))}
            </div>
          </div>
          
          <div className={styles.footerLinks} data-aos="fade-up" data-aos-delay="200">
            <h3 className={styles.footerTitle}>
              <SafeFormattedMessage id="app.footer.quickLinks" fallback="Quick Links" />
            </h3>
            <ul className={styles.linksList}>
              {quickLinks.map((link, index) => (
                <li key={index} className={styles.linkItem}>
                  <a 
                    href={link.href} 
                    className={styles.footerLink}
                    onClick={(e) => handleNavClick(e, link.id)}
                  >
                    <i className="bi bi-chevron-right"></i>
                    <SafeFormattedMessage id={link.labelId} fallback={link.fallback} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div className={styles.footerContact} data-aos="fade-left" data-aos-delay="300">
            <h3 className={styles.footerTitle}>
              <SafeFormattedMessage id="app.footer.contact" fallback="Contact" />
            </h3>
            <div className={styles.contactInfo}>
              <div className={styles.contactItem}>
                <i className="bi bi-geo-alt"></i>
                <span>Montréal, Québec, Canada</span>
              </div>
              <div className={styles.contactItem}>
                <i className="bi bi-envelope"></i>
                <a href="mailto:jamesbell@gmail.com">jamesbell@gmail.com</a>
              </div>
              <div className={styles.contactItem}>
                <i className="bi bi-phone"></i>
                <a href="tel:+15141234567">+1 (514) 123-4567</a>
              </div>
            </div>
          </div>
        </div>
        
        <div className={styles.footerBottom}>
          <div className={styles.copyright}>
            <p>
              &copy; {currentYear} James Bell. <SafeFormattedMessage id="app.footer.rights" fallback="All rights reserved." />
            </p>
          </div>
          <div className={styles.backToTop}>
            <a 
              href="#home" 
              className={styles.topButton}
              onClick={(e) => handleNavClick(e, 'home')}
            >
              <i className="bi bi-arrow-up"></i>
            </a>
          </div>
        </div>
      </div>
      
      <div className={styles.footerShape}></div>
    </footer>
  );
} 
```

## component/LocalProvider.jsx

```jsx
import { createContext, useContext, useEffect, useState } from "react";
import { IntlProvider } from "react-intl";
import EnglishData from '../i18n/en.json';
import FrenchData from '../i18n/fr.json';

const translations = {
    en: EnglishData,
    fr: FrenchData
}

const LocaleContext = createContext();

export function LocaleProvider({children}) {
    const [locale, setLocale] = useState('fr');

    useEffect(() => {
        let navigatorLanguage = navigator.language.split('-')[0];
        let defaultLanguage = 
            localStorage.getItem('locale') || 
            (translations[navigatorLanguage] ? navigatorLanguage : 'fr');
        setLocale(defaultLanguage);
    }, []);

    return <LocaleContext.Provider value={[locale, setLocale]}>
        <IntlProvider locale={locale} messages={translations[locale]}>
            {children}
        </IntlProvider>
    </LocaleContext.Provider>
}

export function useLocale() {
    const [locale, setLocale] = useContext(LocaleContext);

    const setLocaleWithStorage = (locale) => {
        localStorage.setItem('locale', locale);
        setLocale(locale)
    }

    return [locale, setLocaleWithStorage];
}
```

## styles/Layout.module.css

```css
.wrapper {
  display: flex;
  flex-direction: column;
  height: 100vh;
  /* justify-content: space-between; */
}

.layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background-color: var(--bg-color);
  position: relative;
  overflow-x: hidden;
}

.layout::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: 
    radial-gradient(rgba(var(--primary-rgb), 0.1) 1px, transparent 1px),
    radial-gradient(rgba(var(--secondary-rgb), 0.1) 1px, transparent 1px);
  background-size: 30px 30px, 25px 25px;
  background-position: 0 0, 15px 15px;
  pointer-events: none;
  z-index: 1;
}

.main {
  flex: 1;
  position: relative;
  z-index: 2;
}

.backToTop {
  position: fixed;
  bottom: 30px;
  right: 30px;
  width: 50px;
  height: 50px;
  background: linear-gradient(45deg, var(--primary-color), var(--secondary-color));
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  cursor: pointer;
  transition: all 0.3s ease;
  z-index: 99;
  box-shadow: 0 5px 15px rgba(var(--primary-rgb), 0.4);
  animation: fadeIn 0.3s ease;
}

.backToTop:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 20px rgba(var(--primary-rgb), 0.6);
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 576px) {
  .backToTop {
    width: 40px;
    height: 40px;
    font-size: 1.2rem;
    bottom: 20px;
    right: 20px;
  }
}

```

## styles/Navbar.module.css

```css
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 85px;
  display: flex;
  align-items: center;
  padding: 0 2rem;
  z-index: 1000;
  transition: all 0.5s cubic-bezier(0.165, 0.84, 0.44, 1);
  background-color: transparent;
}

.navbar.scrolled {
  background-color: rgba(25, 27, 29, 0.85);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.25);
  height: 75px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo {
  text-decoration: none;
  display: flex;
  align-items: center;
  position: relative;
  overflow: hidden;
}

.logoText {
  font-size: 2rem;
  font-weight: 800;
  background: linear-gradient(to right, #21D4FD, #B721FF);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  transition: all 0.5s cubic-bezier(0.165, 0.84, 0.44, 1);
  letter-spacing: 1px;
  position: relative;
  text-shadow: 0 0 10px rgba(33, 212, 253, 0.3);
}

.logoText::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  height: 3px;
  background: linear-gradient(to right, #21D4FD, #B721FF);
  transition: width 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
  border-radius: 3px;
  box-shadow: 0 0 10px rgba(33, 212, 253, 0.5);
}

.logo:hover .logoText {
  text-shadow: 0 0 20px rgba(33, 212, 253, 0.7);
  transform: scale(1.05);
}

.logo:hover .logoText::after {
  width: 100%;
}

.menuToggle {
  display: none;
  cursor: pointer;
  z-index: 1001;
}

.hamburger {
  width: 32px;
  height: 24px;
  position: relative;
  transform: rotate(0deg);
  transition: 0.5s ease-in-out;
}

.hamburger span {
  display: block;
  position: absolute;
  height: 3px;
  width: 100%;
  background: linear-gradient(to right, #21D4FD, #B721FF);
  border-radius: 3px;
  opacity: 1;
  left: 0;
  transform: rotate(0deg);
  transition: 0.3s cubic-bezier(0.165, 0.84, 0.44, 1);
  box-shadow: 0 0 5px rgba(33, 212, 253, 0.3);
}

.hamburger span:nth-child(1) {
  top: 0px;
}

.hamburger span:nth-child(2) {
  top: 10px;
  width: 80%;
}

.hamburger span:nth-child(3) {
  top: 20px;
}

.hamburger.active span:nth-child(1) {
  top: 10px;
  transform: rotate(135deg);
  box-shadow: 0 0 10px rgba(33, 212, 253, 0.5);
}

.hamburger.active span:nth-child(2) {
  opacity: 0;
  left: -60px;
}

.hamburger.active span:nth-child(3) {
  top: 10px;
  transform: rotate(-135deg);
  box-shadow: 0 0 10px rgba(33, 212, 253, 0.5);
}

.navMenu {
  display: flex;
  align-items: center;
}

.navList {
  display: flex;
  list-style: none;
  margin: 0;
  padding: 0;
  gap: 2.5rem;
}

.navItem {
  position: relative;
}

.navLink {
  color: rgba(255, 255, 255, 0.8);
  text-decoration: none;
  font-size: 1.1rem;
  font-weight: 500;
  padding: 0.5rem 0;
  position: relative;
  transition: all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
  letter-spacing: 0.5px;
}

.navLink::before {
  content: '';
  position: absolute;
  bottom: -3px;
  left: 0;
  width: 0;
  height: 2px;
  background: linear-gradient(to right, #21D4FD, #B721FF);
  transition: width 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
  border-radius: 2px;
  box-shadow: 0 0 8px rgba(33, 212, 253, 0.5);
}

.navLink:hover {
  color: #ffffff;
  transform: translateY(-3px);
  text-shadow: 0 0 8px rgba(255, 255, 255, 0.3);
}

.navLink:hover::before {
  width: 100%;
}

.navLink.active {
  color: #ffffff;
  font-weight: 600;
  text-shadow: 0 0 8px rgba(255, 255, 255, 0.3);
}

.activeIndicator {
  position: absolute;
  bottom: -6px;
  left: 0;
  width: 100%;
  height: 3px;
  background: linear-gradient(to right, #21D4FD, #B721FF);
  border-radius: 3px;
  animation: fadeIn 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
  box-shadow: 0 0 15px rgba(33, 212, 253, 0.6);
}

.navButtons {
  display: flex;
  align-items: center;
  margin-left: 3rem;
  gap: 1.8rem;
}

.cvButton {
  display: flex;
  align-items: center;
  gap: 0.8rem;
  padding: 0.8rem 1.8rem;
  background: linear-gradient(45deg, #21D4FD, #B721FF);
  color: white;
  border-radius: 50px;
  font-size: 1rem;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
  box-shadow: 0 8px 20px rgba(33, 212, 253, 0.4);
  position: relative;
  overflow: hidden;
  z-index: 1;
  letter-spacing: 0.5px;
}

.cvButton::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 0;
  height: 100%;
  background: linear-gradient(45deg, #B721FF, #21D4FD);
  transition: width 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
  z-index: -1;
  border-radius: 50px;
}

.cvButton:hover {
  transform: translateY(-5px);
  box-shadow: 0 12px 30px rgba(33, 212, 253, 0.6);
}

.cvButton:hover::before {
  width: 100%;
}

/* Language Toggle Styles */
.languageToggle {
  display: flex;
  align-items: center;
  gap: 0.8rem;
}

.languageOption {
  font-size: 1rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.7);
  text-decoration: none;
  transition: all 0.3s cubic-bezier(0.165, 0.84, 0.44, 1);
  padding: 0.4rem 0.8rem;
  border-radius: 4px;
  background-color: rgba(255, 255, 255, 0.08);
  position: relative;
  overflow: hidden;
}

.languageOption::before {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  height: 2px;
  background: linear-gradient(to right, #21D4FD, #B721FF);
  transition: width 0.3s cubic-bezier(0.165, 0.84, 0.44, 1);
  border-radius: 2px;
}

.languageOption:hover {
  color: #ffffff;
  background-color: rgba(255, 255, 255, 0.15);
  transform: translateY(-3px);
  text-shadow: 0 0 8px rgba(255, 255, 255, 0.3);
}

.languageOption:hover::before {
  width: 100%;
}

.languageOption.active {
  color: #ffffff;
  background: linear-gradient(45deg, #21D4FD, #B721FF);
  box-shadow: 0 4px 15px rgba(33, 212, 253, 0.4);
  font-weight: 700;
}

/* Mobile Menu Styles */
.mobileMenu {
  position: fixed;
  top: 0;
  right: -100%;
  width: 80%;
  max-width: 350px;
  height: 100vh;
  background: rgba(25, 27, 29, 0.95);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  z-index: 1000;
  transition: right 0.5s cubic-bezier(0.165, 0.84, 0.44, 1);
  padding: 100px 2rem 2rem;
  box-shadow: -10px 0 30px rgba(0, 0, 0, 0.3);
  border-left: 1px solid rgba(255, 255, 255, 0.1);
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.mobileMenu.active {
  right: 0;
}

.mobileNavList {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.mobileNavItem {
  width: 100%;
}

.mobileNavLink {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem 1.5rem;
  color: rgba(255, 255, 255, 0.8);
  text-decoration: none;
  font-size: 1.1rem;
  font-weight: 500;
  border-radius: 10px;
  transition: all 0.3s cubic-bezier(0.165, 0.84, 0.44, 1);
  background-color: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.mobileNavLink i {
  font-size: 1.2rem;
  color: rgba(33, 212, 253, 0.8);
}

.mobileNavLink:hover {
  background-color: rgba(255, 255, 255, 0.1);
  transform: translateX(5px);
  color: #ffffff;
  border-color: rgba(33, 212, 253, 0.3);
}

.mobileNavLink.active {
  background: linear-gradient(45deg, rgba(33, 212, 253, 0.1), rgba(183, 33, 255, 0.1));
  color: #ffffff;
  font-weight: 600;
  border-color: rgba(33, 212, 253, 0.5);
  box-shadow: 0 5px 15px rgba(33, 212, 253, 0.2);
}

.mobileButtons {
  margin-top: 2rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.mobileCvButton {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.8rem;
  padding: 1rem;
  background: linear-gradient(45deg, #21D4FD, #B721FF);
  color: white;
  border-radius: 10px;
  font-size: 1.1rem;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
  box-shadow: 0 8px 20px rgba(33, 212, 253, 0.3);
}

.mobileCvButton:hover {
  transform: translateY(-3px);
  box-shadow: 0 12px 30px rgba(33, 212, 253, 0.5);
}

.mobileLanguageToggle {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  margin-top: 1rem;
}

.mobileSocialLinks {
  margin-top: 3rem;
  display: flex;
  justify-content: center;
  gap: 1.2rem;
}

.mobileSocialLink {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 45px;
  height: 45px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.08);
  color: #ffffff;
  font-size: 1.3rem;
  transition: all 0.3s ease;
  border: 1px solid rgba(255, 255, 255, 0.1);
  position: relative;
  overflow: hidden;
  z-index: 1;
}

.mobileSocialLink::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(45deg, #21D4FD, #B721FF);
  opacity: 0;
  transition: opacity 0.3s ease;
  z-index: -1;
}

.mobileSocialLink:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 25px rgba(33, 212, 253, 0.3);
}

.mobileSocialLink:hover::before {
  opacity: 1;
}

.overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(5px);
  -webkit-backdrop-filter: blur(5px);
  z-index: 999;
  opacity: 0;
  visibility: hidden;
  transition: all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
}

.overlay.active {
  opacity: 1;
  visibility: visible;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 992px) {
  .navMenu {
    display: none;
  }
  
  .menuToggle {
    display: block;
  }
  
  .navbar {
    padding: 0 1.5rem;
    height: 75px;
  }
  
  .navbar.scrolled {
    height: 65px;
  }
  
  .logoText {
    font-size: 1.8rem;
  }
}

@media (max-width: 768px) {
  .navbar {
    padding: 0 1rem;
    height: 70px;
  }
  
  .navbar.scrolled {
    height: 60px;
  }
  
  .logoText {
    font-size: 1.6rem;
  }
  
  .mobileMenu {
    width: 85%;
  }
}

@media (max-width: 480px) {
  .navbar {
    padding: 0 0.8rem;
  }
  
  .logoText {
    font-size: 1.5rem;
  }
  
  .mobileMenu {
    width: 100%;
    max-width: none;
  }
  
  .mobileNavLink {
    font-size: 1rem;
    padding: 0.8rem 1.2rem;
  }
  
  .mobileCvButton {
    font-size: 1rem;
    padding: 0.8rem;
  }
} 
```

## styles/Footer.module.css

```css
.footer {
  position: relative;
  background-color: rgba(25, 27, 29, 0.95);
  color: rgba(255, 255, 255, 0.8);
  padding: 100px 0 30px;
  overflow: hidden;
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
}

.container {
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
}

.footerContent {
  display: grid;
  grid-template-columns: 1.5fr 1fr 1fr;
  gap: 4rem;
  margin-bottom: 4rem;
}

.footerInfo {
  max-width: 400px;
}

.footerLogo {
  margin-bottom: 2rem;
}

.logo {
  font-size: 2rem;
  font-weight: 800;
  background: linear-gradient(to right, #21D4FD, #B721FF);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  cursor: pointer;
  transition: all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
  text-shadow: 0 0 10px rgba(33, 212, 253, 0.3);
  letter-spacing: 1px;
}

.logo:hover {
  text-shadow: 0 0 20px rgba(33, 212, 253, 0.6);
  transform: scale(1.05);
}

.footerText {
  font-size: 1.1rem;
  line-height: 1.8;
  margin-bottom: 2rem;
  color: rgba(255, 255, 255, 0.8);
}

.socialLinks {
  display: flex;
  gap: 1.2rem;
}

.socialLink {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 45px;
  height: 45px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.08);
  color: #ffffff;
  font-size: 1.3rem;
  transition: all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  position: relative;
  overflow: hidden;
  z-index: 1;
}

.socialLink::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(45deg, #21D4FD, #B721FF);
  opacity: 0;
  transition: opacity 0.4s ease;
  z-index: -1;
}

.socialLink:hover {
  color: white;
  transform: translateY(-8px);
  box-shadow: 0 10px 25px rgba(33, 212, 253, 0.4);
  border-color: transparent;
}

.socialLink:hover::before {
  opacity: 1;
}

.footerTitle {
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: 2rem;
  color: #ffffff;
  position: relative;
  padding-bottom: 1rem;
}

.footerTitle::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 60px;
  height: 3px;
  background: linear-gradient(to right, #21D4FD, #B721FF);
  border-radius: 3px;
  box-shadow: 0 0 10px rgba(33, 212, 253, 0.5);
  transition: width 0.4s ease;
}

.footerTitle:hover::after {
  width: 100px;
}

.linksList {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
}

.linkItem {
  transition: all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
}

.linkItem:hover {
  transform: translateX(10px);
}

.footerLink {
  color: rgba(255, 255, 255, 0.8);
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 0.8rem;
  transition: all 0.3s ease;
  font-size: 1.05rem;
  font-weight: 500;
}

.footerLink:hover {
  color: #21D4FD;
  text-shadow: 0 0 8px rgba(33, 212, 253, 0.5);
}

.footerLink i {
  font-size: 0.9rem;
  color: #21D4FD;
  transition: all 0.3s ease;
}

.footerLink:hover i {
  transform: translateX(5px);
}

.contactInfo {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.contactItem {
  display: flex;
  align-items: center;
  gap: 1.2rem;
  transition: all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
}

.contactItem:hover {
  transform: translateX(10px);
}

.contactItem i {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.08);
  border-radius: 50%;
  color: #21D4FD;
  font-size: 1.1rem;
  transition: all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
}

.contactItem:hover i {
  background: linear-gradient(45deg, #21D4FD, #B721FF);
  color: white;
  transform: scale(1.1) rotate(5deg);
  box-shadow: 0 8px 20px rgba(33, 212, 253, 0.4);
}

.contactItem a, .contactItem span {
  color: rgba(255, 255, 255, 0.8);
  text-decoration: none;
  transition: all 0.3s ease;
  font-size: 1.05rem;
  font-weight: 500;
}

.contactItem a:hover {
  color: #21D4FD;
  text-shadow: 0 0 8px rgba(33, 212, 253, 0.5);
}

.footerBottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 2.5rem;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.copyright {
  font-size: 1rem;
  color: rgba(255, 255, 255, 0.7);
  font-weight: 500;
}

.topButton {
  width: 45px;
  height: 45px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(45deg, #21D4FD, #B721FF);
  border-radius: 50%;
  color: white;
  font-size: 1.3rem;
  transition: all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
  box-shadow: 0 5px 15px rgba(33, 212, 253, 0.3);
  position: relative;
  overflow: hidden;
  z-index: 1;
}

.topButton::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(45deg, #B721FF, #21D4FD);
  opacity: 0;
  transition: opacity 0.4s ease;
  z-index: -1;
  border-radius: 50%;
}

.topButton:hover {
  transform: translateY(-8px);
  box-shadow: 0 10px 25px rgba(33, 212, 253, 0.5);
}

.topButton:hover::before {
  opacity: 1;
}

.footerShape {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 120px;
  background: linear-gradient(to bottom right, rgba(30, 32, 34, 0.9) 49%, rgba(25, 27, 29, 0.95) 50%);
  z-index: 1;
}

.shapes {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  overflow: hidden;
}

.shape {
  position: absolute;
  border-radius: 50%;
  background: linear-gradient(45deg, rgba(33, 212, 253, 0.1), rgba(183, 33, 255, 0.1));
  filter: blur(60px);
}

.shape1 {
  top: 10%;
  right: 10%;
  width: 300px;
  height: 300px;
  animation: shapeMove1 20s ease-in-out infinite alternate;
  opacity: 0.3;
}

.shape2 {
  bottom: 10%;
  left: 10%;
  width: 400px;
  height: 400px;
  animation: shapeMove2 25s ease-in-out infinite alternate;
  opacity: 0.2;
}

@keyframes shapeMove1 {
  0% {
    transform: translate(0, 0);
  }
  100% {
    transform: translate(70px, 70px);
  }
}

@keyframes shapeMove2 {
  0% {
    transform: translate(0, 0);
  }
  100% {
    transform: translate(-100px, -50px);
  }
}

@media (max-width: 992px) {
  .footerContent {
    grid-template-columns: 1fr 1fr;
    gap: 3rem;
  }
  
  .footerInfo {
    grid-column: span 2;
    max-width: 100%;
  }
}

@media (max-width: 768px) {
  .footerContent {
    grid-template-columns: 1fr;
    gap: 2.5rem;
  }
  
  .footerInfo {
    grid-column: span 1;
  }
  
  .footerTitle {
    font-size: 1.4rem;
  }
  
  .footerBottom {
    flex-direction: column;
    gap: 1.5rem;
    text-align: center;
  }
}

@media (max-width: 576px) {
  .footer {
    padding: 80px 0 30px;
  }
  
  .footerShape {
    height: 80px;
  }
  
  .footerLogo {
    margin-bottom: 1.5rem;
  }
  
  .logo {
    font-size: 1.8rem;
  }
  
  .footerText {
    font-size: 1rem;
  }
  
  .socialLink {
    width: 40px;
    height: 40px;
    font-size: 1.2rem;
  }
} 
```

## pages/_document.jsx

```jsx
import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="fr">
      <Head>
        {/* Balises meta essentielles pour le SEO */}
        <meta charSet="utf-8" />
        <meta name="robots" content="index, follow" />
        <meta name="googlebot" content="index, follow" />
        <meta name="theme-color" content="#21D4FD" />
        <meta name="author" content="James Bell" />
        
        {/* Favicon et icônes pour différents appareils */}
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="msapplication-TileColor" content="#21D4FD" />
        <meta name="msapplication-config" content="/browserconfig.xml" />
        
        {/* Préchargement des polices pour améliorer les performances */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Poppins:wght@300;400;500;600;700&family=Montserrat:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
        
        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="James Bell - Portfolio" />
        
        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:creator" content="@jamesbell" />
        
        {/* Préchargement des ressources critiques */}
        <link rel="preload" as="image" href="/images/hero-bg.jpg" />
      </Head>

      <body>
        <Main />
        <NextScript />
        
        {/* Script de vérification Google Search Console - Remplacer VOTRE_CODE par votre code de vérification */}
        {/* <script
          dangerouslySetInnerHTML={{
            __html: `
              if (window.location.hostname !== 'localhost') {
                (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
                new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
                j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
                'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
                })(window,document,'script','dataLayer','GTM-VOTRE_CODE');
              }
            `,
          }}
        /> */}
      </body>
    </Html>
  );
}

```
