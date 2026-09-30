# Page dependency trees

Recursively traced relative imports from actual source. External npm libraries are not repeated. [shared] means already visited within that tree. Static path assets not imported in JS are listed separately below. /apropos imports are statically present but not rendered because route returns null and redirects.

## pages/index.jsx

```text
pages/index.jsx
  component/Hero.jsx
    component/utils/TranslationFallback.jsx
    styles/Hero.module.css
    component/LocalProvider.jsx
      i18n/en.json
      i18n/fr.json
  component/Skills.jsx
    component/utils/TranslationFallback.jsx [shared]
    styles/Skills.module.css
  component/ProjectsSection.jsx
    component/utils/TranslationFallback.jsx [shared]
    component/ProjectCard.jsx
      styles/ProjectCard.module.css
    styles/ProjectsSection.module.css
  component/About.jsx
    component/utils/TranslationFallback.jsx [shared]
    styles/About.module.css
    public/about.jpg
  component/Contact.jsx
    component/utils/TranslationFallback.jsx [shared]
    styles/Contact.module.css
  public/amazemart.jpg
  public/bug.png
  public/chat.png
  public/tiktok_logo.jpg
  public/haiti.png
  public/meteo.png
  public/quiz.png
  public/fokuz.png
  public/ecommerce2.png
  public/blackjack2.jpg
  public/todo.webp
```

## pages/_app.jsx

```text
pages/_app.jsx
  styles/globals.css
  component/Layout.jsx
    component/Navbar.jsx
      component/utils/TranslationFallback.jsx
      component/utils/scrollUtils.js
      styles/Navbar.module.css
      component/LocalProvider.jsx
        i18n/en.json
        i18n/fr.json
    component/Footer.jsx
      component/utils/TranslationFallback.jsx [shared]
      component/utils/scrollUtils.js [shared]
      styles/Footer.module.css
    styles/Layout.module.css
  component/LocalProvider.jsx [shared]
```

## pages/web.jsx

```text
pages/web.jsx
  component/ProjetElement.jsx
    styles/ProjetElement.module.css
    component/Popup.jsx
      styles/Popup.module.css
  component/ProjetGrid.jsx
    styles/ProjetGrid.module.css
  public/quiz.png
  public/meteo.png
  public/tiktok_logo.jpg
  public/haiti.png
  public/chat.png
  public/bug.png
  public/amazemart.jpg
```

## pages/android.jsx

```text
pages/android.jsx
  public/ecommerce2.png
  public/blackjack2.jpg
  public/todo.webp
  component/ProjetElement.jsx
    styles/ProjetElement.module.css
    component/Popup.jsx
      styles/Popup.module.css
  component/ProjetGrid.jsx
    styles/ProjetGrid.module.css
```

## pages/apropos.jsx

```text
pages/apropos.jsx
  component/AproposContenu.jsx
    styles/Apropos.module.css
  styles/Apropos.module.css [shared]
  component/Education.jsx
    styles/Education.module.css
    public/ilus.png
```

## pages/contact.jsx

```text
pages/contact.jsx
```

## pages/_document.jsx

```text
pages/_document.jsx
```

## Active homepage context files

Line counts use logical lines (including final non-newline line), not wc newline count. Includes homepage and application-shell transitive local text imports.

- `component/About.jsx`: 111 lines.
- `component/Contact.jsx`: 281 lines.
- `component/Footer.jsx`: 121 lines.
- `component/Hero.jsx`: 118 lines.
- `component/Layout.jsx`: 60 lines.
- `component/LocalProvider.jsx`: 40 lines.
- `component/Navbar.jsx`: 175 lines.
- `component/ProjectCard.jsx`: 76 lines.
- `component/ProjectsSection.jsx`: 54 lines.
- `component/Skills.jsx`: 144 lines.
- `component/utils/TranslationFallback.jsx`: 20 lines.
- `component/utils/scrollUtils.js`: 23 lines.
- `i18n/en.json`: 90 lines.
- `i18n/fr.json`: 95 lines.
- `pages/_app.jsx`: 365 lines.
- `pages/index.jsx`: 166 lines.
- `styles/About.module.css`: 471 lines.
- `styles/Contact.module.css`: 591 lines.
- `styles/Footer.module.css`: 403 lines.
- `styles/Hero.module.css`: 569 lines.
- `styles/Layout.module.css`: 83 lines.
- `styles/Navbar.module.css`: 553 lines.
- `styles/ProjectCard.module.css`: 147 lines.
- `styles/ProjectsSection.module.css`: 99 lines.
- `styles/Skills.module.css`: 670 lines.
- `styles/globals.css`: 766 lines.

## Non-import assets and dependencies

Hero renders /home.png; About renders about.jpg. Hero/Navbar link FR and EN PDFs; About references JamesUpdateCV.pdf (not present). Project videos are string paths under public/videos. Active libraries include React/Next, react-intl, typewriter-effect, Bootstrap/Bootstrap Icons, AOS, animate.css, normalize.css, @next/font and Vercel Analytics. Neither WebGL nor a 3D dependency is in the current homepage path.
