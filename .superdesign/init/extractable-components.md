# Extractable component candidates

No existing shared Button, Input, Badge, Card, SectionHeading, or Dialog component library. The code has local CSS-module implementations; do not invent imports from an absent UI kit.

| Candidate | Current source | Proposed role in redesign |
| --- | --- | --- |
| Site shell | component/Layout.jsx | Main landmark, navigation/footer composition, back-to-top |
| Navigation | component/Navbar.jsx | Brand, section links, FR/EN, CV, mobile disclosure |
| Footer | component/Footer.jsx | Contact, social links, compact copyright |
| Project card | component/ProjectCard.jsx | Reusable project presentation; current hover-only detail model needs keyboard/touch equivalent |
| Projects collection | component/ProjectsSection.jsx | Replace Web/Android tabs with one curated hierarchy |
| Section heading | inline in About/Skills/Contact/ProjectsSection | Small consistent kicker/title/index primitive |
| Primary/secondary actions | inline Hero, About, Contact | Accessible links/buttons with clear intent and focus |
| Technology tags | inline ProjectCard | Concise evidence of actual stack, not proficiency percentages |
| Language copy wrapper | component/utils/TranslationFallback.jsx | Shared bilingual copy handling |
| Field/input state | inline component/Contact.jsx | If retained, accessible labels and honest submission status |

## Content / implementation cautions

- component/Projects.jsx is not imported by the active homepage; its generic projects are not the current project source of truth.
- Contact.jsx simulates submission with a timeout and does not send mail. Never present the mock success as functional delivery.
- Contact/About/Footer/Hero disagree on email; phone numbers and Twitter link look like placeholders. Preserve verified GitHub wikssjs and LinkedIn james-bell-b9b1b9237 but confirm contact before production.
- Hero/Navbar use /James-cv-2025-EN.pdf with trailing spaces, while actual file is public/james-cv-2025-EN.pdf (lowercase j); About links an absent /JamesUpdateCV.pdf.
- public/home.png and public/about.jpg are existing personal visuals. Current imported project imagery is legacy, not screenshots of the six newly selected projects.
- public also contains Windows11InstallationAssistant.exe and MouseWithoutBordersSetup.msi; irrelevant to portfolio presentation. Do not upload these as design assets. No deletion performed.
- Experience counts/skill percentages in old components are not newly verified claims.
- Keep reduced-motion, keyboard focus, touch access and legibility in future motion/3D design; no autoplay sound or blocking intro.
