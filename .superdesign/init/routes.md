# Routes and scope

Next.js 13 Pages Router. No app directory, API route, case-study route, or dedicated reusable UI-kit directory is present.

| URL | Source | Rendered behavior |
| --- | --- | --- |
| / | pages/index.jsx | Active one-page portfolio: Hero, About, Skills, ProjectsSection, Contact |
| /web | pages/web.jsx | Legacy web-project grid using ProjetGrid and ProjetElement/Popup |
| /android | pages/android.jsx | Legacy Android-project grid using same legacy primitives |
| /apropos | pages/apropos.jsx | Client-side router.replace('/#about'); imports old components but returns null |
| /contact | pages/contact.jsx | Client-side router.replace('/#contact'); returns null |

Global shell: pages/_app.jsx wraps every page with LocaleProvider and Layout; pages/_document.jsx defines document markup. FR/EN are client-selected dictionary states in LocalProvider, not separate page modules. Existing _app hreflang declarations should not be treated as proof of real locale routes.

Approved redesign is the main recruiter-facing portfolio with six named projects, not two Web/Android categories. The Android and old project entries are intentionally excluded from future selection; this analysis deletes nothing.
