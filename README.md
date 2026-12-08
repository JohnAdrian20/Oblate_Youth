# Oblate Youth (அமலமரியின் இளைஞர் இயக்கம்)
### Missionary Oblates of Mary Immaculate – Oblate Province of Jaffna, Sri Lanka

A responsive, accessible single-page React application built for **Oblate Youth** (the youth ministry of the Oblate Province of Jaffna), in direct visual and structural alignment with [omijaffna.com](https://omijaffna.com/).

---

## 🌟 Overview & Charism

Inspired by the charism of **St. Eugene de Mazenod** (*Evangelizare pauperibus misit me* – "He has sent me to evangelize the poor"), the website serves young people across Northern and Eastern Sri Lanka. It highlights:
- **Gnanatheepam Youth Empowerment Centre, Ariyalai**: Flagship youth center run with HAVONOS-OMI providing life-skills, emotional wellbeing, leadership, and substance abuse prevention.
- **Joyful Givers Movement**: Youth volunteer missions to rural and war-affected parishes (such as Mullikulam, Thadchanamaruthamadhu, and Vanni villages).
- **Vavuniya College of Education Chaplaincy**: Spiritual accompaniment for student-teachers.
- **Eugene Clubs & Parish Fellowships**: Faith formation, choral music, and community service.
- **Come & See Discernment Retreats**: Quiet discernment for Catholic young adults.

---

## 🎨 Design & Visual Language (Matched to omijaffna.com)

- **Typography**: 
  - English: `Poppins` (Google Fonts, weights 300, 400, 500, 600, 700, 800)
  - Tamil: `Noto Sans Tamil` (Google Fonts, weights 400, 500, 600, 700)
- **Colour Palette**:
  - Teal primary: `#17b3c6`, deep `#03202b`, `#06394a`, `#092f3d`, light `#0ea5c9`, `#eef6f8`
  - Provincial Navy: `#023e8a`, `#0b2c5c`, `#0b3d91`, `#12263f`
  - Gold Accents: `#ffbf00`, `#ffcf4a`, `#e8a317`, `#fff6d9`
  - Neutral Backgrounds: `#f8fdfe`, `#ffffff`, `#eef3f8`
- **Component Styling**: Clean rounded cards (`rounded-3xl`), pill tags (`rounded-full`), soft teal/navy shadows (`shadow-omi`), reverent quotation cards, and authentic photography from official Oblate Province archives.

---

## 📑 Page Sections

1. **Header**: Official Oblate emblem (`logo_oblate.png`), sticky scroll-spy navigation, accessible mobile slide-out drawer, and bilingual language selector (English / தமிழ்).
2. **Hero**: Approved group archive photo, Oblate Latin motto, introduction, and calls to action.
3. **About Oblate Youth**: History, connection to the Jaffna Province (established 1847), Gnanatheepam Ariyalai, Joyful Givers, and 3 core pillars (Faith Formation, Leadership & Life Skills, Missionary Outreach).
4. **Director's Message**: Approved spiritual reflection from Rev. Fr. S. R. Satheeskumar, OMI (Director of Gnanatheepam & Youth Animator) with official portrait and blessing.
5. **Mission & Values**: Oblate charism, St. Eugene de Mazenod's vision to the Youth of Aix (1813), and 4 core values.
6. **Activities & Programmes**: Interactive category filter (`All`, `Faith & Spiritual`, `Leadership & Life Skills`, `Community Outreach`, `Wellbeing & Guidance`), schedule, location, impact metrics, and detail modals.
7. **Upcoming Events**: Calendar with month filters (`All`, `Nov`, `Dec`, `Jan`, `Feb`), RSVP badges, clear provisional status indicators, and an accessible full-itinerary modal.
8. **Youth Stories & News**: Real testimonies and field reports (e.g. Mullikulam mission reflection, discernment retreats) opening accessible read-more modal dialogs.
9. **Photo & Video Gallery**: Categorized showcase with a keyboard-accessible Lightbox (`ESC` to close, `←` / `→` arrows to navigate).
10. **Approved Resources & Downloads**: Youth prayer guide, volunteer manual, hymnal, and draft constitution with file formats, sizes, approval badges, and download toast feedback.
11. **Join / Contact Form**: Comprehensive volunteer & membership application with client-side validation, live error messages, accessible ARIA attributes, and provincial office contact details.
12. **Footer**: Provincial House (Thodarpaham) coordinates, links to `omijaffna.com`, pastoral social broadcast disclaimer, and reverence statement.

---

## 🛠️ Technology Stack

- **React 18** (TypeScript, JSX)
- **Vite 6** (Modern, lightning-fast bundler)
- **Tailwind CSS 3** (Custom theme configured with OMI Jaffna tokens)
- **Lucide React** (Clean, lightweight iconography)
- **Typed Content Architecture** (`src/types/index.ts`, `src/data/*.ts`)

---

## 🚀 Setup & Run Instructions

### 1. Prerequisites
- **Node.js** (v18 or higher recommended; tested on v24)
- **pnpm** or **npm**

### 2. Install Dependencies
```bash
# Using npm
npm install

# Or using pnpm
pnpm install
```

### 3. Run Development Server
```bash
npm run dev
# or
node ./node_modules/vite/bin/vite.js
```
The site will run locally at `http://localhost:5173`.

### 4. Build for Production
```bash
npm run build
# or
npx tsc --noEmit && node ./node_modules/vite/bin/vite.js build
```
Production assets are generated in the `dist/` directory.

### 5. Preview Production Build
```bash
npm run preview
# or
node ./node_modules/vite/bin/vite.js preview
```

---

## ♿ Accessibility & Responsiveness Verified

- **Mobile First**: Tested and verified across viewports (Mobile: 375px / 414px, Tablet: 768px, Desktop: 1280px, Wide: 1920px) with **zero horizontal overflow**.
- **Keyboard Navigation**: Focus outlines (`:focus-visible`), modal focus management, and escape key listeners.
- **Screen Reader Support**: Semantic HTML tags (`<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<footer>`), `aria-expanded`, `aria-modal`, `role="dialog"`, and descriptive alt text.
- **Motion Preference**: Respects `prefers-reduced-motion: reduce` by disabling smooth scrolling and transitions.
