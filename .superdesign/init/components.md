# Shared components — current source

No dedicated Button/Input primitive or shared design-system directory exists. Buttons, headings, tags and form fields are inline JSX plus CSS modules. ProjectCard is the active reusable visual primitive; TranslationFallback is a shared copy wrapper. The files below are copied in full, not pseudo-code. Legacy ProjetElement/Popup are only used by /web and /android.

## component/ProjectCard.jsx

```jsx
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import styles from '../styles/ProjectCard.module.css';

export default function ProjectCard({ project }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className={styles.projectCard}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className={styles.imageContainer}>
        <Image
          src={project.image}
          alt={project.nom}
          width={500}
          height={300}
          className={styles.projectImage}
        />
        <div className={`${styles.overlay} ${isHovered ? styles.active : ''}`}>
          <div className={styles.overlayContent}>
            <h3 className={styles.projectTitle}>{project.nom}</h3>
            <p className={styles.projectType}>{project.type}</p>
            <div className={styles.technologies}>
              {project.languages.map((tech, index) => (
                <span key={index} className={styles.techTag}>
                  {tech.replace(' -', '')}
                </span>
              ))}
            </div>
            <div className={styles.actions}>
              {project.github && (
                <a 
                  href={project.github} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className={styles.actionButton}
                  aria-label="GitHub Repository"
                >
                  <i className="bi bi-github"></i>
                </a>
              )}
              {project.lien && (
                <a 
                  href={project.lien} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className={styles.actionButton}
                  aria-label="Live Demo"
                >
                  <i className="bi bi-link-45deg"></i>
                </a>
              )}
              {project.video && (
                <button 
                  className={styles.actionButton}
                  aria-label="Watch Video"
                  onClick={() => window.open(project.video, '_blank')}
                >
                  <i className="bi bi-play-circle"></i>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
      <div className={styles.cardContent}>
        <h3 className={styles.cardTitle}>{project.nom}</h3>
        <p className={styles.cardType}>{project.type}</p>
      </div>
    </div>
  );
} 
```

## styles/ProjectCard.module.css

```css
.projectCard {
  border-radius: 1rem;
  overflow: hidden;
  background-color: rgba(255, 255, 255, 0.05);
  transition: all 0.3s ease;
  height: 100%;
  display: flex;
  flex-direction: column;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.projectCard:hover {
  transform: translateY(-10px);
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
  border-color: var(--primary-color);
}

.imageContainer {
  position: relative;
  width: 100%;
  height: 0;
  padding-bottom: 60%;
  overflow: hidden;
}

.projectImage {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.projectCard:hover .projectImage {
  transform: scale(1.05);
}

.overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(to top, rgba(17, 24, 39, 0.95), rgba(37, 99, 235, 0.8));
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.overlay.active {
  opacity: 1;
}

.overlayContent {
  padding: 2rem;
  text-align: center;
  color: white;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  width: 100%;
}

.projectTitle {
  font-size: 1.5rem;
  font-weight: 700;
  margin: 0;
}

.projectType {
  font-size: 1rem;
  color: rgba(255, 255, 255, 0.8);
  margin: 0;
}

.technologies {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  justify-content: center;
  margin-top: 0.5rem;
}

.techTag {
  background-color: rgba(255, 255, 255, 0.1);
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 9999px;
  font-size: 0.75rem;
  font-weight: 500;
}

.actions {
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-top: 1rem;
}

.actionButton {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: rgba(255, 255, 255, 0.1);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  border: none;
  cursor: pointer;
}

.actionButton:hover {
  background-color: var(--primary-color);
  transform: translateY(-3px);
}

.actionButton i {
  font-size: 1.25rem;
}

.cardContent {
  padding: 1.5rem;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.cardTitle {
  font-size: 1.25rem;
  font-weight: 600;
  color: white;
  margin: 0;
}

.cardType {
  font-size: 0.875rem;
  color: var(--gray-color);
  margin: 0;
} 
```

## component/utils/TranslationFallback.jsx

```jsx
import { FormattedMessage } from 'react-intl';

/**
 * Composant qui affiche une traduction avec un texte de secours si la traduction est manquante
 * @param {string} id - L'identifiant de la traduction
 * @param {string} fallback - Le texte à afficher si la traduction est manquante
 * @param {object} values - Les valeurs à injecter dans la traduction
 */
export default function SafeFormattedMessage({ id, fallback, values = {} }) {
  // Si le texte de secours n'est pas fourni, utiliser l'ID comme secours
  const defaultFallback = fallback || id.split('.').pop();
  
  return (
    <FormattedMessage
      id={id}
      defaultMessage={defaultFallback}
      values={values}
    />
  );
} 
```

## component/utils/scrollUtils.js

```jsx
/**
 * Fonction pour faire défiler en douceur vers une section spécifique
 * @param {string} id - L'ID de la section cible
 * @param {number} offset - Décalage en pixels (pour tenir compte de la barre de navigation fixe)
 */
export const scrollToSection = (id, offset = 80) => {
  // Empêcher le comportement par défaut du lien
  if (typeof window === 'undefined') return;
  
  // Trouver l'élément cible
  const element = document.getElementById(id);
  if (!element) return;
  
  // Calculer la position de défilement
  const elementPosition = element.getBoundingClientRect().top;
  const offsetPosition = elementPosition + window.pageYOffset - offset;
  
  // Faire défiler en douceur
  window.scrollTo({
    top: offsetPosition,
    behavior: 'smooth'
  });
}; 
```
